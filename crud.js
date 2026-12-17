// CRUD-операции Bloom; локально SQLite, на Render — PostgreSQL Supabase.
// Сущность 1 (базовый уровень): posts — посты пользователей о фильмах.
// Сущность 2 (продвинутый уровень): comments — комментарии, связаны с постами (один-ко-многим).
const { createHash, timingSafeEqual } = require("node:crypto");
const { db } = require("./db");

/* ===================== ЧАСТЬ 1. Сущность «Пост» ===================== */

// CREATE: добавить новый пост, вернуть его post_id
async function createPost(authorId, filmId, body) {
  const result = await db
    .prepare("INSERT INTO posts (author_id, film_id, body) VALUES (?, ?, ?)")
    .run(authorId, filmId, body);
  return Number(result.lastInsertRowid);
}

// READ: список всех постов (новые сверху)
async function getAllPosts(userId = 1) {
  const posts = await db.prepare(`
    SELECT p.post_id, p.author_id, p.film_id, p.body, p.created_at,
           u.username, u.display_name, u.avatar_url, u.avatar_color,
           f.title AS film_title, f.release_year,
           (SELECT COUNT(*) FROM post_likes l WHERE l.post_id = p.post_id) AS likes_count,
           EXISTS(SELECT 1 FROM post_likes l WHERE l.post_id = p.post_id AND l.user_id = ?) AS liked_by_me
    FROM posts p
    JOIN users u ON u.user_id = p.author_id
    LEFT JOIN films f ON f.film_id = p.film_id
    ORDER BY p.created_at DESC, p.post_id DESC
  `).all(userId);
  const comments = await db.prepare(`
    SELECT c.comment_id, c.post_id, c.body, c.created_at, u.username
    FROM comments c JOIN users u ON u.user_id = c.author_id
    ORDER BY c.created_at, c.comment_id
  `).all();
  const byPost = new Map();
  for (const comment of comments) {
    if (!byPost.has(comment.post_id)) byPost.set(comment.post_id, []);
    byPost.get(comment.post_id).push(comment);
  }
  return posts.map(post => ({ ...post, comments: byPost.get(post.post_id) || [] }));
}

// READ по ID: один пост (или undefined, если не найден)
async function getPostById(postId, userId = 1) {
  return (await getAllPosts(userId)).find(post => post.post_id === Number(postId));
}

async function createComment(postId, authorId, body) {
  const result = await db.prepare("INSERT INTO comments (post_id, author_id, body) VALUES (?, ?, ?)").run(postId, authorId, body);
  return await db.prepare(`SELECT c.comment_id, c.post_id, c.body, c.created_at, u.username
    FROM comments c JOIN users u ON u.user_id = c.author_id WHERE c.comment_id = ?`).get(Number(result.lastInsertRowid));
}

async function findOrCreateFilm(title, releaseYear) {
  if (!title) return null;
  const year = Number.isInteger(Number(releaseYear)) ? Number(releaseYear) : null;
  const existing = await db.prepare("SELECT film_id FROM films WHERE title = ? AND release_year IS ? LIMIT 1").get(title, year);
  if (existing) return existing.film_id;
  const result = await db.prepare("INSERT INTO films (title, release_year) VALUES (?, ?)").run(title, year);
  return Number(result.lastInsertRowid);
}

async function getWatchlist(userId) {
  return await db.prepare(`
    SELECT f.film_id, f.title, f.release_year, f.description, f.poster_url, w.added_at
    FROM watchlist_entries w JOIN films f ON f.film_id = w.film_id
    WHERE w.user_id = ? AND w.status = 'want_to_watch'
    ORDER BY w.added_at DESC, f.title COLLATE NOCASE
  `).all(userId);
}

async function getWatchedFilms(userId) {
  return await db.prepare(`SELECT f.film_id, f.title, f.release_year, w.watched_at, w.rating
    FROM watchlist_entries w JOIN films f ON f.film_id = w.film_id
    WHERE w.user_id = ? AND w.status = 'watched'
    ORDER BY w.watched_at DESC, f.title COLLATE NOCASE`).all(userId);
}

