const express = require("express");
const path = require("node:path");
const fs = require("node:fs");
const { randomBytes, createHash, scryptSync, timingSafeEqual } = require("node:crypto");
const {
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
  getRoomInvitations,
  respondToRoomInvitation,
  joinRoom,
  getCurrentMystery,
  findMysteryClue,
  solveMystery,
  getProfile,
  updateProfile,
  getPreferences,
  updatePreferences,
  togglePostLike,
  getUserByEmail,
  createUser,
  db
} = require("./crud");

const app = express();
// Render terminates HTTPS at its proxy; trust it so session cookies can be marked Secure.
app.set("trust proxy", 1);
const PORT = process.env.PORT || 3000;
const PROJECT_DIR = __dirname;
const AUDIO_DIR = path.join(PROJECT_DIR, "audio");
const STORAGE_BUCKET = process.env.SUPABASE_STORAGE_BUCKET || "bloom-audio";
const AUDIO_TYPES = new Map([["audio/mpeg", "mp3"], ["audio/mp4", "m4a"], ["audio/wav", "wav"], ["audio/ogg", "ogg"], ["audio/webm", "webm"]]);
function audioUrl(storagePath) {
  if (!storagePath) return "";
  if (storagePath.startsWith("local/")) return "/audio/uploads/" + storagePath.slice("local/".length).split("/").map(encodeURIComponent).join("/");
  const base = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  return base ? base + "/storage/v1/object/public/" + STORAGE_BUCKET + "/" + storagePath.split("/").map(encodeURIComponent).join("/") : "";
}


function getSessionToken(req) {
  return req.get("authorization")?.match(/^Bearer\s+(.+)$/i)?.[1]
    || req.headers.cookie?.split(";").map(part => part.trim()).find(part => part.startsWith("bloom_session="))?.slice("bloom_session=".length);
}
async function getSessionUserId(req) {
  const token = getSessionToken(req);
  if (!token) return undefined;
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const session = await db.prepare("SELECT user_id FROM auth_sessions WHERE token_hash = ? AND expires_at > ?").get(tokenHash, new Date().toISOString());
  return session?.user_id;
}
async function createLoginSession(userId) {
  const token = randomBytes(32).toString("hex");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const now = new Date().toISOString();
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  await db.prepare("DELETE FROM auth_sessions WHERE expires_at <= ?").run(now);
  await db.prepare("INSERT INTO auth_sessions (user_id, token_hash, expires_at) VALUES (?, ?, ?)").run(userId, tokenHash, expiresAt);
  return token;
}
function actor(req) { return req.userId; }
function setSessionCookie(res, req, token) {
  const secure = req.secure ? "; Secure" : "";
  res.setHeader("Set-Cookie", `bloom_session=${token}; HttpOnly; SameSite=Lax; Path=/${secure}`);
}

app.use(express.json({ limit: "32kb" }));
app.use("/api", async (req, res, next) => {
  if (["/auth/login", "/auth/register"].includes(req.path)) return next();
  const userId = await getSessionUserId(req);
  if (!userId) {
    if (req.headers.cookie?.includes("bloom_session=")) res.setHeader("Set-Cookie", "bloom_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0");
    return res.status(401).json({ error: "Чтобы продолжить, войди в Bloom или создай аккаунт." });
  }
  req.userId = userId;
  next();
});

