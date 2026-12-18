'use strict';

const $ = selector => document.querySelector(selector);
const app = $('#app');
const drawer = $('#drawer');
const confirmReset = $('#confirmReset');
const topButton = $('.to-top');
const CATALOG_KEY = 'fp_catalog_v6';
const FILE_PREFIX = 'fp_file_v6_';
const THEME_KEY = 'fp_theme_v6';
const VIEW_KEY = 'fp_subject_view';
const letters = ['A', 'B', 'C', 'D'];
const subjectInfo = {
  physiology: ['Physiology', 'فسلجة فسيولوجيا'],
  physical_pharmacy: ['Physical Pharmacy', 'فيزياء صيدلانية فيزيا'],
  organic_chemistry: ['Organic Chemistry', 'كيمياء عضوية اوركانك اورغانيك'],
  microbiology: ['Medical Microbiology', 'مايكرو ميكرو مايكروبيولوجي احياء مجهرية']
};

// Search in either language without changing the titles supplied by the catalog.
const synonyms = [
  [/muscle/i, 'عضلة عضلات العضلات'],
  [/cardiovascular/i, 'قلب القلب والاوعية الدموية'],
  [/immune/i, 'مناعة المناعة مناعي المناعي'],
  [/adaptive/i, 'التكيفية التكيفيه استجابة الاستجابة تكييفية'],
  [/reproductive/i, 'فسلجة التكاثر الجهاز التناسلي تناسل الذكري الانثوي الخصية المبيض الرحم الهرمونات الدورة الشهرية الحيض الاباضة الحمل النطف sperm ovulation menstrual cycle hormones'],
  [/states of matter/i, 'حالات المادة'],
  [/^Ch 1 · Lec/i, 'حالات المادة الفصل الاول chapter 1 states of matter'],
  [/gaseous state/i, 'غاز غازات الغازية قوانين الغازات gas gases boyle'],
  [/liquid state/i, 'سائل سوائل السائلة التبخر الغليان بخار liquids aerosols'],
  [/solid state/i, 'صلب صلبة المواد الصلبة بلورات بلورية الانصهار solids crystals polymorphism'],
  [/solubility/i, 'الذوبانية الذوبان ذائبية توزيع استخلاص ترسيب الفصل العاشر فصل 10 chapter 10 partition extraction'],
  [/micromeritics/i, 'جسيمات حبيبات دقائق مساحيق حجم مسامية ترسب ميكروميريتكس الفصل الثامن عشر فصل 18 chapter 18 particles powders'],
  [/clinical cases: physical/i, 'تطبيقية مسائل applied'],
  [/ionic/i, 'التوازن الايوني الاتزان'],
  [/buffer/i, 'محاليل بفر منظمة متساوية التوتر'],
  [/carboxylic/i, 'احماض حوامض كربوكسيلية'],
  [/reactions of acids/i, 'احماض حوامض تحضير تفاعلات'],
  [/amines/i, 'امينات الامينات'],
  [/aldehydes/i, 'الديهايدات الدهيدات الديهايد كيتونات كيتون'],
  [/heterocyclic|five-membered|furan|pyridine/i, 'المركبات الحلقية غير المتجانسة حلقات متغايرة هتروسايكلك'],
  [/nomenclature/i, 'تسمية تسميات الجزء الاول'],
  [/pyrrole/i, 'بايرول بيرول الجزء الثاني خماسية'],
  [/furan/i, 'فوران ثيوفين خماسية'],
  [/pyridine/i, 'بيريدين بايريدين سداسية'],
  [/clinical cases/i, 'سريري سريرية حالات تطبيقات'],
  [/clinical cases: organic/i, 'ادوية'],
  [/bacter/i, 'بكتيريا البكتيريا'],
  [/cell wall/i, 'جدار الخلية'],
  [/growth/i, 'نمو النمو'],
  [/genetics/i, 'وراثة الوراثة طفرات'],
  [/rdna/i, 'حمض نووي نقل'],
  [/reproduction & spores/i, 'تكاثر بكتيري انشطار تبرعم تجزؤ أبواغ تبوغ إنبات إعادة تركيب وراثي fission sporulation germination recombination'],
  [/sterilization/i, 'تعقيم تطهير تنظيف مطهرات علاج كيميائي مضادات حيوية disinfection antisepsis antibiotics MIC MBC'],
  [/staphylococci/i, 'المكورات الموجبة عنقوديات عقديات عنقودية عقدية معوية staphylococcus streptococcus enterococcus MRSA GAS GBS'],
  [/corynebacterium/i, 'عصيات غير مكونة للأبواغ وتديات خناق دفتيريا دفتريا لستيريا ليستيريا diphtheria listeriosis'],
  [/^Lec 10: Bacillus/i, 'عصيات مكونة للأبواغ باسيلس جمرة خبيثة تسمم غذائي anthrax anthracis cereus food poisoning'],
  [/clinical cases: microbiology/i, 'تطبيقية مراجعة'],
  [/سريرية|تطبيقات|تطبيقية/, 'سريري تطبيقي clinical applied']
];
const paths = {
  menu: 'M4 6h16M4 12h16M9 18h11',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z',
  moon: 'M20.8 14.2A9 9 0 0 1 9.8 3.1a9.1 9.1 0 1 0 11 11.1Z',
  refresh: 'M4 10a8.3 8.3 0 0 1 14.2-3.9L20 8M20 3v5h-5M20 14a8.3 8.3 0 0 1-14.2 3.9L4 16m5 0H4v5',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
  close: 'M6 6l12 12M18 6 6 18',
  left: 'M19 12H5m6-6-6 6 6 6',
  right: 'M5 12h14m-6-6 6 6-6 6',
  down: 'M6 9l6 6 6-6',
  up: 'M12 19V5m-6 6 6-6 6 6',
  home: 'M3 10 12 3l9 7v9a2 2 0 0 1-2 2h-5v-7h-4v7H5a2 2 0 0 1-2-2Z',
  book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1Zm0 0v14',
  tests: 'M9 5H6a2 2 0 0 0-2 2v12q0 2 2 2h12q2 0 2-2V7q0-2-2-2h-3M9 3h6v4H9zM8.5 14l2.4 2.4 4.6-5',
  questions: 'M21 11.5a9 9 0 0 1-9 9 11 11 0 0 1-4.4-1L3 21l1.4-4.5a9 9 0 1 1 16.6-5ZM9.7 9a2.4 2.4 0 1 1 3.7 2.2q-1.4.7-1.4 2M12 16h.01',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  list: 'M3 6h12m4 0h2M3 12h12m4 0h2M3 18h12m4 0h2',
  bolt: 'm13 2-10 12h8l-1 8 11-13h-9z',
  shuffle: 'M3 6h2c6 0 8 12 14 12h2m-4-4 4 4-4 4M3 18h2q2 0 4.1-2.6M15 7q1.5-1 4-1h2m-4-4 4 4-4 4',
  check: 'm5 12 4.5 4.5L19 7',
  arrow: 'm14 6-6 6 6 6',
  chart: 'M5 19v-6m7 6V5m7 14V9',
  paper: 'M14 3H5v18h14V8Zm0 0v5h5M8 12h8M8 16h6',
  star: 'M12 2q1 9 10 10-9 1-10 10-1-9-10-10 9-1 10-10Z'
};
function icon(name, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}
const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => escapes[ch]);
const num = n => n.toLocaleString('en-US');
const count = sub => sub.files.reduce((sum, f) => sum + f.count, 0);
const subject = id => catalog.subjects.find(sub => sub.id === id);
const art = sub => subjectInfo[sub.id]
  ? `<img class="subject-art" src="./assets/${sub.id}.svg" width="180" height="150" alt="">`
  : icon('book', 44);
