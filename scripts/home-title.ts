// Post-render: give the home page the browser-tab title "Alex Miklashevsky | Cognitive scientist"
// (Quarto otherwise appends the site title, which would repeat the name).
const dir = Deno.env.get("QUARTO_PROJECT_OUTPUT_DIR") ?? "_site";
const files = (Deno.env.get("QUARTO_PROJECT_OUTPUT_FILES") ?? "").split("\n").filter(Boolean);
const target = `${dir}/index.html`;
if (files.length === 0 || files.some((f) => f.endsWith("index.html") && !f.includes("/cv/") && !f.includes("/students/"))) {
  try {
    const html = await Deno.readTextFile(target);
    const fixed = html.replace(/<title>[^<]*<\/title>/, "<title>Alex Miklashevsky | Cognitive scientist</title>");
    if (fixed !== html) await Deno.writeTextFile(target, fixed);
  } catch (_) { /* index.html not rendered in this run */ }
}
