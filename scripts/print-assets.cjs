const fs = require("node:fs");
fs.mkdirSync("public/print-assets", {recursive:true});
for (const file of ["pdf.min.mjs","pdf.worker.min.mjs"])
  fs.copyFileSync("node_modules/pdfjs-dist/legacy/build/"+file, "public/print-assets/"+file);
for (const dir of ["cmaps","standard_fonts","wasm"])
  fs.cpSync("node_modules/pdfjs-dist/"+dir, "public/print-assets/"+dir, {recursive:true});
require("qrcode").toFile("public/scan-print.svg","https://metrotechseva.com/print",{margin:4,width:640,errorCorrectionLevel:"M"});
