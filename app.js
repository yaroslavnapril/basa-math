const SUPABASE_URL = 'https://clvqgpnuurdlnrxgnhca.supabase.co';
const SUPABASE_KEY = 'sb_publishable_YA163G3KP_IrqxkET1pj8Q_bXGiSgon';

const LOCK_TIMEOUT_MS = 10 * 60 * 1000;

const ICONS = {
  photo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
  doc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  text: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="16" y2="12"/><line x1="4" y1="18" x2="12" y2="18"/></svg>`,
  share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  grip: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="8" x2="20" y2="8"/><line x1="4" y1="16" x2="20" y2="16"/></svg>`,
  folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  bag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`
};

const EXAM_TOPICS = {
  ege_base: {
    1: "Простейшие текстовые задачи", 2: "Размеры и единицы измерения", 3: "Чтение графиков и диаграмм",
    4: "Преобразования выражений", 5: "Начала теории вероятностей", 6: "Выбор оптимального варианта",
    7: "Анализ графиков и диаграмм", 8: "Анализ утверждений", 9: "Задачи на квадратной решётке",
    10: "Прикладная геометрия", 11: "Прикладная стереометрия", 12: "Планиметрия",
    13: "Задачи по стереометрии", 14: "Вычисления и преобразования", 15: "Простейшие текстовые задачи",
    16: "Вычисления и преобразования", 17: "Простейшие уравнения", 18: "Неравенства и числовая прямая",
    19: "Числа и их свойства", 20: "Текстовые задачи", 21: "Задачи на смекалку"
  },
  ege: {
    1: "Планиметрия (1 ч.)", 2: "Векторы", 3: "Стереометрия (1 ч.)", 4: "Начала теории вероятностей",
    5: "Вероятности сложных событий", 6: "Простейшие уравнения", 7: "Вычисления и преобразования",
    8: "Производная и первообразная", 9: "Задачи с прикладным содержанием", 10: "Текстовые задачи",
    11: "Графики функций", 12: "Исследование функций", 13: "Уравнения (2 ч.)",
    14: "Стереометрия (2 ч.)", 15: "Неравенства (2 ч.)", 16: "Экономическая задача",
    17: "Планиметрия (2 ч.)", 18: "Задача с параметром", 19: "Числа и их свойства"
  },
  oge: {
    1: "Практико-ориентированные (1)", 2: "Практико-ориентированные (2)", 3: "Практико-ориентированные (3)",
    4: "Практико-ориентированные (4)", 5: "Практико-ориентированные (5)", 6: "Числа и вычисления",
    7: "Числовые неравенства", 8: "Алгебраические выражения", 9: "Уравнения и системы",
    10: "Вероятность и статистика", 11: "Графики функций", 12: "Расчёты по формулам",
    13: "Неравенства и системы", 14: "Прогрессии", 15: "Треугольники",
    16: "Окружность и круг", 17: "Четырёхугольники", 18: "Фигуры на квадратной решётке",
    19: "Анализ геометрических высказываний", 20: "Уравнения и неравенства (2 ч.)",
    21: "Текстовые задачи (2 ч.)", 22: "Функции и их свойства (2 ч.)",
    23: "Геометрия на вычисление (2 ч.)", 24: "Геометрия на доказательство (2 ч.)",
    25: "Геометрия повышенной сложности (2 ч.)"
  }
};

const DEFAULT_FOLDERS = [
  { id: 'ege_base', title: 'ЕГЭ база', subtitle: 'Задания №1–21 по кодификатору', primary: true, hasNumbers: true },
  { id: 'ege', title: 'ЕГЭ профиль', subtitle: 'Задания №1–19 по кодификатору', primary: false, hasNumbers: true },
  { id: 'oge', title: 'ОГЭ', subtitle: 'Задания №1–25 по кодификатору', primary: false, hasNumbers: true },
  { id: 'other', title: 'Школьная программа и олимпиады', subtitle: 'Алгебра, геометрия, ДВИ', primary: false, hasNumbers: false }
];

let folders = DEFAULT_FOLDERS.map(f => ({ ...f }));
let customTaskOrder = [];
let selectedIds = [];
let customFileNames = {};

let authMode = 'login';
let keepUnlocked10Min = localStorage.getItem('sb_keep_10m') !== 'false';
let sessionData = null;
try { sessionData = JSON.parse(localStorage.getItem('sb_session') || 'null'); } catch (e) {}
let tasks = [];

let activeTab = localStorage.getItem('tutor_active_tab') || 'list';
let currentViewContext = { type: 'home', folderId: null, num: null };
try {
  const savedCtx = JSON.parse(localStorage.getItem('tutor_view_ctx') || 'null');
  if (savedCtx && savedCtx.type) currentViewContext = savedCtx;
} catch (e) {}

let isReorderMode = false;
let reorderDraftList = [];

let selectedTaskItems = [];
let solutionFileObj = null;
let editSolutionFileObj = null;
let showAnswersInSheet = false;
let editingAnswerTaskId = null;

let activeActionFolderId = null;
let renameTarget = null;

function saveNavState() {
  localStorage.setItem('tutor_active_tab', activeTab);
  localStorage.setItem('tutor_view_ctx', JSON.stringify(currentViewContext));
}

function recordUserActivity() {
  if (sessionData && sessionData.access_token) {
    localStorage.setItem('tutor_last_active', String(Date.now()));
  }
}

function isSessionExpiredByInactivity() {
  if (!keepUnlocked10Min) return true;
  const last = Number(localStorage.getItem('tutor_last_active') || '0');
  if (!last) return true;
  return (Date.now() - last) > LOCK_TIMEOUT_MS;
}

function showAuthScreenLocked() {
  document.getElementById('appShell').style.display = 'none';
  document.getElementById('authScreen').style.display = 'flex';
  document.getElementById('authEmail').value = '';
  document.getElementById('authPassword').value = '';
}

function isImageUrl(url) {
  return /\.(jpg|jpeg|png|webp|gif|bmp|heic)(\?|$)/i.test(url || '');
}

function getFileNameFromUrl(url) {
  if (!url) return 'Файл';
  try {
    const clean = url.split('?')[0];
    let raw = decodeURIComponent(clean.substring(clean.lastIndexOf('/') + 1));
    raw = raw.replace(/^(task_|sol_)?\d+(_\d+)?_?/, '');
    raw = raw.replace(/(\.[a-z0-9]{2,5})\1$/i, '$1');
    return raw || 'Файл задания';
  } catch (e) {
    return 'Файл задания';
  }
}

function getDisplayFileName(task) {
  if (customFileNames && customFileNames[task.id]) return customFileNames[task.id];
  return getFileNameFromUrl(task.image_url);
}

async function refreshSessionToken() {
  if (!sessionData?.refresh_token) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
      method: 'POST',
      headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: sessionData.refresh_token })
    });
    if (!res.ok) return false;
    const newSession = await res.json();
    if (newSession && newSession.access_token) {
      sessionData = newSession;
      localStorage.setItem('sb_session', JSON.stringify(newSession));
      return true;
    }
  } catch (e) {}
  return false;
}

async function sbFetch(path, options = {}, isRetry = false) {
  const headers = {
    'apikey': SUPABASE_KEY,
    'Authorization': `Bearer ${sessionData?.access_token || SUPABASE_KEY}`,
    ...(options.headers || {})
  };
  const res = await fetch(`${SUPABASE_URL}${path}`, { ...options, headers });

  if (res.status === 401 && !isRetry && sessionData?.refresh_token) {
    const refreshed = await refreshSessionToken();
    if (refreshed) return sbFetch(path, options, true);
  }

  const text = await res.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch (e) {}
  if (!res.ok) throw new Error(json?.msg || json?.error_description || json?.message || `Ошибка ${res.status}`);
  return json;
}

async function syncProfileStateToCloud() {
  if (!sessionData?.access_token) return;
  localStorage.setItem('tutor_folders', JSON.stringify(folders));
  localStorage.setItem('tutor_task_order', JSON.stringify(customTaskOrder));
  localStorage.setItem('ege_sheet', JSON.stringify(selectedIds));
  localStorage.setItem('tutor_file_names', JSON.stringify(customFileNames));

  try {
    const updatedUser = await sbFetch('/auth/v1/user', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        data: {
          ...(sessionData.user?.user_metadata || {}),
          tutor_folders: folders,
          tutor_task_order: customTaskOrder,
          ege_sheet: selectedIds,
          tutor_file_names: customFileNames
        }
      })
    });
    if (updatedUser && updatedUser.id) {
      sessionData.user = updatedUser;
      localStorage.setItem('sb_session', JSON.stringify(sessionData));
    }
  } catch (e) {}
}

async function pullLatestProfileFromCloud() {
  if (!sessionData?.access_token) return;
  try {
    const freshUser = await sbFetch('/auth/v1/user');
    if (freshUser && freshUser.id) {
      sessionData.user = freshUser;
      localStorage.setItem('sb_session', JSON.stringify(sessionData));
      applyCloudMetadata(freshUser.user_metadata);
    }
  } catch (e) {
    applyCloudMetadata(sessionData?.user?.user_metadata);
  }
}

function applyCloudMetadata(meta) {
  if (meta && Array.isArray(meta.tutor_folders) && meta.tutor_folders.length > 0) {
    folders = meta.tutor_folders;
    localStorage.setItem('tutor_folders', JSON.stringify(folders));
  } else {
    try {
      const localF = JSON.parse(localStorage.getItem('tutor_folders') || 'null');
      if (Array.isArray(localF) && localF.length > 0) folders = localF;
    } catch (e) {}
  }

  if (meta && Array.isArray(meta.tutor_task_order)) {
    customTaskOrder = meta.tutor_task_order;
    localStorage.setItem('tutor_task_order', JSON.stringify(customTaskOrder));
  } else {
    try {
      const localOrd = JSON.parse(localStorage.getItem('tutor_task_order') || '[]');
      if (Array.isArray(localOrd)) customTaskOrder = localOrd;
    } catch (e) {}
  }

  if (meta && Array.isArray(meta.ege_sheet)) {
    selectedIds = meta.ege_sheet;
    localStorage.setItem('ege_sheet', JSON.stringify(selectedIds));
  } else {
    try {
      const localSh = JSON.parse(localStorage.getItem('ege_sheet') || '[]');
      if (Array.isArray(localSh)) selectedIds = localSh;
    } catch (e) {}
  }

  if (meta && meta.tutor_file_names && typeof meta.tutor_file_names === 'object') {
    customFileNames = meta.tutor_file_names;
    localStorage.setItem('tutor_file_names', JSON.stringify(customFileNames));
  } else {
    try {
      const localFn = JSON.parse(localStorage.getItem('tutor_file_names') || '{}');
      if (localFn && typeof localFn === 'object') customFileNames = localFn;
    } catch (e) {}
  }
}

function sortTasksByCustomOrder(list) {
  if (!customTaskOrder || customTaskOrder.length === 0) return list;
  const rankMap = new Map();
  customTaskOrder.forEach((id, idx) => rankMap.set(id, idx));

  return [...list].sort((a, b) => {
    const hasA = rankMap.has(a.id);
    const hasB = rankMap.has(b.id);
    if (hasA && hasB) return rankMap.get(a.id) - rankMap.get(b.id);
    if (hasA) return -1;
    if (hasB) return 1;
    return 0;
  });
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.display = 'block';
  setTimeout(() => { t.style.display = 'none'; }, 3000);
}

function parseSolutionData(rawNote) {
  let text = rawNote || '';
  let fileUrl = '';
  const marker = '\n[Файл решения]: ';
  if (text.includes(marker)) {
    const parts = text.split(marker);
    text = parts[0].trim();
    fileUrl = parts[1].trim();
  } else if (text.startsWith('[Файл решения]: ')) {
    fileUrl = text.replace('[Файл решения]: ', '').trim();
    text = '';
  }
  return { text, fileUrl };
}

function openSingleTaskPage(taskId) {
  const t = tasks.find(x => x.id === taskId);
  if (!t) return;
  showLevel('level-single-task');
  document.getElementById('singleTaskTitle').textContent = t.topic || (t.exam_number ? `Задание №${t.exam_number}` : 'Задание');
  const container = document.getElementById('singleTaskContainer');
  container.innerHTML = '';
  container.appendChild(buildTaskCardElement(t));
}

function openSolutionModal(taskId) {
  const t = tasks.find(x => x.id === taskId);
  if (!t) return;
  const { text, fileUrl } = parseSolutionData(t.note);
  const modal = document.getElementById('solutionViewModal');
  const body = document.getElementById('solModalBody');
  document.getElementById('solModalTitle').textContent = t.exam_number ? `Решение задания №${t.exam_number}` : 'Решение задания';

  let html = '';
  if (fileUrl) {
    if (isImageUrl(fileUrl)) {
      html += `<div class="card-img-wrap" style="margin-bottom:12px;"><img src="${escapeHtml(fileUrl)}" alt="Решение" /></div>`;
    } else {
      html += `<a href="${escapeHtml(fileUrl)}" target="_blank" class="btn btn-primary" style="width:100%; margin-bottom:12px; text-decoration:none;">${ICONS.doc}<span>Открыть файл решения</span></a>`;
    }
  }
  if (text) {
    html += `<div style="background:rgba(255,255,255,0.06); padding:12px 14px; border-radius:12px; font-size:14px; line-height:1.5; margin-bottom:12px; white-space:pre-wrap; word-break:break-word;">${escapeHtml(text)}</div>`;
  }
  if (t.answer) {
    html += `<div class="card-answer" style="margin-bottom:0;"><span>Ответ:</span><strong>${escapeHtml(t.answer)}</strong></div>`;
  }
  if (!html) {
    html = `<div style="color:var(--text-muted); font-size:14px; text-align:center; padding:20px 0;">Решение пока не добавлено.</div>`;
  }

  body.innerHTML = html;
  modal.classList.add('open');
}

function openEditAnswerModal(taskId) {
  const t = tasks.find(x => x.id === taskId);
  if (!t) return;
  editingAnswerTaskId = taskId;
  editSolutionFileObj = null;
  document.getElementById('editSolutionFileInput').value = '';

  const { text, fileUrl } = parseSolutionData(t.note);
  document.getElementById('editAnsModalTitle').textContent = (t.answer || text || fileUrl) ? 'Ответ и решение' : 'Добавить ответ';
  document.getElementById('editAnswerInput').value = t.answer || '';
  document.getElementById('editNoteInput').value = text || '';

  const attachBtn = document.getElementById('btnEditAttachSolution');
  const attachLabel = document.getElementById('editSolutionAttachLabel');
  if (fileUrl) {
    attachBtn.classList.add('attached');
    attachLabel.textContent = 'Файл решения прикреплён (нажмите, чтобы заменить)';
  } else {
    attachBtn.classList.remove('attached');
    attachLabel.textContent = 'Прикрепить фото или файл решения';
  }

  document.getElementById('editAnswerModal').classList.add('open');
}

function handleEditSolutionFileSelect(event) {
  const file = event.target.files[0];
  if (!file) return;
  editSolutionFileObj = file;
  const btn = document.getElementById('btnEditAttachSolution');
  btn.classList.add('attached');
  document.getElementById('editSolutionAttachLabel').textContent = `Выбран: ${file.name}`;
}

async function saveEditedAnswer() {
  if (!editingAnswerTaskId) return;
  const t = tasks.find(x => x.id === editingAnswerTaskId);
  if (!t) return;

  const newAnswer = document.getElementById('editAnswerInput').value.trim();
  const newNoteText = document.getElementById('editNoteInput').value.trim();
  let { fileUrl } = parseSolutionData(t.note);

  const btn = document.getElementById('btnSaveEditedAns');
  btn.disabled = true;
  btn.textContent = 'Сохранение...';

  try {
    const uid = sessionData.user.id;

    if (editSolutionFileObj) {
      const ext = (editSolutionFileObj.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '');
      const solName = `${uid}/sol_${Date.now()}.${ext || 'bin'}`;
      let uploadBody = editSolutionFileObj;
      let contentType = editSolutionFileObj.type || 'application/octet-stream';

      if (editSolutionFileObj.type && editSolutionFileObj.type.startsWith('image/')) {
        const compressed = await compressImageFile(editSolutionFileObj);
        uploadBody = compressed.blob;
        contentType = 'image/jpeg';
      }

      const solRes = await fetch(`${SUPABASE_URL}/storage/v1/object/task-images/${solName}`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': `Bearer ${sessionData.access_token}`,
          'Content-Type': contentType
        },
        body: uploadBody
      });
      if (!solRes.ok) throw new Error('Ошибка загрузки файла решения');
      fileUrl = `${SUPABASE_URL}/storage/v1/object/public/task-images/${solName}`;
    }

    let combinedNote = newNoteText;
    if (fileUrl) {
      combinedNote = combinedNote ? `${combinedNote}\n[Файл решения]: ${fileUrl}` : `[Файл решения]: ${fileUrl}`;
    }

    await sbFetch(`/rest/v1/tasks?id=eq.${editingAnswerTaskId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
      body: JSON.stringify({ answer: newAnswer, note: combinedNote })
    });

    t.answer = newAnswer;
    t.note = combinedNote;
    document.getElementById('editAnswerModal').classList.remove('open');
    const savedTaskId = editingAnswerTaskId;
    editingAnswerTaskId = null;
    editSolutionFileObj = null;

    if (document.getElementById('level-single-task').style.display === 'block') {
      openSingleTaskPage(savedTaskId);
    } else {
      rerenderCurrentView();
    }
    showToast('Ответ сохранён!');
  } catch (e) {
    showToast('Ошибка: ' + e.message);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Сохранить';
  }
}

