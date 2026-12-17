const starterMovies = [
  { id: 1, title: 'Амели', year: 2001, genres: ['Мелодрама', 'Комедия'], note: 'Маленькие чудеса каждый день', art: 'AMÉLIE' },
  { id: 2, title: 'Перед закатом', year: 2004, genres: ['Драма', 'Мелодрама'], note: 'Девять лет спустя', art: 'BEFORE SUNSET' },
  { id: 3, title: 'Интерстеллар', year: 2014, genres: ['Фантастика', 'Драма'], note: 'Любовь сквозь время', art: 'INTERSTELLAR' },
  { id: 4, title: 'Касабланка', year: 1942, genres: ['Драма', 'Мелодрама'], note: 'Всегда останется Париж', art: 'CASABLANCA' },
  { id: 5, title: 'Маленькая мисс Счастье', year: 2006, genres: ['Комедия', 'Драма'], note: 'Дорога к себе', art: 'LITTLE MISS' },
  { id: 6, title: 'Вечное сияние чистого разума', year: 2004, genres: ['Фантастика', 'Мелодрама'], note: 'Забыть или сохранить?', art: 'ETERNAL SUNSHINE' },
  { id: 7, title: 'Ла-Ла Ленд', year: 2016, genres: ['Мелодрама', 'Музыка'], note: 'Город звёзд', art: 'LA LA LAND' },
  { id: 8, title: 'Она', year: 2013, genres: ['Фантастика', 'Драма'], note: 'Близость на расстоянии', art: 'HER' },
  { id: 9, title: 'Унесённые призраками', year: 2001, genres: ['Анимация', 'Приключения'], note: 'Мир по ту сторону', art: '千と千尋' },
  { id: 10, title: 'Паразиты', year: 2019, genres: ['Триллер', 'Драма'], note: 'Дом с видом на город', art: 'PARASITE' },
  { id: 11, title: 'Гордость и предубеждение', year: 2005, genres: ['Мелодрама', 'Драма'], note: 'Сквозь туман и время', art: 'PRIDE &\nPREJUDICE' },
  { id: 12, title: 'ВАЛЛ·И', year: 2008, genres: ['Анимация', 'Фантастика'], note: 'Большое сердце маленького робота', art: 'WALL·E' }
];
const starterPosts = [
  { id: 3, author: 'sonya.after', avatar: 'С', tone: 'ava-blue', time: 'пример публикации · вчера', text: 'Нашла в архиве старого кинотеатра заметку: «оставить лампу аппаратной на таймере». Кто вообще стал бы записывать такое в журнал?', film: 'Касабланка · 1942', clueId: 3, cluePhrase: 'лампу аппаратной на таймере', likes: 7, liked: false, demo: true, comments: [] },
  { id: 2, author: 'maria.frames', avatar: 'М', tone: 'ava-rose', time: 'пример публикации · 18 минут назад', text: '«Амели» — это напоминание, что можно быть тихим человеком и всё равно менять чью-то жизнь. Пересматриваю в дождливый вечер и каждый раз нахожу новый маленький знак ✨. В старом зале на снимке едва заметно светилось окно аппаратной.', film: 'Амели · 2001', clueId: 1, cluePhrase: 'окно аппаратной', art: true, likes: 24, liked: false, demo: true, comments: [{ author: 'sonya.after', text: 'И саундтрек Яна Тьерсена — отдельная любовь.' }] },
  { id: 1, author: 'kostya.jpg', avatar: 'К', tone: 'ava-olive', time: 'пример публикации · 1 час назад', text: 'Сегодня посмотрел «Перед закатом». Как же точно фильм говорит о времени: вроде бы прошло всего несколько часов, а внутри целая жизнь. Старые часы в холле остановились на 23:17.', film: 'Перед закатом · 2004', clueId: 2, cluePhrase: '23:17', art: false, likes: 12, liked: false, demo: true, comments: [] }
];
const demoTracks = [
  { title: 'Die With A Smile', artist: 'Lady Gaga & Bruno Mars', album: 'Single, 2024', duration: '4:11', audioUrl: '/audio/die-with-a-smile.m4a' },
  { title: 'ты похож на кота', artist: 'zhanulka', album: 'назови меня как хочешь', duration: '3:11', audioUrl: '/audio/zhanulka-ty-pohozh-na-kota.mp3' },
  { title: 'Sailor Song', artist: 'Gigi Perez', album: 'At The Beach, In Every Life', duration: '3:30', audioUrl: '/audio/sailor-song.m4a' }
];
const initialState = { profile: { name: 'Алина', nickname: 'alina.mov', bio: 'Собираю кадры, песни и людей, с которыми хочется делить вечер. 🎞', avatar: 'А', image: '', color: '#9a7065' }, posts: starterPosts, watch: [1, 2, 7], tracks: [{ title: 'Moon Song', artist: 'Phoebe Bridgers', album: 'Punisher, 2020', duration: '4:37' }, { title: 'Comptine d’un autre été', artist: 'Yann Tiersen', album: 'Amélie, 2001', duration: '2:20' }, { title: 'Merry-Go-Round of Life', artist: 'Joe Hisaishi', album: 'Howl’s Moving Castle, 2004', duration: '5:11' }, ...demoTracks], rooms: [{ host: 'alina.mov', name: 'Вечер старого кино', film: 'Касабланка · 1942', time: 'Сегодня, 21:30', art: 'CASA\nBLANCA', demo: true }, { host: 'maria.frames', name: 'Плед, чай и Амели', film: 'Амели · 2001', time: 'Завтра, 20:00', art: 'AMÉLIE', demo: true }], theme: 'bloom', collection: [1, 2, 4, 7] };
let state;
try { state = { ...initialState, ...JSON.parse(localStorage.getItem('bloom-fresh-v1') || '{}') }; } catch { state = structuredClone(initialState); }
state.profile = { ...initialState.profile, ...(state.profile || {}) };
state.posts = Array.isArray(state.posts) ? state.posts : starterPosts;
state.watch = Array.isArray(state.watch) ? state.watch : initialState.watch;
state.tracks = Array.isArray(state.tracks) ? state.tracks : initialState.tracks;
for (const demoTrack of demoTracks) if (!state.tracks.some(track => track.title.toLocaleLowerCase() === demoTrack.title.toLocaleLowerCase() && track.artist.toLocaleLowerCase() === demoTrack.artist.toLocaleLowerCase())) state.tracks.push({ ...demoTrack });
for (const track of state.tracks) delete track.youtubeId;
state.rooms = Array.isArray(state.rooms) ? state.rooms : initialState.rooms;
state.collection = Array.isArray(state.collection) ? state.collection : initialState.collection;
let movies = starterMovies;
const bloomQuery = (selector, root = document) => root.querySelector(selector);
const bloomQueryAll = (selector, root = document) => [...root.querySelectorAll(selector)];
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const persist = () => localStorage.setItem('bloom-fresh-v1', JSON.stringify(state, (key, value) => key === 'audioUrl' ? undefined : value));
const audioStorageKey = track => `${String(track.title).trim().toLocaleLowerCase()}::${String(track.artist).trim().toLocaleLowerCase()}`;
function openAudioDatabase() { return new Promise((resolve,reject) => { const request=indexedDB.open('bloom-audio-files',1); request.onupgradeneeded=()=>request.result.createObjectStore('audio',{keyPath:'key'}); request.onsuccess=()=>resolve(request.result); request.onerror=()=>reject(request.error); }); }
async function saveAudioFile(track,file) { const db=await openAudioDatabase(); const key=audioStorageKey(track); await new Promise((resolve,reject)=>{const tx=db.transaction('audio','readwrite');tx.objectStore('audio').put({key,name:file.name,type:file.type,blob:file});tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);}); track.audioKey=key; track.audioUrl=URL.createObjectURL(file); }
async function restoreAudioFiles() { try { const db=await openAudioDatabase(); for(const track of state.tracks){const key=track.audioKey||audioStorageKey(track);const item=await new Promise((resolve,reject)=>{const request=db.transaction('audio').objectStore('audio').get(key);request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});if(item?.blob){track.audioKey=key;track.audioUrl=URL.createObjectURL(item.blob);}}const playable=state.tracks.findIndex(track=>track.audioUrl);if(playable>=0){setTrack(playable);persist();} } catch(error) { console.info('Локальные аудиофайлы недоступны:',error.message); } }
async function bloomApi(path, options = {}) {
  const response = await fetch(path, { ...options, credentials: 'same-origin', headers: { 'Content-Type': 'application/json', ...(options.headers || {}) } });
  const data = await response.json().catch(() => ({}));
  if (response.status === 401 && document.body.classList.contains('bloom-authenticated')) window.bloomRequireAuthentication?.();
  if (!response.ok) throw new Error(data.error || 'Сервер временно недоступен');
  return data;
}
function postFromApi(post) {
  return { id: post.post_id, apiBacked: true, author: post.username, avatar: (post.display_name || post.username || '?').slice(0, 1).toUpperCase(), time: post.created_at, text: post.body, film: post.film_title ? `${post.film_title}${post.release_year ? ` · ${post.release_year}` : ''}` : '', likes: post.likes_count || 0, liked: Boolean(post.liked_by_me), comments: (post.comments || []).map(comment => ({ author: comment.username, text: comment.body })) };
}
async function loadApiPosts() {
  try {
    const { posts } = await bloomApi('/api/posts');
    const localPosts = state.posts.filter(post => !post.apiBacked && (post.demo || !Number.isSafeInteger(Number(post.id))));
    state.posts = [...posts.map(postFromApi), ...localPosts];
    persist(); renderPosts();
  } catch (error) {
    console.info('Bloom API пока не подключён:', error.message);
    toast('Лента открыта в демо-режиме · запусти сайт через npm start для работы с базой');
  }
}
function applyApiWatchlist(items) {
  const selectedIds = items.map(item => {
    let movie = movies.find(candidate => candidate.title === item.title && Number(candidate.year) === Number(item.release_year));
    if (!movie) {
      movie = { id: -Number(item.film_id), title: item.title, year: item.release_year || '', genres: [], note: item.description || '', art: item.title, poster: item.poster_url || '' };
      movies.push(movie);
    }
    return movie.id;
  });
  state.watch = [...new Set(selectedIds)];
  persist(); renderWatchlist();
  if (typeof bloomRenderAll === 'function') bloomRenderAll();
}
async function loadApiWatchlist() {
  try { const { items } = await bloomApi('/api/watchlist'); applyApiWatchlist(items); }
  catch (error) { console.info('Кинотека пока остаётся локальной:', error.message); }
}
async function loadApiDiary() {
  try {
    const localEntries = state.diary || [];
    if (!state.apiDiaryLoaded) {
      for (const entry of localEntries.filter(item => !item.apiBacked)) {
        const movie = getMovie(entry.movieId);
        if (movie) await bloomApi('/api/diary', { method: 'POST', body: JSON.stringify({ film: { title: movie.title, year: movie.year }, rating: entry.rating || null }) });
      }
    }
    const { entries } = await bloomApi('/api/diary');
    const mapped = entries.map(entry => {
      let movie = movies.find(item => item.title === entry.title && Number(item.year) === Number(entry.release_year));
      if (!movie) { movie = { id: -Number(entry.film_id), title: entry.title, year: entry.release_year || '', genres: [], note: '', art: entry.title }; movies.push(movie); }
      const local = localEntries.find(item => item.movieId === movie.id || item.movieTitle === entry.title);
      const watchedDate = new Date(entry.watched_at);
      const date = local?.date || (Number.isNaN(watchedDate.getTime()) ? 'Недавно' : new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' }).format(watchedDate));
      return { ...(local || {}), id: entry.film_id, apiBacked: true, movieId: movie.id, movieTitle: entry.title, rating: entry.rating, date };
    });
    state.diary = mapped; state.watchedFilms = mapped.map(entry => entry.movieId); state.ratings = { ...(state.ratings || {}), ...Object.fromEntries(mapped.filter(entry => entry.rating).map(entry => [entry.movieId, entry.rating])) }; state.apiDiaryLoaded = true;
    persist(); if (typeof bloomRenderDiary === 'function') bloomRenderDiary(); if (typeof bloomRenderProfileTimeline === 'function') bloomRenderProfileTimeline();
  } catch (error) { console.info('Кинолетопись пока остаётся локальной:', error.message); }
}
function applyApiTracks(items) {
  state.tracks = items.map(track => {
    const known = [...(state.tracks || []), ...initialState.tracks].find(item => item.title.toLocaleLowerCase() === String(track.title).toLocaleLowerCase() && item.artist.toLocaleLowerCase() === String(track.artist).toLocaleLowerCase());
    const seconds = Number(track.duration_seconds);
    const duration = Number.isFinite(seconds) && seconds > 0 ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}` : known?.duration && known.duration !== '—' ? known.duration : '3:30';
    const bundledAudio = initialState.tracks.find(item => item.title.toLocaleLowerCase() === String(track.title).toLocaleLowerCase() && item.artist.toLocaleLowerCase() === String(track.artist).toLocaleLowerCase())?.audioUrl;
    return { apiId: track.track_id, title: track.title, artist: track.artist, album: track.album || 'Твоя коллекция', duration, audioUrl: known?.audioUrl || bundledAudio || '', audioKey: known?.audioKey || '' };
  });
  state.favoriteTracks = state.tracks.map(track => `${track.title}|${track.artist}`);
  if (state.tracks.length) { trackIndex = 0; setTrack(trackIndex); }
  else renderTracks();
  persist();
}
async function loadApiTracks() {
  try {
    let { tracks } = await bloomApi('/api/tracks');
    for (const track of state.tracks) {
      if (!tracks.some(saved => saved.title.toLocaleLowerCase() === track.title.toLocaleLowerCase() && saved.artist.toLocaleLowerCase() === track.artist.toLocaleLowerCase())) {
        const result = await bloomApi('/api/tracks', { method: 'POST', body: JSON.stringify({ title: track.title, artist: track.artist, album: track.album || '' }) });
        tracks = result.tracks;
      }
    }
    applyApiTracks(tracks);
  }
  catch (error) { console.info('Музыка пока остаётся локальной:', error.message); }
}
function applyApiCollections(items) {
  state.customCollections = items.map(collection => ({
    id: collection.collection_id,
    name: collection.name,
    description: collection.description,
    isPublic: Boolean(collection.is_public),
    movieIds: collection.films.map(item => {
      let movie = movies.find(candidate => candidate.title === item.title && Number(candidate.year) === Number(item.release_year));
      if (!movie) { movie = { id: -Number(item.film_id), title: item.title, year: item.release_year || '', genres: [], note: '', art: item.title }; movies.push(movie); }
      return movie.id;
    })
  }));
  persist(); renderCollections();
  if (typeof bloomRenderCollections === 'function') bloomRenderCollections();
}
async function loadApiCollections() {
  try {
    let { collections } = await bloomApi('/api/collections');
    for (const local of state.customCollections || []) {
      if (collections.some(saved => saved.name.toLocaleLowerCase() === local.name.toLocaleLowerCase())) continue;
      const films = (local.movieIds || []).map(id => getMovie(id)).filter(Boolean).map(movie => ({ title: movie.title, year: movie.year }));
      try { await bloomApi('/api/collections', { method: 'POST', body: JSON.stringify({ name: local.name, description: local.description || '', isPublic: Boolean(local.isPublic), films }) }); }
      catch (error) { if (!error.message.includes('уже есть')) throw error; }
    }
    ({ collections } = await bloomApi('/api/collections'));
    applyApiCollections(collections);
  }
  catch (error) { console.info('Подборки пока остаются локальными:', error.message); }
}
function roomFromApi(room) {
  const film = room.film_title ? `${room.film_title}${room.release_year ? ` · ${room.release_year}` : ''}` : 'Фильм пока не выбран';
  return { id: room.room_id, apiBacked: true, host: room.host, name: room.name, film, time: room.scheduled_at || 'Скоро', art: room.film_title || 'BLOOM', demo: false };
}
async function loadApiRooms() {
  try {
    let { rooms } = await bloomApi('/api/rooms');
    for (const local of state.rooms.filter(room => !room.demo && !room.apiBacked)) {
      const [title, yearText] = String(local.film || '').split(' · ');
      const movie = movies.find(item => item.title === title);
      await bloomApi('/api/rooms', { method: 'POST', body: JSON.stringify({ name: local.name, film: movie ? { title: movie.title, year: movie.year } : title ? { title, year: Number(yearText) || null } : null, scheduled_at: local.time || '' }) });
    }
    ({ rooms } = await bloomApi('/api/rooms'));
    state.rooms = rooms.map(roomFromApi); persist(); renderRooms(); if (typeof bloomRenderRooms === 'function') bloomRenderRooms();
  }
  catch (error) { console.info('Кинокомнаты пока остаются локальными:', error.message); }
}
async function loadApiMystery() {
  try {
    let { mystery } = await bloomApi('/api/mystery');
    const previous = state.mystery?.cluesFound || [];
    for (const number of previous) {
      const clue = mystery.clues.find(item => item.clue_number === Number(number));
      if (clue && !clue.found) mystery = (await bloomApi(`/api/mystery/clues/${clue.clue_id}/found`, { method: 'POST', body: '{}' })).mystery;
    }
    state.mystery = { ...(state.mystery || {}), id: mystery.mystery_id, month: mystery.mystery_month.slice(0, 7), cluesFound: mystery.clues.filter(item => item.found).map(item => item.clue_number), clueIds: Object.fromEntries(mystery.clues.map(item => [item.clue_number, item.clue_id])), solved: mystery.solved };
    const monthLabel = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' }).format(new Date(`${mystery.mystery_month}T00:00:00Z`)).toLocaleUpperCase('ru');
    const eyebrow = bloomQuery('#mysteryView .mystery-page-hero .eyebrow'); if (eyebrow) eyebrow.textContent = `BLOOM AFTER DARK · ${monthLabel}`;
    const title = bloomQuery('#mysteryView .mystery-card h2'); if (title) title.textContent = mystery.title;
    const story = bloomQuery('#mysteryView .mystery-story'); if (story) story.textContent = mystery.story;
    const teaser = bloomQuery('.mystery-teaser'); if (teaser) { teaser.querySelector('small').textContent = `ТАЙНА ${monthLabel} · ТРИ ПОДСКАЗКИ`; teaser.querySelector('strong').textContent = mystery.title; }
    const revealText = bloomQuery('#mysteryReveal p:not(.eyebrow)'); if (revealText && mystery.reveal_text) revealText.textContent = mystery.reveal_text;
    persist(); bloomRenderMystery?.();
  } catch (error) { console.info('Тайна месяца пока остаётся локальной:', error.message); }
}
async function loadApiProfile() {
  try {
    const { profile } = await bloomApi('/api/profile');
    state.profile = { ...state.profile, name: profile.display_name, nickname: profile.username, bio: profile.bio, image: profile.avatar_url || '', color: profile.avatar_color, avatar: profile.display_name.slice(0, 1).toUpperCase() };
    state.signedIn = true;
    bloomQuery('#authOpen').textContent = state.signedIn ? 'Выйти' : 'Войти / регистрация';
    persist(); renderProfile();
  } catch (error) { console.info('Профиль пока остаётся локальным:', error.message); }
}
async function loadApiPreferences() {
  try {
    const { preferences } = await bloomApi('/api/preferences');
    setTheme(preferences.theme);
    if (typeof bloomApplySeasonEffect === 'function') bloomApplySeasonEffect(preferences.seasonal_effect, false);
  } catch (error) { console.info('Настройки пока остаются локальными:', error.message); }
}
let toastTimer;
function toast(message) { const box = bloomQuery('#toast'); box.textContent = message; box.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => box.classList.remove('show'), 2400); }
function openModal(title, subtitle, content, onSubmit) {
  bloomQuery('#modalContent').innerHTML = `<h2>${title}</h2><p>${subtitle}</p>${content}<button type="button" class="button button-wine modal-submit" id="modalSubmit">Готово <span>↗</span></button>`;
  bloomQuery('#modal').showModal();
  bloomQuery('#modalSubmit').onclick = () => { const result = onSubmit?.(); if (result !== false) bloomQuery('#modal').close(); };
}
function openAuth(mode = 'login') {
  const register = mode === 'register';
  bloomQuery('#modalContent').innerHTML = `<div class="auth-tabs"><button type="button" data-auth-mode="login" class="${register ? '' : 'active'}">Войти</button><button type="button" data-auth-mode="register" class="${register ? 'active' : ''}">Создать аккаунт</button></div><h2>${register ? 'Твоя история начинается здесь' : 'С возвращением'}</h2><p>${register ? 'Присоединяйся к людям, которые любят кино.' : 'Войди в свой Bloom и продолжи смотреть.'}</p><div class="modal-fields">${register ? `<label>Имя<input id="authName" autocomplete="name" placeholder="Как к тебе обращаться?"></label><label>Никнейм<input id="authNick" autocomplete="nickname" placeholder="Например, alina.mov"></label>` : ''}<label>Электронная почта<input id="authEmail" type="email" autocomplete="email" placeholder="you@example.com"></label><label>Пароль<input id="authPassword" type="password" minlength="8" autocomplete="${register ? 'new-password' : 'current-password'}" placeholder="Не меньше 8 символов"></label></div><button type="button" class="button button-wine modal-submit" id="modalSubmit">${register ? 'Создать аккаунт' : 'Войти'} <span>↗</span></button><p class="auth-demo-note">Профиль и данные сохраняются в базе Bloom.</p>`;
  bloomQuery('#modal').showModal();
  const authFields = bloomQuery('#modalContent .modal-fields');
  authFields.insertAdjacentHTML('afterend', '<p class="auth-form-hint">Никнейм: 2–30 букв, цифр, точка или подчёркивание. Пароль: от 8 символов.</p><p class="auth-form-message" id="authFormMessage" role="alert" aria-live="polite" hidden></p>');
  if (register) { bloomQuery('#authName').maxLength = 40; bloomQuery('#authNick').maxLength = 30; }
  bloomQuery('#authEmail').maxLength = 254;
  bloomQuery('#authPassword').maxLength = 128;
  const showAuthMessage = message => { const element = bloomQuery('#authFormMessage'); element.textContent = message; element.hidden = !message; };
  bloomQueryAll('.auth-tabs [data-auth-mode]').forEach(button => button.addEventListener('click', () => openAuth(button.dataset.authMode)));
  const submitButton = bloomQuery('#modalSubmit');
  const buttonLabel = submitButton.innerHTML;
  submitButton.onclick = async () => {
    const email = bloomQuery('#authEmail').value.trim().toLowerCase(), password = bloomQuery('#authPassword').value;
    showAuthMessage('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) { showAuthMessage('Проверь адрес электронной почты.'); return; }
    if (password.length < 8 || password.length > 128) { showAuthMessage('Пароль должен содержать от 8 до 128 символов.'); return; }
    let payload = { email, password }, endpoint = '/api/auth/login';
    if (register) {
      const name = bloomQuery('#authName').value.trim(), nickname = bloomQuery('#authNick').value.trim().replace(/^@/, '');
      if (!name || name.length > 40) { showAuthMessage('Укажи имя длиной до 40 символов.'); return; }
      if (!/^[\p{L}\p{N}._]{2,30}$/u.test(nickname)) { showAuthMessage('Никнейм должен содержать от 2 до 30 букв, цифр, точек или подчёркиваний.'); return; }
      payload = { ...payload, display_name: name, username: nickname }; endpoint = '/api/auth/register';
    }
    submitButton.disabled = true;
    submitButton.classList.add('is-loading');
    submitButton.innerHTML = '<svg class="button-bloom-loader" viewBox="0 0 48 48" aria-hidden="true"><g class="loader-petals"><ellipse cx="24" cy="9" rx="4.7" ry="9"/><ellipse cx="24" cy="9" rx="4.7" ry="9" transform="rotate(45 24 24)"/><ellipse cx="24" cy="9" rx="4.7" ry="9" transform="rotate(90 24 24)"/><ellipse cx="24" cy="9" rx="4.7" ry="9" transform="rotate(135 24 24)"/><ellipse cx="24" cy="9" rx="4.7" ry="9" transform="rotate(180 24 24)"/><ellipse cx="24" cy="9" rx="4.7" ry="9" transform="rotate(225 24 24)"/><ellipse cx="24" cy="9" rx="4.7" ry="9" transform="rotate(270 24 24)"/><ellipse cx="24" cy="9" rx="4.7" ry="9" transform="rotate(315 24 24)"/></g><circle cx="24" cy="24" r="3.4"/></svg><span>Открываем Bloom…</span>';
    try {
      await bloomApi(endpoint, { method: 'POST', body: JSON.stringify(payload) });
      localStorage.removeItem('bloom-fresh-v1');
      window.location.reload();
    } catch (error) { submitButton.disabled = false; submitButton.classList.remove('is-loading'); submitButton.innerHTML = buttonLabel; showAuthMessage(error.message); }
  };
}
function bloomIntoAuth(button, mode) {
  if (button.disabled) return;
  button.dataset.authButtonLabel = button.innerHTML;
  const flower = bloomQuery('#authGate .gate-brand .brand-flower').cloneNode(true);
  flower.classList.add('auth-transition-flower');
  flower.setAttribute('aria-hidden', 'true');
  button.replaceChildren(flower);
  button.disabled = true;
  button.classList.add('is-blooming');
  window.setTimeout(() => {
    button.classList.remove('is-blooming');
    button.disabled = false;
    button.innerHTML = button.dataset.authButtonLabel;
    openAuth(mode);
  }, 720);
}
function getMovie(id) { return movies.find(movie => Number(movie.id) === Number(id)); }
function avatarMarkup(person, sizeClass = '') {
  const profile = person.nickname === state.profile.nickname;
  const style = profile && person.image ? `style="background-image:url('${esc(person.image)}');background-size:cover;background-position:center;color:transparent"` : profile ? `style="background:${esc(person.color || '#9a7065')}"` : '';
  return `<span class="avatar ${sizeClass} ${esc(person.tone || '')}" ${style}>${profile && person.image ? '' : esc(person.avatar || person.name?.slice(0, 1) || '?')}</span>`;
}
function renderPosts() {
  const list = bloomQuery('#feedList');
  list.innerHTML = state.posts.map(post => { let textHtml=esc(post.text); if(post.clueId&&post.cluePhrase){const phrase=esc(post.cluePhrase);textHtml=textHtml.replace(phrase,`<span class="mystery-fragment" data-mystery-clue="${post.clueId}">${phrase}</span>`);} return `<article class="post-card card" data-post-id="${post.id}"><div class="post-head">${avatarMarkup({ nickname: post.author, avatar: post.avatar, tone: post.tone })}<div class="post-author"><strong>${esc(post.author)}</strong><small>${esc(post.time || 'только что')}${post.demo ? ' · ДЕМО' : ''}</small></div><button class="post-menu" aria-label="Действия с публикацией">···</button></div><p class="post-copy">${textHtml}</p>${post.art ? `<div class="post-art"><span class="art-title">${esc(post.film?.split(' · ')[0] || 'КАДР ИЗ ФИЛЬМА')}</span><span class="art-caption">A MOMENT THAT STAYS</span></div>` : ''}${post.film ? `<span class="post-film-tag">▣ ${esc(post.film)}</span>` : ''}${post.track ? `<span class="post-film-tag">♫ ${esc(post.track)}</span>` : ''}<div class="post-actions"><button class="post-action like-action ${post.liked ? 'liked' : ''}" data-action="like"><span>${post.liked ? '♥' : '♡'}</span>${post.likes || 0}</button><button class="post-action comment-action" data-action="comment"><span>◌</span>Комментировать</button><button class="post-action save-action" data-action="save"><span>⌑</span>Сохранить</button><span class="post-replies">${post.comments?.length || 0} комментариев</span></div>${post.comments?.length ? `<div class="inline-comments">${post.comments.slice(-2).map(comment => `<p><strong>${esc(comment.author)}:</strong> ${esc(comment.text)}</p>`).join('')}</div>` : ''}</article>`; }).join('');
  renderProfile();
  if (typeof bloomRenderMystery === 'function') bloomRenderMystery();
}
function movieCard(movie, saveButton = true) {
  const saved = state.watch.includes(movie.id);
  return `<article class="movie-card"><div class="movie-poster">${esc(movie.art).replaceAll('\n', '<br>')}</div><div class="movie-card-copy"><h3>${esc(movie.title)}</h3><p>${movie.year} · ${movie.genres.slice(0, 2).map(esc).join(' · ')}</p>${saveButton ? `<button data-movie-save="${movie.id}">${saved ? '✓ В кинотеке' : '♡ Смотреть позже'}</button>` : ''}</div></article>`;
}
function renderWatchlist() {
  const cards = state.watch.map(getMovie).filter(Boolean);
  bloomQuery('#watchlistGrid').innerHTML = cards.length ? cards.map(movie => movieCard(movie)).join('') : '<p class="empty-state">Пока пусто. Сохрани фильм из ленты или колеса выбора.</p>';
  bloomQuery('#profileMovies').innerHTML = cards.slice(0, 3).map(movie => movieCard(movie, false)).join('') || '<p class="empty-state">Добавь фильмы, которые захочется пересмотреть.</p>';
  bloomQuery('#watchCount').textContent = cards.length;
  bloomQuery('#statMovies').textContent = state.watchedFilms?.length ?? 0;
}
function renderProfile() {
  const p = state.profile;
  bloomQuery('#topNickname').textContent = p.nickname;
  bloomQuery('#topAvatar').textContent = p.avatar;
  bloomQuery('#topAvatar').style.background = p.color;
  if (p.image) { bloomQuery('#topAvatar').style.backgroundImage = `url("${p.image}")`; bloomQuery('#topAvatar').style.backgroundSize = 'cover'; bloomQuery('#topAvatar').textContent = ''; }
  bloomQuery('#composerAvatar').textContent = p.avatar;
  bloomQuery('#composerAvatar').style.background = p.color;
  bloomQuery('#profileAvatar').textContent = p.avatar;
  bloomQuery('#profileAvatar').style.background = p.color;
  [bloomQuery('#profileAvatar'), bloomQuery('#composerAvatar')].forEach(el => { el.style.backgroundImage = p.image ? `url("${p.image}")` : ''; el.style.backgroundSize = 'cover'; el.style.backgroundPosition = 'center'; if (p.image) el.textContent = ''; });
  bloomQuery('#profileDisplayName').textContent = p.name;
  bloomQuery('#profileHandle').textContent = '@' + p.nickname.replace(/^@/, '');
  bloomQuery('#profileBio').textContent = p.bio;
  bloomQuery('#statPosts').textContent = state.posts.filter(post => post.author === p.nickname && !post.demo).length;
  const ownPosts = state.posts.filter(post => post.author === p.nickname && !post.demo).slice(0, 2);
  bloomQuery('#profilePosts').innerHTML = ownPosts.map(post => `<article class="post-card card"><div class="post-head">${avatarMarkup({ nickname: post.author, avatar: post.avatar, tone: post.tone })}<div class="post-author"><strong>${esc(post.author)}</strong><small>${esc(post.time)}</small></div></div><p class="post-copy">${esc(post.text)}</p>${post.film ? `<span class="post-film-tag">▣ ${esc(post.film)}</span>` : ''}</article>`).join('') || '<p class="empty-state">Твои публикации и ответы появятся здесь.</p>';
}
function renderTracks() {
  const tracks = state.tracks;
  bloomQuery('#trackList').innerHTML = tracks.map((track, index) => `<div class="track-row"><span class="track-index">${String(index + 1).padStart(2, '0')}</span><span class="track-cover">♫</span><span class="track-details"><strong>${esc(track.title)}</strong><small>${esc(track.artist)} · ${esc(track.album)}</small></span><span class="track-duration">${esc(track.duration || '—')}</span><button class="track-heart" data-track="${index}" aria-label="Добавить трек">${state.favoriteTracks?.includes(`${track.title}|${track.artist}`) ? '♥' : '♡'}</button></div>`).join('');
}
function renderRooms() {
  bloomQuery('#roomList').innerHTML = state.rooms.map((room, index) => `<article class="room-card"><div class="room-card-poster">${esc(room.art).replaceAll('\n', '<br>')}</div><div class="room-info"><p class="eyebrow">${index === 0 ? 'ПРИГЛАШЕНИЕ ОТ ' + esc(room.host).toUpperCase() : 'КОМНАТА BLOOM'}${room.demo ? ' · ДЕМО' : ''}</p><h3>${esc(room.name)}</h3><p>${esc(room.film)} · ${esc(room.time)}</p></div><button class="button button-wine" data-room-join="${index}">Войти →</button></article>`).join('') || '<p class="empty-state">Пока нет комнат. Создай свою и пригласи друзей.</p>';
  bloomQuery('#roomNavCount').textContent = state.rooms.length;
}
function renderCollections() {
  bloomQuery('#collectionGrid').innerHTML = `<button class="collection-card" data-collection="date"><h3>Вечер вдвоём</h3><p>8 фильмов · ${esc(state.profile.nickname)}</p></button><button class="collection-card" data-collection="later"><h3>Смотреть позже</h3><p>${state.watch.length} фильма · твоя подборка</p></button><button class="collection-card" data-collection="rewatch"><h3>Пересмотреть</h3><p>12 фильмов · уютная классика</p></button><button class="collection-card" id="createCollectionCard"><h3>＋ Новая подборка</h3><p>Собери фильмы под настроение</p></button>`;
}
function renderAll() { renderPosts(); renderWatchlist(); renderTracks(); renderRooms(); renderCollections(); }
function setTheme(theme) {
  if (!['bloom', 'olive', 'blue', 'wine'].includes(theme)) return;
  state.theme = theme;
  document.body.classList.remove('theme-bloom', 'theme-olive', 'theme-blue', 'theme-wine');
  document.body.classList.add(`theme-${theme}`);
  bloomQueryAll('[data-theme]').forEach(button => button.classList.toggle('selected', button.dataset.theme === theme));
  persist();
}
function showView(name) {
  const view = document.getElementById(`${name}View`);
  if (!view) return;
  bloomQueryAll('.view').forEach(section => section.classList.toggle('active', section === view));
  bloomQueryAll('.nav-link,.mobile-nav button').forEach(button => button.classList.toggle('active', button.dataset.view === name));
  bloomQuery('#rightRail').hidden = name !== 'feed';
  const main = bloomQuery('#mainContent'); main.dataset.pageTurn = 'next'; main.classList.remove('cinema-transition'); void main.offsetWidth; main.classList.add('cinema-transition');
  setTimeout(() => main.classList.remove('cinema-transition'), 620);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
bloomQueryAll('[data-view]').forEach(button => button.addEventListener('click', () => showView(button.dataset.view)));
document.addEventListener('click', event => { const themeButton = event.target.closest('[data-theme]'); if (themeButton) { setTheme(themeButton.dataset.theme); bloomApi('/api/preferences', { method: 'PUT', body: JSON.stringify({ theme: themeButton.dataset.theme }) }).catch(error => toast(error.message)); } });
bloomQuery('#themeToggle').addEventListener('click', () => { document.body.classList.toggle('light-mode'); bloomQuery('#themeToggle').textContent = document.body.classList.contains('light-mode') ? '☼' : '◐'; });
bloomQuery('#openAppearance').addEventListener('click', () => bloomQuery('#appearanceDialog').showModal());
bloomQuery('#closeAppearance').addEventListener('click', () => bloomQuery('#appearanceDialog').close());
bloomQuery('#appearanceDialog').addEventListener('click', event => { if (event.target === bloomQuery('#appearanceDialog')) bloomQuery('#appearanceDialog').close(); });
bloomQuery('#openProfile').addEventListener('click', () => showView('profile'));
bloomQuery('#authOpen').addEventListener('click', async () => { if (!state.signedIn) return openAuth('login'); try { await bloomApi('/api/auth/logout', { method: 'POST', body: '{}' }); } catch {} localStorage.removeItem('bloom-fresh-v1'); window.location.reload(); });
bloomQuery('#postForm').addEventListener('submit', event => {
  event.preventDefault(); const text = bloomQuery('#postText').value.trim(); if (!text) return;
  const form = bloomQuery('#postForm'), submit = form.querySelector('[type="submit"]');
  const filmLabel = form.dataset.film || '', movie = movies.find(item => filmLabel.startsWith(item.title));
  submit.disabled = true;
  bloomApi('/api/posts', { method: 'POST', body: JSON.stringify({ body: text, film: movie ? { title: movie.title, year: movie.year } : null }) }).then(({ post }) => {
    state.posts.unshift(postFromApi(post)); bloomQuery('#postText').value = ''; form.dataset.film = ''; form.dataset.track = ''; persist(); renderPosts(); toast('Момент сохранён в Bloom');
  }).catch(error => toast(error.message)).finally(() => { submit.disabled = false; });
});
bloomQuery('#feedList').addEventListener('click', event => {
  const mysteryClue=event.target.closest('[data-mystery-clue]'); if(mysteryClue){if(typeof bloomFindMysteryClue==='function')bloomFindMysteryClue(Number(mysteryClue.dataset.mysteryClue));return;}
  const action = event.target.closest('[data-action]'); if (!action) return;
  const post = state.posts.find(item => String(item.id) === action.closest('[data-post-id]').dataset.postId); if (!post) return;
  if (action.dataset.action === 'like') {
    if (post.apiBacked) bloomApi(`/api/posts/${post.id}/likes/toggle`, { method: 'POST', body: '{}' }).then(result => { post.liked = result.liked; post.likes = result.likes; persist(); renderPosts(); }).catch(error => toast(error.message));
    else { post.liked = !post.liked; post.likes = Math.max(0, (post.likes || 0) + (post.liked ? 1 : -1)); action.classList.toggle('liked', post.liked); action.innerHTML = `<span>${post.liked ? '♥' : '♡'}</span>${post.likes}`; action.classList.remove('heart-pop'); void action.offsetWidth; if (post.liked) action.classList.add('heart-pop'); persist(); }
  }
  if (action.dataset.action === 'save') { const id = post.film && movies.find(movie => post.film.startsWith(movie.title))?.id; if (id) { action.closest('.post-card').classList.add('poster-saving'); toggleWatch(id); setTimeout(() => action.closest('.post-card')?.classList.remove('poster-saving'), 700); } else toast('Добавь к публикации название фильма, чтобы сохранить его'); }
  if (action.dataset.action === 'comment') openModal('Обсудить фильм', `Ответ для ${post.author}`, '<div class="modal-fields"><label>Твой комментарий<textarea id="commentText" placeholder="Поделись впечатлением…"></textarea></label></div>', () => { const text = bloomQuery('#commentText').value.trim(); if (!text) { toast('Напиши комментарий'); return false; } if (post.apiBacked) { bloomApi(`/api/posts/${post.id}/comments`, { method: 'POST', body: JSON.stringify({ body: text }) }).then(() => loadApiPosts()).catch(error => toast(error.message)); } else { post.comments = post.comments || []; post.comments.push({ author: state.profile.nickname, text }); persist(); renderPosts(); } toast('Комментарий добавлен'); });
});
function toggleWatch(id) {
  const movie = getMovie(id);
  if (!movie) return toast('Не удалось найти фильм в каталоге');
  const previous = [...state.watch], exists = state.watch.includes(id);
  state.watch = exists ? state.watch.filter(item => item !== id) : [...state.watch, id];
  persist(); renderWatchlist();
  bloomApi('/api/watchlist/toggle', { method: 'POST', body: JSON.stringify({ film: { title: movie.title, year: movie.year } }) })
    .then(({ items }) => applyApiWatchlist(items))
    .catch(error => { state.watch = previous; persist(); renderWatchlist(); if (typeof bloomRenderAll === 'function') bloomRenderAll(); toast(error.message); });
  toast(exists ? 'Фильм убран из списка' : 'Фильм добавлен в «Смотреть позже»');
}
document.addEventListener('click', event => {
  const save = event.target.closest('[data-movie-save]'); if (save) { const id = Number(save.dataset.movieSave); save.closest('.movie-card')?.classList.add('poster-saving'); setTimeout(() => { toggleWatch(id); const updated = document.querySelector(`[data-movie-save="${id}"]`); updated?.closest('.movie-card')?.classList.add('poster-saved'); }, 220); }
  const nav = event.target.closest('[data-view]'); if (nav) showView(nav.dataset.view);
});
bloomQuery('#editProfile').addEventListener('click', () => openModal('Твой профиль', 'Добавь немного деталей о себе.', `<div class="modal-fields"><label>Имя<input id="editName" maxlength="40" value="${esc(state.profile.name)}"></label><label>Никнейм<input id="editNick" maxlength="30" value="${esc(state.profile.nickname)}"></label><label>О себе<textarea id="editBio" maxlength="180">${esc(state.profile.bio)}</textarea></label><label>Цвет постера<input id="editColor" type="color" value="${esc(state.profile.color)}"></label><label>Или ссылка на фото аватара<input id="editImage" type="url" placeholder="https://…" value="${esc(state.profile.image)}"></label><label>Буква аватара<input id="editAvatar" maxlength="2" value="${esc(state.profile.avatar)}"></label></div>`, () => { const name = bloomQuery('#editName').value.trim(), nick = bloomQuery('#editNick').value.trim().replace(/^@/, ''); if (!name || !nick) { toast('Имя и никнейм обязательны'); return false; } const payload = { display_name: name, username: nick, bio: bloomQuery('#editBio').value.trim(), avatar_color: bloomQuery('#editColor').value, avatar_url: bloomQuery('#editImage').value.trim() }; bloomApi('/api/profile', { method: 'PATCH', body: JSON.stringify(payload) }).then(({ profile }) => { state.profile = { ...state.profile, name: profile.display_name, nickname: profile.username, bio: profile.bio, color: profile.avatar_color, image: profile.avatar_url || '', avatar: bloomQuery('#editAvatar').value.trim() || name[0] }; persist(); renderAll(); bloomQuery('#modal').close(); toast('Профиль сохранён в Bloom'); }).catch(error => toast(error.message)); return false; }));
function startRoomCountdown() { const overlay = bloomQuery('#screenCountdown'), number = bloomQuery('#countdownNumber'), caption = bloomQuery('#countdownCaption'); overlay.hidden = false; let count = 3; number.textContent = count; caption.textContent = 'Устраивайся поудобнее'; const tick = () => { count -= 1; if (count > 0) { number.textContent = count; number.classList.remove('count-pop'); void number.offsetWidth; number.classList.add('count-pop'); setTimeout(tick, 850); } else { number.textContent = '✦'; number.classList.add('count-pop'); caption.textContent = 'Хорошего просмотра'; setTimeout(() => { overlay.hidden = true; number.classList.remove('count-pop'); }, 1300); } }; setTimeout(tick, 850); }
bloomQuery('#createRoom').addEventListener('click', () => openModal('Новая кинокомната', 'Выбери фильм и позови друзей на общий просмотр.', `<div class="modal-fields"><label>Название комнаты<input id="roomName" placeholder="Например, кино и какао"></label><label>Фильм<select id="roomFilm">${movies.map(movie => `<option value="${movie.id}">${esc(movie.title)} · ${movie.year}</option>`).join('')}</select></label><label>Когда смотрим<input id="roomTime" placeholder="Сегодня, 21:00" value="Сегодня, 21:00"></label><label>Ссылка на легальный просмотр, если есть<input id="roomLink" type="url" placeholder="https://…"></label></div>`, () => { const movie = getMovie(bloomQuery('#roomFilm').value), name = bloomQuery('#roomName').value.trim() || `Смотрим «${movie.title}»`; bloomApi('/api/rooms', { method: 'POST', body: JSON.stringify({ name, film: { title: movie.title, year: movie.year }, scheduled_at: bloomQuery('#roomTime').value.trim() || 'Скоро' }) }).then(({ room }) => { state.rooms.unshift(roomFromApi(room)); persist(); renderRooms(); if (typeof bloomRenderRooms === 'function') bloomRenderRooms(); bloomQuery('#modal').close(); toast('Комната сохранена — билет уже ждёт друзей'); }).catch(error => toast(error.message)); return false; }));
bloomQuery('#roomList').addEventListener('click', event => { const button = event.target.closest('[data-room-join]'); if (!button) return; const room = state.rooms[Number(button.dataset.roomJoin)]; if (!room?.apiBacked) return startRoomCountdown(); bloomApi(`/api/rooms/${room.id}/join`, { method: 'POST', body: '{}' }).then(() => startRoomCountdown()).catch(error => toast(error.message)); });
bloomQuery('#newCollection').addEventListener('click', () => openModal('Новая подборка', 'Придумай настроение для своей кинотеки.', `<div class="modal-fields"><label>Название подборки<input id="collectionName" placeholder="Фильмы на дождливый вечер"></label><label>Описание<textarea id="collectionDescription" placeholder="Для какого вечера эти фильмы?"></textarea></label><label>Добавить фильмы<select id="collectionMovies" multiple size="5">${movies.map(movie => `<option value="${movie.id}">${esc(movie.title)}</option>`).join('')}</select></label><label class="check-label"><input id="collectionPublic" type="checkbox"> Поделиться подборкой в ленте</label></div>`, () => { const name = bloomQuery('#collectionName').value.trim(); if (!name) { toast('Добавь название'); return false; } const description = bloomQuery('#collectionDescription').value.trim(), isPublic = bloomQuery('#collectionPublic').checked; const films = [...bloomQuery('#collectionMovies').selectedOptions].map(option => getMovie(Number(option.value))).filter(Boolean).map(movie => ({ title: movie.title, year: movie.year })); bloomApi('/api/collections', { method: 'POST', body: JSON.stringify({ name, description, isPublic, films }) }).then(() => { loadApiCollections(); if (isPublic) { bloomApi('/api/posts', { method: 'POST', body: JSON.stringify({ body: `Моя новая подборка «${name}»: ${description || 'фильмы под настроение'}` }) }).then(({ post }) => { state.posts.unshift(postFromApi(post)); persist(); renderPosts(); }).catch(() => {}); } bloomQuery('#modal').close(); toast(`Подборка «${name}» сохранена`); }).catch(error => toast(error.message)); return false; }));
bloomQuery('#collectionGrid').addEventListener('click', event => { if (event.target.closest('#createCollectionCard')) bloomQuery('#newCollection').click(); });
bloomQuery('#tonightSave').addEventListener('click', () => { const movie = movies.find(item => item.title === 'Перед закатом'); if (!movie) return toast('Фильм появится в каталоге позже'); if (!state.watch.includes(movie.id)) toggleWatch(movie.id); bloomQuery('#tonightSave').textContent = '✓ Уже в кинотеке'; toast('«Перед закатом» ждёт тебя в кинотеке'); });
let wheelRotation = 0, lastWinner = null, resultSaved = false, activeMood = null;
const moodGenres = { cozy: ['Комедия', 'Мелодрама', 'Анимация'], mystery: ['Триллер', 'Фантастика'], romance: ['Мелодрама'], laugh: ['Комедия', 'Анимация'], escape: ['Фантастика', 'Приключения', 'Фэнтези'] };
bloomQueryAll('[data-mood]').forEach(button => button.addEventListener('click', () => { activeMood = activeMood === button.dataset.mood ? null : button.dataset.mood; bloomQueryAll('[data-mood]').forEach(chip => chip.classList.toggle('active', chip.dataset.mood === activeMood)); }));
bloomQueryAll('[data-source]').forEach(tab => tab.addEventListener('click', () => { bloomQueryAll('[data-source]').forEach(item => item.classList.toggle('active', item === tab)); }));
bloomQuery('#spinButton').addEventListener('click', () => { const source = bloomQuery('.choice-tabs .active')?.dataset.source; const genre = bloomQuery('#genreSelect').value; const collection = bloomQuery('#collectionSelect').value; const selectedIds = state.activeCollectionIds || (collection === 'date' ? state.collection : state.watch); let pool = source === 'mine' ? selectedIds.map(getMovie).filter(Boolean) : movies.slice(); if (genre !== 'all') pool = pool.filter(movie => movie.genres.includes(genre)); if (activeMood) pool = pool.filter(movie => moodGenres[activeMood].some(item => movie.genres.includes(item))); if (!pool.length) { toast('Для этого настроения в выбранной подборке пока нет фильмов'); return; } const winner = pool[Math.floor(Math.random() * pool.length)]; const slice = 360 / pool.length; const index = pool.indexOf(winner); wheelRotation += 360 * 5 + (360 - (index + .5) * slice); const wheel = bloomQuery('#wheel'); wheel.classList.remove('winner'); wheel.style.transform = `rotate(${wheelRotation}deg)`; wheel.classList.add('spinning'); bloomQuery('#rouletteResult').classList.remove('result-reveal'); lastWinner = winner; resultSaved = false; bloomQuery('#resultTitle').textContent = winner.title; bloomQuery('#resultMeta').textContent = `${activeMood ? 'Под твоё настроение · ' : ''}${winner.year} · ${winner.genres.join(' · ')} · ${winner.note}`; bloomQuery('#resultSave').textContent = state.watch.includes(winner.id) ? '✓ В кинотеке' : '♡ Смотреть позже'; setTimeout(() => { wheel.classList.remove('spinning'); wheel.classList.add('winner'); bloomQuery('#rouletteResult').classList.add('result-reveal'); }, 3300); });
bloomQuery('#resultSave').addEventListener('click', () => { if (!lastWinner) { showView('roulette'); return; } toggleWatch(lastWinner.id); bloomQuery('#resultSave').textContent = state.watch.includes(lastWinner.id) ? '✓ В кинотеке' : '♡ Смотреть позже'; });
let playing = false, trackIndex = 0, trackPosition = 0, dragStartAngle = 0, dragStartPosition = 0, scrubPointerId = null, scrubLastAngle = 0, scrubDelta = 0, musicTimer = null;
function startDemoMusicTimer() { clearInterval(musicTimer); musicTimer=setInterval(()=>{const duration=trackDuration(state.tracks[trackIndex]);if(!duration)return;trackPosition+=1;if(trackPosition>=duration){setTrack(trackIndex+1);bloomQuery('#record').classList.add('playing');}else updateSeek();},1000); }
function playMusic() { playing = !playing; bloomQuery('#record').classList.toggle('playing', playing); bloomQuery('.turntable-scene').classList.toggle('top-view', playing); bloomQuery('#musicPlay').textContent = playing ? 'Ⅱ' : '▶'; bloomQuery('#musicPlaySecondary').textContent = playing ? 'Ⅱ' : '▶'; bloomQuery('#sidePlay').textContent = playing ? 'Ⅱ' : '▶'; clearInterval(musicTimer); const audio=bloomQuery('#audioPlayer'), track=state.tracks[trackIndex]; if(track?.audioUrl){if(playing)audio.play().catch(()=>toast('Не удалось воспроизвести выбранный аудиофайл'));else audio.pause();}else if(playing)startDemoMusicTimer(); toast(playing ? (track?.audioUrl ? 'Песня играет' : 'Это демо-трек. Добавь к нему аудиофайл, чтобы услышать музыку.') : 'Музыка на паузе'); }
bloomQuery('#musicPlay').addEventListener('click', playMusic); bloomQuery('#musicPlaySecondary').addEventListener('click', playMusic); bloomQuery('#sidePlay').addEventListener('click', playMusic);
function trackDuration(track) { const parts = String(track?.duration || '0:00').split(':').map(Number); return parts.length === 2 && parts.every(Number.isFinite) ? parts[0] * 60 + parts[1] : 0; }
function formatTime(seconds) { return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`; }
function updateSeek() { const track = state.tracks[trackIndex]; const duration = trackDuration(track); const progress = duration ? trackPosition / duration : 0; bloomQuery('#progressBar').style.width = `${Math.min(100, Math.max(0, progress * 100))}%`; bloomQuery('#elapsedTime').textContent = formatTime(trackPosition); bloomQuery('#totalTime').textContent = track.duration || '—'; const disc=bloomQuery('#record'); disc.setAttribute('aria-valuemax',String(duration)); disc.setAttribute('aria-valuenow',String(Math.round(trackPosition))); disc.setAttribute('aria-valuetext',formatTime(trackPosition)+' из '+(track.duration||'—')); }
const recordPalettes = [['#bd718d','#f6d5dc'],['#b89459','#f5e3ad'],['#6985a7','#d6e0f0'],['#8875ac','#e9d8fa'],['#7c9272','#e1efc9'],['#a06d4d','#ead0b7'],['#547e8c','#d9bbc7']];
function paletteForTrack(track) { const key = `${track.artist} ${track.title} ${track.album}`.toLocaleLowerCase(); if(key.includes('sailor song')||key.includes('gigi perez')) return recordPalettes[6]; let hash=0; for(const character of key) hash=(hash*31+character.codePointAt(0))>>>0; return recordPalettes[hash%recordPalettes.length]; }
function setTrack(index) { if (!state.tracks.length) return; trackIndex = (index + state.tracks.length) % state.tracks.length; trackPosition = 0; const track = state.tracks[trackIndex]; const [vinylColor,labelColor]=paletteForTrack(track); const disc = bloomQuery('#record'); disc.style.setProperty('--vinyl-tint',vinylColor); disc.classList.remove('record-changing'); void disc.offsetWidth; disc.classList.add('record-changing'); setTimeout(() => disc.classList.remove('record-changing'), 680); bloomQuery('#currentTrack').classList.remove('track-title-in'); void bloomQuery('#currentTrack').offsetWidth; bloomQuery('#currentTrack').classList.add('track-title-in'); bloomQuery('#currentTrack').textContent = track.title; bloomQuery('#currentArtist').innerHTML = `${esc(track.artist)} <span>·</span> ${esc(track.album)}`; bloomQuery('#sideTrack').textContent = track.title; bloomQuery('#sideArtist').textContent = track.artist; bloomQuery('#recordLabelText').innerHTML = `<b>${esc(track.title)}</b><small>${esc(track.artist)}</small>`; bloomQuery('#recordLabel').style.setProperty('--label-color',`linear-gradient(145deg,${labelColor},${vinylColor})`); const audio=bloomQuery('#audioPlayer'); if(track.audioUrl){clearInterval(musicTimer);if(audio.src!==track.audioUrl){audio.pause();audio.src=track.audioUrl;audio.load();}if(playing)audio.play().catch(()=>toast('Не удалось открыть этот аудиофайл'));}else{if(audio.src){audio.pause();audio.removeAttribute('src');audio.load();}if(playing)startDemoMusicTimer();} updateSeek(); renderTracks(); }
bloomQuery('#nextTrack').addEventListener('click', () => setTrack(trackIndex + 1)); bloomQuery('#prevTrack').addEventListener('click', () => setTrack(trackIndex - 1));
bloomQuery('#trackList').addEventListener('click', event => { const row = event.target.closest('.track-row'); if (!row) return; if (event.target.closest('.track-heart')) { const index = Number(event.target.dataset.track), track = state.tracks[index]; if (track.apiId) { bloomApi(`/api/tracks/${track.apiId}/favorite`, { method: 'DELETE' }).then(({ tracks }) => { applyApiTracks(tracks); toast('Трек убран из твоей музыки'); }).catch(error => toast(error.message)); } else { const key = `${track.title}|${track.artist}`; state.favoriteTracks = state.favoriteTracks || []; state.favoriteTracks = state.favoriteTracks.includes(key) ? state.favoriteTracks.filter(item => item !== key) : [...state.favoriteTracks, key]; persist(); renderTracks(); } return; } setTrack(Number(row.querySelector('.track-index').textContent) - 1); showView('music'); });
bloomQuery('#progressTrack').addEventListener('pointerdown', event => { const rect = event.currentTarget.getBoundingClientRect(); const duration = trackDuration(state.tracks[trackIndex]); trackPosition = Math.max(0, Math.min(duration, ((event.clientX - rect.left) / rect.width) * duration)); if(state.tracks[trackIndex]?.audioUrl&&Number.isFinite(bloomQuery('#audioPlayer').duration))bloomQuery('#audioPlayer').currentTime=trackPosition; updateSeek(); });
const audioPlayer=bloomQuery('#audioPlayer'); audioPlayer.addEventListener('timeupdate',()=>{if(!state.tracks[trackIndex]?.audioUrl)return;trackPosition=audioPlayer.currentTime;updateSeek();}); audioPlayer.addEventListener('loadedmetadata',()=>{if(!state.tracks[trackIndex]?.audioUrl||!Number.isFinite(audioPlayer.duration))return;state.tracks[trackIndex].duration=formatTime(audioPlayer.duration);updateSeek();renderTracks();}); audioPlayer.addEventListener('ended',()=>{if(state.tracks[trackIndex]?.audioUrl){setTrack(trackIndex+1);bloomQuery('#record').classList.add('playing');}});
const record = bloomQuery('#record');
function pointerAngle(event) { const rect = record.getBoundingClientRect(); return Math.atan2(event.clientY - (rect.top + rect.height / 2), event.clientX - (rect.left + rect.width / 2)) * 180 / Math.PI; }
record.setAttribute('role','slider'); record.setAttribute('tabindex','0'); record.setAttribute('aria-label','Перемотка по пластинке');
record.addEventListener('pointerdown', event => { if (event.button !== undefined && event.button !== 0) return; scrubPointerId=event.pointerId; dragStartAngle=pointerAngle(event); scrubLastAngle=dragStartAngle; scrubDelta=0; dragStartPosition=trackPosition; record.classList.add('scrubbing'); try { record.setPointerCapture(event.pointerId); } catch {} event.preventDefault(); });
record.addEventListener('pointermove', event => { if (scrubPointerId !== event.pointerId) return; const angle=pointerAngle(event); let step=angle-scrubLastAngle; if(step>180)step-=360; if(step< -180)step+=360; scrubDelta+=step; scrubLastAngle=angle; const duration=trackDuration(state.tracks[trackIndex]); trackPosition=Math.max(0,Math.min(duration,dragStartPosition+scrubDelta/360*duration)); if(state.tracks[trackIndex]?.audioUrl&&Number.isFinite(audioPlayer.duration))audioPlayer.currentTime=trackPosition; updateSeek(); });
function endRecordScrub(event) { if(scrubPointerId!==event.pointerId)return; scrubPointerId=null; record.classList.remove('scrubbing'); if(playing)record.classList.add('playing'); }
record.addEventListener('pointerup',endRecordScrub); record.addEventListener('pointercancel',endRecordScrub); record.addEventListener('lostpointercapture',endRecordScrub);
record.addEventListener('keydown',event=>{const duration=trackDuration(state.tracks[trackIndex]);const steps={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5,PageUp:15,PageDown:-15};if(!(event.key in steps))return;event.preventDefault();trackPosition=Math.max(0,Math.min(duration,trackPosition+steps[event.key]));if(state.tracks[trackIndex]?.audioUrl&&Number.isFinite(audioPlayer.duration))audioPlayer.currentTime=trackPosition;updateSeek();});
bloomQuery('#addTrack').addEventListener('click', () => bloomQuery('#addSong').click());
bloomQuery('#addSong').addEventListener('click', () => openModal('Добавить музыку', 'Прикрепи аудиофайл. Если трек уже есть, укажи точно те же название и исполнителя. Файл сохранится в этом браузере.', '<div class="modal-fields"><label>Название песни<input id="trackTitle" maxlength="120" placeholder="Название трека"></label><label>Исполнитель<input id="trackArtist" maxlength="120" placeholder="Кто исполняет"></label><label>Альбом или фильм<input id="trackAlbum" maxlength="160" placeholder="Альбом, фильм, год"></label><label>Аудиофайл<input id="trackAudioFile" type="file" accept="audio/*" required></label></div>', () => { const title = bloomQuery('#trackTitle').value.trim(), artist = bloomQuery('#trackArtist').value.trim(), album = bloomQuery('#trackAlbum').value.trim(), file=bloomQuery('#trackAudioFile').files[0]; if (!title || !artist || !file) { toast('Укажи название, исполнителя и выбери аудиофайл'); return false; } bloomApi('/api/tracks', { method: 'POST', body: JSON.stringify({ title, artist, album }) }).then(async ({ tracks }) => { applyApiTracks(tracks); const index=state.tracks.findIndex(item=>item.title.toLowerCase()===title.toLowerCase()&&item.artist.toLowerCase()===artist.toLowerCase()); if(index>=0){await saveAudioFile(state.tracks[index],file);setTrack(index);} persist(); bloomQuery('#modal').close(); toast('Аудиофайл добавлен, можно слушать'); }).catch(error => toast(error.message)); return false; }));
bloomQuery('#attachFilm').addEventListener('click', () => openModal('Добавить фильм к посту', 'Выбери фильм, о котором рассказываешь.', `<div class="modal-fields"><label>Фильм<select id="postFilm">${movies.map(movie => `<option value="${movie.id}">${esc(movie.title)} · ${movie.year}</option>`).join('')}</select></label></div>`, () => { const movie = getMovie(bloomQuery('#postFilm').value); bloomQuery('#postForm').dataset.film = `${movie.title} · ${movie.year}`; toast(`К посту добавлен фильм «${movie.title}»`); }));
bloomQuery('#attachMusic').addEventListener('click', () => openModal('Добавить музыку к посту', 'Выбери трек из своей коллекции.', `<div class="modal-fields"><label>Трек<select id="postTrack">${state.tracks.map((track, index) => `<option value="${index}">${esc(track.title)} — ${esc(track.artist)}</option>`).join('')}</select></label></div>`, () => { const track = state.tracks[Number(bloomQuery('#postTrack').value)]; bloomQuery('#postForm').dataset.track = `${track.title} — ${track.artist}`; toast('Музыка добавлена к посту'); }));
bloomQuery('#findFriends').addEventListener('click', () => toast('Скоро здесь появится поиск друзей Bloom'));
bloomQuery('#loadMore').addEventListener('click', () => toast('Ты посмотрела все новые истории'));
bloomQuery('#rightRail').addEventListener('click', event => {
  const button = event.target.closest('[data-invite]'); if (!button) return;
  const friend = button.dataset.invite;
  openModal(`Пригласить ${friend}`, 'Выбери комнату и напиши пару слов — мы напечатаем билет.', `<div class="modal-fields"><label>Кинокомната<select id="inviteRoom">${state.rooms.map((room, index) => `<option value="${index}">${esc(room.name)} · ${esc(room.film)}</option>`).join('') || '<option value="new">Новая комната</option>'}</select></label><label>Записка на билете<textarea id="inviteNote" maxlength="90">Давно не смотрели ничего вместе. Как насчёт кино сегодня?</textarea></label></div>`, () => {
    const room = state.rooms[Number(bloomQuery('#inviteRoom').value)] || state.rooms[0];
    if (!room?.id) { toast('Сначала создай кинокомнату'); return false; }
    const note = bloomQuery('#inviteNote').value.trim() || 'Пойдём смотреть кино вместе?';
    bloomApi(`/api/rooms/${room.id}/invitations`, { method: 'POST', body: JSON.stringify({ recipient: friend, note }) }).then(() => {
      bloomQuery('#printedTitle').textContent = room.name; bloomQuery('#printedFilm').textContent = room.film; bloomQuery('#printedNote').textContent = note; bloomQuery('#printedTo').textContent = `ДЛЯ ${friend.toUpperCase()}`;
      bloomQuery('#printerCaption').textContent = `Печатаем билет для ${friend}…`;
      const stage = bloomQuery('#printerStage'); stage.hidden = false; stage.classList.remove('printed', 'printing'); void stage.offsetWidth; stage.classList.add('printing'); bloomQuery('#modal').close();
      setTimeout(() => { stage.classList.remove('printing'); stage.classList.add('printed'); bloomQuery('#printerCaption').textContent = 'Билет готов — приглашение отправлено ✦'; }, 2200);
    }).catch(error => toast(error.message));
    return false;
  });
});
bloomQuery('.invite-online').addEventListener('click', () => bloomQuery('#rightRail [data-invite="maria.frames"]').click());
let bloomActiveInvitation = null;
async function bloomCheckIncomingInvitations() {
  if (!document.body.classList.contains('bloom-authenticated')) return;
  try {
    const { invitations } = await bloomApi('/api/invitations');
    const seen = new Set(JSON.parse(localStorage.getItem('bloom-seen-invitations') || '[]').map(String));
    const invite = invitations.find(item => item.recipient === state.profile.nickname && item.status === 'pending' && !seen.has(String(item.invitation_id)));
    if (!invite) return;
    bloomActiveInvitation = invite;
    seen.add(String(invite.invitation_id)); localStorage.setItem('bloom-seen-invitations', JSON.stringify([...seen].slice(-100)));
    bloomQuery('#printedTitle').textContent = invite.room_name; bloomQuery('#printedFilm').textContent = 'Совместный просмотр в Bloom'; bloomQuery('#printedNote').textContent = invite.note || 'Давно не смотрели ничего вместе. Пойдём?'; bloomQuery('#printedTo').textContent = 'ОТ ' + invite.sender.toUpperCase();
    bloomQuery('#printerCaption').textContent = invite.sender + ' приглашает тебя на сеанс';
    bloomQuery('#incomingTicketActions').hidden = false;
    const stage = bloomQuery('#printerStage'); stage.hidden = false; stage.classList.remove('printed', 'printing'); void stage.offsetWidth; stage.classList.add('printing');
    setTimeout(() => { stage.classList.remove('printing'); stage.classList.add('printed'); }, 1800);
  } catch (error) { console.info('Входящие приглашения пока недоступны:', error.message); }
}
bloomQuery('#incomingTicketActions')?.addEventListener('click', async event => {
  const button = event.target.closest('[data-invitation-action]'); if (!button || !bloomActiveInvitation) return;
  const status = button.dataset.invitationAction; button.disabled = true;
  try {
    await bloomApi('/api/invitations/' + bloomActiveInvitation.invitation_id + '/respond', { method: 'POST', body: JSON.stringify({ status }) });
    bloomQuery('#printerCaption').textContent = status === 'accepted' ? 'Билет принят · до встречи в кинозале ✦' : 'Приглашение отклонено';
    bloomQuery('#incomingTicketActions').hidden = true;
    if (status === 'accepted') setTimeout(() => { bloomQuery('#printerClose').click(); showView('rooms'); startRoomCountdown(); }, 900);
    else setTimeout(() => bloomQuery('#printerClose').click(), 1100);
    bloomActiveInvitation = null;
  } catch (error) { button.disabled = false; toast(error.message); }
});
bloomQuery('#printerClose').addEventListener('click', () => { bloomQuery('#printerStage').hidden = true; bloomQuery('#printerStage').classList.remove('printed', 'printing'); const actions=bloomQuery('#incomingTicketActions'); if(actions){ actions.hidden=true; actions.querySelectorAll('button').forEach(button=>button.disabled=false); } });
bloomQuery('.printer-backdrop').addEventListener('click', () => bloomQuery('#printerClose').click());
bloomQueryAll('.feed-tabs button').forEach(button => button.addEventListener('click', () => { bloomQueryAll('.feed-tabs button').forEach(tab => tab.classList.toggle('active', tab === button)); if (button.dataset.feed === 'popular') { state.posts.sort((a, b) => (b.likes || 0) - (a.likes || 0)); renderPosts(); } else if (button.dataset.feed === 'all') { state.posts.sort((a, b) => Number(b.id) - Number(a.id)); renderPosts(); } else { const own = state.posts.filter(post => post.author === state.profile.nickname); const others = state.posts.filter(post => post.author !== state.profile.nickname); state.posts = [...others, ...own]; renderPosts(); } }));
bloomQuery('#modal').addEventListener('click', event => { if (event.target === bloomQuery('#modal')) bloomQuery('#modal').close(); });
bloomQuery('.modal-close').addEventListener('click', () => bloomQuery('#modal').close());
if (state.theme) setTheme(state.theme);
renderAll();
const feedSkeleton = '<article class="post-card card skeleton-card"><div class="skeleton-line avatar-line"></div><div class="skeleton-line text-line"></div><div class="skeleton-line text-line short"></div><div class="skeleton-poster"></div><div class="skeleton-line text-line short"></div></article><article class="post-card card skeleton-card"><div class="skeleton-line avatar-line"></div><div class="skeleton-line text-line"></div><div class="skeleton-line text-line short"></div></article>';
bloomQuery('#feedList').innerHTML = feedSkeleton;
setTimeout(renderPosts, 780);
const bloomMoviesReady = fetch('./movies.json').then(response => { if (!response.ok) throw new Error('catalogue unavailable'); return response.json(); }).then(items => { if (Array.isArray(items) && items.length) movies = items.map(item => ({ id: Number(item.id), title: item.title, year: item.year, genres: item.genres || [], note: item.description || '', art: item.title, poster: item.poster })); }).catch(() => {});
let bloomAccountLoading = false;
async function bloomStartAuthenticatedApp(profile) {
  if (bloomAccountLoading) return;
  bloomAccountLoading = true;
  state.profile = { ...state.profile, name: profile.display_name, nickname: profile.username, bio: profile.bio || '', image: profile.avatar_url || '', color: profile.avatar_color || '#9a7065', avatar: (profile.display_name || profile.username).slice(0, 1).toUpperCase() };
  state.accountEmail = profile.email; state.signedIn = true; bloomQuery('#authOpen').textContent = 'Выйти';
  try {
    await bloomMoviesReady;
    renderAll(); if (typeof bloomRenderAll === 'function') bloomRenderAll();
    bloomQuery('#feedList').innerHTML = '<article class="post-card card skeleton-card"><div class="skeleton-line avatar-line"></div><div class="skeleton-line text-line"></div><div class="skeleton-line text-line short"></div><div class="skeleton-poster"></div></article><article class="post-card card skeleton-card"><div class="skeleton-line avatar-line"></div><div class="skeleton-line text-line"></div></article>';
    await Promise.all([loadApiPosts(), loadApiWatchlist(), loadApiDiary(), loadApiTracks(), loadApiCollections(), loadApiRooms(), loadApiMystery(), loadApiProfile(), loadApiPreferences(), window.loadCommunityData?.()]);
    await restoreAudioFiles();
    persist(); document.body.classList.add('bloom-authenticated'); bloomQuery('#authGate').setAttribute('aria-hidden', 'true');
    await bloomCheckIncomingInvitations(); if (!window.bloomInvitationTimer) window.bloomInvitationTimer = setInterval(bloomCheckIncomingInvitations, 30000);
  } finally { bloomAccountLoading = false; }
}
window.bloomStartAuthenticatedApp = bloomStartAuthenticatedApp;
window.bloomRequireAuthentication = () => { if (!document.body.classList.contains('bloom-authenticated')) return; document.body.classList.remove('bloom-authenticated'); state.signedIn = false; bloomQuery('#authGate').removeAttribute('aria-hidden'); localStorage.removeItem('bloom-fresh-v1'); };
window.bloomCheckCurrentSession = async () => {
  const notice = bloomQuery('#cookieInfoNotice');
  notice.hidden = localStorage.getItem('bloom-cookie-info-seen') === 'yes';
  bloomQuery('#cookieInfoDismiss').addEventListener('click', () => { localStorage.setItem('bloom-cookie-info-seen', 'yes'); notice.hidden = true; });
  bloomQuery('#cookieInfoMore').addEventListener('click', () => {
    const details = bloomQuery('.privacy-details');
    if (!document.body.classList.contains('bloom-authenticated') && details) { details.open = true; details.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    openModal('Данные и файлы cookie', 'Что Bloom сохраняет для работы профиля.', '<div class="modal-fields"><p>Для входа нужен только технический cookie сессии. Он не используется для рекламы или отслеживания.</p><p>Имя, никнейм, почта, публикации и списки фильмов хранятся в базе Bloom. Пароль хранится в виде защищённого хеша.</p><p>Камера, микрофон, геолокация и push-уведомления не запрашиваются.</p></div>');
  });
  bloomQuery('#gateLogin').addEventListener('click', event => bloomIntoAuth(event.currentTarget, 'login'));
  bloomQuery('#gateRegister').addEventListener('click', event => bloomIntoAuth(event.currentTarget, 'register'));
  bloomQuery('#showPrivacyInfo').addEventListener('click', () => { const details = bloomQuery('.privacy-details'); details.open = true; details.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  bloomQuery('#modalForm').addEventListener('submit', event => event.preventDefault());
  try { const { profile } = await bloomApi('/api/auth/session'); await bloomStartAuthenticatedApp(profile); }
  catch { state.signedIn = false; document.body.classList.remove('bloom-authenticated'); bloomQuery('#authGate').removeAttribute('aria-hidden'); }
};