function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function save(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch { return false; }
}
function cached(key) {
  try { return JSON.parse(read(key)); } catch { return null; }
}

let catalog = { subjects: [] };
let currentView = 'home';
let currentSubId = null;
let viewMode = read(VIEW_KEY) === 'list' ? 'list' : 'grid';
let exam = null;
let loadId = 0;
let observer;
let toastTimer;
function toast(message) {
  const t = $('#toast');
  t.textContent = message;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}
function theme(mode) {
  document.documentElement.dataset.theme = mode;
  const dark = mode === 'dark';
  $('#metaTheme').content = dark ? '#181522' : '#fffafd';
  const button = $('#themeBtn');
  button.innerHTML = icon(dark ? 'sun' : 'moon');
  button.title = dark ? 'المظهر الفاتح' : 'المظهر الداكن';
  button.setAttribute('aria-label', button.title);
}

async function getJSON(file) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 16000);
  try {
    const response = await fetch('./' + file + '?t=' + Date.now(), { cache: 'no-store', signal: controller.signal });
    if (!response.ok) throw new Error('File unavailable');
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}
let refreshing = false;
async function syncCatalog(manual = false) {
  if (refreshing) return;
  refreshing = true;
  const refresh = $('#refreshBtn');
  refresh.classList.add('busy');
  try {
    if (!manual && catalog.subjects.length && navigator.onLine === false) return;
    const fresh = await getJSON('catalog.json');
    if (!fresh.subjects?.length || !fresh.subjects.every(s => Array.isArray(s.files))) throw new Error();
    const next = JSON.stringify(fresh);
    if (next !== JSON.stringify(catalog)) {
      const query = $('#search')?.value || '';
      catalog = fresh;
      renderDrawer();
      if (currentView === 'home') renderHome(query);
      if (currentView === 'subject') {
        if (subject(currentSubId)) renderSubject(currentSubId);
        else navigateHome();
      }
      if (manual) toast('تم تحديث المواد');
    } else if (manual) toast('المواد محدّثة');
  } catch {
    if (!catalog.subjects.length) {
      app.innerHTML = `<div class="state">تعذّر تحميل المواد. تأكد من اتصالك بالإنترنت.<button class="primary" data-action="refresh">إعادة المحاولة ${icon('refresh')}</button></div>`;
    } else if (manual) toast('تعذّر التحديث، تحقق من الاتصال');
  } finally {
    refreshing = false;
    refresh.classList.remove('busy');
    if (catalog.subjects.length) prepareOffline();
  }
}