function openRenameDraftFileModal(index) {
  const item = selectedTaskItems[index];
  if (!item) return;
  renameTarget = { mode: 'draft', index };
  document.getElementById('renameFileInput').value = item.displayName || item.name;
  document.getElementById('renameFileModal').classList.add('open');
  setTimeout(() => document.getElementById('renameFileInput').focus(), 80);
}

function openRenameSavedFileModal(taskId) {
  const t = tasks.find(x => x.id === taskId);
  if (!t) return;
  renameTarget = { mode: 'saved', taskId };
  document.getElementById('renameFileInput').value = getDisplayFileName(t);
  document.getElementById('renameFileModal').classList.add('open');
  setTimeout(() => document.getElementById('renameFileInput').focus(), 80);
}

async function saveRenamedFile() {
  if (!renameTarget) return;
  const newName = document.getElementById('renameFileInput').value.trim();
  if (!newName) {
    showToast('Введите название файла');
    return;
  }

  if (renameTarget.mode === 'draft') {
    const item = selectedTaskItems[renameTarget.index];
    if (item) {
      item.displayName = newName;
      renderMultiPreview();
    }
    document.getElementById('renameFileModal').classList.remove('open');
    renameTarget = null;
    showToast('Название файла изменено');
  } else if (renameTarget.mode === 'saved') {
    customFileNames[renameTarget.taskId] = newName;
    document.getElementById('renameFileModal').classList.remove('open');
    renameTarget = null;
    rerenderCurrentView();
    await syncProfileStateToCloud();
    showToast('Название файла сохранено');
  }
}

