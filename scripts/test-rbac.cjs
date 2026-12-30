const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const path = require("node:path");

// Run the actual server guards with isolated session and navigation doubles.
function load(name, dependencies = {}) {
  const source = fs.readFileSync("src/lib/" + name + ".ts", "utf8");
  const output = ts.transpileModule(source, {compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true,
  }}).outputText;
  const exports = {};
  new Function("exports", "require", output)(exports, id => dependencies[id] ?? require(id));
  return exports;
}
const permissions = load("permissions");
const assignments = load("assignments", {"./permissions": permissions});
const rules = {e:"EDITOR", c:"CAFE_MANAGER", s:"SUPPORT", x:"DISABLED", bad:"UNKNOWN"};
let id;
const auth = load("auth", {
  "./permissions":permissions,
  "./assignments":{effectiveRole:(id, role)=>assignments.effectiveRole(id, role, rules)},
  "./db":{prisma:{session:{findUnique: async()=> ({
    expiresAt:new Date(Date.now()+60000), user:{id, role:"ADMIN"}
  })}}},
  "next/headers":{cookies:async()=>({get:()=>id && {value:"local-test"}})},
  "next/navigation":{redirect:url=>{throw new Error(url)}},
});
const allowed = {
  owner: ["dashboard","projects","services","faqs","testimonials","upload","menu","inquiries","deleteInquiry","settings","team"],
  e:["projects","upload","services","faqs","testimonials"], c:["menu"], s:["inquiries"],
  x:[], bad:[], "":[],
};
async function test() {
  assert.equal(assignments.effectiveRole("e","UNKNOWN",rules),null);
  assert.equal(permissions.can("toString","projects"),false);
  for (id of Object.keys(allowed)) {
    for (const area of [...allowed.owner,"unknown"]) {
      const granted = allowed[id].includes(area);
      const response = await auth.checkAccess(area);
      assert.equal(response?.status ?? 200, granted ? 200 : allowed[id].length ? 403 : 401);
      if (granted) assert.ok(await auth.requirePage(area));
      else await assert.rejects(auth.requirePage(area), /\/admin/);
    }
  }
  let handlers=0, pages=0;
  for (const root of ["src/app/api/admin","src/app/admin/(dashboard)"]) {
    for (const file of fs.readdirSync(root,{recursive:true})) {
      const parts=file.split(path.sep);
      const source=()=>fs.readFileSync(path.join(root,file),"utf8").replaceAll("\r","");
      if (parts.at(-1)==="route.ts") {
        for (const body of source().split("export async function ").slice(1)) {
          const area=parts[0]==="inquiries" && body.startsWith("DELETE")?"deleteInquiry":parts[0];
          assert.ok(body.includes('await checkAccess("'+area+'");\n  if (denied) return denied;'),file);
          handlers++;
        }
      } else if (parts.at(-1)==="page.tsx") {
        const area=parts.length===1?"dashboard":parts[0];
        assert.ok(source().includes('await requirePage("'+area+'")'),file);
        pages++;
      }
    }
  }
  assert.ok(handlers>=28 && pages>=9);
  console.log("Passed role matrix and guard coverage for",handlers,"handlers and",pages,"pages");
}
test().catch(error=>{console.error(error);process.exitCode=1});