// Opening a quiz and the background download share the same in-flight request.
const pending = new Map();
function validQuiz(quiz, {count, revision}) {
  // A text-only update may change a question without changing the question count.
  if (revision !== undefined && quiz?.revision !== revision) return false;
  return Array.isArray(quiz?.questions) && quiz.questions.length === count &&
    quiz.questions.every(q => typeof q?.q === 'string' && Array.isArray(q.options) &&
      q.options.length === 4 && (q.correct !== undefined
        ? q.options.includes(q.correct)
        : Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4));
}
function downloadQuiz(entry) {
  const {file} = entry;
  if (!pending.has(file)) {
    const request = getJSON(file).then(data => {
      if (!validQuiz(data, entry)) throw new Error('Incomplete quiz');
      save(FILE_PREFIX + file, JSON.stringify(data));
      return data;
    }).finally(() => pending.delete(file));
    pending.set(file, request);
  }
  return pending.get(file);
}
function fetchQuiz(entry) {
  const local = cached(FILE_PREFIX + entry.file);
  if (validQuiz(local, entry)) {
    if (navigator.onLine !== false) downloadQuiz(entry).catch(() => {});
    return local;
  }
  return downloadQuiz(entry);
}

// Wait for the worker that is installing, not the previous one controlling an upgrade.
async function checkShell() {
  if (!('serviceWorker' in navigator)) return false;
  const sw = navigator.serviceWorker;
  const workerUrl = new URL('./sw.js?v=10', document.baseURI).href;
  const registration = await sw.register(workerUrl, { updateViaCache:'none' })
    .catch(() => sw.getRegistration());
  const worker = registration?.installing || registration?.waiting || registration?.active;
  if (worker?.scriptURL !== workerUrl) return false;
  return new Promise(resolve => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => finish(false), 45000);
    function finish(ready) {
      clearTimeout(timer);
      worker.removeEventListener('statechange', check);
      channel.port1.close();
      resolve(ready);
    }
    function check() {
      if (worker.state === 'redundant') return finish(false);
      if (worker.state !== 'activated') return;
      worker.removeEventListener('statechange', check);
      channel.port1.onmessage = event => finish(event.data === true);
      worker.postMessage('check-shell', [channel.port2]);
    }
    worker.addEventListener('statechange', check);
    check();
  });
}

let offlineStatus = '';
function showOfflineStatus(state, message) {
  const retry = state === 'failed'
    ? '<button data-action="refresh">إعادة المحاولة</button>' : '';
  const marker = state === 'ready' ? icon('check',17) :
    state === 'saving' ? '<span class="spinner"></span>' : '';
  offlineStatus = `<span class="${state === 'ready' ? 'ok' : ''}">${marker}${message}</span>${retry}`;
  const status = $('#offlineStatus');
  if (status) status.innerHTML = offlineStatus;
}