function openFolderActionSheet(folder) {
  if (window.getSelection) {
    window.getSelection().removeAllRanges();
  }
  activeActionFolderId = folder.id;
  document.getElementById('actionSheetFolderName').textContent = folder.title;
  document.getElementById('folderActionSheet').classList.add('open');
}

function openRenameFolderModal(folderId) {
  const folder = folders.find(f => f.id === folderId);
  if (!folder) return;
  activeActionFolderId = folderId;
  document.getElementById('renameFolderTitleInput').value = folder.title;
  document.getElementById('renameFolderSubInput').value = folder.subtitle || '';
  document.getElementById('renameFolderModal').classList.add('open');
  setTimeout(() => document.getElementById('renameFolderTitleInput').focus(), 80);
}

async function saveRenamedFolder() {
  const folder = folders.find(f => f.id === activeActionFolderId);
  if (!folder) return;
  const newTitle = document.getElementById('renameFolderTitleInput').value.trim();
  const newSub = document.getElementById('renameFolderSubInput').value.trim();
  if (!newTitle) {
    showToast('Введите название папки');
    return;
  }
  folder.title = newTitle;
  if (newSub) folder.subtitle = newSub;
  document.getElementById('renameFolderModal').classList.remove('open');
  await saveFoldersState();
  showToast('Название папки обновлено');
}

async function saveFoldersState() {
  renderFolders();
  populateFolderSelect();
  await syncProfileStateToCloud();
}

function switchAuthMode(mode) {
  authMode = mode;
  const passInput = document.getElementById('authPassword');
  if (mode === 'signup') {
    document.getElementById('authHeading').textContent = 'Регистрация';
    document.getElementById('nameFieldWrap').style.display = 'block';
    document.getElementById('authSubmitBtn').textContent = 'Создать профиль';
    passInput.setAttribute('autocomplete', 'new-password');
    document.getElementById('authSwitchRow').innerHTML = 'Уже есть аккаунт? <span id="authSwitchLink">Войти в кабинет</span>';
  } else {
    document.getElementById('authHeading').textContent = 'Вход';
    document.getElementById('nameFieldWrap').style.display = 'none';
    document.getElementById('authSubmitBtn').textContent = 'Войти в кабинет';
    passInput.setAttribute('autocomplete', 'current-password');
    document.getElementById('authSwitchRow').innerHTML = 'Ещё нет аккаунта? <span id="authSwitchLink">Создать профиль</span>';
  }
  document.getElementById('authSwitchLink').onclick = () => switchAuthMode(authMode === 'login' ? 'signup' : 'login');
}

async function submitAuth(e) {
  if (e) e.preventDefault();
  const email = document.getElementById('authEmail').value.trim();
  const password = document.getElementById('authPassword').value.trim();
  const name = document.getElementById('authName').value.trim() || 'Репетитор';

  if (!email || password.length < 6) {
    showToast('Введите email и пароль от 6 символов');
    return;
  }

  const btn = document.getElementById('authSubmitBtn');
  btn.disabled = true;
  btn.textContent = 'Подождите...';

  try {
    let data;
    if (authMode === 'signup') {
      data = await sbFetch('/auth/v1/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, data: { name } })
      });
    } else {
      data = await sbFetch('/auth/v1/token?grant_type=password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
    }
    if (!data || !data.access_token) {
      showToast('Отключите Confirm Email в Supabase -> Auth -> Email');
      return;
    }

    sessionData = data;
    localStorage.setItem('sb_session', JSON.stringify(data));
    localStorage.removeItem('sb_saved_creds');
    recordUserActivity();

    await onUserLoggedIn(data);
  } catch (err) {
    showToast(err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = authMode === 'signup' ? 'Создать профиль' : 'Войти в кабинет';
  }
}

async function onUserLoggedIn() {
  document.getElementById('authScreen').style.display = 'none';
  document.getElementById('appShell').style.display = 'block';
  recordUserActivity();

  await pullLatestProfileFromCloud();

  document.getElementById('profileName').textContent = sessionData.user.user_metadata?.name || 'Репетитор';
  document.getElementById('profileEmail').textContent = sessionData.user.email;
  updateSheetBadge();
  populateFolderSelect();

  try {
    const data = await sbFetch(`/rest/v1/tasks?owner_id=eq.${sessionData.user.id}&order=created_at.desc`);
    tasks = data || [];
  } catch (e) {}

  restoreLastView();
}

function restoreLastView() {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const targetView = document.getElementById('view-' + activeTab) || document.getElementById('view-list');
  targetView.classList.add('active');

  document.querySelectorAll('.liquid-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === activeTab);
  });

  if (activeTab === 'list') {
    const f = folders.find(x => x.id === currentViewContext.folderId);
    if (currentViewContext.type === 'exam-list' && f) openExamNumbers(f);
    else if (currentViewContext.type === 'exam-tasks' && f && currentViewContext.num) openExamNumberTasks(f, currentViewContext.num);
    else if (currentViewContext.type === 'folder-tasks' && f) openFolderTasks(f);
    else goHome();
  } else if (activeTab === 'market') {
    loadMarket();
  } else if (activeTab === 'sheet') {
    renderSheet();
  } else if (activeTab === 'profile') {
    document.getElementById('profileTaskCount').textContent = tasks.length;
  }
}

function switchTab(tabId) {
  isReorderMode = false;
  activeTab = tabId;
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + tabId).classList.add('active');
  document.querySelectorAll('.liquid-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tabId);
  });

  if (tabId === 'list') {
    document.getElementById('searchInput').value = '';
    document.getElementById('globalSearchResults').style.display = 'none';
    document.getElementById('foldersContainer').style.display = 'block';
    goHome();
  } else {
    saveNavState();
  }
  if (tabId === 'market') loadMarket();
  if (tabId === 'sheet') renderSheet();
  if (tabId === 'profile') document.getElementById('profileTaskCount').textContent = tasks.length;
}

async function loadUserTasks(showFeedback = false) {
  try {
    const data = await sbFetch(`/rest/v1/tasks?owner_id=eq.${sessionData.user.id}&order=created_at.desc`);
    tasks = data || [];
    if (!isReorderMode) rerenderCurrentView();
    if (showFeedback) showToast('Синхронизировано с облаком');
  } catch (e) {}
}

