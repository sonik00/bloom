// Interactive community prototype for Bloom. All community records are local demo data.
const bloomWorldDefaults = {
  mystery: { month: '2026-10', cluesFound: [], solved: false },
  swipes: [], watchedFilms: [], diary: [], customCollections: [], joinedClubs: [], joinedEvents: [], blockedContacts: [], favoriteTracks: [], roomMessages: [], gifts: [{ id: 'gift-example', direction: 'received', from: 'maria.frames', movieId: 1, movieTitle: 'Амели', note: 'Этот фильм напомнил мне о тебе', demo: true }],
  theories: [
    { id: 1, movieId: 2, title: 'Почему они решили встретиться снова?', body: 'Их разговор будто проверяет, изменились ли они за эти годы. Возможно, важнее не то, вместе ли они останутся, а кем стали рядом друг с другом.', author: 'maria.frames', votes: 18, demo: true },
    { id: 2, movieId: 3, title: 'Что на самом деле означает финальный волчок?', body: 'Спойлер: кадр оставляет вопрос открытым намеренно. Важнее самого ответа выбор героя перестать проверять реальность.', author: 'kostya.jpg', votes: 12, demo: true }
  ],
  pulseEvents: [
    { text: 'В клубе «Кадры и чувства» выбрали фильм недели', detail: 'пример активности · 12 минут назад', kind: 'club', demo: true },
    { text: 'Двое друзей собирают список для субботнего просмотра', detail: 'пример активности · 34 минуты назад', kind: 'room', demo: true },
    { text: 'Вышла новая теория о финале «Начала»', detail: 'пример активности · 1 час назад', kind: 'theory', demo: true }
  ],
  clubs: [
    { id: 'feelings', name: 'Кадры и чувства', description: 'Истории, после которых хочется поговорить.', category: 'Драмы и мелодрамы', members: 128, icon: '♡', demo: true },
    { id: 'night', name: 'После полуночи', description: 'Триллеры, загадки и теории до рассвета.', category: 'Триллеры', members: 86, icon: '☾', demo: true },
    { id: 'faraway', name: 'Далёкие миры', description: 'Фантастика и фильмы, которые расширяют реальность.', category: 'Фантастика', members: 204, icon: '✦', demo: true },
    { id: 'classics', name: 'Старый экран', description: 'Классика, которую хочется смотреть вместе.', category: 'Классика', members: 73, icon: '▣', demo: true }
  ],
  events: [
    { id: 'memory-week', title: 'Кино, похожее на воспоминание', description: 'Собираем фильмы, которые остаются с нами.', date: '26 окт — 1 ноя', members: 34, demo: true },
    { id: 'horror-night', title: 'Семь вечеров загадок', description: 'Неделя психологических триллеров и обсуждений.', date: '2 — 8 ноя', members: 19, demo: true },
    { id: 'asia-film', title: 'Открываем азиатское кино', description: 'Совместные просмотры и подборки участников.', date: '14 ноя', members: 27, demo: true }
  ],
  conversations: [
    { id: 'maria', name: 'maria.frames', avatar: 'М', tone: 'ava-rose', preview: 'Касабланка сегодня?', online: true, demo: true },
    { id: 'kostya', name: 'kostya.jpg', avatar: 'К', tone: 'ava-olive', preview: 'Нашёл саундтрек к «Амели»', online: true, demo: true },
    { id: 'sonya', name: 'sonya.after', avatar: 'С', tone: 'ava-blue', preview: 'Спасибо за рекомендацию!', online: false, demo: true }
  ],
  messages: {
    maria: [{ from: 'them', text: 'Хочу пересмотреть что-нибудь старое и красивое.' }, { from: 'me', text: 'Касабланка сегодня? Я пришлю тебе билет 🎟' }],
    kostya: [{ from: 'them', text: 'Нашёл саундтрек к «Амели» — он всё ещё волшебный.' }],
    sonya: [{ from: 'them', text: 'Спасибо за рекомендацию! Финал до сих пор в голове.' }]
  },
  notifications: [
    { text: 'maria.frames пригласила тебя в комнату «Вечер старого кино»', category: 'rooms', time: 'пример · сегодня' },
    { text: 'В клубе «Кадры и чувства» началось обсуждение', category: 'clubs', time: 'пример · вчера' }
  ]
};
for (const [key, value] of Object.entries(bloomWorldDefaults)) if (state[key] === undefined) state[key] = structuredClone(value);
state.posts = state.posts.map(post => (Number(post.id) === 1 || Number(post.id) === 2) && !post.demo ? { ...post, demo: true, time: `пример публикации · ${post.time || 'недавно'}` } : post);
const bloomMysteryDemoPosts = [
  { id: 3, author: 'sonya.after', avatar: 'С', tone: 'ava-blue', time: 'пример публикации · вчера', text: 'Нашла в архиве старого кинотеатра заметку: «оставить лампу аппаратной на таймере». Кто вообще стал бы записывать такое в журнал?', film: 'Касабланка · 1942', clueId: 3, cluePhrase: 'лампу аппаратной на таймере', likes: 7, liked: false, demo: true, comments: [] },
  { id: 2, author: 'maria.frames', avatar: 'М', tone: 'ava-rose', time: 'пример публикации · 18 минут назад', text: '«Амели» — это напоминание, что можно быть тихим человеком и всё равно менять чью-то жизнь. Пересматриваю в дождливый вечер и каждый раз нахожу новый маленький знак ✨. В старом зале на снимке едва заметно светилось окно аппаратной.', film: 'Амели · 2001', clueId: 1, cluePhrase: 'окно аппаратной', art: true, likes: 24, liked: false, demo: true, comments: [{ author: 'sonya.after', text: 'И саундтрек Яна Тьерсена — отдельная любовь.' }] },
  { id: 1, author: 'kostya.jpg', avatar: 'К', tone: 'ava-olive', time: 'пример публикации · 1 час назад', text: 'Сегодня посмотрел «Перед закатом». Как же точно фильм говорит о времени: вроде бы прошло всего несколько часов, а внутри целая жизнь. Старые часы в холле остановились на 23:17.', film: 'Перед закатом · 2004', clueId: 2, cluePhrase: '23:17', art: false, likes: 12, liked: false, demo: true, comments: [] }
];
for (const demoPost of bloomMysteryDemoPosts) {
  const existing = state.posts.find(post => Number(post.id) === demoPost.id);
  if (!existing) state.posts.push(demoPost);
  else if (demoPost.clueId && !existing.clueId) Object.assign(existing, { clueId: demoPost.clueId, cluePhrase: demoPost.cluePhrase, demo: true });
}
state.posts.sort((a, b) => Number(b.id) - Number(a.id));
state.rooms = state.rooms.map(room => ['Вечер старого кино','Плед, чай и Амели'].includes(room.name) && room.demo === undefined ? { ...room, demo: true } : room);
let bloomCatalogGenre = 'all', bloomCatalogSort = 'title', bloomClubFilter = 'all', bloomVoteChoice = '';
window.bloomActiveChat = 'maria';
bloomVoteChoice = state.groupVoteChoice || '';
const bloomMoodExamples = { 'Тепло': 'уют', 'Смелость': 'приключение', 'Нежность': 'романтика', 'Тишина': 'созерцание' };
function bloomLocalDate() { const d = new Date(); return `${d.getDate()} ${['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'][d.getMonth()]}`; }
function bloomPushPulse(text, kind = 'film') { state.pulseEvents.unshift({ text, detail: 'только что · твоя активность', kind, demo: false }); state.pulseEvents = state.pulseEvents.slice(0, 12); const category = kind === 'room' ? 'rooms' : kind === 'club' || kind === 'event' ? 'clubs' : kind === 'message' ? 'replies' : kind === 'like' ? 'likes' : 'activity'; bloomApi('/api/notifications', { method: 'POST', body: JSON.stringify({ category, body: text }) }).then(({ notification }) => { if (notification) state.notifications.unshift({ id: String(notification.notification_id), text: notification.body, category: notification.category, time: 'только что' }); persist(); bloomRenderNotifications(); }).catch(() => { state.notifications.unshift({ text, category, time: 'только что' }); persist(); bloomRenderNotifications(); }); persist(); bloomRenderPulse(); }
function bloomMovieCard(movie) { return `<article class="movie-card catalog-movie"><button class="catalog-poster-button" data-film-open="${movie.id}"><div class="movie-poster">${esc(movie.art || movie.title).replaceAll('\n','<br>')}</div></button><div class="movie-card-copy"><h3>${esc(movie.title)}</h3><p>${movie.year} · ${(movie.genres || []).slice(0,2).map(esc).join(' · ')}</p><div class="catalog-card-actions"><button data-film-open="${movie.id}">О фильме →</button><button data-movie-save="${movie.id}">${state.watch.includes(movie.id) ? '✓ В кинотеке' : '♡ Сохранить'}</button></div></div></article>`; }
function bloomRenderCatalog() {
  const grid = bloomQuery('#catalogGrid'); if (!grid) return;
  const query = (bloomQuery('#catalogSearch')?.value || '').trim().toLocaleLowerCase('ru');
  const era=bloomQuery('#catalogEra')?.value||'all';
  let list = movies.filter(movie => (bloomCatalogGenre === 'all' || (movie.genres || []).includes(bloomCatalogGenre)) && (era==='all'||(movie.year>=Number(era)&&movie.year<Number(era)+10)) && `${movie.title} ${movie.originalTitle || ''} ${(movie.genres || []).join(' ')} ${movie.description || movie.note || ''}`.toLocaleLowerCase('ru').includes(query));
  if (bloomCatalogSort === 'title') list = list.slice().sort((a,b) => a.title.localeCompare(b.title, 'ru'));
  grid.innerHTML = list.length ? list.map(bloomMovieCard).join('') : '<p class="empty-state">Не нашли фильм. Попробуй изменить поиск или жанр.</p>';
}
function bloomOpenFilm(id) {
  const movie = movies.find(item => Number(item.id) === Number(id)); if (!movie) return;
  const rating = state.ratings?.[movie.id] || '';
  const reviews=state.posts.filter(post=>post.film?.startsWith(movie.title)).slice(0,2);
  openModal(movie.title, `${movie.year} · ${(movie.genres || []).join(' · ')}`, `<div class="film-detail-poster">${esc(movie.art || movie.title).replaceAll('\n','<br>')}</div><p class="film-detail-description">${esc(movie.description || movie.note || 'Добавь фильм в кинотеку и сохрани своё впечатление.')}</p><div class="film-detail-actions"><button type="button" class="button button-outline" id="filmSaveDetail">${state.watch.includes(movie.id) ? '✓ В кинотеке' : '♡ Смотреть позже'}</button><label>Твоя оценка <select id="filmRating"><option value="">Пока без оценки</option>${[5,4,3,2,1].map(n=>`<option value="${n}" ${String(rating)===String(n)?'selected':''}>${'★'.repeat(n)} ${n}/5</option>`).join('')}</select></label></div><div class="movie-reviews"><small>ОТЗЫВЫ В ЛЕНТЕ${reviews.some(post=>post.demo)?' · ПРИМЕРЫ':''}</small>${reviews.map(post=>`<p><b>${esc(post.author)}</b> ${esc(post.text.slice(0,130))}</p>`).join('')||'<p>Пока нет отзывов об этом фильме. Поделись первым впечатлением.</p>'}</div>`, () => {
    const score = Number(bloomQuery('#filmRating').value) || null;
    bloomApi('/api/diary', { method: 'POST', body: JSON.stringify({ film: { title: movie.title, year: movie.year }, rating: score }) }).then(async () => {
      if (score) { state.ratings = state.ratings || {}; state.ratings[movie.id] = score; }
      await loadApiDiary(); bloomPushPulse(`Ты отметила просмотр «${movie.title}»`, 'film'); bloomQuery('#modal').close(); toast('Фильм добавлен в кинолетопись');
    }).catch(error => toast(error.message));
    return false;
  });
  bloomQuery('#modalSubmit').textContent = 'Отметить просмотренным ✦';
  bloomQuery('#filmSaveDetail').onclick = () => { toggleWatch(movie.id); bloomQuery('#filmSaveDetail').textContent = state.watch.includes(movie.id) ? '✓ В кинотеке' : '♡ Смотреть позже'; bloomRenderCatalog(); };
}
function bloomRenderPulse() {
  const list = bloomQuery('#pulseList'); if (!list) return;
  list.innerHTML = state.pulseEvents.slice(0, 10).map((item, index) => `<article class="pulse-event card"><span class="pulse-event-icon pulse-${esc(item.kind)}">${item.kind === 'room' ? '▣' : item.kind === 'theory' ? '✦' : item.kind === 'club' ? '♧' : item.kind === 'event' ? '✦' : item.kind === 'message' ? '✉' : '♡'}</span><div><p>${esc(item.text)}</p><small>${esc(item.detail)}${item.demo ? ' · ДЕМО' : ''}</small></div><button data-view="${item.kind === 'room' ? 'together' : item.kind === 'theory' ? 'theories' : item.kind === 'club' ? 'clubs' : item.kind === 'event' ? 'events' : item.kind === 'message' ? 'messages' : item.kind === 'gift' ? 'gifts' : 'diary'}">Открыть →</button></article>`).join('') || '<p class="empty-state">Здесь появятся события твоего кинодня.</p>';
}
function bloomRenderDiary() {
  const list = bloomQuery('#diaryTimeline'); if (!list) return;
  const diary = state.diary;
  const films = new Set([...state.watchedFilms, ...diary.map(item => item.movieId)]).size;
  const genreCount = {};
  diary.forEach(entry => (movies.find(m => m.id === entry.movieId)?.genres || []).forEach(genre => genreCount[genre] = (genreCount[genre] || 0) + 1));
  const favorite = Object.entries(genreCount).sort((a,b)=>b[1]-a[1])[0]?.[0] || 'пока нет данных';
  bloomQuery('#diarySummary').innerHTML = `<div><small>ФИЛЬМЫ В ЛЕТОПИСИ</small><strong>${films}</strong></div><div><small>ЗАПИСЕЙ</small><strong>${diary.length}</strong></div><div><small>ТВОЙ ЖАНР</small><strong>${esc(favorite)}</strong></div><p>${diary.length ? 'Статистика собрана из твоих записей.' : 'Здесь будут только фильмы, которые ты сама отметишь просмотренными.'}</p>`;
  list.innerHTML = diary.length ? diary.map(entry => { const movie = movies.find(m => m.id === entry.movieId) || { title: 'Фильм из кинолетописи', year: '' }; return `<article class="timeline-entry"><span class="timeline-mark">✦</span><div class="timeline-date">${esc(entry.date || 'Недавно')}</div><div class="timeline-entry-card"><div><p class="eyebrow">КИНОДНЕВНИК</p><h3>${esc(movie.title)}</h3><p>${esc(entry.mood || '')}${entry.rating ? ` · ${'★'.repeat(entry.rating)}` : ''}</p>${entry.note ? `<blockquote>${esc(entry.note)}</blockquote>` : ''}${entry.ticketName ? `<small class="ticket-photo-name">🎟 ${esc(entry.ticketName)}</small>` : ''}${entry.ticketImage ? `<img class="ticket-photo-preview" src="${esc(entry.ticketImage)}" alt="Фото билета к фильму ${esc(movie.title)}">` : ''}</div><span class="timeline-year">${movie.year || ''}</span></div></article>`; }).join('') : '<div class="empty-state">Кинолетопись начнётся с первого просмотренного фильма, который ты отметишь здесь.</div>';
}
function bloomAddDiary() {
  openModal('Новая запись в кинодневник', 'Сохрани фильм, оценку и ощущение после просмотра.', `<div class="modal-fields"><label>Фильм<select id="diaryMovie">${movies.map(m=>`<option value="${m.id}">${esc(m.title)} · ${m.year}</option>`).join('')}</select></label><label>Какое было настроение?<select id="diaryMood"><option>Восторг</option><option>Тепло</option><option>Тоска</option><option>Удивление</option><option>Тревога</option><option>Созерцание</option></select></label><label>Оценка<select id="diaryRating"><option value="5">★★★★★ · 5</option><option value="4">★★★★ · 4</option><option value="3">★★★ · 3</option><option value="2">★★ · 2</option><option value="1">★ · 1</option></select></label><label>Заметка<textarea id="diaryNote" maxlength="300" placeholder="Что останется с тобой?"></textarea></label><label>Фото билета из кинотеатра<input id="diaryTicket" type="file" accept="image/*"></label></div>`, () => {
    const id = Number(bloomQuery('#diaryMovie').value), rating = Number(bloomQuery('#diaryRating').value), movie = movies.find(m=>m.id===id);
    const ticketFile=bloomQuery('#diaryTicket').files[0], mood=bloomQuery('#diaryMood').value, note=bloomQuery('#diaryNote').value.trim();
    bloomApi('/api/diary', { method: 'POST', body: JSON.stringify({ film: { title: movie.title, year: movie.year }, rating }) }).then(async () => {
      await loadApiDiary(); const entry=state.diary.find(item=>item.movieId===id); if(entry){ entry.mood=mood; entry.note=note; entry.ticketName=ticketFile?.name||''; }
      state.ratings = state.ratings || {}; state.ratings[id] = rating; persist(); bloomRenderDiary(); bloomRenderProfileTimeline();
      if(ticketFile)bloomCompressTicket(ticketFile).then(image=>{if(entry)entry.ticketImage=image;persist();bloomRenderDiary();}).catch(()=>toast('Запись сохранена, но фото билета не удалось обработать'));
      bloomPushPulse(`Новая запись в кинодневнике: «${movie.title}»`, 'film'); bloomQuery('#modal').close(); toast('Просмотр сохранён в кинолетописи');
    }).catch(error=>toast(error.message));
    return false;
  });
}
function bloomCompressTicket(file) { return createImageBitmap(file).then(bitmap=>{const scale=Math.min(1,720/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();return canvas.toDataURL('image/jpeg',.72);}); }
function bloomRenderTheories() {
  const list = bloomQuery('#theoryList'); if (!list) return;
  list.innerHTML = state.theories.map(theory => { const movie = movies.find(m=>m.id===theory.movieId); return `<article class="theory-card card"><div class="theory-head"><span class="theory-symbol">✦</span><div><p class="eyebrow">${esc(movie?.title || 'КИНОТЕОРИЯ')} ${theory.demo ? '· ПРИМЕР' : ''}</p><h2>${esc(theory.title)}</h2><small>от ${esc(theory.author || state.profile.nickname)}</small></div></div><div class="spoiler-box" data-spoiler-box="${theory.id}"><span>Возможен спойлер к фильму</span><button data-reveal-spoiler="${theory.id}">Показать теорию</button><p>${esc(theory.body)}</p></div><div class="theory-actions"><button data-vote-theory="${theory.id}">✦ Поддержать <span>${theory.votes || 0}</span></button><button data-view="cinema">Найти фильм →</button></div></article>`; }).join('') || '<p class="empty-state">Пока нет теорий. Стань первой, кто заметил скрытый смысл.</p>';
}
function bloomRenderClubs(filter = bloomClubFilter) {
  const grid = bloomQuery('#clubGrid'); if (!grid) return;
  const clubs = state.clubs.filter(club => filter !== 'joined' || state.joinedClubs.includes(club.id));
  grid.innerHTML = clubs.map(club => { const joined = state.joinedClubs.includes(club.id); return `<article class="club-card card"><div class="club-art">${esc(club.icon)}</div><p class="eyebrow">${esc(club.category)}${club.demo ? ' · ДЕМО' : ''}</p><h2>${esc(club.name)}</h2><p>${esc(club.description)}</p><div class="club-card-bottom"><span>${club.members} участников</span><button data-join-club="${esc(club.id)}" class="${joined ? 'joined' : ''}">${joined ? 'Ты в клубе ✓' : 'Вступить →'}</button></div></article>`; }).join('') || '<p class="empty-state">Ты пока не вступила в клубы. Посмотри все сообщества Bloom.</p>';
}
function bloomRenderEvents() {
  const grid = bloomQuery('#eventGrid'); if (!grid) return;
  grid.innerHTML = state.events.map(event => { const joined = state.joinedEvents.includes(event.id); return `<article class="event-card card"><div class="event-card-date">${esc(event.date)}</div><div><p class="eyebrow">${event.demo ? 'СОБЫТИЕ BLOOM · ДЕМО' : 'ТВОЁ СОБЫТИЕ'}</p><h2>${esc(event.title)}</h2><p>${esc(event.description)}</p><small>${event.members} участников · можно присоединиться позже</small></div><button class="button ${joined ? 'button-outline' : 'button-wine'}" data-join-event="${esc(event.id)}">${joined ? 'Участвуешь ✓' : 'Присоединиться'}</button></article>`; }).join('');
}
function bloomRenderRooms() {
  const preview = bloomQuery('#roomPreview'); if (!preview) return;
  preview.innerHTML = state.rooms.slice(0,2).map(room => `<div class="room-preview-card"><span class="online-dot"></span><div><strong>${esc(room.name)}</strong><small>${esc(room.film)} · ${esc(room.time)}${room.demo?' · ДЕМО':''}</small></div><button data-view="rooms">Открыть →</button></div>`).join('');
  const voteOptions = bloomQuery('#voteOptions'); const options = [movies.find(m=>m.id===2), movies.find(m=>m.id===4), movies.find(m=>m.id===7)].filter(Boolean);
  voteOptions.innerHTML = options.map((movie,index)=>`<button class="vote-option ${bloomVoteChoice===String(movie.id)?'selected':''}" data-vote-movie="${movie.id}"><span class="vote-avatar">${index===0?'М':index===1?'А':'К'}</span><span><strong>${esc(movie.title)}</strong><small>${[3,2,1][index] + (bloomVoteChoice===String(movie.id)?1:0)} голоса · пример</small></span>${bloomVoteChoice===String(movie.id)?'<b>✓</b>':''}</button>`).join('');
}
function bloomRenderMessages() {
  const list = bloomQuery('#conversationList'); if (!list) return;
  list.innerHTML = state.conversations.map(convo=>`<button class="conversation ${convo.id===bloomActiveChat?'active':''}" data-conversation="${esc(convo.id)}"><span class="avatar avatar-sm ${esc(convo.tone)}">${esc(convo.avatar)}</span><span><strong>${esc(convo.name)}</strong><small>${esc(convo.preview)}</small></span>${convo.online?'<i class="presence"></i>':''}</button>`).join('');
  const active = state.conversations.find(c=>c.id===bloomActiveChat) || state.conversations[0]; if(!active)return;
  bloomQuery('#chatHeader').innerHTML=`<span class="avatar avatar-sm ${esc(active.tone)}">${esc(active.avatar)}</span><div><strong>${esc(active.name)}</strong><small>${active.online?'<span class="online-dot"></span> в сети':'была недавно'}${active.demo?' · ДЕМО':''}</small></div>${active.group?'':`<button class="chat-block" data-block-contact="${esc(active.name)}">${state.blockedContacts.includes(active.name)?'Разблокировать':'Ограничить'}</button>`}`;
  bloomQuery('#chatMessages').innerHTML=(state.messages[active.id]||[]).map(message=>`<div class="chat-bubble ${message.from==='me'?'mine':''}">${esc(message.text)}</div>`).join(''); bloomQuery('#chatMessages').scrollTop=bloomQuery('#chatMessages').scrollHeight;
}
function bloomRenderNotifications() {
  const list=bloomQuery('#notificationList');if(!list)return;
  const visible=state.notifications.filter(item=>state.notificationSettings?.[item.category]!==false);
  list.innerHTML=visible.slice(0,20).map(item=>`<article class="notification-item card"><span class="notification-icon">${item.category==='rooms'?'▣':item.category==='clubs'?'♧':'✦'}</span><div><p>${esc(item.text)}</p><small>${esc(item.time)}${item.category==='rooms'||item.category==='clubs'?' · ДЕМО':''}</small></div><button data-dismiss-notice="${state.notifications.indexOf(item)}" aria-label="Скрыть уведомление">×</button></article>`).join('')||'<p class="empty-state">Пока всё спокойно. Новые приглашения появятся здесь.</p>';
}
function bloomRenderGifts() {
  const list=bloomQuery('#giftList');if(!list)return;
  list.innerHTML=state.gifts.length?state.gifts.map(gift=>`<article class="gift-ticket"><span class="gift-ticket-icon">✦</span><div><small>${gift.direction==='received'?'ПОДАРОК ОТ':'ТЫ ПОДАРИЛА'} · ${esc(gift.direction==='received'?gift.from:gift.to)}${gift.demo?' · ДЕМО-ПРИМЕР':''}</small><h3>${esc(gift.movieTitle)}</h3><p>«${esc(gift.note)}»</p></div><button data-gift-save="${gift.movieId}">♡ Сохранить</button></article>`).join(''):'<p class="empty-state">Подаренные фильмы и билеты будут храниться здесь.</p>';
}
function bloomRenderProfileTimeline() {
  const el=bloomQuery('#profileTimeline');if(!el)return;
  const entries=[...state.diary.map(item=>({kind:'Просмотр',text:movies.find(m=>m.id===item.movieId)?.title||'Фильм',date:item.date||'Недавно'})),...state.posts.filter(p=>!p.demo).map(p=>({kind:'Публикация',text:p.text,date:p.time||'Недавно'})),...state.gifts.filter(g=>g.direction==='received'&&!g.demo).map(g=>({kind:'Подарок',text:g.movieTitle,date:'Недавно'}))].slice(0,6);
  el.innerHTML=entries.length?entries.map(entry=>`<div class="film-frame"><span>${esc(entry.kind)}</span><strong>${esc(entry.text.slice(0,52))}</strong><small>${esc(entry.date)}</small></div>`).join(''):'<p class="empty-state">Плёнка заполнится просмотренными фильмами и твоими событиями Bloom.</p>';
  const stat=bloomQuery('#statMovies');if(stat)stat.textContent=new Set([...state.watchedFilms,...state.diary.map(d=>d.movieId)]).size;
}
function bloomRenderFriendHistory() {
  bloomQuery('#friendshipStats').innerHTML='<div><small>ОБЩИХ ПРОСМОТРОВ</small><strong>3</strong></div><div><small>ОБЩИЙ ЖАНР</small><strong>Драма</strong></div><div><small>СОВПАДЕНИЕ ВКУСОВ</small><strong>82%</strong></div><span class="demo-label">ДЕМО-ПРИМЕР · заменится общей историей</span>';
  bloomQuery('#friendTimeline').innerHTML=['Амели · первый общий выбор','Перед закатом · обсуждали финал','Саундтрек, который обе сохранили'].map((text,i)=>`<div class="film-frame friendship-frame"><span>${['ОКТЯБРЬ','ОБСУЖДЕНИЕ','МУЗЫКА'][i]}</span><strong>${esc(text)}</strong><small>пример общей истории</small></div>`).join('');
}
function bloomRenderCollections() {
  const grid=bloomQuery('#collectionGrid');if(!grid)return;
  grid.querySelectorAll('.custom-collection').forEach(card=>card.remove());
  state.customCollections.forEach(collection=>{const card=document.createElement('article');card.className='collection-card custom-collection';card.innerHTML=`<h3>${esc(collection.name)}</h3><p>${collection.movieIds.length} фильмов · ${collection.isPublic?'общая':'личная'} подборка</p><div class="custom-collection-actions"><button data-collection-wheel="${collection.id}">Крутить →</button><button data-collection-share="${collection.id}">Поделиться ↗</button></div>`;grid.insertBefore(card,bloomQuery('#createCollectionCard'));});
}
const bloomMysteryClues = {
  1: 'Свет горит за стеклом аппаратной, а не в зрительном зале.',
  2: 'Он появляется каждую ночь ровно в 23:17.',
  3: 'В старом журнале есть запись киномеханика о таймере для лампы.'
};
function bloomRenderMystery() {
  const mystery = state.mystery || (state.mystery = { month: '2026-10', cluesFound: [], solved: false });
  mystery.cluesFound = [...new Set((mystery.cluesFound || []).map(Number).filter(id => bloomMysteryClues[id]))];
  document.querySelectorAll('[data-clue-card]').forEach(card => {
    const id = Number(card.dataset.clueCard), found = mystery.cluesFound.includes(id);
    card.classList.toggle('found', found);
    card.querySelector('small').textContent = found ? 'НАЙДЕНО В ЛЕНТЕ' : 'Пока спрятана в посте на главной';
    card.querySelector('p').textContent = found ? bloomMysteryClues[id] : '';
    card.querySelector('i').textContent = found ? '✓' : '⌕';
  });
  const count = mystery.cluesFound.length;
  const label = bloomQuery('#mysteryProgressLabel'); if (label) label.textContent = `Найдено ${count} из 3 подсказок`;
  const bar = bloomQuery('#mysteryProgressBar'); if (bar) bar.style.width = `${count / 3 * 100}%`;
  const teaser = bloomQuery('#mysteryTeaserProgress'); if (teaser) teaser.textContent = mystery.solved ? 'Тайна раскрыта · значок ждёт в профиле' : `Подсказок найдено: ${count} из 3`;
  const input = bloomQuery('#mysteryAnswer'), submit = bloomQuery('#mysterySubmit'), message = bloomQuery('#mysteryAnswerMessage');
  if (input) input.disabled = count < 3 || mystery.solved;
  if (submit) submit.disabled = count < 3 || mystery.solved;
  if (message) message.textContent = mystery.solved ? 'Ты уже раскрыла эту тайну.' : count < 3 ? 'Собери все три подсказки, прежде чем отвечать.' : 'Все подсказки собраны. Как думаешь, кто оставлял свет?';
  const reveal = bloomQuery('#mysteryReveal'); if (reveal) reveal.hidden = !mystery.solved;
  const form = bloomQuery('#mysteryAnswerForm'); if (form) form.hidden = mystery.solved;
  const badge = bloomQuery('#profileMysteryBadge'); if (badge) badge.hidden = !mystery.solved;
  document.querySelectorAll('[data-mystery-clue]').forEach(fragment => fragment.classList.toggle('found', mystery.cluesFound.includes(Number(fragment.dataset.mysteryClue))));
}
function bloomFindMysteryClue(id) {
  if (!bloomMysteryClues[id]) return;
  state.mystery = state.mystery || { month: '2026-10', cluesFound: [], solved: false };
  if (state.mystery.cluesFound.includes(id)) { toast('Эта подсказка уже в твоей коллекции'); return; }
  state.mystery.cluesFound.push(id); persist(); bloomRenderMystery();
  toast(`Подсказка ${String(id).padStart(2, '0')} найдена · загляни в «Тайну месяца»`);
  const clueId = state.mystery.clueIds?.[id] || id;
  bloomApi(`/api/mystery/clues/${clueId}/found`, { method: 'POST', body: '{}' }).then(({ mystery }) => {
    state.mystery.cluesFound = mystery.clues.filter(clue => clue.found).map(clue => clue.clue_number);
    state.mystery.solved = mystery.solved; persist(); bloomRenderMystery();
  }).catch(error => console.info('Подсказка пока сохранена только в этом браузере:', error.message));
}
function bloomRenderAll() { bloomRenderCatalog(); bloomRenderPulse(); bloomRenderDiary(); bloomRenderTheories(); bloomRenderClubs(); bloomRenderEvents(); bloomRenderRooms(); bloomRenderMessages(); bloomRenderNotifications(); bloomRenderGifts(); bloomRenderProfileTimeline(); bloomRenderFriendHistory(); bloomRenderCollections(); bloomRenderMystery(); }

// Получаем социальные разделы из SQLite API, а не только из браузерного демо-состояния.
function bloomMovieForApi(title, year) {
  let movie = movies.find(item => item.title === title && (!year || Number(item.year) === Number(year)));
  if (!movie && title) { movie = { id: -1000 - movies.length, title, year: year || '', genres: [], art: title }; movies.push(movie); }
  return movie;
}
async function bloomLoadSocial() {
  try {
    const [clubsData, eventsData, theoriesData, giftsData, notificationsData, conversationsData] = await Promise.all([
      bloomApi('/api/clubs'), bloomApi('/api/events'), bloomApi('/api/theories'), bloomApi('/api/gifts'), bloomApi('/api/notifications'), bloomApi('/api/conversations')
    ]);
    state.clubs = clubsData.clubs.map(item => ({ id: String(item.club_id), name: item.name, description: item.description, category: item.category, icon: item.icon, members: Number(item.members), joined: Boolean(item.joined), demo: false }));
    state.joinedClubs = state.clubs.filter(item => item.joined).map(item => item.id);
    state.events = eventsData.events.map(item => ({ id: String(item.event_id), title: item.title, description: item.description, date: item.starts_at ? new Date(item.starts_at.replace(' ', 'T')).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }) : 'Дата уточняется', members: Number(item.members), joined: Boolean(item.joined), demo: false }));
    state.joinedEvents = state.events.filter(item => item.joined).map(item => item.id);
    state.theories = theoriesData.theories.map(item => ({ id: String(item.theory_id), movieId: bloomMovieForApi(item.film_title, item.release_year)?.id, title: item.title, body: item.body, author: item.author, votes: Number(item.votes), voted: Boolean(item.voted), spoiler: Boolean(item.has_spoiler), demo: false }));
    state.gifts = giftsData.gifts.map(item => ({ id: String(item.gift_id), direction: item.direction, from: item.sender, to: item.recipient, movieId: bloomMovieForApi(item.film_title, item.release_year)?.id, movieTitle: item.film_title, note: item.note, demo: false }));
    state.notifications = notificationsData.notifications.map(item => ({ id: String(item.notification_id), text: item.body, category: item.category, time: item.created_at, demo: false }));
    state.notificationSettings = { ...(state.notificationSettings || {}), ...notificationsData.preferences };
    state.conversations = conversationsData.conversations.map(item => ({ id: String(item.conversation_id), name: item.name || item.title || 'Разговор', avatar: item.avatar || '✦', tone: 'ava-blue', preview: item.preview || 'Начни разговор о кино', online: false, group: Boolean(item.is_group), demo: false }));
    if (!state.conversations.some(item => item.id === bloomActiveChat)) bloomActiveChat = state.conversations.find(item => item.name === 'maria.frames')?.id || state.conversations[0]?.id || '';
    persist(); bloomRenderAll();
    for (const input of bloomQueryAll('#notificationSettings [data-notice-setting]')) if (state.notificationSettings[input.dataset.noticeSetting] !== undefined) input.checked = Boolean(state.notificationSettings[input.dataset.noticeSetting]);
    if (bloomActiveChat) await bloomLoadConversation(bloomActiveChat);
    await bloomLoadRoomChat();
  } catch (error) { console.info('Социальные разделы Bloom пока не загружены:', error.message); }
}
async function bloomLoadConversation(id) {
  const active = state.conversations.find(item => item.id === String(id)); if (!active || active.group) return;
  try { const data = await bloomApi(`/api/conversations/${encodeURIComponent(id)}/messages`); state.messages[id] = data.messages.map(item => ({ from: item.is_mine ? 'me' : 'them', text: item.body })); bloomRenderMessages(); }
  catch (error) { console.info('Переписка не загрузилась:', error.message); }
}
async function bloomLoadRoomChat() {
  const room = state.rooms.find(item => item.room_id || item.id); if (!room) return;
  const id = room.room_id || room.id;
  try { const data = await bloomApi(`/api/rooms/${id}/messages`); state.roomMessages = data.messages.map(item => ({ author: item.username, text: item.body })); const box = bloomQuery('#roomChatMessages'); box.innerHTML = state.roomMessages.map(item => `<p><b>${esc(item.author)}</b> ${esc(item.text)}</p>`).join(''); }
  catch (error) { console.info('Чат комнаты не загрузился:', error.message); }
}

