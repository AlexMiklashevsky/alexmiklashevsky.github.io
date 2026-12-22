// Renders a CSV file as a searchable, filterable table.
// Usage: <div class="csv-table" data-src="path/to/file.csv" data-filters="Discipline,Region" data-link="Link"></div>
(function () {
  function parseCSV(text) {
    const rows = []; let row = [], field = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else q = false; } else field += c; }
      else if (c === '"') q = true;
      else if (c === ",") { row.push(field); field = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(field); rows.push(row); row = []; field = ""; }
      else field += c;
    }
    if (field || row.length) { row.push(field); rows.push(row); }
    return rows.filter(r => r.some(x => x.trim() !== ""));
  }
  const esc = s => s.replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  document.querySelectorAll(".csv-table").forEach(async (box) => {
    const res = await fetch(box.dataset.src);
    const [head, ...data] = parseCSV(await res.text());
    const filters = (box.dataset.filters || "").split(",").map(s => s.trim()).filter(Boolean);
    const linkCol = head.indexOf(box.dataset.link || "Link");
    const controls = document.createElement("div"); controls.className = "csv-controls";
    const search = document.createElement("input"); search.type = "search"; search.placeholder = "Filter (name, discipline, region, description)"; search.setAttribute("aria-label", "Search the table");
    controls.appendChild(search);
    const selects = filters.map(name => {
      const col = head.indexOf(name);
      const vals = [...new Set(data.flatMap(r => r[col].split(";").map(v => v.trim())))].sort();
      const sel = document.createElement("select"); sel.setAttribute("aria-label", name);
      sel.innerHTML = `<option value="">All ${name.toLowerCase()}s</option>` + vals.map(v => `<option>${esc(v)}</option>`).join("");
      controls.appendChild(sel); return { col, sel };
    });
    const count = document.createElement("span"); count.className = "csv-count"; controls.appendChild(count);
    const table = document.createElement("table"); table.className = "table csv";
    const cols = head.map((h, i) => i).filter(i => i !== linkCol);
    table.innerHTML = "<thead><tr>" + cols.map(i => `<th>${esc(head[i])}</th>`).join("") + "</tr></thead><tbody></tbody>";
    const tbody = table.querySelector("tbody");
    function render() {
      const q = search.value.toLowerCase();
      const shown = data.filter(r => (!q || r.join(" ").toLowerCase().includes(q)) &&
        selects.every(({ col, sel }) => !sel.value || r[col].split(";").map(v => v.trim()).includes(sel.value)));
      tbody.innerHTML = shown.map(r => "<tr>" + cols.map((i, k) => {
        const v = esc(r[i]).replace(/; /g, "<br>");
        return `<td>${k === 0 && linkCol > -1 ? `<a href="${esc(r[linkCol])}" target="_blank" rel="noopener">${v}</a>` : v}</td>`;
      }).join("") + "</tr>").join("");
      count.textContent = `${shown.length} of ${data.length}`;
    }
    search.addEventListener("input", render); selects.forEach(s => s.sel.addEventListener("change", render));
    box.append(controls, table); render();
  });
})();