function renderFolders() {
  const container = document.getElementById('foldersContainer');
  container.innerHTML = '';

  folders.forEach(folder => {
    const count = tasks.filter(t => t.category === folder.id).length;
    const wrapper = document.createElement('div');
    wrapper.className = 'swipe-wrapper';

    wrapper.innerHTML = `
      <div class="swipe-delete-bg">
        <button type="button" class="swipe-trash-btn" title="Удалить папку">${ICONS.trash}</button>
      </div>
      <div class="category-card ${folder.primary ? 'primary-cat' : ''}">
        <div class="cat-info">
          <h3>${escapeHtml(folder.title)}</h3>
          <p>${escapeHtml(folder.subtitle)}</p>
        </div>
        <div class="cat-right">
          <span class="cat-count">${count}</span>
          <span>›</span>
        </div>
      </div>
    `;

    const card = wrapper.querySelector('.category-card');
    const trashBtn = wrapper.querySelector('.swipe-trash-btn');

    let startX = 0, startY = 0, currentX = 0, isSwiped = false;
    let isHorizontalSwipe = null;
    let holdTimer = null;
    let longPressTriggered = false;

    const cancelHold = () => {
      if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
      card.classList.remove('holding');
    };

    card.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      isHorizontalSwipe = null;
      longPressTriggered = false;
      card.style.transition = 'none';
      card.classList.add('holding');

      holdTimer = setTimeout(() => {
        longPressTriggered = true;
        card.classList.remove('holding');
        if (window.getSelection) window.getSelection().removeAllRanges();
        if (navigator.vibrate) navigator.vibrate(25);
        openFolderActionSheet(folder);
      }, 520);
    }, { passive: true });

    card.addEventListener('touchmove', (e) => {
      const diffX = e.touches[0].clientX - startX;
      const diffY = e.touches[0].clientY - startY;

      if (Math.abs(diffX) > 10 || Math.abs(diffY) > 10) {
        cancelHold();
      }

      if (isHorizontalSwipe === null && (Math.abs(diffX) > 14 || Math.abs(diffY) > 14)) {
        isHorizontalSwipe = Math.abs(diffX) > Math.abs(diffY) * 1.3;
      }

      if (isHorizontalSwipe) {
        if (diffX > 28) {
          wrapper.classList.add('is-swiping');
          currentX = Math.min(diffX - 20, 82);
          card.style.transform = `translateX(${currentX}px)`;
        } else if (isSwiped && diffX < 0) {
          currentX = Math.max(0, 76 + diffX);
          card.style.transform = `translateX(${currentX}px)`;
        }
      }
    }, { passive: true });

    card.addEventListener('touchend', () => {
      cancelHold();
      card.style.transition = 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)';
      if (currentX > 56) {
        card.style.transform = 'translateX(76px)';
        isSwiped = true;
      } else {
        card.style.transform = 'translateX(0px)';
        isSwiped = false;
        wrapper.classList.remove('is-swiping');
      }
      currentX = 0;
      isHorizontalSwipe = null;
    });

    card.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      if (window.getSelection) window.getSelection().removeAllRanges();
      openFolderActionSheet(folder);
    });

    card.addEventListener('click', (e) => {
      if (longPressTriggered) {
        longPressTriggered = false;
        e.preventDefault();
        return;
      }
      if (isSwiped) {
        card.style.transform = 'translateX(0px)';
        isSwiped = false;
        wrapper.classList.remove('is-swiping');
        return;
      }
      if (folder.hasNumbers && EXAM_TOPICS[folder.id]) openExamNumbers(folder);
      else openFolderTasks(folder);
    });

    trashBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      if (confirm(`Удалить папку «${folder.title}»?`)) {
        folders = folders.filter(f => f.id !== folder.id);
        await saveFoldersState();
        showToast('Папка удалена');
      } else {
        card.style.transform = 'translateX(0px)';
        isSwiped = false;
        wrapper.classList.remove('is-swiping');
      }
    });

    container.appendChild(wrapper);
  });
}

function showLevel(levelId) {
  ['level-home', 'level-exam-numbers', 'level-tasks', 'level-single-task'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.style.display = (id === levelId) ? 'block' : 'none';
      el.style.transform = '';
      el.style.opacity = '';
      el.style.transition = '';
    }
  });
}

function goHome() {
  isReorderMode = false;
  currentViewContext = { type: 'home', folderId: null, num: null };
  saveNavState();
  showLevel('level-home');
  renderFolders();
}

function openExamNumbers(folder) {
  isReorderMode = false;
  currentViewContext = { type: 'exam-list', folderId: folder.id, num: null };
  saveNavState();
  showLevel('level-exam-numbers');
  document.getElementById('examNumbersTitle').textContent = folder.title;

  const topicsMap = EXAM_TOPICS[folder.id];
  const listEl = document.getElementById('examNumbersList');
  listEl.innerHTML = '';

  Object.keys(topicsMap).forEach(numKey => {
    const num = Number(numKey);
    const count = tasks.filter(t => t.category === folder.id && Number(t.exam_number) === num).length;
    const row = document.createElement('div');
    row.className = 'ege-row';
    row.onclick = () => openExamNumberTasks(folder, num);
    row.innerHTML = `<div class="ege-row-left"><div class="ege-num-badge">№${num}</div><div class="ege-row-title">${topicsMap[num]}</div></div><div class="cat-right"><span class="cat-count">${count}</span><span>›</span></div>`;
    listEl.appendChild(row);
  });
}

function getCurrentContextTasks() {
  if (currentViewContext.type === 'exam-tasks') {
    return sortTasksByCustomOrder(
      tasks.filter(t => t.category === currentViewContext.folderId && Number(t.exam_number) === currentViewContext.num)
    );
  }
  if (currentViewContext.type === 'folder-tasks') {
    return sortTasksByCustomOrder(
      tasks.filter(t => t.category === currentViewContext.folderId)
    );
  }
  return [];
}

function updateReorderHeaderButton(taskCount) {
  const btn = document.getElementById('btnToggleReorder');
  const label = document.getElementById('reorderBtnLabel');
  if (taskCount < 2) {
    btn.style.display = 'none';
    return;
  }
  btn.style.display = 'inline-flex';
  if (isReorderMode) {
    btn.classList.add('saving-mode');
    label.textContent = 'Сохранить';
  } else {
    btn.classList.remove('saving-mode');
    label.textContent = 'Изменить порядок';
  }
}

function openExamNumberTasks(folder, num) {
  isReorderMode = false;
  currentViewContext = { type: 'exam-tasks', folderId: folder.id, num };
  saveNavState();
  showLevel('level-tasks');
  document.getElementById('tasksLevelTitle').textContent = `№${num} — ${EXAM_TOPICS[folder.id][num]}`;
  const list = getCurrentContextTasks();
  updateReorderHeaderButton(list.length);
  renderTaskCards(list, document.getElementById('tasksContainer'));
}

function openFolderTasks(folder) {
  isReorderMode = false;
  currentViewContext = { type: 'folder-tasks', folderId: folder.id, num: null };
  saveNavState();
  showLevel('level-tasks');
  document.getElementById('tasksLevelTitle').textContent = folder.title;
  const list = getCurrentContextTasks();
  updateReorderHeaderButton(list.length);
  renderTaskCards(list, document.getElementById('tasksContainer'));
}

function handleGlobalSearch() {
  const query = document.getElementById('searchInput').value.toLowerCase().trim();
  const resBox = document.getElementById('globalSearchResults');
  const catBox = document.getElementById('foldersContainer');
  if (!query) { resBox.style.display = 'none'; catBox.style.display = 'block'; return; }
  catBox.style.display = 'none'; resBox.style.display = 'block';
  const filtered = sortTasksByCustomOrder(
    tasks.filter(t =>
      (t.topic && t.topic.toLowerCase().includes(query)) ||
      (t.note && t.note.toLowerCase().includes(query)) ||
      (t.answer && t.answer.toLowerCase().includes(query)) ||
      (getDisplayFileName(t).toLowerCase().includes(query))
    )
  );
  renderTaskCards(filtered, resBox);
}

async function toggleReorderMode() {
  const container = document.getElementById('tasksContainer');
  if (!isReorderMode) {
    isReorderMode = true;
    reorderDraftList = [...getCurrentContextTasks()];
    updateReorderHeaderButton(reorderDraftList.length);
    renderReorderList(container);
  } else {
    const btn = document.getElementById('btnToggleReorder');
    btn.disabled = true;
    document.getElementById('reorderBtnLabel').textContent = 'Сохранение...';

    const reorderedIds = reorderDraftList.map(t => t.id);
    const reorderedSet = new Set(reorderedIds);
    const otherIds = customTaskOrder.filter(id => !reorderedSet.has(id));
    customTaskOrder = [...reorderedIds, ...otherIds];

    await syncProfileStateToCloud();

    isReorderMode = false;
    btn.disabled = false;
    const updatedList = getCurrentContextTasks();
    updateReorderHeaderButton(updatedList.length);
    renderTaskCards(updatedList, container);
    showToast('Порядок заданий сохранён!');
  }
}