bloomQuery('#mysteryAnswerForm').addEventListener('submit', async event => {
  event.preventDefault();
  const answer = bloomQuery('#mysteryAnswer').value.trim();
  const message = bloomQuery('#mysteryAnswerMessage'), submit = bloomQuery('#mysterySubmit');
  if (state.mystery.cluesFound.length < 3) { message.textContent = 'Сначала собери все три подсказки в ленте.'; return; }
  submit.disabled = true;
  try {
    const result = await bloomApi('/api/mystery/solve', { method: 'POST', body: JSON.stringify({ mystery_id: state.mystery.id, answer }) });
    if (!result.found) { message.textContent = result.needsClues ? 'Сначала собери все три подсказки в ленте.' : 'Пока не то. Соедини место, время и запись из журнала.'; bloomQuery('#mysteryAnswer').classList.remove('answer-wrong'); void bloomQuery('#mysteryAnswer').offsetWidth; bloomQuery('#mysteryAnswer').classList.add('answer-wrong'); return; }
    state.mystery.solved = true; persist(); bloomRenderMystery(); bloomPushPulse('Ты раскрыла «Тайну месяца» и нашла призрака', 'mystery'); toast('Тайна раскрыта · значок добавлен в профиль');
  } catch (error) { message.textContent = error.message; }
  finally { submit.disabled = state.mystery.cluesFound.length < 3 || state.mystery.solved; }
});
bloomQuery('#mysterySecretPost').addEventListener('click', () => openModal('Запись на полях журнала', 'Последняя деталь старого кинотеатра.', '<div class="mystery-secret-note">«Если однажды она вернётся, пусть увидит свет. Ей всегда нравилось думать, что кинотеатр ждёт именно её».<small>— запись киномеханика, 1998 год</small></div>'));
bloomQuery('#openArchiveMystery').addEventListener('click', () => { const answer = bloomQuery('#archiveMysteryAnswer'); answer.hidden = !answer.hidden; bloomQuery('#openArchiveMystery').textContent = answer.hidden ? 'Посмотреть разгадку →' : 'Свернуть разгадку ↑'; });

