const $ = (s) => document.querySelector(s);
let issues = [];
try { issues = JSON.parse(localStorage.getItem('issues')) || []; } catch {}
if (!issues.length) issues = await fetch('/api/issues').then((r) => r.json()).catch(() => []);

const say = (t) => ($('#status').textContent = t);
const save = () => { try { localStorage.setItem('issues', JSON.stringify(issues)); } catch {} render(); };
const el = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });

function render() {
  const q = $('#q').value.toLowerCase(), f = $('#filter').value;
  const shown = issues.filter((i) => (!f || i.severity === f) && JSON.stringify(i).toLowerCase().includes(q));
  $('#list').replaceChildren(...shown.map((i) => {
    const li = el('li', ''); li.className = i.severity;
    const ai = el('button', 'Suggest fix with AI'), del = el('button', 'Delete');
    const out = el('p', i.fix || '');
    ai.onclick = async () => {
      ai.disabled = true; say('Asking AI…');
      try {
        const { title, page, wcag, evidence } = i;
        const r = await fetch('/api/suggest', { method: 'POST', body: JSON.stringify({ title, page, wcag, evidence }) });
        const d = await r.json();
        if (!r.ok) throw new Error(d.error);
        i.fix = d.suggestion; save(); say('Suggestion added. Verify it before using.');
      } catch (e) { say(e.message); ai.disabled = false; }
    };
    del.onclick = () => { issues = issues.filter((x) => x !== i); save(); say('Issue deleted'); };
    li.append(el('h3', `${i.title} (${i.severity})`), el('p', `${i.page} ${i.wcag || ''}\n${i.evidence}`), out, ai, ' ', del);
    return li;
  }));
}

$('#form').onsubmit = (e) => {
  e.preventDefault();
  issues.push(Object.fromEntries(new FormData(e.target)));
  e.target.reset(); save(); say('Issue saved');
};
$('#q').oninput = $('#filter').onchange = render;

$('#lh').onchange = async (e) => {
  try {
    const r = JSON.parse(await e.target.files[0].text());
    const found = r.categories.accessibility.auditRefs.map((a) => r.audits[a.id]).filter((a) => a.score === 0);
    issues.push(...found.map((a) => ({ title: a.title, page: r.finalDisplayedUrl || r.finalUrl || '', wcag: '', severity: 'Medium', evidence: `Lighthouse audit: ${a.id}` })));
    save(); say(`Imported ${found.length} failed checks`);
  } catch { say('That file is not a Lighthouse JSON report.'); }
};

function download(name, text) {
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([text])), download: name });
  a.click(); URL.revokeObjectURL(a.href);
}
const cell = (v = '') => `"${String(v).replace(/^[=+\-@]/, "'$&").replaceAll('"', '""')}"`;
const keys = ['title', 'page', 'wcag', 'severity', 'evidence', 'fix'];
$('#csv').onclick = () => download('audit.csv', [keys.join(','), ...issues.map((i) => keys.map((k) => cell(i[k])).join(','))].join('\n'));
$('#md').onclick = () => download('audit-report.md', '# Accessibility Audit Report\n' + issues.map((i, n) => `\n## ${n + 1}. ${i.title}\n` + keys.slice(1).map((k) => `- ${k}: ${i[k] || ''}`).join('\n')).join('\n'));
render();