function renderReorderList(container) {
  container.innerHTML = `<div class="reorder-hint">Нажмите на задание, чтобы открыть его полностью. Потяните за полоски справа, чтобы поменять местами</div>`;
  const listWrap = document.createElement('div');
  listWrap.className = 'reorder-list-wrap';
  container.appendChild(listWrap);

  reorderDraftList.forEach((t, idx) => {
    const card = document.createElement('div');
    card.className = 'reorder-card';
    card.dataset.taskId = t.id;

    let previewHtml = '';
    let subtitleText = '';
    const { text: solText } = parseSolutionData(t.note);

    if (t.image_url) {
      if (isImageUrl(t.image_url)) {
        previewHtml = `<div class="reorder-media-preview"><img src="${escapeHtml(t.image_url)}" alt="Скриншот" /></div>`;
      } else {
        previewHtml = `<div class="reorder-file-pill">${ICONS.doc}<span>${escapeHtml(getDisplayFileName(t))}</span></div>`;
      }
    } else if (solText) {
      const firstLine = solText.split('\n')[0];
      previewHtml = `<div class="reorder-file-pill">${ICONS.text}<span>${escapeHtml(firstLine)}</span></div>`;
    }

    if (t.answer) {
      subtitleText = `Ответ: ${t.answer}`;
    }

    card.innerHTML = `
      <div class="reorder-card-body">
        <div class="reorder-card-top">
          <span class="reorder-pos-pill">#${idx + 1}</span>
          <div class="reorder-card-title">${escapeHtml(t.topic || 'Без подтемы')}</div>
        </div>
        ${previewHtml}
        ${subtitleText ? `<div class="reorder-card-sub">${escapeHtml(subtitleText)}</div>` : ''}
      </div>
      <div class="drag-handle" title="Потяните, чтобы переместить">${ICONS.grip}</div>
    `;

    card.querySelector('.reorder-card-body').addEventListener('click', () => {
      openSingleTaskPage(t.id);
    });

    const handle = card.querySelector('.drag-handle');
    let startY = 0;
    let cardHeight = 0;
    let startIndex = 0;
    let targetIndex = 0;

    handle.addEventListener('touchstart', (e) => {
      e.stopPropagation();
      const cards = Array.from(listWrap.querySelectorAll('.reorder-card'));
      startIndex = cards.indexOf(card);
      targetIndex = startIndex;
      startY = e.touches[0].clientY;
      cardHeight = card.offsetHeight + 12;
      card.classList.add('is-dragging');
    }, { passive: true });

    handle.addEventListener('touchmove', (e) => {
      if (!card.classList.contains('is-dragging')) return;
      e.preventDefault();
      e.stopPropagation();

      const deltaY = e.touches[0].clientY - startY;
      card.style.transform = `translateY(${deltaY}px) scale(1.02)`;

      const cards = Array.from(listWrap.querySelectorAll('.reorder-card'));
      const shift = Math.round(deltaY / cardHeight);
      targetIndex = Math.max(0, Math.min(cards.length - 1, startIndex + shift));

      cards.forEach((otherCard, i) => {
        if (otherCard === card) return;
        if (startIndex < targetIndex && i > startIndex && i <= targetIndex) {
          otherCard.style.transform = `translateY(-${cardHeight}px)`;
        } else if (startIndex > targetIndex && i >= targetIndex && i < startIndex) {
          otherCard.style.transform = `translateY(${cardHeight}px)`;
        } else {
          otherCard.style.transform = '';
        }
      });
    }, { passive: false });

    handle.addEventListener('touchend', () => {
      if (!card.classList.contains('is-dragging')) return;
      card.classList.remove('is-dragging');

      const cards = Array.from(listWrap.querySelectorAll('.reorder-card'));
      cards.forEach(c => { c.style.transform = ''; });

      if (startIndex !== targetIndex) {
        const [moved] = reorderDraftList.splice(startIndex, 1);
        reorderDraftList.splice(targetIndex, 0, moved);
        renderReorderList(container);
      }
    });

    listWrap.appendChild(card);
  });
}