bloomQuery('#openNotifications').addEventListener('click',()=>showView('notifications'));
bloomQuery('#postForm').addEventListener('submit',()=>{const before=state.posts[0]?.id;setTimeout(()=>{const post=state.posts[0];if(post&&post.id!==before&&post.author===state.profile.nickname&&!post.demo)bloomPushPulse('Ты опубликовала новую историю в ленте','post');},0);});
bloomQuery('#catalogSearch').addEventListener('input',bloomRenderCatalog);
bloomQuery('#catalogEra').addEventListener('change',bloomRenderCatalog);
bloomQuery('#catalogGenres').addEventListener('click',event=>{const button=event.target.closest('[data-genre]');if(!button)return;bloomCatalogGenre=button.dataset.genre;bloomQueryAll('#catalogGenres button').forEach(item=>item.classList.toggle('active',item===button));bloomRenderCatalog();});
bloomQuery('#catalogSort').addEventListener('click',()=>{bloomCatalogSort=bloomCatalogSort==='title'?'year':'title';bloomQuery('#catalogSort').textContent=bloomCatalogSort==='title'?'По названию ↕':'По году ↕';bloomRenderCatalog();});
bloomQuery('#catalogGrid').addEventListener('click',event=>{const button=event.target.closest('[data-film-open]');if(button)bloomOpenFilm(Number(button.dataset.filmOpen));});
bloomQuery('#collectionSelect').addEventListener('change',()=>{delete state.activeCollectionIds;});