app.post("/api/auth/register", async (req, res) => {
  try {
    const { email, username, display_name, password } = req.body || {};
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const normalizedUsername = typeof username === "string" ? username.trim().replace(/^@/, "") : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) || normalizedEmail.length > 254) return res.status(400).json({ error: "Укажи корректную электронную почту" });
    if (!/^[\p{L}\p{N}._]{2,30}$/u.test(normalizedUsername)) return res.status(400).json({ error: "Никнейм: от 2 до 30 букв, цифр, точек или подчёркиваний" });
    if (typeof display_name !== "string" || !display_name.trim() || display_name.trim().length > 40) return res.status(400).json({ error: "Укажи имя до 40 символов" });
    if (typeof password !== "string" || password.length < 8 || password.length > 128) return res.status(400).json({ error: "Пароль должен содержать от 8 до 128 символов" });
    if (await getUserByEmail(normalizedEmail)) return res.status(409).json({ error: "Эта почта уже зарегистрирована. Войди в аккаунт или используй другую почту." });
    if (await db.prepare("SELECT 1 FROM users WHERE username = ? COLLATE NOCASE").get(normalizedUsername)) return res.status(409).json({ error: "Этот никнейм уже занят. Выбери другой." });
    const salt = randomBytes(16).toString("hex");
    const passwordHash = `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
    const profile = await createUser({ email: normalizedEmail, passwordHash, username: normalizedUsername, displayName: display_name.trim() });
    const token = await createLoginSession(profile.user_id); setSessionCookie(res, req, token);
    res.status(201).json({ profile });
  } catch (error) {
    if (String(error.code || "").startsWith("SQLITE_CONSTRAINT") || error.code === "23505") return res.status(409).json({ error: "Почта или никнейм уже используются" });
    console.error(error); res.status(500).json({ error: "Не удалось создать аккаунт" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || typeof password !== "string") return res.status(400).json({ error: "Укажи почту и пароль" });
  const user = await getUserByEmail(email.trim().toLowerCase());
  if (!user) return res.status(401).json({ error: "Неверная почта или пароль" });
  const [salt, savedHash] = String(user.password_hash).split(":");
  if (!salt || !savedHash || savedHash.length !== 128) return res.status(401).json({ error: "Неверная почта или пароль" });
  const submittedHash = scryptSync(password, salt, 64);
  if (!timingSafeEqual(Buffer.from(savedHash, "hex"), submittedHash)) return res.status(401).json({ error: "Неверная почта или пароль" });
  const token = await createLoginSession(user.user_id); setSessionCookie(res, req, token);
  res.json({ profile: await getProfile(user.user_id) });
});

app.post("/api/auth/logout", async (req, res) => {
  const token = req.headers.cookie?.split(";").map(part => part.trim()).find(part => part.startsWith("bloom_session="))?.slice("bloom_session=".length);
  if (token) await db.prepare("DELETE FROM auth_sessions WHERE token_hash = ?").run(createHash("sha256").update(token).digest("hex"));
  res.setHeader("Set-Cookie", "bloom_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0");
  res.json({ ok: true });
});

app.get("/api/auth/session", async (req, res) => {
  const profile = await getProfile(actor(req));
  if (!profile) return res.status(401).json({ error: "Сессия завершилась. Войди в Bloom ещё раз." });
  res.json({ profile });
});

app.get("/api/health", async (_req, res) => res.json({ ok: true, service: "Bloom API" }));

app.get("/api/watchlist", async (req, res) => {
  try { res.json({ items: await getWatchlist(actor(req)) }); }
  catch (error) { console.error(error); res.status(500).json({ error: "Не удалось загрузить кинотеку" }); }
});

app.post("/api/watchlist/toggle", async (req, res) => {
  try {
    const { film } = req.body || {};
    if (!film || typeof film.title !== "string" || !film.title.trim()) return res.status(400).json({ error: "Выбери фильм" });
    res.json(await toggleWatchlist(actor(req), film.title.trim(), film.year));
  } catch (error) {
    if (String(error.code || "").startsWith("SQLITE_CONSTRAINT") || error.code === "23505") return res.status(400).json({ error: "Не удалось сохранить фильм" });
    console.error(error); res.status(500).json({ error: "Не удалось обновить кинотеку" });
  }
});

app.get("/api/diary", async (req, res) => {
  try { res.json({ entries: await getWatchedFilms(actor(req)) }); }
  catch (error) { console.error(error); res.status(500).json({ error: "Не удалось загрузить кинолетопись" }); }
});

app.post("/api/diary", async (req, res) => {
  try {
    const { film, rating = null, watched_at = null } = req.body || {};
    if (!film || typeof film.title !== "string" || !film.title.trim()) return res.status(400).json({ error: "Выбери фильм" });
    if (rating !== null && (!Number.isInteger(rating) || rating < 1 || rating > 5)) return res.status(400).json({ error: "Оценка должна быть от 1 до 5" });
    if (watched_at !== null && (typeof watched_at !== "string" || Number.isNaN(Date.parse(watched_at)))) return res.status(400).json({ error: "Некорректная дата просмотра" });
    res.status(201).json({ entry: await markFilmWatched(actor(req), { title: film.title.trim(), year: film.year, rating, watchedAt: watched_at }) });
  } catch (error) { console.error(error); res.status(500).json({ error: "Не удалось сохранить просмотр" }); }
});

app.get("/api/tracks", async (req, res) => {
  try { const tracks = await getFavoriteTracks(actor(req)); res.json({ tracks: tracks.map(track => ({ ...track, audio_url: audioUrl(track.storage_path) })) }); }
  catch (error) { console.error(error); res.status(500).json({ error: "Не удалось загрузить музыку" }); }
});

app.post("/api/tracks", async (req, res) => {
  try {
    const { title, artist, album = "" } = req.body || {};
    if (typeof title !== "string" || !title.trim() || title.length > 120 || typeof artist !== "string" || !artist.trim() || artist.length > 120 || typeof album !== "string" || album.length > 160) {
      return res.status(400).json({ error: "Укажи название и исполнителя (до 120 символов)" });
    }
    const tracks = await addFavoriteTrack(actor(req), { title: title.trim(), artist: artist.trim(), album: album.trim() });
    res.status(201).json({ tracks: tracks.map(track => ({ ...track, audio_url: audioUrl(track.storage_path) })) });
  } catch (error) { console.error(error); res.status(500).json({ error: "Не удалось сохранить трек" }); }
});

app.put("/api/tracks/:id/audio", express.raw({ type: "audio/*", limit: "30mb" }), async (req, res) => {
  try {
    const trackId = Number(req.params.id), mimeType = req.get("content-type")?.split(";")[0].trim().toLowerCase();
    const extension = AUDIO_TYPES.get(mimeType);
    if (!Number.isSafeInteger(trackId) || !extension || !Buffer.isBuffer(req.body) || req.body.length === 0) return res.status(400).json({ error: "Выбери поддерживаемый аудиофайл до 30 МБ" });
    const owned = await db.prepare("SELECT t.storage_path FROM tracks t JOIN favorite_tracks f ON f.track_id=t.track_id WHERE t.track_id=? AND f.user_id=?").get(trackId, actor(req));
    if (!owned) return res.status(404).json({ error: "Добавь трек в свою музыку перед загрузкой файла" });
    const fileName = randomBytes(18).toString("hex") + "." + extension;
    const supabaseUrl = (process.env.SUPABASE_URL || "").replace(/\/+$/, ""), serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
    let storagePath;
    if (supabaseUrl && serviceKey) {
      storagePath = "tracks/" + trackId + "/" + fileName;
      const uploaded = await fetch(supabaseUrl + "/storage/v1/object/" + STORAGE_BUCKET + "/" + storagePath.split("/").map(encodeURIComponent).join("/"), {
        method: "POST",
        headers: { apikey: serviceKey, Authorization: "Bearer " + serviceKey, "Content-Type": mimeType, "x-upsert": "true" },
        body: req.body,
      });
      if (!uploaded.ok) return res.status(502).json({ error: "Supabase не принял аудиофайл. Проверь настройки хранилища." });
    } else {
      storagePath = "local/" + fileName;
      const localDirectory = path.join(AUDIO_DIR, "uploads");
      fs.mkdirSync(localDirectory, { recursive: true });
      fs.writeFileSync(path.join(localDirectory, fileName), req.body);
    }
    await db.prepare("UPDATE tracks SET storage_path=? WHERE track_id=?").run(storagePath, trackId);
    if (owned.storage_path && owned.storage_path !== storagePath) {
      if (owned.storage_path.startsWith("local/")) {
        const previous = path.join(AUDIO_DIR, "uploads", path.basename(owned.storage_path));
        if (fs.existsSync(previous)) fs.unlinkSync(previous);
      } else if (supabaseUrl && serviceKey) {
        await fetch(supabaseUrl + "/storage/v1/object/" + STORAGE_BUCKET, {
          method: "DELETE",
          headers: { apikey: serviceKey, Authorization: "Bearer " + serviceKey, "Content-Type": "application/json" },
          body: JSON.stringify({ prefixes: [owned.storage_path] }),
        }).catch(() => {});
      }
    }
    res.json({ audio_url: audioUrl(storagePath) });
  } catch (error) { console.error(error); res.status(500).json({ error: "Не удалось сохранить аудиофайл" }); }
});
app.delete("/api/tracks/:id/favorite", async (req, res) => {
  try {
    const trackId = Number(req.params.id);
    if (!Number.isSafeInteger(trackId)) return res.status(400).json({ error: "Некорректный номер трека" });
    res.json({ tracks: await removeFavoriteTrack(actor(req), trackId) });
  } catch (error) { console.error(error); res.status(500).json({ error: "Не удалось обновить музыку" }); }
});

app.get("/api/collections", async (req, res) => {
  try { res.json({ collections: await getCollections(actor(req)) }); }
  catch (error) { console.error(error); res.status(500).json({ error: "Не удалось загрузить подборки" }); }
});

app.put("/api/collections/:id", async (req, res) => {
  try {
    const id = Number(req.params.id), isPublic = req.body?.isPublic;
    if (!Number.isSafeInteger(id) || typeof isPublic !== "boolean") return res.status(400).json({ error: "Некорректная настройка подборки" });
    const result = await db.prepare("UPDATE collections SET is_public=? WHERE collection_id=? AND owner_id=?").run(isPublic ? 1 : 0, id, actor(req));
    if (!result.changes) return res.status(404).json({ error: "Подборка не найдена" });
    res.json({ ok: true, isPublic });
  } catch (error) { console.error(error); res.status(500).json({ error: "Не удалось обновить подборку" }); }
});

app.post("/api/collections", async (req, res) => {
  try {
    const { name, description = "", isPublic = false, films = [] } = req.body || {};
    if (typeof name !== "string" || !name.trim() || name.trim().length > 80) return res.status(400).json({ error: "Название подборки обязательно (до 80 символов)" });
    if (typeof description !== "string" || description.length > 500 || !Array.isArray(films) || films.length > 100) return res.status(400).json({ error: "Проверь описание и список фильмов" });
    if (films.some(film => !film || typeof film.title !== "string" || !film.title.trim())) return res.status(400).json({ error: "В подборке есть фильм без названия" });
    const collection = await createCollection(actor(req), { name: name.trim(), description: description.trim(), isPublic: Boolean(isPublic), films });
    res.status(201).json({ collection });
  } catch (error) {
    if (String(error.code || "").startsWith("SQLITE_CONSTRAINT") || error.code === "23505") return res.status(409).json({ error: "Подборка с таким названием уже есть" });
    console.error(error); res.status(500).json({ error: "Не удалось сохранить подборку" });
  }
});

app.get("/api/rooms", async (req, res) => {
  try { res.json({ rooms: await getRooms(actor(req)) }); }
  catch (error) { console.error(error); res.status(500).json({ error: "Не удалось загрузить кинокомнаты" }); }
});

app.post("/api/rooms", async (req, res) => {
  try {
    const { name, film = null, scheduled_at = "" } = req.body || {};
    if (typeof name !== "string" || !name.trim() || name.trim().length > 100) return res.status(400).json({ error: "Добавь название комнаты (до 100 символов)" });
    if (scheduled_at !== "" && (typeof scheduled_at !== "string" || scheduled_at.length > 100)) return res.status(400).json({ error: "Некорректное время просмотра" });
    if (film !== null && (!film || typeof film.title !== "string" || !film.title.trim())) return res.status(400).json({ error: "Некорректный фильм" });
    const room = await createRoom(actor(req), { name: name.trim(), film, scheduledAt: scheduled_at });
    res.status(201).json({ room });
  } catch (error) { console.error(error); res.status(500).json({ error: "Не удалось создать кинокомнату" }); }
});

app.get("/api/invitations", async (req, res) => {
  try { res.json({ invitations: await getRoomInvitations(actor(req)) }); }
  catch (error) { console.error(error); res.status(500).json({ error: "Не удалось загрузить приглашения" }); }
});

app.post("/api/rooms/:id/invitations", async (req, res) => {
  try {
    const roomId = Number(req.params.id), { recipient, note = "" } = req.body || {};
    if (!Number.isSafeInteger(roomId) || typeof recipient !== "string" || !recipient.trim() || typeof note !== "string" || note.length > 90) return res.status(400).json({ error: "Проверь получателя и записку на билете" });
    const invitation = await createRoomInvitation(roomId, actor(req), recipient.trim(), note.trim());
    if (invitation.error === "friend_not_found") return res.status(404).json({ error: "Такого пользователя пока нет в Bloom" });
    if (invitation.error === "cannot_invite_self") return res.status(400).json({ error: "Нельзя отправить приглашение себе" });
    if (invitation.error === "room_not_found") return res.status(404).json({ error: "Кинокомната не найдена" });
    const invitationRecipient = await db.prepare("SELECT user_id FROM users WHERE username=? COLLATE NOCASE").get(invitation.recipient);
    await db.prepare("INSERT INTO user_notifications (user_id,category,body) VALUES (?,'rooms',?)").run(invitationRecipient.user_id, `Тебя пригласили в кинокомнату «${invitation.room_name}»`);
    res.status(201).json({ invitation });
  } catch (error) { console.error(error); res.status(500).json({ error: "Не удалось отправить приглашение" }); }
});

app.post("/api/rooms/:id/join", async (req, res) => {
  try {
    const roomId = Number(req.params.id);
    if (!Number.isSafeInteger(roomId)) return res.status(400).json({ error: "Некорректная комната" });
    const participants = await joinRoom(roomId, actor(req));
    if (participants === null) return res.status(404).json({ error: "Комната не найдена или уже завершена" });
    res.json({ joined: true, participants });
  } catch (error) { console.error(error); res.status(500).json({ error: "Не удалось войти в комнату" }); }
});

app.post("/api/invitations/:id/respond", async (req, res) => {
  try {
    const invitationId = Number(req.params.id), { status } = req.body || {};
    if (!Number.isSafeInteger(invitationId) || !["accepted", "declined"].includes(status)) return res.status(400).json({ error: "Выбери действие с приглашением" });
    const invitation = await db.prepare("SELECT sender_id,room_id FROM room_invitations WHERE invitation_id=? AND recipient_id=?").get(invitationId, actor(req));
    const updated = await respondToRoomInvitation(invitationId, actor(req), status);
    if (!updated) return res.status(404).json({ error: "Приглашение уже обработано или не найдено" });
    if (invitation) { const room = await db.prepare("SELECT name FROM rooms WHERE room_id=?").get(invitation.room_id); await db.prepare("INSERT INTO user_notifications (user_id,category,body) VALUES (?,'rooms',?)").run(invitation.sender_id, `${(await getProfile(actor(req))).username} ${status === 'accepted' ? 'принял(а)' : 'отклонил(а)'} приглашение в «${room?.name || 'кинокомнату'}»`); }
    res.json({ ok: true, status });
  } catch (error) { console.error(error); res.status(500).json({ error: "Не удалось обработать приглашение" }); }
});

app.get("/api/mystery", async (req, res) => {
  try {
    const mystery = await getCurrentMystery(actor(req));
    if (!mystery) return res.status(404).json({ error: "На этот месяц тайна ещё не опубликована" });
    res.json({ mystery });
  } catch (error) { console.error(error); res.status(500).json({ error: "Не удалось загрузить тайну месяца" }); }
});

app.get("/api/profile", async (req, res) => {
  try { res.json({ profile: await getProfile(actor(req)) }); }
  catch (error) { console.error(error); res.status(500).json({ error: "Не удалось загрузить профиль" }); }
});

app.patch("/api/profile", async (req, res) => {
  try {
    const { username, display_name, bio = "", avatar_url = "", avatar_color } = req.body || {};
    if (typeof username !== "string" || !/^[\p{L}\p{N}._]{2,30}$/u.test(username) || typeof display_name !== "string" || !display_name.trim() || display_name.length > 40 || typeof bio !== "string" || bio.length > 180 || typeof avatar_url !== "string" || avatar_url.length > 2000 || typeof avatar_color !== "string" || !/^#[0-9A-Fa-f]{6}$/.test(avatar_color)) {
      return res.status(400).json({ error: "Проверь имя, никнейм и оформление профиля" });
    }
    res.json({ profile: await updateProfile(actor(req), { username, displayName: display_name.trim(), bio: bio.trim(), avatarUrl: avatar_url.trim(), avatarColor: avatar_color }) });
  } catch (error) {
    if (String(error.code || "").startsWith("SQLITE_CONSTRAINT") || error.code === "23505") return res.status(409).json({ error: "Этот никнейм уже занят" });
    console.error(error); res.status(500).json({ error: "Не удалось сохранить профиль" });
  }
});

app.get("/api/preferences", async (req, res) => {
  try { res.json({ preferences: await getPreferences(actor(req)) }); }
  catch (error) { console.error(error); res.status(500).json({ error: "Не удалось загрузить настройки" }); }
});

app.put("/api/preferences", async (req, res) => {
  try {
    const { theme, seasonal_effect } = req.body || {};
    const themes = ["bloom", "olive", "blue", "wine"], effects = ["off", "petals", "snow", "spider", "stars"];
    if ((theme !== undefined && !themes.includes(theme)) || (seasonal_effect !== undefined && !effects.includes(seasonal_effect)) || (theme === undefined && seasonal_effect === undefined)) return res.status(400).json({ error: "Неизвестная тема или атмосфера" });
    res.json({ preferences: await updatePreferences(actor(req), { theme, seasonalEffect: seasonal_effect }) });
  } catch (error) { console.error(error); res.status(500).json({ error: "Не удалось сохранить настройки" }); }
});

app.post("/api/mystery/clues/:id/found", async (req, res) => {
  try {
    const clueId = Number(req.params.id);
    if (!Number.isSafeInteger(clueId)) return res.status(400).json({ error: "Некорректный номер подсказки" });
    const mystery = await findMysteryClue(actor(req), clueId);
    if (!mystery) return res.status(404).json({ error: "Подсказка не найдена" });
    res.json({ mystery });
  } catch (error) { console.error(error); res.status(500).json({ error: "Не удалось сохранить подсказку" }); }
});

app.post("/api/mystery/solve", async (req, res) => {
  try {
    const { mystery_id, answer } = req.body || {};
    if (!Number.isSafeInteger(Number(mystery_id)) || typeof answer !== "string" || answer.length > 100) return res.status(400).json({ error: "Проверь ответ" });
    const result = await solveMystery(actor(req), Number(mystery_id), answer);
    res.json(result);
  } catch (error) { console.error(error); res.status(500).json({ error: "Не удалось проверить ответ" }); }
});

app.get("/api/posts", async (req, res) => {
  try { res.json({ posts: await getAllPosts(actor(req)) }); }
  catch (error) { console.error(error); res.status(500).json({ error: "Не удалось загрузить публикации" }); }
});

app.post("/api/posts", async (req, res) => {
  try {
    const { body, film = null } = req.body || {};
    if (typeof body !== "string" || !body.trim()) return res.status(400).json({ error: "Напиши текст публикации" });
    if (body.trim().length > 2000) return res.status(400).json({ error: "Публикация слишком длинная (максимум 2000 символов)" });
    if (film !== null && (typeof film !== "object" || typeof film.title !== "string" || !film.title.trim())) return res.status(400).json({ error: "Некорректные данные фильма" });
    const filmId = film ? await findOrCreateFilm(film.title.trim(), film.year) : null;
    const postId = await createPost(actor(req), filmId, body.trim());
    res.status(201).json({ post: await getPostById(postId, actor(req)) });
  } catch (error) {
    if (String(error.code || "").startsWith("SQLITE_CONSTRAINT") || error.code === "23505") return res.status(400).json({ error: "Проверь данные публикации" });
    console.error(error); res.status(500).json({ error: "Не удалось сохранить публикацию" });
  }
});

app.post("/api/posts/:id/comments", async (req, res) => {
  try {
    const postId = Number(req.params.id), body = req.body?.body;
    const post = Number.isSafeInteger(postId) ? await getPostById(postId, actor(req)) : null;
    if (!post) return res.status(404).json({ error: "Публикация не найдена" });
    if (typeof body !== "string" || !body.trim() || body.trim().length > 1000) return res.status(400).json({ error: "Комментарий должен содержать от 1 до 1000 символов" });
    const comment = await createComment(postId, actor(req), body.trim());
    if (post.author_id !== actor(req)) await db.prepare("INSERT INTO user_notifications (user_id,category,body) VALUES (?,'replies',?)").run(post.author_id, `${(await getProfile(actor(req))).username} прокомментировал(а) твою публикацию`);
    res.status(201).json({ comment });
  } catch (error) { console.error(error); res.status(500).json({ error: "Не удалось сохранить комментарий" }); }
});

app.post("/api/posts/:id/likes/toggle", async (req, res) => {
  try {
    const postId = Number(req.params.id);
    if (!Number.isSafeInteger(postId) || !await getPostById(postId, actor(req))) return res.status(404).json({ error: "Публикация не найдена" });
    const post = await getPostById(postId, actor(req)), result = await togglePostLike(postId, actor(req));
    if (result.liked && post.author_id !== actor(req)) await db.prepare("INSERT INTO user_notifications (user_id,category,body) VALUES (?,'likes',?)").run(post.author_id, `${(await getProfile(actor(req))).username} поставил(а) отметку «нравится»`);
    res.json(result);
  } catch (error) { console.error(error); res.status(500).json({ error: "Не удалось обновить реакцию" }); }
});

// Сообщества, события, теории и уведомления хранятся отдельно от клиентского состояния.
app.get("/api/clubs", async (req, res) => {
  try { res.json({ clubs: await db.prepare(`SELECT c.club_id, c.name, c.description, c.category, c.icon, u.username AS owner,
      (SELECT COUNT(*) FROM club_members m WHERE m.club_id=c.club_id) AS members,
      EXISTS(SELECT 1 FROM club_members m WHERE m.club_id=c.club_id AND m.user_id=?) AS joined
      FROM clubs c JOIN users u ON u.user_id=c.owner_id ORDER BY c.created_at DESC`).all(actor(req)) }); }
  catch (error) { console.error(error); res.status(500).json({ error: "Не удалось загрузить клубы" }); }
});
app.post("/api/clubs", async (req, res) => {
  try {
    const { name, description = "", category = "Кино", icon = "♡" } = req.body || {};
    if (typeof name !== "string" || !name.trim() || name.length > 80 || typeof description !== "string" || description.length > 500) return res.status(400).json({ error: "Проверь название и описание клуба" });
    const result = await db.prepare("INSERT INTO clubs (owner_id,name,description,category,icon) VALUES (?,?,?,?,?)").run(actor(req),name.trim(),description.trim(),String(category).slice(0,60),String(icon).slice(0,8));
    const id=Number(result.lastInsertRowid); await db.prepare("INSERT INTO club_members (club_id,user_id) VALUES (?,?)").run(id,actor(req));
    res.status(201).json({ club: await db.prepare("SELECT club_id,name,description,category,icon,1 AS joined,1 AS members FROM clubs WHERE club_id=?").get(id) });
  } catch (error) { console.error(error); res.status(500).json({ error: "Не удалось создать клуб" }); }
});
app.post("/api/clubs/:id/join", async (req, res) => {
  try { const id=Number(req.params.id), user=actor(req); if(!Number.isSafeInteger(id)) return res.status(400).json({error:"Некорректный клуб"});
    const exists=await db.prepare("SELECT 1 FROM club_members WHERE club_id=? AND user_id=?").get(id,user);
    if(exists) await db.prepare("DELETE FROM club_members WHERE club_id=? AND user_id=?").run(id,user); else await db.prepare("INSERT INTO club_members (club_id,user_id) VALUES (?,?)").run(id,user);
    res.json({ joined:!exists });
  } catch(error){console.error(error);res.status(500).json({error:"Не удалось изменить участие в клубе"});}
});

app.get("/api/events", async (req, res) => {
  try { res.json({events:await db.prepare(`SELECT e.event_id,e.title,e.description,e.starts_at,u.username AS owner,
    (SELECT COUNT(*) FROM event_participants p WHERE p.event_id=e.event_id) AS members,
    EXISTS(SELECT 1 FROM event_participants p WHERE p.event_id=e.event_id AND p.user_id=?) AS joined
    FROM events e JOIN users u ON u.user_id=e.owner_id ORDER BY COALESCE(e.starts_at,e.created_at)`).all(actor(req))}); }
  catch(error){console.error(error);res.status(500).json({error:"Не удалось загрузить события"});}
});
app.post("/api/events", async (req, res) => {
  try { const {title,description="",starts_at=null}=req.body||{};
    if(typeof title!=="string"||!title.trim()||title.length>100||typeof description!=="string"||description.length>700)return res.status(400).json({error:"Проверь название и описание события"});
    const result=await db.prepare("INSERT INTO events (owner_id,title,description,starts_at) VALUES (?,?,?,?)").run(actor(req),title.trim(),description.trim(),starts_at||null);
    const id=Number(result.lastInsertRowid);await db.prepare("INSERT INTO event_participants (event_id,user_id) VALUES (?,?)").run(id,actor(req));
    res.status(201).json({event:await db.prepare("SELECT event_id,title,description,starts_at,1 AS members,1 AS joined FROM events WHERE event_id=?").get(id)});
  }catch(error){console.error(error);res.status(500).json({error:"Не удалось создать событие"});}
});
app.post("/api/events/:id/join",async (req, res) =>{
  try{const id=Number(req.params.id),user=actor(req);if(!Number.isSafeInteger(id))return res.status(400).json({error:"Некорректное событие"});const exists=await db.prepare("SELECT 1 FROM event_participants WHERE event_id=? AND user_id=?").get(id,user);if(exists)await db.prepare("DELETE FROM event_participants WHERE event_id=? AND user_id=?").run(id,user);else await db.prepare("INSERT INTO event_participants (event_id,user_id) VALUES (?,?)").run(id,user);res.json({joined:!exists});}
  catch(error){console.error(error);res.status(500).json({error:"Не удалось изменить участие в событии"});}
});

app.get("/api/theories",async (req, res) =>{
  try{res.json({theories:await db.prepare(`SELECT t.theory_id,t.title,t.body,t.has_spoiler,t.created_at,u.username AS author,f.title AS film_title,f.release_year,
    (SELECT COUNT(*) FROM theory_votes v WHERE v.theory_id=t.theory_id) AS votes,
    EXISTS(SELECT 1 FROM theory_votes v WHERE v.theory_id=t.theory_id AND v.user_id=?) AS voted
    FROM theories t JOIN users u ON u.user_id=t.author_id LEFT JOIN films f ON f.film_id=t.film_id ORDER BY t.created_at DESC`).all(actor(req))});}
  catch(error){console.error(error);res.status(500).json({error:"Не удалось загрузить теории"});}
});
app.post("/api/theories",async (req, res) =>{
  try{const {title,body,film=null,has_spoiler=false}=req.body||{};if(typeof title!=="string"||!title.trim()||title.length>120||typeof body!=="string"||!body.trim()||body.length>4000)return res.status(400).json({error:"Заполни тему и текст теории"});const filmId=film?.title?await findOrCreateFilm(film.title,film.year):null;const result=await db.prepare("INSERT INTO theories (author_id,film_id,title,body,has_spoiler) VALUES (?,?,?,?,?)").run(actor(req),filmId,title.trim(),body.trim(),has_spoiler?1:0);res.status(201).json({theory:await db.prepare("SELECT theory_id,title,body,has_spoiler FROM theories WHERE theory_id=?").get(Number(result.lastInsertRowid))});}
  catch(error){console.error(error);res.status(500).json({error:"Не удалось опубликовать теорию"});}
});
app.post("/api/theories/:id/vote",async (req, res) =>{
  try{const id=Number(req.params.id),user=actor(req);if(!Number.isSafeInteger(id))return res.status(400).json({error:"Некорректная теория"});const exists=await db.prepare("SELECT 1 FROM theory_votes WHERE theory_id=? AND user_id=?").get(id,user);if(exists)await db.prepare("DELETE FROM theory_votes WHERE theory_id=? AND user_id=?").run(id,user);else await db.prepare("INSERT INTO theory_votes (theory_id,user_id) VALUES (?,?)").run(id,user);const votes=(await db.prepare("SELECT COUNT(*) AS count FROM theory_votes WHERE theory_id=?").get(id)).count;res.json({voted:!exists,votes});}
  catch(error){console.error(error);res.status(500).json({error:"Не удалось сохранить голос"});}
});

app.get("/api/gifts",async (req, res) =>{
  try{res.json({gifts:await db.prepare(`SELECT g.gift_id,g.sender_id,g.recipient_id,g.note,g.created_at,f.film_id,f.title AS film_title,f.release_year,
    sender.username AS sender,recipient.username AS recipient,
    CASE WHEN g.sender_id=? THEN 'sent' ELSE 'received' END AS direction
    FROM gifts g JOIN films f ON f.film_id=g.film_id JOIN users sender ON sender.user_id=g.sender_id JOIN users recipient ON recipient.user_id=g.recipient_id
    WHERE g.sender_id=? OR g.recipient_id=? ORDER BY g.created_at DESC`).all(actor(req),actor(req),actor(req))});}
  catch(error){console.error(error);res.status(500).json({error:"Не удалось загрузить подарки"});}
});
app.post("/api/gifts",async (req, res) =>{
  try{const {recipient,film,note=""}=req.body||{};if(typeof recipient!=="string"||!film?.title||typeof note!=="string"||note.length>100)return res.status(400).json({error:"Проверь получателя, фильм и записку"});const to=await db.prepare("SELECT user_id FROM users WHERE username=? COLLATE NOCASE").get(recipient);if(!to)return res.status(404).json({error:"Пользователь не найден"});if(to.user_id===actor(req))return res.status(400).json({error:"Нельзя отправить подарок себе"});const filmId=await findOrCreateFilm(film.title,film.year);const result=await db.prepare("INSERT INTO gifts (sender_id,recipient_id,film_id,note) VALUES (?,?,?,?)").run(actor(req),to.user_id,filmId,note.trim());await db.prepare("INSERT INTO user_notifications (user_id,category,body) VALUES (?,'activity',?)").run(to.user_id,`Тебе подарили фильм «${film.title}»`);res.status(201).json({gift_id:Number(result.lastInsertRowid)});}
  catch(error){console.error(error);res.status(500).json({error:"Не удалось отправить подарок"});}
});

app.get("/api/notifications",async (req, res) =>{
  try{const user=actor(req);const preferences=await db.prepare("SELECT category,enabled FROM user_notification_preferences WHERE user_id=?").all(user);res.json({notifications:await db.prepare("SELECT notification_id,category,body,is_read,created_at FROM user_notifications WHERE user_id=? ORDER BY created_at DESC,notification_id DESC").all(user),preferences:Object.fromEntries(preferences.map(item=>[item.category,Boolean(item.enabled)]))});}
  catch(error){console.error(error);res.status(500).json({error:"Не удалось загрузить уведомления"});}
});
app.post("/api/notifications",async (req, res) =>{
  try{const user=actor(req),{category,body}=req.body||{};if(!['rooms','replies','clubs','likes','activity'].includes(category)||typeof body!=="string"||!body.trim()||body.length>300)return res.status(400).json({error:"Проверь текст и тип уведомления"});const preference=await db.prepare("SELECT enabled FROM user_notification_preferences WHERE user_id=? AND category=?").get(user,category);if(preference?.enabled===0)return res.json({notification:null,skipped:true});const result=await db.prepare("INSERT INTO user_notifications (user_id,category,body) VALUES (?,?,?)").run(user,category,body.trim());res.status(201).json({notification:{notification_id:Number(result.lastInsertRowid),category,body:body.trim()}});}
  catch(error){console.error(error);res.status(500).json({error:"Не удалось создать уведомление"});}
});
app.put("/api/notifications/preferences",async (req, res) =>{
  try{const user=actor(req),{category,enabled}=req.body||{};if(!['rooms','replies','clubs','likes','activity'].includes(category)||typeof enabled!=="boolean")return res.status(400).json({error:"Некорректная настройка уведомлений"});await db.prepare("INSERT INTO user_notification_preferences (user_id,category,enabled) VALUES (?,?,?) ON CONFLICT(user_id,category) DO UPDATE SET enabled=excluded.enabled").run(user,category,enabled?1:0);res.json({ok:true});}
  catch(error){console.error(error);res.status(500).json({error:"Не удалось сохранить настройку"});}
});
app.delete("/api/notifications/:id",async (req, res) =>{try{const result=await db.prepare("DELETE FROM user_notifications WHERE notification_id=? AND user_id=?").run(Number(req.params.id),actor(req));res.json({deleted:Boolean(result.changes)});}catch(error){console.error(error);res.status(500).json({error:"Не удалось удалить уведомление"});}});

app.get("/api/conversations",async (req, res) =>{
  try{const user=actor(req);res.json({conversations:await db.prepare(`SELECT DISTINCT c.conversation_id,c.title,c.is_group,
    CASE WHEN c.is_group=1 THEN c.title ELSE other.username END AS name,
    CASE WHEN c.is_group=1 THEN '✦' ELSE substr(other.display_name,1,1) END AS avatar,
    (SELECT body FROM direct_messages m WHERE m.conversation_id=c.conversation_id ORDER BY m.created_at DESC,m.message_id DESC LIMIT 1) AS preview
    FROM conversation_members mine JOIN conversations c ON c.conversation_id=mine.conversation_id
    LEFT JOIN conversation_members theirs ON theirs.conversation_id=c.conversation_id AND theirs.user_id<>? AND c.is_group=0
    LEFT JOIN users other ON other.user_id=theirs.user_id WHERE mine.user_id=? ORDER BY c.created_at DESC`).all(user,user)});}
  catch(error){console.error(error);res.status(500).json({error:"Не удалось загрузить переписки"});}
});
app.get("/api/blocks",async (req, res) =>{
  try{const rows=await db.prepare("SELECT u.username FROM user_blocks b JOIN users u ON u.user_id=b.blocked_id WHERE b.blocker_id=? ORDER BY u.username").all(actor(req));res.json({blocks:rows.map(row=>row.username)});}
  catch(error){console.error(error);res.status(500).json({error:"Не удалось загрузить список ограничений"});}
});
app.put("/api/blocks/:username",async (req, res) =>{
  try{const blocked= req.body?.blocked;if(typeof blocked!=="boolean")return res.status(400).json({error:"Укажи действие для контакта"});const target=await db.prepare("SELECT user_id FROM users WHERE username=? COLLATE NOCASE").get(req.params.username);if(!target)return res.status(404).json({error:"Пользователь не найден"});if(target.user_id===actor(req))return res.status(400).json({error:"Нельзя ограничить свой профиль"});if(blocked)await db.prepare("INSERT OR IGNORE INTO user_blocks (blocker_id,blocked_id) VALUES (?,?)").run(actor(req),target.user_id);else await db.prepare("DELETE FROM user_blocks WHERE blocker_id=? AND blocked_id=?").run(actor(req),target.user_id);res.json({blocked});}
  catch(error){console.error(error);res.status(500).json({error:"Не удалось обновить ограничение"});}
});
app.get("/api/conversations/:id/messages",async (req, res) =>{
  try{const id=Number(req.params.id),user=actor(req);if(!await db.prepare("SELECT 1 FROM conversation_members WHERE conversation_id=? AND user_id=?").get(id,user))return res.status(404).json({error:"Переписка не найдена"});res.json({messages:await db.prepare(`SELECT m.message_id,m.sender_id,m.body,m.created_at,u.username,
    (m.sender_id=?) AS is_mine FROM direct_messages m JOIN users u ON u.user_id=m.sender_id WHERE m.conversation_id=? ORDER BY m.created_at,m.message_id`).all(user,id)});}
  catch(error){console.error(error);res.status(500).json({error:"Не удалось загрузить сообщения"});}
});
app.post("/api/conversations/:id/messages",async (req, res) =>{
  try{const id=Number(req.params.id),user=actor(req),body=req.body?.body;if(!Number.isSafeInteger(id)||typeof body!=="string"||!body.trim()||body.length>2000)return res.status(400).json({error:"Напиши сообщение"});if(!await db.prepare("SELECT 1 FROM conversation_members WHERE conversation_id=? AND user_id=?").get(id,user))return res.status(404).json({error:"Переписка не найдена"});const result=await db.prepare("INSERT INTO direct_messages (conversation_id,sender_id,body) VALUES (?,?,?)").run(id,user,body.trim());res.status(201).json({message_id:Number(result.lastInsertRowid)});}
  catch(error){console.error(error);res.status(500).json({error:"Не удалось отправить сообщение"});}
});
app.post("/api/messages",async (req, res) =>{
  try{const user=actor(req),{recipient,body}=req.body||{};if(typeof recipient!=="string"||typeof body!=="string"||!body.trim()||body.length>2000)return res.status(400).json({error:"Напиши сообщение"});const other=await db.prepare("SELECT user_id FROM users WHERE username=? COLLATE NOCASE").get(recipient);if(!other)return res.status(404).json({error:"Пользователь не найден"});if(await db.prepare("SELECT 1 FROM user_blocks WHERE (blocker_id=? AND blocked_id=?) OR (blocker_id=? AND blocked_id=?)").get(user,other.user_id,other.user_id,user))return res.status(403).json({error:"Сообщения между этими пользователями ограничены"});let convo=await db.prepare(`SELECT c.conversation_id FROM conversations c JOIN conversation_members a ON a.conversation_id=c.conversation_id AND a.user_id=? JOIN conversation_members b ON b.conversation_id=c.conversation_id AND b.user_id=? WHERE c.is_group=0 LIMIT 1`).get(user,other.user_id);let id;if(convo)id=convo.conversation_id;else{const created=await db.prepare("INSERT INTO conversations (created_by,is_group) VALUES (?,0)").run(user);id=Number(created.lastInsertRowid);await db.prepare("INSERT INTO conversation_members (conversation_id,user_id) VALUES (?,?),(?,?)").run(id,user,id,other.user_id);}const result=await db.prepare("INSERT INTO direct_messages (conversation_id,sender_id,body) VALUES (?,?,?)").run(id,user,body.trim());await db.prepare("INSERT INTO user_notifications (user_id,category,body) VALUES (?,'replies',?)").run(other.user_id,`Новое сообщение от ${(await getProfile(user)).username}`);res.status(201).json({conversation_id:id,message_id:Number(result.lastInsertRowid)});}
  catch(error){console.error(error);res.status(500).json({error:"Не удалось отправить сообщение"});}
});
app.post("/api/conversations",async (req, res) =>{
  try{const user=actor(req),{title,members=[]}=req.body||{};if(typeof title!=="string"||!title.trim()||!Array.isArray(members))return res.status(400).json({error:"Укажи название групповой переписки"});const create=await db.prepare("INSERT INTO conversations (title,is_group,created_by) VALUES (?,1,?)").run(title.trim(),user);const id=Number(create.lastInsertRowid);await db.prepare("INSERT INTO conversation_members (conversation_id,user_id) VALUES (?,?)").run(id,user);const add=db.prepare("INSERT OR IGNORE INTO conversation_members (conversation_id,user_id) VALUES (?,?)");for(const username of members){const member=await db.prepare("SELECT user_id FROM users WHERE username=? COLLATE NOCASE").get(username);if(member)await add.run(id,member.user_id);}res.status(201).json({conversation_id:id,title:title.trim()});}
  catch(error){console.error(error);res.status(500).json({error:"Не удалось создать переписку"});}
});

app.get("/api/rooms/:id/messages",async (req, res) =>{try{const id=Number(req.params.id);if(!await db.prepare("SELECT 1 FROM room_participants WHERE room_id=? AND user_id=?").get(id,actor(req)))return res.status(403).json({error:"Войди в комнату, чтобы читать чат"});res.json({messages:await db.prepare("SELECT m.room_message_id,m.body,m.created_at,u.username FROM room_messages m JOIN users u ON u.user_id=m.sender_id WHERE m.room_id=? ORDER BY m.created_at,m.room_message_id").all(id)});}catch(error){console.error(error);res.status(500).json({error:"Не удалось загрузить чат комнаты"});}});
app.post("/api/rooms/:id/messages",async (req, res) =>{try{const id=Number(req.params.id),body=req.body?.body;if(typeof body!=="string"||!body.trim()||body.length>1000)return res.status(400).json({error:"Напиши сообщение"});if(!await db.prepare("SELECT 1 FROM room_participants WHERE room_id=? AND user_id=?").get(id,actor(req)))return res.status(403).json({error:"Сначала войди в комнату"});const result=await db.prepare("INSERT INTO room_messages (room_id,sender_id,body) VALUES (?,?,?)").run(id,actor(req),body.trim());res.status(201).json({message_id:Number(result.lastInsertRowid)});}catch(error){console.error(error);res.status(500).json({error:"Не удалось отправить сообщение в комнату"});}});

// Отдаём только файлы интерфейса. База, SQL-схема и серверные файлы не публикуются.
app.get("/", async (_req, res) => res.sendFile(path.join(PROJECT_DIR, "index.html")));
for (const file of ["style.css", "script.js", "community.js", "community-api.js", "movies.json"]) {
  app.get(`/${file}`, async (_req, res) => res.sendFile(path.join(PROJECT_DIR, file)));
}
const bundledAudioTypes = new Map([
  ["die-with-a-smile.m4a", "audio/mp4"],
  ["sailor-song.m4a", "audio/mp4"],
  ["zhanulka-ty-pohozh-na-kota.mp3", "audio/mpeg"]
]);
app.get("/audio/:file", async (req, res) => {
  const contentType = bundledAudioTypes.get(req.params.file);
  if (!contentType) return res.sendStatus(404);
  res.sendFile(path.join(PROJECT_DIR, "audio", req.params.file), { headers: { "Content-Type": contentType } });
});

app.use("/audio/uploads", express.static(path.join(AUDIO_DIR, "uploads"), { fallthrough: false, maxAge: "1h" }));
app.listen(PORT, () => console.log(`Bloom открыт: http://localhost:${PORT}`));
