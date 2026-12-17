// Server-backed actions for community features. Uses the same API and state as the main UI.
function communityMovie(title, year) {
  let movie = movies.find(item => item.title === title && (!year || Number(item.year) === Number(year)));
  if (!movie && title) { movie = { id: -2000 - movies.length, title, year: year || '', genres: [], art: title }; movies.push(movie); }
  return movie;
}

async function loadCommunityData() {
  try {
    const [clubs, events, theories, gifts, notices, conversations, blocks] = await Promise.all([
      bloomApi('/api/clubs'), bloomApi('/api/events'), bloomApi('/api/theories'), bloomApi('/api/gifts'), bloomApi('/api/notifications'), bloomApi('/api/conversations'), bloomApi('/api/blocks')
    ]);
    state.clubs = clubs.clubs.map(row => ({ id: String(row.club_id), name: row.name, description: row.description, category: row.category, icon: row.icon, members: Number(row.members), joined: Boolean(row.joined) }));
    state.joinedClubs = state.clubs.filter(row => row.joined).map(row => row.id);
    state.events = events.events.map(row => ({ id: String(row.event_id), title: row.title, description: row.description, date: row.starts_at ? new Date(row.starts_at.replace(' ', 'T')).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }) : 'Дата уточняется', members: Number(row.members), joined: Boolean(row.joined) }));
    state.joinedEvents = state.events.filter(row => row.joined).map(row => row.id);
    state.theories = theories.theories.map(row => ({ id: String(row.theory_id), movieId: communityMovie(row.film_title, row.release_year)?.id, title: row.title, body: row.body, author: row.author, votes: Number(row.votes), voted: Boolean(row.voted), spoiler: Boolean(row.has_spoiler) }));
    state.gifts = gifts.gifts.map(row => ({ id: String(row.gift_id), direction: row.direction, from: row.sender, to: row.recipient, movieId: communityMovie(row.film_title, row.release_year)?.id, movieTitle: row.film_title, note: row.note }));
    state.notifications = notices.notifications.map(row => ({ id: String(row.notification_id), text: row.body, category: row.category, time: row.created_at }));
    state.notificationSettings = { ...(state.notificationSettings || {}), ...notices.preferences };
    state.conversations = conversations.conversations.map(row => ({ id: String(row.conversation_id), name: row.name || row.title || 'Разговор', avatar: row.avatar || '✦', tone: 'ava-blue', preview: row.preview || 'Начни разговор о кино', online: false, group: Boolean(row.is_group) }));
    state.blockedContacts = blocks.blocks;
    if (!state.conversations.some(row => row.id === String(window.bloomActiveChat))) window.bloomActiveChat = state.conversations.find(row => row.name === 'maria.frames')?.id || state.conversations[0]?.id || '';
    persist(); bloomRenderAll();
    document.querySelectorAll('#notificationSettings [data-notice-setting]').forEach(input => { if (state.notificationSettings[input.dataset.noticeSetting] !== undefined) input.checked = Boolean(state.notificationSettings[input.dataset.noticeSetting]); });
    if (window.bloomActiveChat) await loadConversation(window.bloomActiveChat);
    await loadRoomChat();
  } catch (error) { console.info('Социальные разделы пока не подключились:', error.message); }
}

async function loadConversation(id) {
  try {
    const active = state.conversations.find(row => row.id === String(id));
    if (!active) return;
    const { messages } = await bloomApi(`/api/conversations/${id}/messages`);
    state.messages[id] = messages.map(row => ({ from: row.is_mine ? 'me' : 'them', text: row.body }));
    bloomRenderMessages();
  } catch (error) { console.info('Сообщения не загрузились:', error.message); }
}

async function loadRoomChat() {
  const room = state.rooms.find(row => row.room_id || row.id);
  if (!room) return;
  try {
    const roomId = room.room_id || room.id;
    const { messages } = await bloomApi(`/api/rooms/${roomId}/messages`);
    state.roomMessages = messages.map(row => ({ author: row.username, text: row.body }));
    bloomQuery('#roomChatMessages').innerHTML = state.roomMessages.map(row => `<p><b>${esc(row.author)}</b> ${esc(row.text)}</p>`).join('');
  } catch (error) { console.info('Чат комнаты не загрузился:', error.message); }
}

function apiModal(title, subtitle, content, submit) {
  openModal(title, subtitle, content, () => { submit(); return false; });
}

