import { palettes, type Palette } from "../../(public)/industries/pharmacy-palettes";
import { pharmacy } from "../../(public)/industries/pharmacy";

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const key = params.get("palette") || "evergreen";
  const theme = Object.hasOwn(palettes,key) ? key as Palette : "evergreen";
  const headers = new Headers({
    "Content-Type":"text/html; charset=utf-8",
    "Content-Security-Policy":"default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; frame-ancestors 'self'; base-uri 'none'; form-action 'none'",
    "X-Robots-Tag":"noindex",
  });
  if (params.get("download")==="1") headers.set("Content-Disposition", 'attachment; filename="pharmacy-'+theme+'.html"');
  return new Response(pharmacy(theme), {headers});
}