function buildTaskCardElement(t) {
  const inSheet = selectedIds.includes(t.id);
  const folder = folders.find(f => f.id === t.category);
  const badgeLabel = t.exam_number ? `№${t.exam_number}` : (folder ? folder.title : 'Задача');
  const { text: solText, fileUrl: solFileUrl } = parseSolutionData(t.note);
  const hasSolution = Boolean(solText || solFileUrl);

  let mediaHtml = '';
  if (t.image_url) {
    if (isImageUrl(t.image_url)) {
      mediaHtml = `<div class="card-img-wrap"><img src="${escapeHtml(t.image_url)}" loading="lazy" /></div>`;
    } else {
      const fName = getDisplayFileName(t);
      mediaHtml = `
        <div class="task-file-row">
          <a href="${escapeHtml(t.image_url)}" target="_blank" class="task-file-box" data-task-id="${t.id}">
            <div class="task-file-left">
              <div class="task-type-square">${ICONS.doc}</div>
              <div style="min-width:0;">
                <div class="task-file-name">${escapeHtml(fName)}</div>
                <div class="task-file-sub">Файл задания • Нажмите, чтобы открыть</div>
              </div>
            </div>
            <span style="color:#5eead4; font-size:16px; flex-shrink:0;">↗</span>
          </a>
          <button type="button" class="file-rename-btn" onclick="openRenameSavedFileModal('${t.id}')" title="Изменить название файла">
            ${ICONS.edit}
          </button>
        </div>`;
    }
  } else if (solText) {
    const previewLine = solText.split('\n')[0];
    mediaHtml = `
      <div class="task-file-row">
        <div class="task-file-box" style="cursor:pointer;" onclick="openSolutionModal('${t.id}')">
          <div class="task-file-left">
            <div class="task-type-square">${ICONS.text}</div>
            <div style="min-width:0;">
              <div class="task-file-name">${escapeHtml(previewLine)}</div>
              <div class="task-file-sub">Текстовое задание</div>
            </div>
          </div>
        </div>
      </div>`;
  }

  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <div class="card-header">
      <span class="tag-num">${escapeHtml(badgeLabel)}</span>
      <span class="tag-topic">${escapeHtml(t.topic)}</span>
    </div>
    ${mediaHtml}
    ${hasSolution ? `<button type="button" class="open-sol-btn" onclick="openSolutionModal('${t.id}')">${ICONS.eye}<span>Открыть решение</span></button>` : ''}
    ${t.answer
      ? `<div class="card-answer">
           <div><span>Ответ: </span><strong>${escapeHtml(t.answer)}</strong></div>
           <button type="button" class="ans-edit-icon" onclick="openEditAnswerModal('${t.id}')" title="Изменить ответ или решение">${ICONS.edit}</button>
         </div>`
      : `<button type="button" class="add-ans-btn" onclick="openEditAnswerModal('${t.id}')">${ICONS.plus}<span>Добавить ответ</span></button>`
    }
    <div class="card-actions">
      <button type="button" class="btn btn-sm ${inSheet ? 'btn-selected' : 'btn-secondary'}" onclick="toggleSelect('${t.id}')">
        ${inSheet ? ICONS.check : ICONS.plus}
        <span>${inSheet ? 'В уроке' : 'В урок'}</span>
      </button>
      <button type="button" class="btn btn-sm btn-secondary" onclick="shareTask('${t.id}')">
        ${ICONS.share}
        <span>Отправить</span>
      </button>
      <button type="button" class="btn btn-sm btn-danger" onclick="deleteTask('${t.id}')" title="Удалить">
        ${ICONS.trash}
      </button>
    </div>`;

  const fileLink = card.querySelector('.task-file-box[data-task-id]');
  if (fileLink) {
    let fTimer = null;
    let fHeld = false;
    fileLink.addEventListener('touchstart', () => {
      fHeld = false;
      fTimer = setTimeout(() => {
        fHeld = true;
        if (window.getSelection) window.getSelection().removeAllRanges();
        if (navigator.vibrate) navigator.vibrate(25);
        openRenameSavedFileModal(t.id);
      }, 520);
    }, { passive: true });
    fileLink.addEventListener('touchmove', () => { if (fTimer) clearTimeout(fTimer); }, { passive: true });
    fileLink.addEventListener('touchend', () => { if (fTimer) clearTimeout(fTimer); });
    fileLink.addEventListener('click', (e) => {
      if (fHeld) { fHeld = false; e.preventDefault(); }
    });
  }

  return card;
}

function renderTaskCards(list, container) {
  if (list.length === 0) {
    container.innerHTML = `<div class="empty-state">${ICONS.folder}<div>В этом разделе пока нет задач</div></div>`;
    return;
  }
  container.innerHTML = '';

  const groupsMap = new Map();
  list.forEach(t => {
    const topicKey = (t.topic && t.topic.trim()) ? t.topic.trim() : 'Без подтемы';
    if (!groupsMap.has(topicKey)) groupsMap.set(topicKey, []);
    groupsMap.get(topicKey).push(t);
  });

  const groupEntries = Array.from(groupsMap.entries());
  groupEntries.forEach(([topicName, groupTasks], groupIndex) => {
    if (groupEntries.length > 1) {
      const header = document.createElement('div');
      header.className = 'topic-group-header';
      header.innerHTML = `
        <span class="topic-group-title">${escapeHtml(topicName)}</span>
        <span class="topic-group-count">${groupTasks.length}</span>
      `;
      container.appendChild(header);
    }

    groupTasks.forEach(t => {
      container.appendChild(buildTaskCardElement(t));
    });

    if (groupIndex < groupEntries.length - 1) {
      const divider = document.createElement('hr');
      divider.className = 'topic-divider';
      container.appendChild(divider);
    }
  });
}

function rerenderCurrentView() {
  const f = folders.find(x => x.id === currentViewContext.folderId);
  if (currentViewContext.type === 'exam-list' && f) openExamNumbers(f);
  else if (currentViewContext.type === 'exam-tasks' && f) openExamNumberTasks(f, currentViewContext.num);
  else if (currentViewContext.type === 'folder-tasks' && f) openFolderTasks(f);
  else { handleGlobalSearch(); renderFolders(); }
}

function populateFolderSelect() {
  const catSelect = document.getElementById('taskCategory');
  const prev = catSelect.value;
  catSelect.innerHTML = '';
  folders.forEach(f => {
    const opt = document.createElement('option');
    opt.value = f.id;
    opt.textContent = f.title;
    catSelect.appendChild(opt);
  });
  if (folders.some(f => f.id === prev)) catSelect.value = prev;
  updateExamNumSelect();
}

function updateExamNumSelect() {
  const catId = document.getElementById('taskCategory').value;
  const group = document.getElementById('examNumGroup');
  const numSelect = document.getElementById('taskNum');
  const topicsMap = EXAM_TOPICS[catId];

  if (!topicsMap) {
    group.style.display = 'none';
    return;
  }
  group.style.display = 'block';
  numSelect.innerHTML = '';
  Object.keys(topicsMap).forEach(num => {
    const opt = document.createElement('option');
    opt.value = num;
    opt.textContent = `№${num} — ${topicsMap[num]}`;
    numSelect.appendChild(opt);
  });
}

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = function(e) {
      const img = new Image();
      img.onload = function() {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 1200;
        let w = img.width, h = img.height;
        if (w > MAX_WIDTH) { h *= MAX_WIDTH / w; w = MAX_WIDTH; }
        canvas.width = w;
        canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        const previewUrl = canvas.toDataURL('image/jpeg', 0.85);
        canvas.toBlob(blob => {
          if (blob) {
            resolve({
              isImage: true,
              blob,
              previewUrl,
              name: file.name,
              displayName: file.name,
              ext: 'jpg',
              contentType: 'image/jpeg'
            });
          } else {
            reject(new Error('Не удалось сжать изображение'));
          }
        }, 'image/jpeg', 0.85);
      };
      img.onerror = () => reject(new Error('Ошибка чтения изображения'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('Ошибка чтения файла'));
    reader.readAsDataURL(file);
  });
}

async function handleFileSelect(event) {
  const files = Array.from(event.target.files || []);
  if (!files.length) return;

  for (const file of files) {
    if (file.type && file.type.startsWith('image/')) {
      try {
        const item = await compressImageFile(file);
        selectedTaskItems.push(item);
      } catch (e) {}
    } else {
      const ext = (file.name.split('.').pop() || 'file').toLowerCase().replace(/[^a-z0-9]/g, '') || 'bin';
      selectedTaskItems.push({
        isImage: false,
        blob: file,
        previewUrl: null,
        name: file.name,
        displayName: file.name,
        ext,
        contentType: file.type || 'application/octet-stream'
      });
    }
  }
  event.target.value = '';
  renderMultiPreview();
}

function removeSelectedItem(index) {
  selectedTaskItems.splice(index, 1);
  renderMultiPreview();
}

function renderMultiPreview() {
  const grid = document.getElementById('multiPreviewGrid');
  const area = document.getElementById('uploadArea');
  const titleEl = document.getElementById('uploadTitleText');
  const subEl = document.getElementById('uploadSubText');
  const saveBtn = document.getElementById('saveBtn');

  if (selectedTaskItems.length === 0) {
    grid.style.display = 'none';
    grid.innerHTML = '';
    area.classList.remove('has-img');
    titleEl.textContent = 'Выбрать скриншоты или файлы заданий';
    subEl.textContent = 'Нажмите на прикреплённый файл ниже, чтобы изменить его название';
    saveBtn.textContent = 'Сохранить в базу';
    return;
  }

  area.classList.add('has-img');
  titleEl.textContent = `Выбрано файлов: ${selectedTaskItems.length}`;
  subEl.textContent = 'Нажмите на карточку файла ниже, чтобы переименовать его';
  saveBtn.textContent = selectedTaskItems.length > 1
    ? `Сохранить как ${selectedTaskItems.length} отдельных задач`
    : 'Сохранить в базу';

  grid.style.display = 'grid';
  grid.innerHTML = selectedTaskItems.map((item, idx) => `
    <div class="preview-thumb" onclick="openRenameDraftFileModal(${idx})">
      ${item.isImage
        ? `<img src="${item.previewUrl}" alt="Задача ${idx + 1}" />`
        : `<div class="preview-file-tile">
             <div class="preview-file-icon-box">${ICONS.doc}</div>
             <span class="preview-file-name">${escapeHtml(item.displayName || item.name)}</span>
             <span class="preview-rename-hint">Изменить имя</span>
           </div>`
      }
      <span class="preview-thumb-num">№${idx + 1}</span>
      <button type="button" class="preview-remove-btn" onclick="event.stopPropagation(); removeSelectedItem(${idx})" title="Убрать">×</button>
    </div>
  `).join('');
}

function handleSolutionFileSelect(event) {
  const file = event.target.files[0];
  if (!file) return;
  solutionFileObj = file;
  const btn = document.getElementById('btnAttachSolution');
  btn.classList.add('attached');
  document.getElementById('solutionAttachLabel').textContent = `Прикреплён: ${file.name}`;
}

async function saveTask() {
  const category = document.getElementById('taskCategory').value;
  const topicsMap = EXAM_TOPICS[category];
  const exam_number = topicsMap ? Number(document.getElementById('taskNum').value) : null;
  const topic = document.getElementById('taskTopic').value.trim() || (topicsMap ? topicsMap[exam_number] : 'Без темы');
  const answer = document.getElementById('taskAnswer').value.trim();
  let baseNote = document.getElementById('taskNote').value.trim();

  if (selectedTaskItems.length === 0 && !baseNote && !solutionFileObj) {
    showToast('Добавьте хотя бы один скриншот, файл или текст задачи');
    return;
  }

  const btn = document.getElementById('saveBtn');
  btn.disabled = true;

  try {
    const uid = sessionData.user.id;

    if (solutionFileObj) {
      btn.textContent = 'Загрузка файла решения...';
      const ext = (solutionFileObj.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '') || 'bin';
      const solName = `${uid}/sol_${Date.now()}.${ext}`;
      let solBody = solutionFileObj;
      let solType = solutionFileObj.type || 'application/octet-stream';

      if (solutionFileObj.type && solutionFileObj.type.startsWith('image/')) {
        const compressed = await compressImageFile(solutionFileObj);
        solBody = compressed.blob;
        solType = 'image/jpeg';
      }

      const solRes = await fetch(`${SUPABASE_URL}/storage/v1/object/task-images/${solName}`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': `Bearer ${sessionData.access_token}`,
          'Content-Type': solType
        },
        body: solBody
      });
      if (!solRes.ok) throw new Error('Ошибка загрузки файла решения');
      const solUrl = `${SUPABASE_URL}/storage/v1/object/public/task-images/${solName}`;
      baseNote = baseNote ? `${baseNote}\n[Файл решения]: ${solUrl}` : `[Файл решения]: ${solUrl}`;
    }

    if (selectedTaskItems.length === 0) {
      btn.textContent = 'Сохранение...';
      await sbFetch('/rest/v1/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
        body: JSON.stringify({
          owner_id: uid, origin_author_id: uid, category, exam_number,
          topic, difficulty: 'Стандарт', answer, note: baseNote, image_url: null
        })
      });
    } else {
      const total = selectedTaskItems.length;
      let hasRenamedFiles = false;

      for (let i = 0; i < total; i++) {
        btn.textContent = total > 1 ? `Сохранение ${i + 1} из ${total}...` : 'Загрузка...';
        const item = selectedTaskItems[i];
        const chosenName = (item.displayName || item.name).trim();
        const cleanBase = chosenName.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 32);
        const safeSuffix = item.isImage ? '' : (cleanBase ? `_${cleanBase}` : '');
        const fileName = `${uid}/task_${Date.now()}_${i}${safeSuffix}.${item.ext}`;

        const upRes = await fetch(`${SUPABASE_URL}/storage/v1/object/task-images/${fileName}`, {
          method: 'POST',
          headers: {
            'apikey': SUPABASE_KEY,
            'Authorization': `Bearer ${sessionData.access_token}`,
            'Content-Type': item.contentType
          },
          body: item.blob
        });
        if (!upRes.ok) throw new Error(`Ошибка загрузки файла №${i + 1}`);
        const file_url = `${SUPABASE_URL}/storage/v1/object/public/task-images/${fileName}`;

        const inserted = await sbFetch('/rest/v1/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Prefer': 'return=representation' },
          body: JSON.stringify({
            owner_id: uid,
            origin_author_id: uid,
            category,
            exam_number,
            topic,
            difficulty: 'Стандарт',
            answer: total === 1 ? answer : (answer ? `${answer} (${i + 1})` : ''),
            note: baseNote,
            image_url: file_url
          })
        });

        if (!item.isImage && inserted && inserted[0]?.id) {
          customFileNames[inserted[0].id] = chosenName;
          hasRenamedFiles = true;
        }
      }

      if (hasRenamedFiles) {
        await syncProfileStateToCloud();
      }
    }

    const addedCount = selectedTaskItems.length || 1;
    selectedTaskItems = [];
    solutionFileObj = null;
    renderMultiPreview();
    document.getElementById('taskTopic').value = '';
    document.getElementById('taskAnswer').value = '';
    document.getElementById('taskNote').value = '';
    document.getElementById('fileInput').value = '';
    document.getElementById('solutionFileInput').value = '';
    document.getElementById('btnAttachSolution').classList.remove('attached');
    document.getElementById('solutionAttachLabel').textContent = 'Прикрепить фото или файл решения';

    showToast(addedCount > 1 ? `Добавлено задач: ${addedCount}` : 'Задача сохранена!');
    await loadUserTasks();
    switchTab('list');
    const folder = folders.find(f => f.id === category);
    if (folder && topicsMap) openExamNumberTasks(folder, exam_number);
    else if (folder) openFolderTasks(folder);
  } catch (e) {
    showToast('Ошибка: ' + e.message);
  } finally {
    btn.disabled = false;
    btn.textContent = selectedTaskItems.length > 1
      ? `Сохранить как ${selectedTaskItems.length} отдельных задач`
      : 'Сохранить в базу';
  }
}

async function deleteTask(id) {
  if (!confirm('Удалить задачу?')) return;
  await sbFetch(`/rest/v1/tasks?id=eq.${id}`, { method: 'DELETE' });
  tasks = tasks.filter(t => t.id !== id);
  customTaskOrder = customTaskOrder.filter(x => x !== id);
  delete customFileNames[id];
  await syncProfileStateToCloud();
  rerenderCurrentView();
  showToast('Удалено');
}

async function loadMarket() {
  document.getElementById('createPackModal').style.display = 'none';
  const listEl = document.getElementById('marketList');
  listEl.style.display = 'block';
  listEl.innerHTML = '<div class="empty-state">Загрузка...</div>';
  try {
    const packs = await sbFetch('/rest/v1/packs?is_published=eq.true&order=created_at.desc');
    if (!packs || packs.length === 0) {
      listEl.innerHTML = `<div class="empty-state">${ICONS.bag}<div>Пока нет подборок. Выложите свою первой!</div></div>`;
      return;
    }
    listEl.innerHTML = '';
    packs.forEach(p => {
      listEl.innerHTML += `<div class="card"><div style="display:flex;justify-content:space-between;"><h3>${escapeHtml(p.title)}</h3><strong style="color:#4ade80;">${p.price === 0 ? 'Бесплатно' : p.price + ' ₽'}</strong></div><p style="font-size:12px;color:var(--text-muted);margin:6px 0 12px;">Автор: ${escapeHtml(p.author_name)} • Задач: ${p.tasks_count}</p><button type="button" class="btn btn-primary btn-sm" style="width:100%;" onclick="clonePackToMyBase('${p.id}')">+ Добавить в мою базу</button></div>`;
    });
  } catch (e) { listEl.innerHTML = '<div class="empty-state">Ошибка загрузки</div>'; }
}

function openCreatePack() {
  const ownTasks = tasks.filter(t => t.origin_author_id === sessionData.user.id);
  if (ownTasks.length === 0) { showToast('Сначала добавьте свои задачи'); return; }
  document.getElementById('marketList').style.display = 'none';
  document.getElementById('createPackModal').style.display = 'block';
  const cl = document.getElementById('ownTasksChecklist');
  cl.innerHTML = '';
  ownTasks.forEach(t => {
    cl.innerHTML += `<label style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--surface);border-radius:10px;margin-bottom:8px;color:#fff;"><input type="checkbox" class="pack-task-cb" value="${t.id}" /><span>${t.exam_number ? '№' + t.exam_number : 'Задача'} — ${escapeHtml(t.topic)}</span></label>`;
  });
}