let offlineRun = 0;
async function prepareOffline() {
  const run = ++offlineRun;
  const files = catalog.subjects.flatMap(s => s.files);
  const stored = entry => validQuiz(cached(FILE_PREFIX + entry.file), entry);
  const missing = files.filter(entry => !stored(entry));
  const catalogText = JSON.stringify(catalog);
  let storageFailed = read(CATALOG_KEY) !== catalogText && !save(CATALOG_KEY, catalogText);
  const shellReady = checkShell().catch(() => false);
  const downloading = missing.length > 0;
  let saved = files.length - missing.length;
  const progress = () => showOfflineStatus('saving', saved === files.length
    ? 'نتأكد من جاهزية التطبيق بدون نت…'
    : `جارٍ الحفظ للاستخدام بدون نت · ${saved} من ${files.length}`);
  progress();

  // Limit parallel requests on mobile. Only missing files are retried on reconnect.
  async function downloadNext() {
    while (run === offlineRun && missing.length && navigator.onLine !== false) {
      const entry = missing.shift();
      try {
        await downloadQuiz(entry);
        if (run !== offlineRun) return;
        if (stored(entry)) saved++;
        else storageFailed = true;
        progress();
      } catch { /* Preserve other files and allow retrying this one. */ }
    }
  }
  await Promise.all(Array.from({length: Math.min(4, missing.length)}, downloadNext));
  const installed = await shellReady;
  if (run !== offlineRun) return;
  if (storageFailed) {
    showOfflineStatus('failed', 'تعذّر الحفظ، تأكّد من مساحة الجهاز والسماح بالتخزين');
  } else if (installed && saved === files.length) {
    showOfflineStatus('ready', 'جاهز بدون نت');
    if (downloading && currentView !== 'home') toast('كل الاختبارات جاهزة بدون نت');
  } else if (navigator.onLine === false) {
    showOfflineStatus('paused', 'نكمل الحفظ تلقائيًا من يرجع النت');
  } else {
    showOfflineStatus('failed', 'ما اكتمل الحفظ بدون نت');
  }
}