bloomQuery('#addDiary').addEventListener('click',bloomAddDiary);
bloomQuery('#addTheory').addEventListener('click',()=>openModal('Поделиться теорией','Предупреди о спойлерах — читатели сами решат, открывать ли текст.',`<div class="modal-fields"><label>Фильм<select id="theoryMovie">${movies.map(m=>`<option value="${m.id}">${esc(m.title)} · ${m.year}</option>`).join('')}</select></label><label>Тема<input id="theoryTitle" placeholder="Что ты заметила?"></label><label>Теория<textarea id="theoryBody" placeholder="Расскажи о своей версии…"></textarea></label><label class="check-label"><input id="theorySpoiler" type="checkbox" checked> Есть спойлер</label></div>`,()=>{const title=bloomQuery('#theoryTitle').value.trim(),body=bloomQuery('#theoryBody').value.trim();if(!title||!body){toast('Добавь тему и текст теории');return false;}state.theories.unshift({id:Date.now(),movieId:Number(bloomQuery('#theoryMovie').value),title,body,author:state.profile.nickname,votes:0,demo:false});persist();bloomRenderTheories();bloomPushPulse(`Новая теория: «${title}»`,'theory');toast('Теория опубликована');}));
bloomQuery('#theoryList').addEventListener('click',event=>{const reveal=event.target.closest('[data-reveal-spoiler]');if(reveal){const box=document.querySelector(`[data-spoiler-box="${reveal.dataset.revealSpoiler}"]`);box.classList.add('revealed');reveal.remove();return;}const vote=event.target.closest('[data-vote-theory]');if(vote){const theory=state.theories.find(item=>String(item.id)===vote.dataset.voteTheory);theory.votes=(theory.votes||0)+1;persist();bloomRenderTheories();toast('Голос за теорию учтён');}});
bloomQuery('#createClub').addEventListener('click',()=>openModal('Создать киноклуб','Придумай место для людей с похожим кино-вкусом.',`<div class="modal-fields"><label>Название<input id="clubName" placeholder="Клуб ночных премьер"></label><label>О чём клуб?<textarea id="clubDescription" placeholder="Жанр, режиссёр или настроение"></textarea></label><label>Тема<select id="clubCategory"><option>Драмы и мелодрамы</option><option>Триллеры</option><option>Фантастика</option><option>Анимация</option><option>Классика</option><option>Авторское кино</option></select></label></div>`,()=>{const name=bloomQuery('#clubName').value.trim();if(!name){toast('Добавь название клуба');return false;}const id=`club-${Date.now()}`;state.clubs.unshift({id,name,description:bloomQuery('#clubDescription').value.trim()||'Новое пространство для киноразговоров.',category:bloomQuery('#clubCategory').value,members:1,demo:false});state.joinedClubs.push(id);persist();bloomRenderClubs();bloomPushPulse(`Ты создала киноклуб «${name}»`,'club');toast('Киноклуб открыт — приглашай друзей');}));
bloomQuery('#createEvent').addEventListener('click',()=>openModal('Создать кинособытие','Запланируй тематический просмотр или марафон.',`<div class="modal-fields"><label>Название<input id="newEventTitle" placeholder="Вечер французского кино"></label><label>Описание<textarea id="newEventDescription" placeholder="Что будем смотреть и обсуждать?"></textarea></label><label>Дата<input id="newEventDate" type="date"></label></div>`,()=>{const title=bloomQuery('#newEventTitle').value.trim();if(!title){toast('Добавь название события');return false;}const dateRaw=bloomQuery('#newEventDate').value;const date=dateRaw?new Date(`${dateRaw}T12:00:00`).toLocaleDateString('ru-RU',{day:'numeric',month:'short'}):'Дата уточняется';const item={id:`event-${Date.now()}`,title,description:bloomQuery('#newEventDescription').value.trim()||'Совместный киносеанс Bloom.',date,members:1,demo:false};state.events.unshift(item);state.joinedEvents.push(item.id);persist();bloomRenderEvents();bloomPushPulse(`Ты создала кинособытие «${title}»`,'event');toast('Событие добавлено в календарь Bloom');}));
bloomQuery('#clubGrid').addEventListener('click',event=>{const button=event.target.closest('[data-join-club]');if(!button)return;const id=button.dataset.joinClub;state.joinedClubs=state.joinedClubs.includes(id)?state.joinedClubs.filter(item=>item!==id):[...state.joinedClubs,id];persist();bloomRenderClubs();toast(state.joinedClubs.includes(id)?'Добро пожаловать в клуб!':'Ты вышла из клуба');});
bloomQueryAll('[data-club-filter]').forEach(button=>button.addEventListener('click',()=>{bloomClubFilter=button.dataset.clubFilter;bloomQueryAll('[data-club-filter]').forEach(item=>item.classList.toggle('active',item===button));bloomRenderClubs();}));
bloomQuery('#eventGrid').addEventListener('click',event=>{const button=event.target.closest('[data-join-event]');if(!button)return;const id=button.dataset.joinEvent;state.joinedEvents=state.joinedEvents.includes(id)?state.joinedEvents.filter(item=>item!==id):[...state.joinedEvents,id];persist();bloomRenderEvents();const item=state.events.find(e=>e.id===id);bloomPushPulse(`${state.joinedEvents.includes(id)?'Ты присоединилась к':'Ты покинула'} событию «${item.title}»`,'event');toast(state.joinedEvents.includes(id)?'Ты участвуешь в событии':'Участие отменено');});
bloomQuery('#eventCalendar').addEventListener('click',event=>{const day=event.target.closest('button');if(!day)return;bloomQueryAll('#eventCalendar button').forEach(item=>item.classList.toggle('active',item===day));bloomQuery('#eventCalendar').dataset.selected=day.querySelector('b').textContent;});
bloomQuery('#voteOptions').addEventListener('click',event=>{const button=event.target.closest('[data-vote-movie]');if(!button)return;bloomVoteChoice=button.dataset.voteMovie;state.groupVoteChoice=bloomVoteChoice;persist();bloomRenderRooms();bloomQuery('#voteResult').textContent=`Твой голос за «${movies.find(m=>String(m.id)===bloomVoteChoice)?.title}» учтён · голосование-пример`;toast('Твой голос добавлен');});
bloomQuery('#chatForm').addEventListener('submit',event=>{event.preventDefault();const input=bloomQuery('#chatInput'),text=input.value.trim();if(!text)return;if(state.blockedContacts.includes(bloomActiveChat)){toast('Сначала сними ограничение для этого контакта');return;}state.messages[bloomActiveChat]=state.messages[bloomActiveChat]||[];state.messages[bloomActiveChat].push({from:'me',text});const convo=state.conversations.find(c=>c.id===bloomActiveChat);if(convo)convo.preview=text;input.value='';persist();bloomRenderMessages();bloomPushPulse(`Ты написала ${convo?.name||'другу'} о кино`,'message');});
bloomQuery('#conversationList').addEventListener('click',event=>{const button=event.target.closest('[data-conversation]');if(!button)return;bloomActiveChat=button.dataset.conversation;bloomRenderMessages();});
bloomQuery('#chatHeader').addEventListener('click',event=>{const button=event.target.closest('[data-block-contact]');if(!button)return;const id=button.dataset.blockContact;state.blockedContacts=state.blockedContacts.includes(id)?state.blockedContacts.filter(item=>item!==id):[...state.blockedContacts,id];persist();bloomRenderMessages();toast(state.blockedContacts.includes(id)?'Контакт ограничен':'Ограничение снято');});
bloomQuery('#notificationList').addEventListener('click',event=>{const button=event.target.closest('[data-dismiss-notice]');if(!button)return;state.notifications.splice(Number(button.dataset.dismissNotice),1);persist();bloomRenderNotifications();});
bloomQuery('#notificationSettings').addEventListener('change',event=>{if(event.target.matches('[data-notice-setting]')){state.notificationSettings=state.notificationSettings||{};state.notificationSettings[event.target.dataset.noticeSetting]=event.target.checked;persist();toast('Настройки уведомлений сохранены');}});
bloomQuery('#giftList').addEventListener('click',event=>{const button=event.target.closest('[data-gift-save]');if(button)toggleWatch(Number(button.dataset.giftSave));});
bloomQuery('#createGift').addEventListener('click',()=>openModal('Кино в подарок','Собери билет с личной запиской для друга.',`<div class="modal-fields"><label>Кому<select id="giftTo"><option>maria.frames</option><option>kostya.jpg</option><option>sonya.after</option></select></label><label>Фильм<select id="giftMovie">${movies.map(m=>`<option value="${m.id}">${esc(m.title)} · ${m.year}</option>`).join('')}</select></label><label>Твоя записка<textarea id="giftNote" maxlength="100" placeholder="Этот фильм напомнил мне о тебе…"></textarea></label></div>`,()=>{const movie=movies.find(m=>m.id===Number(bloomQuery('#giftMovie').value));const gift={id:Date.now(),direction:'sent',to:bloomQuery('#giftTo').value,movieId:movie.id,movieTitle:movie.title,note:bloomQuery('#giftNote').value.trim()||'Мне кажется, тебе понравится этот фильм'};state.gifts.unshift(gift);persist();bloomRenderGifts();bloomQuery('#printedTitle').textContent='Кино в подарок';bloomQuery('#printedFilm').textContent=movie.title;bloomQuery('#printedNote').textContent=gift.note;bloomQuery('#printedTo').textContent=`ДЛЯ ${gift.to.toUpperCase()}`;bloomQuery('#printerCaption').textContent='Билет готов — подарок отправлен ✦';const stage=bloomQuery('#printerStage');stage.hidden=false;stage.classList.remove('printed','printing');void stage.offsetWidth;stage.classList.add('printing');setTimeout(()=>{stage.classList.remove('printing');stage.classList.add('printed');},2200);bloomPushPulse(`Ты подготовила билет «${movie.title}» для ${gift.to}`,'gift');}));
bloomQuery('#profileTimeline').addEventListener('click',event=>{if(event.target.closest('.film-frame'))showView('diary');});
bloomQuery('#globalSearch').addEventListener('keydown',event=>{if(event.key!=='Enter')return;const query=event.target.value.trim().toLocaleLowerCase('ru');if(!query)return;const person=state.conversations.find(c=>c.name.toLocaleLowerCase('ru').includes(query));if(person){bloomActiveChat=person.id;showView('messages');bloomRenderMessages();return;}showView('cinema');bloomQuery('#catalogSearch').value=query;bloomRenderCatalog();});
bloomQuery('#catalogGrid').addEventListener('click',event=>{const save=event.target.closest('[data-movie-save]');if(save)setTimeout(bloomRenderCatalog,250);});
bloomQueryAll('#notificationSettings [data-notice-setting]').forEach(input=>{if(state.notificationSettings?.[input.dataset.noticeSetting]!==undefined)input.checked=state.notificationSettings[input.dataset.noticeSetting];});
bloomQuery('#shareRecap').addEventListener('click',()=>{if(!state.diary.length){toast('Сначала добавь фильмы в кинолетопись');return;}const counts={};state.diary.forEach(item=>(movies.find(m=>m.id===item.movieId)?.genres||[]).forEach(g=>counts[g]=(counts[g]||0)+1));const topGenre=Object.entries(counts).sort((a,b)=>b[1]-a[1])[0]?.[0]||'разное кино';const title=movies.find(m=>m.id===state.diary[0].movieId)?.title||'кино';state.posts.unshift({id:Date.now(),author:state.profile.nickname,avatar:state.profile.avatar,time:'только что',text:`Моя кинолетопись: ${state.diary.length} записей, чаще всего — ${topGenre.toLowerCase()}. Последнее впечатление — «${title}».`,likes:0,liked:false,comments:[]});persist();renderPosts();bloomPushPulse('Ты поделилась итогом своей кинолетописи','film');toast('Твой киноитог появился в ленте');});
bloomQuery('#roomStart').addEventListener('click',startRoomCountdown);
bloomQuery('#afterTalk').addEventListener('click',()=>openModal('Обсуждение после фильма','Поделитесь впечатлениями о совместном просмотре.','<div class="modal-fields"><label>Что осталось с тобой?<textarea id="afterTalkText" placeholder="Самый сильный момент, вопрос или любимый кадр…"></textarea></label></div>',()=>{const text=bloomQuery('#afterTalkText').value.trim();if(!text){toast('Напиши короткое впечатление');return false;}state.posts.unshift({id:Date.now(),author:state.profile.nickname,avatar:state.profile.avatar,time:'после совместного просмотра',text,film:'Касабланка · 1942',likes:0,liked:false,comments:[]});persist();renderPosts();bloomPushPulse('Опубликовано обсуждение после совместного просмотра','room');toast('Обсуждение появилось в ленте');}));
state.roomMessages.forEach(message=>{const row=document.createElement('p');row.innerHTML=`<b>${esc(message.author)}</b> ${esc(message.text)}`;bloomQuery('#roomChatMessages').append(row);});
bloomQuery('#roomChatForm').addEventListener('submit',event=>{event.preventDefault();const input=bloomQuery('#roomChatInput'),text=input.value.trim();if(!text)return;state.roomMessages.push({author:state.profile.nickname,text});persist();const row=document.createElement('p');row.innerHTML=`<b>${esc(state.profile.nickname)}</b> ${esc(text)}`;bloomQuery('#roomChatMessages').append(row);input.value='';});
bloomQuery('#collectionGrid').addEventListener('click',event=>{const use=event.target.closest('[data-collection-wheel]'),share=event.target.closest('[data-collection-share]');if(use){const collection=state.customCollections.find(item=>String(item.id)===use.dataset.collectionWheel);if(!collection)return;state.activeCollectionIds=collection.movieIds.slice();showView('roulette');toast(`Колесо выбирает из «${collection.name}»`);}if(share){const collection=state.customCollections.find(item=>String(item.id)===share.dataset.collectionShare);if(!collection)return;state.posts.unshift({id:Date.now(),author:state.profile.nickname,avatar:state.profile.avatar,time:'только что',text:`Делюсь подборкой «${collection.name}»: ${collection.description||'фильмы под настроение'}`,collectionId:collection.id,likes:0,liked:false,comments:[]});collection.isPublic=true;persist();renderPosts();bloomRenderCollections();bloomPushPulse(`Ты поделилась подборкой «${collection.name}»`,'film');toast('Подборка опубликована в ленте');}});
bloomQuery('#createGroupChat').addEventListener('click',()=>openModal('Новый групповой разговор','Собери друзей для обсуждения фильма или планов на вечер.','<div class="modal-fields"><label>Название разговора<input id="groupChatName" placeholder="Например, киноклуб по пятницам"></label><label>Участники<select id="groupChatMembers" multiple size="3"><option>maria.frames</option><option>kostya.jpg</option><option>sonya.after</option></select></label></div>',()=>{const name=bloomQuery('#groupChatName').value.trim();if(!name){toast('Добавь название разговора');return false;}const id=`group-${Date.now()}`;state.conversations.unshift({id,name,avatar:'✦',tone:'ava-blue',preview:'Новый групповой разговор',online:true,demo:false});state.messages[id]=[{from:'me',text:`Привет! Это наш разговор «${name}».`}];bloomActiveChat=id;persist();bloomRenderMessages();toast('Групповой разговор создан');}));
const bloomMusicSection=bloomQuery('#musicView');
if(bloomMusicSection&&!bloomQuery('#soundtrackDay')){const soundtrack=document.createElement('article');soundtrack.className='soundtrack-day card';soundtrack.id='soundtrackDay';soundtrack.innerHTML='<div class="soundtrack-record">♫</div><div><p class="eyebrow">САУНДТРЕК ДНЯ · ВЫБОР РЕДАКЦИИ</p><h2>Comptine d’un autre été</h2><p>Yann Tiersen · «Амели» · 2001</p><small>Тема о маленьких чудесах и тихих переменах.</small></div><button class="text-button" id="soundtrackSave">＋ В мою музыку</button>';bloomMusicSection.insertBefore(soundtrack,bloomMusicSection.querySelector('.music-feature'));bloomQuery('#soundtrackSave').addEventListener('click',()=>{if(!state.tracks.some(t=>t.title==='Comptine d’un autre été'))state.tracks.unshift({title:'Comptine d’un autre été',artist:'Yann Tiersen',album:'Amélie, 2001',duration:'2:20'});persist();renderTracks();toast('Саундтрек дня сохранён в твою музыку');});}
bloomRenderAll();