async function publishPack() {
  const title = document.getElementById('packTitle').value.trim();
  const description = document.getElementById('packDesc').value.trim();
  const price = Number(document.getElementById('packPrice').value) || 0;
  const checked = Array.from(document.querySelectorAll('.pack-task-cb:checked')).map(cb => cb.value);
  if (!title || checked.length === 0) { showToast('Заполните название и выберите задачи'); return; }
  const created = await sbFetch('/rest/v1/packs', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'Prefer': 'return=representation' },
    body: JSON.stringify({ author_id: sessionData.user.id, author_name: sessionData.user.user_metadata?.name || 'Репетитор', title, description, price, tasks_count: checked.length })
  });
  await sbFetch('/rest/v1/pack_items', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
    body: JSON.stringify(checked.map((tid, idx) => ({ pack_id: created[0].id, task_id: tid, is_free_sample: idx < 2 })))
  });
  showToast('Опубликовано!'); loadMarket();
}

async function clonePackToMyBase(packId) {
  const items = await sbFetch(`/rest/v1/pack_items?pack_id=eq.${packId}&select=task_id`);
  if (!items?.length) return;
  const sourceTasks = await sbFetch(`/rest/v1/tasks?id=in.(${items.map(i => i.task_id).join(',')})`);
  await sbFetch('/rest/v1/tasks', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
    body: JSON.stringify(sourceTasks.map(t => ({ owner_id: sessionData.user.id, origin_author_id: t.origin_author_id, category: t.category, exam_number: t.exam_number, topic: t.topic, difficulty: t.difficulty, answer: t.answer, note: t.note, image_url: t.image_url })))
  });
  await loadUserTasks(); showToast('Добавлено в вашу базу!');
}

function shareTask(id) {
  const t = tasks.find(x => x.id === id);
  if (!t) return;
  const { text: cleanNote } = parseSolutionData(t.note);
  const shareText = `${t.exam_number ? '№' + t.exam_number : t.topic}${cleanNote ? '\n' + cleanNote : ''}${t.image_url ? '\n' + t.image_url : ''}`;
  navigator.share ? navigator.share({ text: shareText }).catch(() => {}) : (navigator.clipboard.writeText(shareText), showToast('Скопировано'));
}

async function toggleSelect(id) {
  selectedIds = selectedIds.includes(id) ? selectedIds.filter(x => x !== id) : [...selectedIds, id];
  updateSheetBadge();
  if (document.getElementById('level-single-task').style.display === 'block') {
    openSingleTaskPage(id);
  } else {
    rerenderCurrentView();
  }
  await syncProfileStateToCloud();
}

function updateSheetBadge() {
  const b = document.getElementById('sheetBadge');
  b.style.display = selectedIds.length ? 'flex' : 'none';
  b.textContent = selectedIds.length;
}

function renderSheet() {
  const c = document.getElementById('sheetContainer');
  const list = selectedIds.map(id => tasks.find(t => t.id === id)).filter(Boolean);
  if (!list.length) {
    c.innerHTML = `<div class="empty-state">${ICONS.doc}<div>Выберите задачи кнопкой «+ В урок»</div></div>`;
    return;
  }
  c.innerHTML = list.map((t, i) => {
    const { text: cleanNote } = parseSolutionData(t.note);
    let media = '';
    if (t.image_url) {
      media = isImageUrl(t.image_url)
        ? `<div class="card-img-wrap"><img src="${escapeHtml(t.image_url)}" /></div>`
        : `<a href="${escapeHtml(t.image_url)}" target="_blank" class="task-file-box" style="margin-bottom:10px;"><div class="task-file-left"><div class="task-type-square">${ICONS.doc}</div><div class="task-file-name">${escapeHtml(getDisplayFileName(t))}</div></div><span>↗</span></a>`;
    }
    return `<div class="card sheet-item"><div style="font-weight:700;margin-bottom:8px;">Задача ${i+1}</div>${media}${cleanNote ? `<div style="font-size:13.5px;margin-bottom:10px;line-height:1.45;">${escapeHtml(cleanNote)}</div>` : ''}${showAnswersInSheet && t.answer ? `<div class="card-answer"><span>Ответ:</span><strong>${escapeHtml(t.answer)}</strong></div>` : ''}</div>`;
  }).join('');
}