document.addEventListener('click', event => {
  const target = event.target;
  const theoryButton = target.closest('#addTheory');
  if (theoryButton) {
    event.preventDefault(); event.stopImmediatePropagation();
    apiModal('Поделиться теорией', 'Предупреди о спойлерах — читатели сами решат, открывать ли текст.', `<div class="modal-fields"><label>Фильм<select id="theoryMovie">${movies.filter(row => row.id > 0).map(row => `<option value="${row.id}">${esc(row.title)} · ${row.year}</option>`).join('')}</select></label><label>Тема<input id="theoryTitle" maxlength="120" placeholder="Что ты заметила?"></label><label>Теория<textarea id="theoryBody" maxlength="4000" placeholder="Расскажи о своей версии…"></textarea></label><label class="check-label"><input id="theorySpoiler" type="checkbox" checked> Есть спойлер</label></div>`, async () => {
      const title = bloomQuery('#theoryTitle').value.trim(), body = bloomQuery('#theoryBody').value.trim(), movie = getMovie(Number(bloomQuery('#theoryMovie').value));
      if (!title || !body) return toast('Добавь тему и текст теории');
      try { await bloomApi('/api/theories', { method: 'POST', body: JSON.stringify({ title, body, film: movie ? { title: movie.title, year: movie.year } : null, has_spoiler: bloomQuery('#theorySpoiler').checked }) }); await loadCommunityData(); bloomQuery('#modal').close(); bloomPushPulse(`Новая теория: «${title}»`, 'theory'); toast('Теория сохранена'); } catch (error) { toast(error.message); }
    }); return;
  }
  const vote = target.closest('[data-vote-theory]');
  if (vote) { event.preventDefault(); event.stopImmediatePropagation(); bloomApi(`/api/theories/${vote.dataset.voteTheory}/vote`, { method: 'POST' }).then(loadCommunityData).then(() => toast('Голос сохранён')).catch(error => toast(error.message)); return; }
  if (target.closest('#createClub')) {
    event.preventDefault(); event.stopImmediatePropagation();
    apiModal('Создать киноклуб', 'Придумай место для людей с похожим кино-вкусом.', '<div class="modal-fields"><label>Название<input id="clubName" maxlength="80" placeholder="Клуб ночных премьер"></label><label>О чём клуб?<textarea id="clubDescription" maxlength="500" placeholder="Жанр, режиссёр или настроение"></textarea></label><label>Тема<select id="clubCategory"><option>Драмы и мелодрамы</option><option>Триллеры</option><option>Фантастика</option><option>Анимация</option><option>Классика</option><option>Авторское кино</option></select></label></div>', async () => {
      const name = bloomQuery('#clubName').value.trim(); if (!name) return toast('Добавь название клуба');
      try { await bloomApi('/api/clubs', { method: 'POST', body: JSON.stringify({ name, description: bloomQuery('#clubDescription').value.trim(), category: bloomQuery('#clubCategory').value }) }); await loadCommunityData(); bloomQuery('#modal').close(); bloomPushPulse(`Ты создала киноклуб «${name}»`, 'club'); toast('Киноклуб создан'); } catch (error) { toast(error.message); }
    }); return;
  }
  const joinClub = target.closest('[data-join-club]');
  if (joinClub) { event.preventDefault(); event.stopImmediatePropagation(); bloomApi(`/api/clubs/${joinClub.dataset.joinClub}/join`, { method: 'POST' }).then(async result => { await loadCommunityData(); toast(result.joined ? 'Добро пожаловать в клуб!' : 'Ты вышла из клуба'); }).catch(error => toast(error.message)); return; }
  if (target.closest('#createEvent')) {
    event.preventDefault(); event.stopImmediatePropagation();
    apiModal('Создать кинособытие', 'Запланируй тематический просмотр или марафон.', '<div class="modal-fields"><label>Название<input id="newEventTitle" maxlength="100" placeholder="Вечер французского кино"></label><label>Описание<textarea id="newEventDescription" maxlength="700" placeholder="Что будем смотреть и обсуждать?"></textarea></label><label>Дата<input id="newEventDate" type="datetime-local"></label></div>', async () => {
      const title = bloomQuery('#newEventTitle').value.trim(); if (!title) return toast('Добавь название события');
      try { await bloomApi('/api/events', { method: 'POST', body: JSON.stringify({ title, description: bloomQuery('#newEventDescription').value.trim(), starts_at: bloomQuery('#newEventDate').value || null }) }); await loadCommunityData(); bloomQuery('#modal').close(); bloomPushPulse(`Ты создала кинособытие «${title}»`, 'event'); toast('Событие сохранено'); } catch (error) { toast(error.message); }
    }); return;
  }
  const joinEvent = target.closest('[data-join-event]');
  if (joinEvent) { event.preventDefault(); event.stopImmediatePropagation(); bloomApi(`/api/events/${joinEvent.dataset.joinEvent}/join`, { method: 'POST' }).then(async result => { await loadCommunityData(); toast(result.joined ? 'Ты участвуешь в событии' : 'Участие отменено'); }).catch(error => toast(error.message)); return; }
  const dismiss = target.closest('[data-dismiss-notice]');
  if (dismiss) { event.preventDefault(); event.stopImmediatePropagation(); const entry = state.notifications[Number(dismiss.dataset.dismissNotice)]; if (entry?.id) bloomApi(`/api/notifications/${entry.id}`, { method: 'DELETE' }).then(loadCommunityData).catch(error => toast(error.message)); return; }
  if (target.closest('#createGift')) {
    event.preventDefault(); event.stopImmediatePropagation();
    apiModal('Кино в подарок', 'Собери билет с личной запиской для друга.', `<div class="modal-fields"><label>Кому<select id="giftTo"><option>maria.frames</option><option>kostya.jpg</option><option>sonya.after</option></select></label><label>Фильм<select id="giftMovie">${movies.filter(row => row.id > 0).map(row => `<option value="${row.id}">${esc(row.title)} · ${row.year}</option>`).join('')}</select></label><label>Твоя записка<textarea id="giftNote" maxlength="100" placeholder="Этот фильм напомнил мне о тебе…"></textarea></label></div>`, async () => {
      const movie = getMovie(Number(bloomQuery('#giftMovie').value)), recipient = bloomQuery('#giftTo').value, note = bloomQuery('#giftNote').value.trim() || 'Мне кажется, тебе понравится этот фильм';
      try { await bloomApi('/api/gifts', { method: 'POST', body: JSON.stringify({ recipient, film: { title: movie.title, year: movie.year }, note }) }); await loadCommunityData(); bloomQuery('#modal').close(); bloomQuery('#printedTitle').textContent = 'Кино в подарок'; bloomQuery('#printedFilm').textContent = movie.title; bloomQuery('#printedNote').textContent = note; bloomQuery('#printedTo').textContent = `ДЛЯ ${recipient.toUpperCase()}`; bloomQuery('#printerCaption').textContent = 'Билет готов — подарок отправлен ✦'; const stage = bloomQuery('#printerStage'); stage.hidden = false; stage.classList.remove('printed', 'printing'); void stage.offsetWidth; stage.classList.add('printing'); setTimeout(() => { stage.classList.remove('printing'); stage.classList.add('printed'); }, 2200); bloomPushPulse(`Ты подготовила билет «${movie.title}» для ${recipient}`, 'gift'); } catch (error) { toast(error.message); }
    }); return;
  }
  const conversation = target.closest('[data-conversation]');
  if (conversation) { event.preventDefault(); event.stopImmediatePropagation(); window.bloomActiveChat = conversation.dataset.conversation; bloomRenderMessages(); loadConversation(window.bloomActiveChat); return; }
  const block = target.closest('[data-block-contact]');
  if (block) { event.preventDefault(); event.stopImmediatePropagation(); const username=block.dataset.blockContact,blocked=!state.blockedContacts.includes(username); bloomApi(`/api/blocks/${encodeURIComponent(username)}`,{method:'PUT',body:JSON.stringify({blocked})}).then(async()=>{await loadCommunityData();toast(blocked?'Контакт ограничен':'Ограничение снято');}).catch(error=>toast(error.message));return; }
  if (target.closest('#createGroupChat')) {
    event.preventDefault(); event.stopImmediatePropagation();
    apiModal('Новый групповой разговор', 'Собери друзей для обсуждения фильма или планов на вечер.', '<div class="modal-fields"><label>Название разговора<input id="groupChatName" maxlength="80" placeholder="Например, киноклуб по пятницам"></label><label>Участники<select id="groupChatMembers" multiple size="3"><option>maria.frames</option><option>kostya.jpg</option><option>sonya.after</option></select></label></div>', async () => {
      const title = bloomQuery('#groupChatName').value.trim(), members = [...bloomQuery('#groupChatMembers').selectedOptions].map(row => row.value); if (!title) return toast('Добавь название разговора');
      try { await bloomApi('/api/conversations', { method: 'POST', body: JSON.stringify({ title, members }) }); await loadCommunityData(); bloomQuery('#modal').close(); toast('Групповой разговор создан'); } catch (error) { toast(error.message); }
    });
    return;
  }
  if (target.closest('#shareRecap')) {
    event.preventDefault(); event.stopImmediatePropagation();
    if (!state.diary.length) return toast('Сначала добавь фильмы в кинолетопись');
    const counts = {}; state.diary.forEach(row => (movies.find(movie => movie.id === row.movieId)?.genres || []).forEach(genre => counts[genre] = (counts[genre] || 0) + 1));
    const genre = Object.entries(counts).sort((a,b) => b[1] - a[1])[0]?.[0] || 'разное кино', title = movies.find(movie => movie.id === state.diary[0].movieId)?.title || 'кино';
    bloomApi('/api/posts', { method: 'POST', body: JSON.stringify({ body: `Моя кинолетопись: ${state.diary.length} записей, чаще всего — ${genre.toLowerCase()}. Последнее впечатление — «${title}».` }) }).then(({post}) => { state.posts.unshift(postFromApi(post)); persist(); renderPosts(); bloomPushPulse('Ты поделилась итогом своей кинолетописи','film'); toast('Киноитог появился в ленте'); }).catch(error => toast(error.message));
    return;
  }
  if (target.closest('#afterTalk')) {
    event.preventDefault(); event.stopImmediatePropagation();
    apiModal('Обсуждение после фильма','Поделитесь впечатлениями о совместном просмотре.','<div class="modal-fields"><label>Что осталось с тобой?<textarea id="afterTalkText" maxlength="2000" placeholder="Самый сильный момент, вопрос или любимый кадр…"></textarea></label></div>', async () => {
      const body = bloomQuery('#afterTalkText').value.trim(); if (!body) return toast('Напиши короткое впечатление');
      try { const {post} = await bloomApi('/api/posts',{method:'POST',body:JSON.stringify({body,film:{title:'Касабланка',year:1942}})}); state.posts.unshift(postFromApi(post)); persist(); renderPosts(); bloomQuery('#modal').close(); bloomPushPulse('Опубликовано обсуждение после совместного просмотра','room'); toast('Обсуждение появилось в ленте'); } catch(error) { toast(error.message); }
    }); return;
  }
  const share = target.closest('[data-collection-share]');
  if (share) {
    event.preventDefault(); event.stopImmediatePropagation();
    const collection = state.customCollections.find(row => String(row.id) === share.dataset.collectionShare); if (!collection) return;
    Promise.all([
      bloomApi(`/api/collections/${collection.id}`, {method:'PUT',body:JSON.stringify({isPublic:true})}),
      bloomApi('/api/posts',{method:'POST',body:JSON.stringify({body:`Делюсь подборкой «${collection.name}»: ${collection.description || 'фильмы под настроение'}`})})
    ]).then(async ([,result])=>{collection.isPublic=true;state.posts.unshift(postFromApi(result.post));persist();bloomRenderCollections();renderPosts();bloomPushPulse(`Ты поделилась подборкой «${collection.name}»`,'film');toast('Подборка опубликована в ленте');}).catch(error=>toast(error.message)); return;
  }
  if (target.closest('#soundtrackSave')) {
    event.preventDefault(); event.stopImmediatePropagation();
    bloomApi('/api/tracks',{method:'POST',body:JSON.stringify({title:'Comptine d’un autre été',artist:'Yann Tiersen',album:'Amélie, 2001'})}).then(({tracks})=>{applyApiTracks(tracks);toast('Саундтрек дня сохранён в твою музыку');}).catch(error=>toast(error.message));
  }
}, true);