state.seasonEffect = ['petals', 'snow', 'spider', 'stars', 'off'].includes(state.seasonEffect) ? state.seasonEffect : 'petals';
let bloomApplySeasonWheel = () => {};
let bloomSeasonCanvas, bloomSeasonContext, bloomSeasonFrame = 0, bloomSeasonParticles = [], bloomSeasonWidth = 0, bloomSeasonHeight = 0;
function bloomResizeSeasonCanvas() {
  if (!bloomSeasonCanvas) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  bloomSeasonWidth = window.innerWidth; bloomSeasonHeight = window.innerHeight;
  bloomSeasonCanvas.width = Math.round(bloomSeasonWidth * dpr); bloomSeasonCanvas.height = Math.round(bloomSeasonHeight * dpr);
  bloomSeasonCanvas.style.width = `${bloomSeasonWidth}px`; bloomSeasonCanvas.style.height = `${bloomSeasonHeight}px`;
  bloomSeasonContext.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function bloomSeasonParticle(start = false) {
  const effect = state.seasonEffect;
  return { x: Math.random() * bloomSeasonWidth, y: start ? Math.random() * bloomSeasonHeight : -18, size: effect === 'snow' ? 1.5 + Math.random() * 3 : effect === 'stars' ? 1 + Math.random() * 1.8 : 5 + Math.random() * 7, vx: (Math.random() - .5) * (effect === 'snow' ? .7 : effect === 'stars' ? .12 : 1.4), vy: effect === 'snow' ? .5 + Math.random() * 1.3 : effect === 'stars' ? .03 + Math.random() * .12 : .45 + Math.random() * .8, turn: Math.random() * 6.2, spin: (Math.random() - .5) * .035, alpha: .3 + Math.random() * .45, tint: Math.random() };
}
function bloomDrawSeasonParticle(particle, effect) {
  const ctx = bloomSeasonContext; ctx.save(); ctx.globalAlpha = particle.alpha;
  if (effect === 'snow') {
    ctx.fillStyle = '#f1eee4'; ctx.shadowColor = '#e7edf8'; ctx.shadowBlur = 7; ctx.beginPath(); ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2); ctx.fill();
  } else if (effect === 'stars') {
    ctx.globalAlpha *= .35 + Math.abs(Math.sin(particle.turn * 2.3)) * .65; ctx.fillStyle = particle.tint > .5 ? '#d7c48a' : '#e7e9ed'; ctx.shadowColor = '#d4c98e'; ctx.shadowBlur = 8; ctx.translate(particle.x, particle.y); ctx.rotate(particle.turn * .15); ctx.beginPath(); ctx.moveTo(0, -particle.size * 2); ctx.lineTo(particle.size * .55, -particle.size * .55); ctx.lineTo(particle.size * 2, 0); ctx.lineTo(particle.size * .55, particle.size * .55); ctx.lineTo(0, particle.size * 2); ctx.lineTo(-particle.size * .55, particle.size * .55); ctx.lineTo(-particle.size * 2, 0); ctx.lineTo(-particle.size * .55, -particle.size * .55); ctx.closePath(); ctx.fill();
  } else {
    ctx.translate(particle.x, particle.y); ctx.rotate(particle.turn); ctx.scale(.75 + Math.abs(Math.sin(particle.turn)) * .35, 1);
    ctx.fillStyle = particle.tint > .5 ? '#b96c7b' : '#d1b77e'; ctx.beginPath(); ctx.moveTo(0, -particle.size); ctx.bezierCurveTo(particle.size, -particle.size * .7, particle.size * .85, particle.size * .55, 0, particle.size); ctx.bezierCurveTo(-particle.size * .85, particle.size * .55, -particle.size, -particle.size * .7, 0, -particle.size); ctx.fill();
  }
  ctx.restore();
}
function bloomSeasonTick() {
  if (!bloomSeasonContext || state.seasonEffect === 'off' || state.seasonEffect === 'spider' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { bloomSeasonFrame = 0; return; }
  const ctx = bloomSeasonContext, effect = state.seasonEffect;
  ctx.clearRect(0, 0, bloomSeasonWidth, bloomSeasonHeight);
  bloomSeasonParticles.forEach(particle => {
    particle.turn += particle.spin; particle.x += particle.vx + Math.sin(particle.turn) * .35; particle.y += particle.vy;
    bloomDrawSeasonParticle(particle, effect);
    if (particle.y > bloomSeasonHeight + 20) Object.assign(particle, bloomSeasonParticle());
  });
  bloomSeasonFrame = requestAnimationFrame(bloomSeasonTick);
}
function bloomApplySeasonEffect(effect, save = true) {
  if (!['petals', 'snow', 'spider', 'stars', 'off'].includes(effect)) return;
  state.seasonEffect = effect; document.body.dataset.season = effect;
  if (!bloomSeasonCanvas) {
    bloomSeasonCanvas = document.createElement('canvas'); bloomSeasonCanvas.id = 'seasonAtmosphere'; bloomSeasonCanvas.setAttribute('aria-hidden', 'true'); document.body.appendChild(bloomSeasonCanvas); bloomSeasonContext = bloomSeasonCanvas.getContext('2d');
    window.addEventListener('resize', bloomResizeSeasonCanvas);
  }
  let spider = document.querySelector('.season-spider');
  if (!spider) { spider = document.createElement('div'); spider.className = 'season-spider'; spider.setAttribute('aria-hidden', 'true'); spider.innerHTML = '<i></i><span>🕷</span>'; document.body.appendChild(spider); }
  bloomSeasonCanvas.hidden = effect === 'off' || effect === 'spider'; spider.hidden = effect !== 'spider';
  document.querySelectorAll('[data-season]').forEach(button => button.classList.toggle('selected', button.dataset.season === effect));
  if (bloomSeasonFrame) cancelAnimationFrame(bloomSeasonFrame);
  if (effect === 'petals' || effect === 'snow' || effect === 'stars') {
    bloomResizeSeasonCanvas();
    bloomSeasonParticles = Array.from({ length: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : (window.innerWidth < 760 ? 15 : 31) }, () => bloomSeasonParticle(true));
    bloomSeasonTick();
  } else if (bloomSeasonContext) bloomSeasonContext.clearRect(0, 0, bloomSeasonWidth, bloomSeasonHeight);
  bloomApplySeasonWheel(effect);
  if (save) persist();
}
document.addEventListener('click', event => { const effectButton = event.target.closest('[data-season]'); if (effectButton) { bloomApplySeasonEffect(effectButton.dataset.season); bloomApi('/api/preferences', { method: 'PUT', body: JSON.stringify({ seasonal_effect: effectButton.dataset.season }) }).catch(error => toast(error.message)); } });
document.addEventListener('click', event => { const eventButton = event.target.closest('[data-season-event]'); if (!eventButton) return; bloomApplySeasonEffect(eventButton.dataset.seasonEvent); showView('roulette'); toast('Атмосфера события включена · попробуй кинорулетку'); });
bloomApplySeasonEffect(state.seasonEffect, false);

const gameInterestButton = bloomQuery('#gameInterestButton');
if (gameInterestButton) {
  const updateGameInterest = () => { gameInterestButton.classList.toggle('interested', !!state.gameInterest); gameInterestButton.innerHTML = state.gameInterest ? '✓ Жду анонс' : 'Следить за анонсом <span>↗</span>'; };
  updateGameInterest();
  gameInterestButton.addEventListener('click', () => { state.gameInterest = !state.gameInterest; persist(); updateGameInterest(); toast(state.gameInterest ? 'Отметили: ты ждёшь анонс игры' : 'Отметка об интересе снята'); });
}
if (state.gameInterest) { bloomQuery('#gameTeaser')?.classList.add('interested'); }

// A little old-cinema roulette: the ball lands on a film while Bloom's filters remain in control.
(() => {
  const area = document.querySelector('.wheel-area');
  const spinButton = bloomQuery('#spinButton');
  if (!area || !spinButton || !window.HTMLCanvasElement) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  area.insertAdjacentHTML('beforeend', '<div class="cinema-wheel" id="cinemaWheel"><canvas id="cinemaWheelCanvas" aria-label="Крутящаяся кинорулетка с фильмами"></canvas><span class="globe-glass" aria-hidden="true"></span><span class="globe-base" aria-hidden="true"></span><div class="witch-hat-picker" aria-live="polite"><span class="witch-magic">✦ · ✧ · ✦</span><div class="witch-hat-art"><i></i><b></b><span>✦</span></div><strong id="witchHatResult">В шляпе спрятался фильм</strong><small>ПОТЯНИ ЗА КРАЙ ИЛИ НАЖМИ КНОПКУ</small></div><span class="cinema-wheel-pointer">▼</span><button class="cinema-wheel-take" id="cinemaWheelTake" type="button"></button><small class="cinema-wheel-hint" id="cinemaWheelHint">НАЖМИ НА КОЛЕСО · И ПОСМОТРИ, КАКОЙ ФИЛЬМ ВЫБЕРЕТ ВЕЧЕР</small></div>');
  const canvas = bloomQuery('#cinemaWheelCanvas'), context = canvas.getContext('2d');
  if (!context) return;
  const side = 360, center = side / 2, dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = canvas.height = side * dpr;
  context.scale(dpr, dpr);
  const wheel = bloomQuery('#cinemaWheel'), take = bloomQuery('#cinemaWheelTake'), hint = bloomQuery('#cinemaWheelHint');
  if (!reduceMotion) {
    area.addEventListener('pointermove', event => { const box = area.getBoundingClientRect(); wheel.style.setProperty('--tilt-y', `${((event.clientX - box.left) / box.width - .5) * 9}deg`); wheel.style.setProperty('--tilt-x', `${-((event.clientY - box.top) / box.height - .5) * 6}deg`); });
    area.addEventListener('pointerleave', () => { wheel.style.setProperty('--tilt-x', '0deg'); wheel.style.setProperty('--tilt-y', '0deg'); });
  }
  const reducedTilt = reduceMotion;
  let angle = 0, pockets = [], landed = -1, spin = null, previous = performance.now();
  const palette = ['#793747', '#263b56', '#566044', '#4b2d3a', '#32455a', '#6d6844'];

  function currentPool() {
    const source = bloomQuery('.choice-tabs .active')?.dataset.source;
    const genre = bloomQuery('#genreSelect')?.value || 'all';
    const collection = bloomQuery('#collectionSelect')?.value || 'all';
    const selected = state.activeCollectionIds || (collection === 'date' ? state.collection : state.watch);
    let pool = source === 'mine' ? selected.map(getMovie).filter(Boolean) : movies.slice();
    if (genre !== 'all') pool = pool.filter(movie => movie.genres?.includes(genre));
    if (activeMood) pool = pool.filter(movie => moodGenres[activeMood]?.some(item => movie.genres?.includes(item)));
    return pool;
  }
  function updatePockets() {
    if (spin && !spin.done) return;
    const pool = currentPool();
    pockets = pool.slice().sort(() => Math.random() - .5).slice(0, 12);
    if (pockets.length && pockets.length < 8) while (pockets.length < 8) pockets.push(...pockets.slice(0, Math.min(8 - pockets.length, pockets.length)));
    landed = -1;
    take.classList.remove('show');
    hint.classList.remove('hide');
  }
  function fitTitle(title, width) {
    let text = title;
    while (text.length > 4 && context.measureText(`${text}…`).width > width) text = text.slice(0, -1);
    return text === title ? title : `${text.trim()}…`;
  }
  function drawWheel() {
    const c = context, n = Math.max(1, pockets.length), slice = Math.PI * 2 / n;
    c.clearRect(0, 0, side, side);
    let gradient = c.createRadialGradient(center, center, 128, center, center, 176);
    gradient.addColorStop(0, '#182335'); gradient.addColorStop(.7, '#26354a'); gradient.addColorStop(1, '#101721');
    c.fillStyle = gradient; c.beginPath(); c.arc(center, center, 174, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#c5ad7b'; c.lineWidth = 2; c.beginPath(); c.arc(center, center, 170, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = '#c5ad7b55'; c.lineWidth = 1; c.beginPath(); c.arc(center, center, 158, 0, Math.PI * 2); c.stroke();
    for (let i = 0; i < n; i++) {
      const start = angle + i * slice, end = start + slice;
      c.beginPath(); c.moveTo(center, center); c.arc(center, center, 148, start, end); c.closePath();
      c.fillStyle = palette[i % palette.length]; c.fill();
      if (i === landed) { c.save(); c.shadowColor = '#e6d6a1'; c.shadowBlur = 22; c.strokeStyle = '#e6d6a1'; c.lineWidth = 3; c.stroke(); c.restore(); }
      c.strokeStyle = '#c5ad7b9c'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(center + Math.cos(start) * 67, center + Math.sin(start) * 67); c.lineTo(center + Math.cos(start) * 148, center + Math.sin(start) * 148); c.stroke();
      const film = pockets[i];
      c.save(); c.translate(center, center); c.rotate(start + slice / 2);
      c.fillStyle = '#f4eddd'; c.textAlign = 'right'; c.textBaseline = 'middle'; c.font = '600 10px DM Sans, Arial, sans-serif';
      c.fillText(film ? fitTitle(film.title, 67) : 'BLOOM', 129, 0);
      c.restore();
      const pip = start + slice / 2; c.fillStyle = '#dbc991'; c.beginPath(); c.arc(center + Math.cos(pip) * 156, center + Math.sin(pip) * 156, 2.2, 0, Math.PI * 2); c.fill();
    }
    gradient = c.createRadialGradient(center - 13, center - 16, 2, center, center, 65);
    gradient.addColorStop(0, '#d6c58e'); gradient.addColorStop(.58, '#927d59'); gradient.addColorStop(1, '#4a3b38');
    c.fillStyle = gradient; c.beginPath(); c.arc(center, center, 65, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#e0cf9a'; c.lineWidth = 1.5; c.beginPath(); c.arc(center, center, 58, 0, Math.PI * 2); c.stroke();
    c.save(); c.translate(center, center); c.rotate(angle * .35); c.strokeStyle = '#342d28'; c.lineWidth = 5; c.lineCap = 'round';
    for (let spoke = 0; spoke < 4; spoke++) { c.rotate(Math.PI / 2); c.beginPath(); c.moveTo(8, 0); c.lineTo(39, 0); c.stroke(); c.fillStyle = '#eadba7'; c.beginPath(); c.arc(42, 0, 4, 0, Math.PI * 2); c.fill(); }
    c.restore(); c.fillStyle = '#efe5c1'; c.beginPath(); c.arc(center, center, 9, 0, Math.PI * 2); c.fill();
    const ballAngle = spin && !spin.done ? spin.ballAngle : landed >= 0 ? angle + landed * slice + slice / 2 : -Math.PI / 2;
    const ballRadius = spin && !spin.done ? spin.ballRadius : 158;
    const bx = center + Math.cos(ballAngle) * ballRadius, by = center + Math.sin(ballAngle) * ballRadius;
    c.fillStyle = '#05080bcc'; c.beginPath(); c.arc(bx + 2, by + 3, 7, 0, Math.PI * 2); c.fill();
    gradient = c.createRadialGradient(bx - 2, by - 2, 1, bx, by, 7); gradient.addColorStop(0, '#fff9df'); gradient.addColorStop(1, '#a69870');
    c.fillStyle = gradient; c.beginPath(); c.arc(bx, by, 6, 0, Math.PI * 2); c.fill();
  }
  function completeSpin(movie) {
    lastWinner = movie; resultSaved = false;
    bloomQuery('#resultTitle').textContent = movie.title;
    bloomQuery('#resultMeta').textContent = `${activeMood ? 'Под твоё настроение · ' : ''}${movie.year} · ${movie.genres.join(' · ')} · ${movie.note}`;
    bloomQuery('#resultSave').textContent = state.watch.includes(movie.id) ? '✓ В кинотеке' : '♡ Смотреть позже';
    const result = bloomQuery('#rouletteResult'); result.classList.remove('result-reveal'); void result.offsetWidth; result.classList.add('result-reveal');
    take.textContent = state.watch.includes(movie.id) ? `✓ «${movie.title.slice(0, 24)}» уже в кинотеке` : `🎟 Забрать «${movie.title.length > 22 ? `${movie.title.slice(0, 21)}…` : movie.title}»`;
    take.dataset.movieId = movie.id; take.classList.add('show'); hint.classList.add('hide');
    wheel.classList.remove('drawing', 'shaking');
    if (wheel.classList.contains('witch-mode')) { wheel.classList.add('picked'); bloomQuery('#witchHatResult').textContent = `Из шляпы выпало: «${movie.title}»`; }
    toast(`Шарик выбрал «${movie.title}»`);
  }
  function animate(now) {
    const dt = Math.min(.05, (now - previous) / 1000); previous = now;
    if (spin && !spin.done) {
      const progress = Math.min(1, (now - spin.started) / spin.duration), eased = 1 - Math.pow(1 - progress, 3);
      angle = spin.from + (spin.to - spin.from) * eased;
      const settle = Math.max(0, (progress - .68) / .32);
      spin.ballAngle = -Math.PI / 2 + progress * Math.PI * 11 + Math.sin(settle * 22) * .12 * (1 - settle);
      spin.ballRadius = progress < .68 ? 159 : 159 - 22 * (settle * settle * (3 - 2 * settle));
      if (progress >= 1) { spin.done = true; landed = spin.index; spin.ballAngle = -Math.PI / 2; spin.ballRadius = 137; completeSpin(spin.movie); }
    } else if (!reduceMotion && landed < 0) angle += dt * .035;
    drawWheel();
    if (wheel.isConnected) requestAnimationFrame(animate);
  }
  function launch() {
    if (spin && !spin.done) return;
    const pool = currentPool();
    if (!pool.length) { toast('В этой подборке не нашлось фильмов для выбранного настроения'); return; }
    pockets = pool.slice().sort(() => Math.random() - .5).slice(0, 12);
    const index = Math.floor(Math.random() * pockets.length), slice = Math.PI * 2 / pockets.length;
    const target = -Math.PI / 2 - (index + .5) * slice;
    const turns = (reduceMotion ? 1 : 6) * Math.PI * 2;
    let remainder = (target - angle) % (Math.PI * 2); if (remainder < 0) remainder += Math.PI * 2;
    spin = { started: performance.now(), duration: reduceMotion ? 850 : 5600, from: angle, to: angle + turns + remainder, index, movie: pockets[index], ballAngle: -Math.PI / 2, ballRadius: 159, done: false };
    landed = -1; take.classList.remove('show'); hint.classList.add('hide');
    if (wheel.classList.contains('witch-mode')) { wheel.classList.remove('picked'); wheel.classList.add('drawing'); bloomQuery('#witchHatResult').textContent = 'Шляпа выбирает…'; }
    if (wheel.classList.contains('snow-globe')) { wheel.classList.add('shaking'); setTimeout(() => wheel.classList.remove('shaking'), 900); }
  }

  const replacementButton = spinButton.cloneNode(true);
  replacementButton.innerHTML = 'Запустить кинорулетку <span>↻</span>';
  spinButton.replaceWith(replacementButton);
  replacementButton.addEventListener('click', launch);
  canvas.addEventListener('click', launch);
  take.addEventListener('click', () => {
    const id = Number(take.dataset.movieId); if (!id) return;
    if (!state.watch.includes(id)) toggleWatch(id);
    take.textContent = '✓ Фильм добавлен в кинотеку'; bloomQuery('#resultSave').textContent = '✓ В кинотеке';
  });
  bloomApplySeasonWheel = effect => {
    wheel.classList.toggle('snow-globe', effect === 'snow');
    wheel.classList.toggle('witch-mode', effect === 'spider');
    wheel.classList.remove('drawing', 'picked', 'shaking');
    bloomQuery('#witchHatResult').textContent = 'В шляпе спрятался фильм';
    replacementButton.innerHTML = effect === 'snow' ? 'Встряхнуть снежный шар <span>❄</span>' : effect === 'spider' ? 'Достать фильм из шляпы <span>✦</span>' : 'Запустить кинорулетку <span>↻</span>';
    hint.textContent = effect === 'snow' ? 'ПОТЯНИ И ВСТРЯХНИ ШАР · ИЛИ НАЖМИ КНОПКУ' : effect === 'spider' ? 'В ШЛЯПЕ СПРЯТАНА ИСТОРИЯ · ДОСТАНЬ ЕЁ' : 'НАЖМИ НА КОЛЕСО · И ПОСМОТРИ, КАКОЙ ФИЛЬМ ВЫБЕРЕТ ВЕЧЕР';
  };
  let shakeStart = null, shakeDistance = 0, shakeLastX = null, shakeDirection = 0;
  wheel.addEventListener('pointerdown', event => { if (!wheel.classList.contains('snow-globe')) return; shakeStart = performance.now(); shakeDistance = 0; shakeLastX = event.clientX; shakeDirection = 0; });
  wheel.addEventListener('pointermove', event => {
    if (shakeStart === null || !wheel.classList.contains('snow-globe')) return;
    const delta = event.clientX - shakeLastX; shakeDistance += Math.abs(delta);
    const direction = Math.sign(delta); if (direction && shakeDirection && direction !== shakeDirection) shakeDistance += 12;
    if (direction) shakeDirection = direction; shakeLastX = event.clientX;
    if (shakeDistance > 68 && performance.now() - shakeStart < 1200) { shakeStart = null; launch(); }
  });
  wheel.addEventListener('pointerup', () => { shakeStart = null; });
  document.addEventListener('click', event => { if (event.target.closest('[data-source],[data-mood],#genreSelect,#collectionSelect')) setTimeout(updatePockets, 35); });
  updatePockets(); drawWheel(); bloomApplySeasonWheel(state.seasonEffect); requestAnimationFrame(animate);
})();