function escapeHtml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function setupInteractiveSwipeBack() {
  let startX = 0;
  let startY = 0;
  let activePageEl = null;
  let isTracking = false;

  const getCurrentSwipePage = () => {
    if (activeTab !== 'list') return null;
    const singleEl = document.getElementById('level-single-task');
    if (singleEl && singleEl.style.display === 'block') return singleEl;
    const tasksEl = document.getElementById('level-tasks');
    if (tasksEl && tasksEl.style.display === 'block') return tasksEl;
    const examEl = document.getElementById('level-exam-numbers');
    if (examEl && examEl.style.display === 'block') return examEl;
    return null;
  };

  const navigateBackOneStep = () => {
    if (document.getElementById('level-single-task').style.display === 'block') {
      showLevel('level-tasks');
      if (isReorderMode) {
        updateReorderHeaderButton(reorderDraftList.length);
        renderReorderList(document.getElementById('tasksContainer'));
      }
      return;
    }
    if (currentViewContext.type === 'exam-tasks') {
      const f = folders.find(x => x.id === currentViewContext.folderId);
      if (f) openExamNumbers(f);
      else goHome();
    } else if (currentViewContext.type === 'exam-list' || currentViewContext.type === 'folder-tasks') {
      goHome();
    }
  };

  document.addEventListener('touchstart', (e) => {
    const x = e.touches[0].clientX;
    if (x <= 42) {
      const pageEl = getCurrentSwipePage();
      if (pageEl) {
        startX = x;
        startY = e.touches[0].clientY;
        activePageEl = pageEl;
        activePageEl.style.transition = 'none';
        isTracking = true;
      }
    }
  }, { passive: true });

  document.addEventListener('touchmove', (e) => {
    if (!isTracking || !activePageEl) return;
    const dx = e.touches[0].clientX - startX;
    const dy = Math.abs(e.touches[0].clientY - startY);

    if (dy > dx * 1.2 && dx < 20) {
      activePageEl.style.transform = '';
      activePageEl.style.opacity = '';
      isTracking = false;
      activePageEl = null;
      return;
    }

    if (dx > 0) {
      const progress = Math.min(dx / window.innerWidth, 1);
      activePageEl.style.transform = `translateX(${dx}px)`;
      activePageEl.style.opacity = String(1 - progress * 0.35);
    }
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    if (!isTracking || !activePageEl) return;
    const dx = e.changedTouches[0].clientX - startX;
    const el = activePageEl;
    isTracking = false;
    activePageEl = null;

    if (dx > window.innerWidth * 0.28) {
      el.style.transition = 'transform 0.22s ease-out, opacity 0.22s ease-out';
      el.style.transform = `translateX(${window.innerWidth}px)`;
      el.style.opacity = '0';
      setTimeout(() => {
        el.style.transform = '';
        el.style.opacity = '';
        el.style.transition = '';
        navigateBackOneStep();
      }, 210);
    } else {
      el.style.transition = 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease';
      el.style.transform = 'translateX(0px)';
      el.style.opacity = '1';
      setTimeout(() => {
        el.style.transform = '';
        el.style.opacity = '';
        el.style.transition = '';
      }, 240);
    }
  }, { passive: true });
}

document.addEventListener('DOMContentLoaded', async () => {
  setupInteractiveSwipeBack();

  ['click', 'touchstart', 'keydown'].forEach(evt => {
    document.addEventListener(evt, recordUserActivity, { passive: true });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      recordUserActivity();
    } else if (document.visibilityState === 'visible') {
      if (sessionData && sessionData.access_token && isSessionExpiredByInactivity()) {
        showAuthScreenLocked();
      } else {
        recordUserActivity();
      }
    }
  });

  const box = document.getElementById('rememberBox');
  box.textContent = keepUnlocked10Min ? '✓' : '';
  box.classList.toggle('unchecked', !keepUnlocked10Min);

  document.getElementById('rememberRow').onclick = () => {
    keepUnlocked10Min = !keepUnlocked10Min;
    box.textContent = keepUnlocked10Min ? '✓' : '';
    box.classList.toggle('unchecked', !keepUnlocked10Min);
    localStorage.setItem('sb_keep_10m', keepUnlocked10Min ? 'true' : 'false');
    if (!keepUnlocked10Min) {
      localStorage.removeItem('tutor_last_active');
    }
  };

  document.getElementById('authForm').onsubmit = submitAuth;
  document.getElementById('authSwitchLink').onclick = () => switchAuthMode(authMode === 'login' ? 'signup' : 'login');

  const folderSheet = document.getElementById('folderActionSheet');
  folderSheet.onclick = (e) => { if (e.target === folderSheet) folderSheet.classList.remove('open'); };
  document.getElementById('btnActionRenameFolder').onclick = () => {
    folderSheet.classList.remove('open');
    if (activeActionFolderId) openRenameFolderModal(activeActionFolderId);
  };
  document.getElementById('btnActionDeleteFolder').onclick = async () => {
    folderSheet.classList.remove('open');
    const folder = folders.find(f => f.id === activeActionFolderId);
    if (folder && confirm(`Удалить папку «${folder.title}»?`)) {
      folders = folders.filter(f => f.id !== folder.id);
      await saveFoldersState();
      showToast('Папка удалена');
    }
  };

  const renameFolderModal = document.getElementById('renameFolderModal');
  document.getElementById('btnCloseRenameFolderModal').onclick = () => renameFolderModal.classList.remove('open');
  document.getElementById('btnCancelRenameFolder').onclick = () => renameFolderModal.classList.remove('open');
  document.getElementById('btnSaveRenameFolder').onclick = saveRenamedFolder;
  renameFolderModal.onclick = (e) => { if (e.target === renameFolderModal) renameFolderModal.classList.remove('open'); };

  const renameFileModal = document.getElementById('renameFileModal');
  document.getElementById('btnCloseRenameFileModal').onclick = () => renameFileModal.classList.remove('open');
  document.getElementById('btnCancelRenameFile').onclick = () => renameFileModal.classList.remove('open');
  document.getElementById('btnSaveRenameFile').onclick = saveRenamedFile;
  renameFileModal.onclick = (e) => { if (e.target === renameFileModal) renameFileModal.classList.remove('open'); };

  const solModal = document.getElementById('solutionViewModal');
  document.getElementById('btnCloseSolModal').onclick = () => solModal.classList.remove('open');
  solModal.onclick = (e) => { if (e.target === solModal) solModal.classList.remove('open'); };

  const editAnsModal = document.getElementById('editAnswerModal');
  document.getElementById('btnCloseEditAnsModal').onclick = () => editAnsModal.classList.remove('open');
  document.getElementById('btnCancelEditAns').onclick = () => editAnsModal.classList.remove('open');
  document.getElementById('btnEditAttachSolution').onclick = () => document.getElementById('editSolutionFileInput').click();
  document.getElementById('editSolutionFileInput').onchange = handleEditSolutionFileSelect;
  document.getElementById('btnSaveEditedAns').onclick = saveEditedAnswer;
  editAnsModal.onclick = (e) => { if (e.target === editAnsModal) editAnsModal.classList.remove('open'); };

  const modal = document.getElementById('newFolderModal');
  document.getElementById('btnOpenNewFolder').onclick = () => {
    document.getElementById('newFolderTitle').value = '';
    document.getElementById('newFolderSub').value = '';
    modal.classList.add('open');
  };
  document.getElementById('btnCancelFolder').onclick = () => modal.classList.remove('open');
  document.getElementById('btnCreateFolder').onclick = async () => {
    const title = document.getElementById('newFolderTitle').value.trim();
    const subtitle = document.getElementById('newFolderSub').value.trim() || 'Пользовательская папка';
    if (!title) { showToast('Введите название папки'); return; }
    folders.push({ id: 'custom_' + Date.now(), title, subtitle, primary: false, hasNumbers: false });
    await saveFoldersState();
    modal.classList.remove('open');
    showToast('Папка создана');
  };

  document.getElementById('btnBackHome').onclick = goHome;
  document.getElementById('btnBackTasks').onclick = () => {
    isReorderMode = false;
    const f = folders.find(x => x.id === currentViewContext.folderId);
    if (currentViewContext.type === 'exam-tasks' && f) openExamNumbers(f);
    else goHome();
  };
  document.getElementById('btnBackSingleTask').onclick = () => {
    showLevel('level-tasks');
    if (isReorderMode) {
      updateReorderHeaderButton(reorderDraftList.length);
      renderReorderList(document.getElementById('tasksContainer'));
    }
  };
  document.getElementById('btnToggleReorder').onclick = toggleReorderMode;

  document.getElementById('searchInput').oninput = handleGlobalSearch;
  document.getElementById('uploadArea').onclick = () => document.getElementById('fileInput').click();
  document.getElementById('fileInput').onchange = handleFileSelect;
  document.getElementById('btnAttachSolution').onclick = () => document.getElementById('solutionFileInput').click();
  document.getElementById('solutionFileInput').onchange = handleSolutionFileSelect;
  document.getElementById('taskCategory').onchange = updateExamNumSelect;
  document.getElementById('saveBtn').onclick = saveTask;
  document.getElementById('btnOpenCreatePack').onclick = openCreatePack;
  document.getElementById('btnCloseCreatePack').onclick = () => {
    document.getElementById('createPackModal').style.display = 'none';
    document.getElementById('marketList').style.display = 'block';
  };
  document.getElementById('btnPublishPack').onclick = publishPack;
  document.getElementById('btnClearSheet').onclick = async () => {
    selectedIds = [];
    updateSheetBadge();
    renderSheet();
    rerenderCurrentView();
    await syncProfileStateToCloud();
  };
  document.getElementById('toggleAnsBtn').onclick = () => {
    showAnswersInSheet = !showAnswersInSheet; renderSheet();
  };
  document.getElementById('btnForceSync').onclick = async () => {
    await pullLatestProfileFromCloud();
    renderFolders();
    populateFolderSelect();
    await loadUserTasks(true);
    document.getElementById('profileTaskCount').textContent = tasks.length;
  };
  document.getElementById('btnLogout').onclick = () => {
    localStorage.removeItem('sb_session');
    localStorage.removeItem('tutor_last_active');
    showAuthScreenLocked();
  };
  document.querySelectorAll('.liquid-btn').forEach(btn => {
    btn.onclick = () => switchTab(btn.dataset.tab);
  });

  if (sessionData && sessionData.user && sessionData.refresh_token && !isSessionExpiredByInactivity()) {
    await refreshSessionToken();
    await onUserLoggedIn();
  } else {
    showAuthScreenLocked();
  }
});