async function markFilmWatched(userId, { title, year, rating, watchedAt }) {
  const filmId = await findOrCreateFilm(title, year);
  await db.prepare(`INSERT INTO watchlist_entries (user_id, film_id, status, watched_at, rating)
    VALUES (?, ?, 'watched', ?, ?)
    ON CONFLICT(user_id, film_id) DO UPDATE SET status = 'watched', watched_at = excluded.watched_at, rating = excluded.rating`)
    .run(userId, filmId, watchedAt || new Date().toISOString(), rating ?? null);
  return (await getWatchedFilms(userId)).find(item => item.film_id === filmId);
}

async function toggleWatchlist(userId, title, releaseYear) {
  const filmId = await findOrCreateFilm(title, releaseYear);
  const existing = await db.prepare("SELECT 1 FROM watchlist_entries WHERE user_id = ? AND film_id = ?").get(userId, filmId);
  if (existing) await db.prepare("DELETE FROM watchlist_entries WHERE user_id = ? AND film_id = ?").run(userId, filmId);
  else await db.prepare("INSERT INTO watchlist_entries (user_id, film_id, status) VALUES (?, ?, 'want_to_watch')").run(userId, filmId);
  return { saved: !existing, items: await getWatchlist(userId) };
}

async function getFavoriteTracks(userId) {
  return await db.prepare(`SELECT t.track_id, t.title, t.artist, t.album, t.duration_seconds, t.storage_path
    FROM favorite_tracks f JOIN tracks t ON t.track_id = f.track_id
    WHERE f.user_id = ? ORDER BY f.added_at DESC, t.track_id DESC`).all(userId);
}

async function addFavoriteTrack(userId, { title, artist, album = "" }) {
  let track = await db.prepare("SELECT track_id FROM tracks WHERE title = ? COLLATE NOCASE AND artist = ? COLLATE NOCASE LIMIT 1").get(title, artist);
  if (!track) {
    const result = await db.prepare("INSERT INTO tracks (title, artist, album) VALUES (?, ?, ?)").run(title, artist, album || null);
    track = { track_id: Number(result.lastInsertRowid) };
  }
  await db.prepare("INSERT OR IGNORE INTO favorite_tracks (user_id, track_id) VALUES (?, ?)").run(userId, track.track_id);
  return getFavoriteTracks(userId);
}

async function removeFavoriteTrack(userId, trackId) {
  await db.prepare("DELETE FROM favorite_tracks WHERE user_id = ? AND track_id = ?").run(userId, trackId);
  return getFavoriteTracks(userId);
}

async function getCollections(userId) {
  const collections = await db.prepare("SELECT collection_id, name, description, is_public FROM collections WHERE owner_id = ? ORDER BY created_at DESC, collection_id DESC").all(userId);
  const films = await db.prepare(`SELECT cf.collection_id, cf.position, f.film_id, f.title, f.release_year
    FROM collection_films cf JOIN films f ON f.film_id = cf.film_id
    JOIN collections c ON c.collection_id = cf.collection_id
    WHERE c.owner_id = ? ORDER BY cf.collection_id, cf.position`).all(userId);
  const byCollection = new Map();
  for (const film of films) {
    if (!byCollection.has(film.collection_id)) byCollection.set(film.collection_id, []);
    byCollection.get(film.collection_id).push(film);
  }
  return collections.map(collection => ({ ...collection, films: byCollection.get(collection.collection_id) || [] }));
}

async function createCollection(userId, { name, description = "", isPublic = false, films = [] }) {
  return db.transaction(async () => {
    const result = await db.prepare("INSERT INTO collections (owner_id, name, description, is_public) VALUES (?, ?, ?, ?)").run(userId, name, description, isPublic ? 1 : 0);
    const collectionId = Number(result.lastInsertRowid);
    const insertFilm = db.prepare("INSERT OR IGNORE INTO collection_films (collection_id, film_id, position) VALUES (?, ?, ?)");
    const seen = new Set();
    let position = 1;
    for (const film of films) {
      const filmId = await findOrCreateFilm(film.title, film.year);
      if (!seen.has(filmId)) { await insertFilm.run(collectionId, filmId, position++); seen.add(filmId); }
    }
    return (await getCollections(userId)).find(item => item.collection_id === collectionId);
  });
}