function setPage(view, id, markup) {
  observer?.disconnect();
  reactions.dismiss();
  currentView = view;
  currentSubId = id;
  document.body.dataset.view = view;
  $('#refreshBtn').hidden = view !== 'home';
  $('#applauseBtn').hidden = view !== 'exam';
  $('#topProgress').hidden = view !== 'exam';
  app.innerHTML = markup;
  app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  updateTopButton();
}
function meta(sub) {
  return `<span class="meta"><span>${icon('tests', 16)}${sub.files.length} اختبارات</span><i></i><span>${icon('questions',16)}${num(count(sub))} سؤال</span></span>`;
}
function renderDrawer() {
  const expanded = $('#drawerMenu details[open]')?.dataset.subject || currentSubId;
  $('#drawerMenu').innerHTML = catalog.subjects.map(sub => `
    <details class="acc-group" name="subjects" data-subject="${esc(sub.id)}" ${expanded === sub.id ? 'open' : ''}>
      <summary class="acc-trigger">${art(sub)}${esc(sub.name)}${icon('down', 17)}</summary>
      ${sub.files.map((f,i) => `<button class="drawer-sub" data-action="lecture" data-index="${i}"><bdi>${esc(f.title)}</bdi><span>${f.count}</span></button>`).join('')}
      <button class="drawer-sub combined" data-action="combined">${icon('bolt',17)} امتحان شامل <span>${count(sub)}</span></button>
    </details>`).join('');
}
function openMenu() {
  reactions.dismiss();
  renderDrawer();
  drawer.showModal();
  $('#menuBtn').setAttribute('aria-expanded', 'true');
}
function renderHome(query = '') {
  const subs = catalog.subjects;
  const total = subs.reduce((n,s) => n + count(s), 0);
  const files = subs.reduce((n,s) => n + s.files.length, 0);
  setPage('home', null, `
    <section class="hero">
      <div class="hero-art"><img src="./assets/study.svg" width="480" height="300" alt="" fetchpriority="high"></div>
      <div class="hero-content">
        <h1>شنو نراجع <span>اليوم؟<svg viewBox="0 0 140 14" aria-hidden="true"><path fill="currentColor" d="M3 9Q56 -3 134 6Q139 7 135 10Q65 4 5 13Q0 13 3 9Z"/></svg></span></h1>
        <div class="hero-stats">
          <span>${icon('book')}${subs.length} مواد</span><i></i><span>${icon('tests')}${files} اختبار</span><i></i><span>${icon('questions')}${num(total)} سؤال</span>
        </div>
      </div>
      <div class="searchbox">
        ${icon('search',22)}
        <input id="search" type="search" enterkeyhint="search" autocomplete="off" placeholder="ابحث عن مادة أو محاضرة..." aria-label="ابحث عن مادة أو محاضرة">
        <kbd>/</kbd>
        <button class="clear" type="button" aria-label="مسح البحث" data-action="clear" hidden>${icon('close',18)}</button>
      </div>
    </section>
    <div id="offlineStatus" role="status">${offlineStatus}</div>
    <div class="section-head">
      <h2 id="sectionTitle" aria-live="polite">المواد الدراسية</h2>
      <div class="modes" role="group" aria-label="طريقة عرض المواد">
        <button data-action="grid" aria-label="عرض بطاقات" title="بطاقات">${icon('grid',19)}</button>
        <button data-action="list" aria-label="عرض قائمة" title="قائمة">${icon('list',20)}</button>
      </div>
    </div>
    <section id="results" aria-labelledby="sectionTitle"></section>`);
  const search = $('#search');
  search.value = query;
  search.addEventListener('input', renderResults);
  renderResults();
}
function subjectTile(s) {
  return `<button class="subject-tile" data-subject="${esc(s.id)}" data-action="subject">
    <span class="art-area">${art(s)}<span class="glint">${icon('star',16)}</span></span>
    <span class="tile-copy"><strong>${esc(s.name)}</strong>${meta(s)}</span>
    <span class="go">${icon('left',19)}</span>
  </button>`;
}
function normalize(text) {
  return text.toLowerCase().replace(/[أآإ]/g,'ا').replace(/ة/g,'ه').replace(/[ً-ْـ]/g,'')
    .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^a-z0-9ء-ي]+/g,' ').trim();
}
function renderResults() {
  cancelLoad();
  const input = $('#search');
  const term = normalize(input.value);
  $('.clear').hidden = !input.value;
  $('kbd').hidden = !!input.value;
  $('.modes').hidden = !!term;
  for (const b of document.querySelectorAll('.modes button')) {
    b.setAttribute('aria-pressed', b.dataset.action === viewMode);
  }
  const results = $('#results');
  if (!term) {
    $('#sectionTitle').textContent = 'المواد الدراسية';
    results.className = 'subjects-grid ' + viewMode;
    results.innerHTML = catalog.subjects.map(subjectTile).join('');
    return;
  }
  const words = term.split(' ').map(word => word.replace(/^ال(?=...)/, ''));
  const matches = value => {
    const phrase = normalize(value);
    return words.every(word => phrase.includes(word));
  };
  const groups = [];
  for (const s of catalog.subjects) {
    const subjectName = [s.name, ...(subjectInfo[s.id] || [])].join(' ');
    const rows = s.files.map((f,i) => {
      const number = f.title.match(/^(?:Ch \d+ · )?Lec (\d+)/i)?.[1] || '';
      const aliases = synonyms.filter(([pattern]) => pattern.test(f.title)).map(([,text]) => text).join(' ');
      const order = ['', 'الاولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'الثامنة', 'التاسعة', 'العاشرة'][number] || '';
      return matches(`${subjectName} ${f.title} ${aliases} ${number ? 'محاضرة ' + number + ' ' + order : ''}`) ? lectureRow(f,i) : '';
    }).join('');
    if (rows) groups.push(`<div class="result-group" data-subject="${esc(s.id)}">
      <button data-action="subject" class="group-title">${art(s)}${esc(s.name)}${icon('left',18)}</button>${rows}</div>`);
  }
  $('#sectionTitle').textContent = groups.length ? 'نتائج البحث' : 'ما لقينا نتائج';
  results.className = 'search-results';
  results.innerHTML = groups.join('') || `<div class="state">${icon('search',28)}جرّب اسم المادة أو عنوان المحاضرة بالإنجليزي.<button class="secondary" data-action="clear">عرض كل المواد</button></div>`;
}
function lectureRow(f,i) {
  return `<button class="lec-card" data-action="lecture" data-index="${i}">
    <span class="paper">${icon('paper',22)}</span>
    <bdi>${esc(f.title)}</bdi>
    <span class="file-count">${f.count} سؤال</span>${icon('arrow',17)}
  </button>`;
}
function backButton(label) {
  return `<button class="back" data-action="back">${icon('right',18)}${esc(label)}</button>`;
}
function renderSubject(id) {
  const s = subject(id);
  setPage('subject', id, `<div class="subject-page" data-subject="${esc(id)}">
    ${backButton('المواد الدراسية')}
    <section class="subject-header">
      ${art(s)}<div><h1>${esc(s.name)}</h1>${meta(s)}</div>
      <button class="primary" data-action="combined">${icon('bolt')}امتحان شامل</button>
    </section>
    <h2>المحاضرات والاختبارات</h2>
    <div class="lecture-list">${s.files.map(lectureRow).join('')}</div>
  </div>`);
}

function fisherYatesShuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function prepareBalancedQuestions(pool) {
  const shuffledQs = fisherYatesShuffle(pool);
  const targetPositions = [];
  for (let i = 0; i < shuffledQs.length; i++) targetPositions.push(i % 4);
  const randomizedSlots = fisherYatesShuffle(targetPositions);

  return shuffledQs.map((qObj, idx) => {
    const correctText = qObj.correct !== undefined ? qObj.correct : qObj.options[qObj.answer];
    const distractors = fisherYatesShuffle(qObj.options.filter(o => o !== correctText));
    const targetIdx = randomizedSlots[idx];
    const finalOpts = [];
    let d = 0;
    for (let p = 0; p < 4; p++) {
      if (p === targetIdx) finalOpts.push(correctText);
      else finalOpts.push(distractors[d++] || '');
    }
    return {
      id: idx,
      q: qObj.q,
      options: finalOpts,
      correctIndex: targetIdx,
      exp: qObj.explanation || qObj.exp || '',
      figure: qObj.figure,
      lecTag: qObj.lecTag
    };
  });
}

function cancelLoad() {
  loadId++;
  const previous = $('[data-loading]');
  if (previous) {
    previous.removeAttribute('data-loading');
    previous.removeAttribute('aria-busy');
  }
}
async function openExam(button, id, index) {
  if (button.hasAttribute('data-loading')) return;
  cancelLoad();
  const request = loadId;
  const s = subject(id);
  const combined = index === undefined;
  const files = combined ? s.files : [s.files[index]];
  button.setAttribute('data-loading','');
  button.setAttribute('aria-busy','true');
  try {
    const quizzes = await Promise.all(files.map(fetchQuiz));
    if (request !== loadId) return;
    drawer.close();
    const pool = quizzes.flatMap((quiz,i) => quiz.questions.map(q => ({
      ...q, lecTag: files[i].title,
      // Older offline copies of physiology quizzes can still carry diagram IDs.
      figure: id === 'physiology' ? undefined : q.figure
    })));
    const title = combined ? 'امتحان شامل — ' + s.name : quizzes[0].title || files[0].title;
    exam = { id, combined, title, pool };
    if (currentView === 'home') history.pushState({ level: 1, id }, '', '#subject');
    if (currentView !== 'exam') history.pushState({ level: 2 }, '', '#exam');
    startExam();
  } catch {
    if (request !== loadId) return;
    drawer.close();
    toast('تعذّر تحميل الاختبار. تأكد من اتصالك وحاول مرة ثانية.');
  } finally {
    button.removeAttribute('data-loading');
    button.removeAttribute('aria-busy');
  }
}
function startExam() {
  exam.questions = prepareBalancedQuestions(exam.pool);
  exam.answers = new Map();
  exam.correct = 0;
  exam.filter = 'all';
  showExam();
}
function showExam() {
  const s = subject(exam.id);
  const distribution = [0,0,0,0];
  for (const q of exam.questions) distribution[q.correctIndex]++;
  setPage('exam', s.id, `
    <div class="row exam-nav">
      ${backButton(s.name)}
      <button class="secondary reshuffle-btn" data-action="shuffle">${icon('shuffle',17)}إعادة الخلط</button>
    </div>
    <section class="overview">
      <h1 class="exam-title"><bdi>${esc(exam.title)}</bdi></h1>
      <div class="stats-row" role="status">
        <span>الإجابات <b dir="ltr" id="attempted"></b></span>
        <span class="ok">${icon('check',16)}صحيحة <b id="correct"></b></span>
        <span class="bad">${icon('close',16)}خاطئة <b id="wrong"></b></span>
        <span class="score">الدقة <b id="accuracy"></b></span>
      </div>
      <progress id="progress" aria-label="تقدم الاختبار" max="${exam.questions.length}" value="0"></progress>
      <details class="distribution">
        <summary>${icon('chart',16)} توزيع الإجابات الصحيحة ${icon('down',15)}</summary>
        <div dir="ltr">${distribution.map((n,i) => `<span>${letters[i]} · ${n}</span>`).join('')}</div>
      </details>
    </section>
    <div class="filter-row" role="group" aria-label="تصفية الأسئلة">
      <button data-action="filter" data-filter="all">الكل <b></b></button>
      <button data-action="filter" data-filter="unanswered">غير محلول <b></b></button>
      <button data-action="filter" data-filter="wrong">الأخطاء <b></b></button>
    </div>
    <section class="questions-grid" aria-label="الأسئلة"></section>
    <div class="more"><button class="secondary" data-action="more">عرض المزيد ${icon('down',18)}</button></div>
    <div id="empty" class="state" hidden>ماكو أسئلة بهذا التصنيف<button class="secondary" data-action="filter" data-filter="all">عرض كل الأسئلة</button></div>
    <section class="summary-card" hidden>
      <h2 id="summaryTitle"></h2>
      <strong class="summary-score"></strong>
      <p id="summaryText"></p>
      <div class="row">
        <button class="primary" data-filter="wrong" data-action="filter" id="review">مراجعة الأخطاء</button>
        <button class="secondary" data-action="shuffle">${icon('shuffle',18)}إعادة الامتحان</button>
        <button class="secondary" data-action="home">${icon('home',18)}الرئيسية</button>
      </div>
    </section>`);
  updateScore();
  showQuestions();
}
function updateScore() {
  const total = exam.questions.length;
  const answered = exam.answers.size;
  const wrong = answered - exam.correct;
  const accuracy = (answered ? Math.round(exam.correct / answered * 100) : 0) + '%';
  $('#attempted').textContent = answered + ' / ' + total;
  $('#correct').textContent = exam.correct;
  $('#wrong').textContent = wrong;
  $('#accuracy').textContent = accuracy;
  $('#progress').value = answered;
  $('#topProgress div').style.transform = 'scaleX(' + answered / total + ')';
  const counts = { all: total, wrong, unanswered: total - answered };
  for (const b of document.querySelectorAll('.filter-row button')) {
    b.querySelector('b').textContent = counts[b.dataset.filter];
  }
  $('.summary-card').hidden = !answered;
  if (answered) {
    $('#summaryTitle').textContent = answered === total ? 'أكملت الامتحان!' : 'نتيجتك لحد الآن';
    $('.summary-score').textContent = accuracy;
    $('#summaryText').textContent = `${exam.correct} إجابة صحيحة من أصل ${answered} • متبقّي ${total - answered}`;
    $('#review').hidden = !wrong;
  }
}
// Keep calculations such as 100 − 91 = 9 in reading order inside an Arabic explanation.
function explanationText(q) {
  const safe = esc(q.exp);
  if (!/^[pb]-/.test(q.figure)) return safe;
  return safe.replace(/[^\u0600-\u06ff]+/g, part => {
    const formula = part.trim().replace(/\.$/, '');
    if (!/[\dA-Za-zπρ]/.test(formula) || !/[=÷×−+\/√^≈⁻]/.test(formula)) return part;
    return part.replace(formula, () => `<bdi dir="ltr">${formula}</bdi>`);
  });
}
function questionCard(q) {
  const chosen = exam.answers.get(q.id);
  const done = chosen !== undefined;
  const success = chosen === q.correctIndex;
  return `<article class="question" data-q="${q.id}">
    <div class="q-head">
      <span class="q-num">سؤال ${q.id+1}</span>
      ${exam.combined ? `<bdi class="source">${esc(q.lecTag)}</bdi>` : ''}
    </div>
    <h3 class="q-text" dir="auto" id="q${q.id}">${esc(q.q)}</h3>
    ${questionIllustration(q)}
    <div class="opts-grid" role="group" aria-labelledby="q${q.id}" dir="ltr">
      ${q.options.map((option,i) => {
        const mark = !done ? '' : i === q.correctIndex ? 'correct' : i === chosen ? 'wrong' : 'faded';
        return `<button class="opt-btn ${mark}" data-action="answer" data-option="${i}" ${done ? 'disabled' : ''}>
          <span class="opt-letter">${letters[i]}</span>
          <span dir="auto">${esc(option)}</span>
          ${mark === 'correct' ? icon('check',20) : mark === 'wrong' ? icon('close',20) : ''}
        </button>`;
      }).join('')}
    </div>
    ${done ? `<div tabindex="-1" class="explain-box ${success ? 'ok' : 'bad'}" role="status">
      <strong>${success ? 'إجابة صحيحة' : 'إجابة خاطئة، الصحيح'} <bdi>(${letters[q.correctIndex]})</bdi></strong>
      ${q.exp ? `<p dir="auto">${explanationText(q)}</p>` : ''}
    </div>` : ''}
  </article>`;
}

// Keep the first paint small, even for the 446-question combined exam.
function showQuestions() {
  observer?.disconnect();
  reactions.dismiss();
  const { questions, filter, answers } = exam;
  for (const button of document.querySelectorAll('.filter-row button')) {
    button.setAttribute('aria-pressed', button.dataset.filter === filter);
  }
  exam.visible = questions.filter(q => filter === 'all' ||
    (filter === 'unanswered' ? !answers.has(q.id) : answers.has(q.id) && answers.get(q.id) !== q.correctIndex));
  exam.drawn = 0;
  $('.questions-grid').replaceChildren();
  $('#empty').hidden = exam.visible.length !== 0;
  drawBatch();
  if ('IntersectionObserver' in window && exam.drawn < exam.visible.length) {
    const target = $('.more');
    observer = new IntersectionObserver(entries => {
      if (target.isConnected && entries[0].isIntersecting) drawBatch();
    }, { rootMargin: '850px 0px' });
    observer.observe(target);
  }
}
function drawBatch() {
  const batch = exam.visible.slice(exam.drawn, exam.drawn + 12);
  $('.questions-grid').insertAdjacentHTML('beforeend',batch.map(questionCard).join(''));
  exam.drawn += batch.length;
  $('.more').hidden = exam.drawn >= exam.visible.length;
  if ($('.more').hidden) observer?.disconnect();
}
function answer(button) {
  const card = button.closest('[data-q]');
  const byKeyboard = button.matches(':focus-visible');
  const id = Number(card.dataset.q);
  if (exam.answers.has(id)) return;
  const q = exam.questions[id];
  const chosen = Number(button.dataset.option);
  exam.answers.set(id,chosen);
  if (chosen === q.correctIndex) exam.correct++;
  if (exam.filter === 'unanswered') {
    card.remove();
    if (!$('.questions-grid').childElementCount) {
      drawBatch();
      $('#empty').hidden = exam.answers.size < exam.questions.length;
    }
  } else {
    // Replacing only this card preserves the scroll position and other cards.
    card.outerHTML = questionCard(q);
    if (byKeyboard) $('#q' + id).closest('article').querySelector('.explain-box').focus({ preventScroll:true });
  }
  updateScore();
  reactions.show(chosen === q.correctIndex, letters[q.correctIndex]);
}


function navigateHome() {
  cancelLoad();
  if (history.state?.level) history.go(-history.state.level);
  else if (catalog.subjects.length) renderHome();
}
function openSubject(id) {
  cancelLoad();
  if (currentView === 'home') history.pushState({level: 1, id}, '', '#subject');
  renderSubject(id);
}
function updateTopButton() {
  const hidden = window.scrollY < 650;
  if (topButton.hidden !== hidden) topButton.hidden = hidden;
}
history.replaceState({level:0},'', '#home');
window.addEventListener('popstate', e => {
  cancelLoad();
  drawer.close();
  confirmReset.close();
  figureDialog.close();
  if (e.state?.level === 2 && exam && subject(exam.id)) showExam();
  else if (e.state?.level === 1 && subject(currentSubId || e.state.id)) {
    const id = currentSubId || e.state.id;
    // Keep forward navigation consistent if the drawer switched to a different subject.
    if (id !== e.state.id) history.replaceState({ level:1, id }, '', '#subject');
    renderSubject(id);
  }
  else renderHome();
});
window.addEventListener('scroll',updateTopButton,{passive:true});
drawer.addEventListener('close', () => $('#menuBtn').setAttribute('aria-expanded','false'));
drawer.addEventListener('cancel', cancelLoad);
drawer.addEventListener('click', event => {
  if (event.target === drawer && event.clientX < drawer.getBoundingClientRect().left) {
    cancelLoad();
    drawer.close();
  }
});
document.addEventListener('keydown', e => {
  if (drawer.open || confirmReset.open || currentView !== 'home' || !$('#search')) return;
  if (e.key === '/' && document.activeElement !== $('#search') && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    $('#search').focus();
  }
});
document.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button || button.disabled) return;
  const action = button.dataset.action;
  const id = button.closest('[data-subject]')?.dataset.subject;
  switch (action) {
    case 'menu': cancelLoad(); openMenu(); break;
    case 'close': cancelLoad(); drawer.close(); break;
    case 'home': drawer.close(); navigateHome(); break;
    case 'back': cancelLoad(); history.back(); break;
    case 'refresh': syncCatalog(true); break;
    case 'applause': reactions.toggle(); break;
    case 'dismiss': reactions.dismiss(); break;
    case 'theme':
      theme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
      save(THEME_KEY, document.documentElement.dataset.theme);
      break;
    case 'grid':
    case 'list':
      viewMode = action;
      save(VIEW_KEY,action);
      renderResults();
      break;
    case 'clear':
      $('#search').value = '';
      renderResults();
      $('#search').focus();
      break;
    case 'subject': openSubject(id); break;
    case 'lecture': openExam(button,id,Number(button.dataset.index)); break;
    case 'combined': openExam(button,id); break;
    case 'shuffle':
      reactions.dismiss();
      if (exam.answers.size) confirmReset.showModal();
      else { startExam(); toast('تم خلط الأسئلة والخيارات'); }
      break;
    case 'cancel': confirmReset.close(); break;
    case 'reset': confirmReset.close(); startExam(); toast('تم خلط الأسئلة والخيارات'); break;
    case 'filter':
      exam.filter = button.dataset.filter;
      showQuestions();
      window.scrollTo(0,0);
      break;
    case 'more': drawBatch(); break;
    case 'figure': reactions.dismiss(); enlargeFigure(button); break;
    case 'answer': answer(button); break;
    case 'top': window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'}); break;
  }
});

for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML = icon(el.dataset.icon);
reactions.init();
theme(document.documentElement.dataset.theme);
const saved = cached(CATALOG_KEY);
if (saved?.subjects?.length && saved.subjects.every(s => Array.isArray(s.files))) {
  catalog = saved;
  renderDrawer();
  renderHome();
}
syncCatalog();
window.addEventListener('online', () => syncCatalog());