document.addEventListener('submit', event => {
  if (event.target.matches('#chatForm')) {
    event.preventDefault(); event.stopImmediatePropagation(); const active = state.conversations.find(row => row.id === String(window.bloomActiveChat)), input = bloomQuery('#chatInput'), body = input.value.trim(); if (!active || !body) return;
    bloomApi(`/api/conversations/${active.id}/messages`, { method: 'POST', body: JSON.stringify({ body }) }).then(async () => { input.value = ''; await loadConversation(active.id); const convo = state.conversations.find(row => row.id === active.id); if (convo) convo.preview = body; persist(); bloomRenderMessages(); }).catch(error => toast(error.message));
  }
  if (event.target.matches('#roomChatForm')) {
    event.preventDefault(); event.stopImmediatePropagation(); const room = state.rooms.find(row => row.room_id || row.id), input = bloomQuery('#roomChatInput'), body = input.value.trim(); if (!room || !body) return; const id = room.room_id || room.id;
    bloomApi(`/api/rooms/${id}/messages`, { method: 'POST', body: JSON.stringify({ body }) }).then(async () => { input.value = ''; await loadRoomChat(); }).catch(error => toast(error.message));
  }
}, true);

document.addEventListener('change', event => {
  const input = event.target.closest('#notificationSettings [data-notice-setting]'); if (!input) return;
  event.stopImmediatePropagation(); const category = input.dataset.noticeSetting;
  if (!['rooms', 'replies', 'clubs', 'likes', 'activity'].includes(category)) { state.notificationSettings = { ...(state.notificationSettings || {}), [category]: input.checked }; persist(); toast('Настройка приватности сохранена на этом устройстве'); return; }
  bloomApi('/api/notifications/preferences', { method: 'PUT', body: JSON.stringify({ category, enabled: input.checked }) }).then(() => { state.notificationSettings = { ...(state.notificationSettings || {}), [category]: input.checked }; persist(); toast('Настройка сохранена'); }).catch(error => toast(error.message));
}, true);

window.bloomCheckCurrentSession?.();