async function getRooms() {
  return await db.prepare(`SELECT r.room_id, r.name, r.scheduled_at, r.status,
      u.username AS host, f.title AS film_title, f.release_year
    FROM rooms r JOIN users u ON u.user_id = r.host_id
    LEFT JOIN films f ON f.film_id = r.film_id
    WHERE r.status IN ('scheduled', 'live')
    ORDER BY CASE r.status WHEN 'live' THEN 0 ELSE 1 END, r.created_at DESC, r.room_id DESC`).all();
}

async function createRoom(userId, { name, film, scheduledAt }) {
  const filmId = film ? await findOrCreateFilm(film.title, film.year) : null;
  const result = await db.prepare("INSERT INTO rooms (host_id, film_id, name, scheduled_at, status) VALUES (?, ?, ?, ?, 'scheduled')")
    .run(userId, filmId, name, scheduledAt || null);
  await db.prepare("INSERT INTO room_participants (room_id,user_id) VALUES (?,?)").run(Number(result.lastInsertRowid), userId);
  return (await getRooms()).find(room => room.room_id === Number(result.lastInsertRowid));
}

async function createRoomInvitation(roomId, senderId, recipientUsername, note) {
  const recipient = await db.prepare("SELECT user_id FROM users WHERE username = ? COLLATE NOCASE").get(recipientUsername);
  if (!recipient) return { error: "friend_not_found" };
  if (recipient.user_id === senderId) return { error: "cannot_invite_self" };
  const room = await db.prepare("SELECT room_id FROM rooms WHERE room_id = ? AND status IN ('scheduled', 'live')").get(roomId);
  if (!room) return { error: "room_not_found" };
  const result = await db.prepare(`INSERT INTO room_invitations (room_id, sender_id, recipient_id, note)
    VALUES (?, ?, ?, ?)`).run(roomId, senderId, recipient.user_id, note);
  return await db.prepare(`SELECT i.invitation_id, i.status, i.note, i.sent_at, r.name AS room_name,
      u.username AS recipient
    FROM room_invitations i JOIN rooms r ON r.room_id = i.room_id
    JOIN users u ON u.user_id = i.recipient_id WHERE i.invitation_id = ?`).get(Number(result.lastInsertRowid));
}

async function joinRoom(roomId, userId) {
  const room = await db.prepare("SELECT room_id FROM rooms WHERE room_id = ? AND status IN ('scheduled', 'live')").get(roomId);
  if (!room) return null;
  await db.prepare("INSERT OR IGNORE INTO room_participants (room_id, user_id) VALUES (?, ?)").run(roomId, userId);
  return (await db.prepare("SELECT COUNT(*) AS participants FROM room_participants WHERE room_id = ?").get(roomId)).participants;
}

async function getRoomInvitations(userId) {
  return await db.prepare(`SELECT i.invitation_id, i.room_id, i.sender_id, i.recipient_id, i.status, i.note, i.sent_at,
      r.name AS room_name, u.username AS sender, recipient.username AS recipient
    FROM room_invitations i JOIN rooms r ON r.room_id = i.room_id
    JOIN users u ON u.user_id = i.sender_id JOIN users recipient ON recipient.user_id = i.recipient_id
    WHERE i.sender_id = ? OR i.recipient_id = ? ORDER BY i.sent_at DESC, i.invitation_id DESC`).all(userId, userId);
}

