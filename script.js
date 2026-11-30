const FIRST = 21, LAST = 170, TOTAL = LAST - FIRST + 1, PASS = 80;
const $ = id => document.getElementById(id);
let answers = {}, checked = false;
try { answers = JSON.parse(localStorage.getItem('cse_answers') || '{}'); } catch (e) { answers = {}; }
const save = () => { try { localStorage.setItem('cse_answers', JSON.stringify(answers)); } catch (e) {} };
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const show = id => $(id).classList.remove('hidden'), hide = id => $(id).classList.add('hidden');

// [[word]] -> underlined bold, [[word|3]] -> underlined with small number
function rich(parent, text) {
  text.split(/(\[\[.*?\]\])/g).forEach(part => {
    const m = part.match(/^\[\[(.*?)(?:\|(\d))?\]\]$/);
    if (!m) { if (part) parent.appendChild(document.createTextNode(part)); return; }
    parent.appendChild(el('u', 'hl', m[1]));
    if (m[2]) parent.appendChild(el('sup', null, m[2]));
  });
}
function goTo(n) { hide('sheet'); hide('modal'); const t = $('q' + n); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

const list = $('list'), navGrid = $('navGrid');
QUESTIONS.forEach(item => {
  const n = item.n, card = el('section', 'q'); card.id = 'q' + n;
  if (item.pre) card.appendChild(el('p', 'pre', item.pre));
  const stem = el('p', 'stem'); stem.appendChild(el('b', null, n + '.')); rich(stem, item.text); card.appendChild(stem);
  if (item.fig) { const f = new Image(); f.src = item.fig; f.alt = 'Figure for item ' + n; f.className = 'fig'; card.appendChild(f); }
  const box = el('div', 'choices');
  for (let o = 1; o <= 5; o++) {
    const b = el('button', 'choice'); b.id = 'c' + n + '_' + o;
    b.appendChild(el('span', 'k', o)); const t = el('span'); rich(t, item.opts[o - 1]); b.appendChild(t);
    b.onclick = () => choose(n, o); box.appendChild(b);
  }
  card.appendChild(box);
  const src = el('a', 'src', 'source page'); src.href = 'images/' + item.page + '.jpg'; src.target = '_blank'; src.rel = 'noopener';
  card.appendChild(src); list.appendChild(card);
  const nb = el('button', null, n); nb.id = 'n' + n; nb.onclick = () => goTo(n); navGrid.appendChild(nb);
});

function choose(q, o) {
  if (checked) return;
  if (answers[q] === o) delete answers[q]; else answers[q] = o;
  save(); paint();
}
function paint() {
  let n = 0;
  for (let q = FIRST; q <= LAST; q++) {
    if (answers[q]) n++;
    for (let o = 1; o <= 5; o++) {
      let c = 'choice' + (answers[q] === o ? ' sel' : '');
      if (checked) {
        if (answers[q] === o) c = 'choice ' + (o === KEY[q] ? 'right' : 'wrong');
        else if (o === KEY[q]) c = 'choice key';
      }
      $('c' + q + '_' + o).className = c;
    }
    $('n' + q).className = checked ? (answers[q] === KEY[q] ? 'ok' : 'no') : (answers[q] ? 'done' : '');
  }
  $('progress').textContent = n + ' / ' + TOTAL;
  $('barFill').style.width = (n / TOTAL * 100) + '%';
}
function submit() {
  const answered = Object.keys(answers).length;
  if (!checked && answered < TOTAL && !confirm('May ' + (TOTAL - answered) + ' items ka pang hindi nasasagot. Submit na ba?')) return;
  let score = 0; const missed = [];
  for (let q = FIRST; q <= LAST; q++) { if (answers[q] === KEY[q]) score++; else missed.push(q); }
  checked = true; paint();
  const pct = (score / TOTAL) * 100, passed = pct >= PASS;
  $('verdict').textContent = passed ? 'PASSED ✅' : 'FAILED ❌';
  $('verdict').className = passed ? 'pass' : 'fail';
  $('scoreText').textContent = 'Score: ' + score + ' / ' + TOTAL;
  $('percentText').textContent = pct.toFixed(2) + '%';
  const rv = $('review'); rv.innerHTML = '';
  if (!missed.length) rv.textContent = 'Perfect! Walang mali.';
  missed.forEach(q => {
    const s = el('span'), a = el('a', null, '#' + q); a.href = '#q' + q;
    a.onclick = e => { e.preventDefault(); goTo(q); };
    s.append(a, ' you ' + (answers[q] || '—') + ' → ' + KEY[q]); rv.appendChild(s);
  });
  show('modal');
}
function reset() { answers = {}; checked = false; save(); paint(); hide('modal'); hide('sheet'); window.scrollTo({ top: 0 }); }

$('submitBtn').onclick = submit;
$('navBtn').onclick = () => show('sheet');
$('sheetClose').onclick = () => hide('sheet');
$('closeBtn').onclick = () => hide('modal');
$('retakeBtn').onclick = reset;
$('resetBtn').onclick = () => { if (confirm('I-reset lahat ng sagot?')) reset(); };
$('firstBlank').onclick = () => { for (let q = FIRST; q <= LAST; q++) if (!answers[q]) return goTo(q); hide('sheet'); };
['sheet', 'modal'].forEach(id => $(id).addEventListener('click', e => { if (e.target.id === id) hide(id); }));
paint();