async function respondToRoomInvitation(invitationId, userId, status) {
  return db.transaction(async () => {
    const invitation = await db.prepare(`SELECT room_id FROM room_invitations
      WHERE invitation_id = ? AND recipient_id = ? AND status = 'pending'`).get(invitationId, userId);
    if (!invitation) return false;
    await db.prepare("UPDATE room_invitations SET status = ?, responded_at = CURRENT_TIMESTAMP WHERE invitation_id = ?")
      .run(status, invitationId);
    if (status === "accepted") await db.prepare("INSERT OR IGNORE INTO room_participants (room_id, user_id) VALUES (?, ?)").run(invitation.room_id, userId);
    return true;
  });
}

async function getCurrentMystery(userId) {
  const month = `${new Date().toISOString().slice(0, 7)}-01`;
  const mystery = await db.prepare(`SELECT mystery_id, mystery_month, title, story, reveal_text
    FROM monthly_mysteries WHERE mystery_month <= ? ORDER BY mystery_month DESC LIMIT 1`).get(month);
  if (!mystery) return null;
  const clues = await db.prepare(`SELECT mc.clue_id, mc.clue_number, mc.post_id,
      EXISTS(SELECT 1 FROM found_clues fc WHERE fc.clue_id = mc.clue_id AND fc.user_id = ?) AS found
    FROM mystery_clues mc WHERE mc.mystery_id = ? ORDER BY mc.clue_number`).all(userId, mystery.mystery_id);
  const solved = Boolean(await db.prepare("SELECT 1 FROM mystery_solves WHERE mystery_id = ? AND user_id = ?").get(mystery.mystery_id, userId));
  return { ...mystery, clues, solved };
}

async function findMysteryClue(userId, clueId) {
  const clue = await db.prepare("SELECT clue_id, mystery_id FROM mystery_clues WHERE clue_id = ?").get(clueId);
  if (!clue) return null;
  await db.prepare("INSERT OR IGNORE INTO found_clues (user_id, clue_id) VALUES (?, ?)").run(userId, clueId);
  return getCurrentMystery(userId);
}

async function solveMystery(userId, mysteryId, answer) {
  const mystery = await db.prepare("SELECT answer_hash, reveal_text FROM monthly_mysteries WHERE mystery_id = ?").get(mysteryId);
  if (!mystery) return { found: false };
  const clueCount = (await db.prepare(`SELECT COUNT(*) AS count FROM found_clues fc
    JOIN mystery_clues mc ON mc.clue_id = fc.clue_id
    WHERE fc.user_id = ? AND mc.mystery_id = ?`).get(userId, mysteryId)).count;
  if (clueCount < 3) return { found: false, needsClues: true };
  const normalized = String(answer).toLocaleLowerCase("ru").replace(/[ё]/g, "е").replace(/[.,!?…]/g, " ").replace(/\s+/g, " ").trim();
  const accepted = /^(старый )?(киномеханик|проекционист|механик)$/.test(normalized) ? "старый киномеханик" : normalized;
  const actualHash = createHash("sha256").update(accepted).digest();
  const expectedHash = Buffer.from(mystery.answer_hash, "hex");
  if (expectedHash.length !== actualHash.length || !timingSafeEqual(expectedHash, actualHash)) return { found: false };
  await db.prepare("INSERT OR IGNORE INTO mystery_solves (user_id, mystery_id) VALUES (?, ?)").run(userId, mysteryId);
  return { found: true, reveal: mystery.reveal_text };
}

async function getProfile(userId) {
  return await db.prepare(`SELECT user_id, email, username, display_name, bio, avatar_url, avatar_color, created_at
    FROM users WHERE user_id = ?`).get(userId);
}

async function getUserByEmail(email) {
  return await db.prepare("SELECT user_id, email, password_hash, username, display_name, bio, avatar_url, avatar_color FROM users WHERE email = ? COLLATE NOCASE").get(email);
}

async function createUser({ email, passwordHash, username, displayName }) {
  const result = await db.prepare(`INSERT INTO users (email, password_hash, username, display_name)
    VALUES (?, ?, ?, ?)`).run(email, passwordHash, username, displayName);
  const userId = Number(result.lastInsertRowid);
  await db.prepare("INSERT INTO user_preferences (user_id) VALUES (?)").run(userId);
  return getProfile(userId);
}

async function updateProfile(userId, { username, displayName, bio, avatarUrl, avatarColor }) {
  await db.prepare(`UPDATE users SET username = ?, display_name = ?, bio = ?, avatar_url = ?, avatar_color = ?
    WHERE user_id = ?`).run(username, displayName, bio, avatarUrl || null, avatarColor, userId);
  return getProfile(userId);
}

async function getPreferences(userId) {
  await db.prepare("INSERT OR IGNORE INTO user_preferences (user_id) VALUES (?)").run(userId);
  return await db.prepare("SELECT theme, seasonal_effect FROM user_preferences WHERE user_id = ?").get(userId);
}

async function updatePreferences(userId, { theme, seasonalEffect }) {
  const current = await getPreferences(userId);
  await db.prepare("UPDATE user_preferences SET theme = ?, seasonal_effect = ? WHERE user_id = ?")
    .run(theme || current.theme, seasonalEffect || current.seasonal_effect, userId);
  return getPreferences(userId);
}

async function togglePostLike(postId, userId) {
  const existing = await db.prepare("SELECT 1 FROM post_likes WHERE post_id = ? AND user_id = ?").get(postId, userId);
  if (existing) await db.prepare("DELETE FROM post_likes WHERE post_id = ? AND user_id = ?").run(postId, userId);
  else await db.prepare("INSERT INTO post_likes (post_id, user_id) VALUES (?, ?)").run(postId, userId);
  const likes = (await db.prepare("SELECT COUNT(*) AS count FROM post_likes WHERE post_id = ?").get(postId)).count;
  return { liked: !existing, likes };
}

// UPDATE: изменить текст и/или фильм поста; WHERE post_id = ? — только один пост
async function updatePost(postId, body, filmId) {
  const result = await db
    .prepare("UPDATE posts SET body = ?, film_id = ? WHERE post_id = ?")
    .run(body, filmId, postId);
  return result.changes; // сколько строк изменено (0 или 1)
}

// DELETE: удалить пост; WHERE post_id = ? — только один пост
async function deletePost(postId) {
  const result = await db.prepare("DELETE FROM posts WHERE post_id = ?").run(postId);
  return result.changes;
}

/* ============ ЧАСТЬ 2. Сущность «Комментарий» (связана с постом) ============ */

// Вариант А (один-ко-многим): пост + все его комментарии (JOIN)
async function getPostWithComments(postId) {
  return db
    .prepare(`
      SELECT p.post_id, p.body AS post_body,
             c.comment_id, c.body AS comment_body,
             u.username AS comment_author
      FROM posts p
      LEFT JOIN comments c ON c.post_id = p.post_id
      LEFT JOIN users u ON u.user_id = c.author_id
      WHERE p.post_id = ?
      ORDER BY c.created_at, c.comment_id
    `)
    .all(postId);
}

// Вариант Б (агрегация): количество комментариев у каждого поста
async function countCommentsPerPost() {
  return db
    .prepare(`
      SELECT p.post_id, COUNT(c.comment_id) AS comments_count
      FROM posts p
      LEFT JOIN comments c ON c.post_id = p.post_id
      GROUP BY p.post_id
      ORDER BY p.post_id
    `)
    .all();
}

module.exports = {
  db,
  createPost,
  getAllPosts,
  getPostById,
  createComment,
  findOrCreateFilm,
  getWatchlist,
  toggleWatchlist,
  getWatchedFilms,
  markFilmWatched,
  getFavoriteTracks,
  addFavoriteTrack,
  removeFavoriteTrack,
  getCollections,
  createCollection,
  getRooms,
  createRoom,
  createRoomInvitation,
  joinRoom,
  getRoomInvitations,
  respondToRoomInvitation,
  getCurrentMystery,
  findMysteryClue,
  solveMystery,
  getProfile,
  getUserByEmail,
  createUser,
  updateProfile,
  getPreferences,
  updatePreferences,
  togglePostLike,
  updatePost,
  deletePost,
  getPostWithComments,
  countCommentsPerPost,
};
