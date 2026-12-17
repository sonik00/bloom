// Simple Bloom database setup using Node's built-in SQLite module.
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const { DatabaseSync } = require("node:sqlite");

// Keep local development data in the project folder; production can use a mounted disk.
const db = new DatabaseSync(process.env.BLOOM_DB_PATH || path.join(__dirname, "bloom.db"));

try {
  db.exec("PRAGMA foreign_keys = ON");

  // Read and run all CREATE TABLE commands from schema.sql.
  const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
  db.exec(schema);

  // Добавляем поле к уже созданным базам, не пересоздавая таблицы и пользовательские данные.
  const collectionColumns = db.prepare("PRAGMA table_info(collections)").all().map(column => column.name);
  if (!collectionColumns.includes("is_public")) {
    db.exec("ALTER TABLE collections ADD COLUMN is_public INTEGER NOT NULL DEFAULT 0 CHECK (is_public IN (0, 1))");
  }
  const invitationColumns = db.prepare("PRAGMA table_info(room_invitations)").all().map(column => column.name);
  if (!invitationColumns.includes("note")) db.exec("ALTER TABLE room_invitations ADD COLUMN note TEXT NOT NULL DEFAULT ''");
  const trackColumns = db.prepare("PRAGMA table_info(tracks)").all().map(column => column.name);
  if (!trackColumns.includes("storage_path")) db.exec("ALTER TABLE tracks ADD COLUMN storage_path TEXT");

  // A small linked sample for every table. INSERT OR IGNORE makes reruns safe.
  db.exec(`
    BEGIN;
    INSERT OR IGNORE INTO users
      (user_id, email, password_hash, username, display_name, bio, avatar_color)
    VALUES
      (1, 'alina@example.com', 'demo_hash_1', 'alina.mov', 'Алина', 'Люблю кино и музыку.', '#9a7065'),
      (2, 'maria@example.com', 'demo_hash_2', 'maria.frames', 'Мария', 'Люблю обсуждать фильмы.', '#86595e'),
      (3, 'kostya@example.com', 'demo_hash_3', 'kostya.jpg', 'Костя', 'Собираю саундтреки и теории.', '#6f7558'),
      (4, 'sonya@example.com', 'demo_hash_4', 'sonya.after', 'Соня', 'Кино после полуночи.', '#526379');

    INSERT OR IGNORE INTO user_preferences (user_id, theme, seasonal_effect)
    VALUES (1, 'bloom', 'petals'), (2, 'olive', 'off');

    INSERT OR IGNORE INTO films (film_id, title, original_title, release_year, description)
    VALUES
      (1, 'Амели', 'Le Fabuleux Destin d''Amélie Poulain', 2001, 'Парижская история о маленьких чудесах.'),
      (2, 'Касабланка', 'Casablanca', 1942, 'Классическая история любви и выбора.');

    INSERT OR IGNORE INTO posts (post_id, author_id, film_id, body)
    VALUES
      (1, 1, 1, 'В Амели каждый маленький поступок меняет чью-то жизнь.'),
      (2, 2, 2, 'Пересмотрела Касабланку, финал всё ещё трогает.'),
      (3, 1, 2, 'В старых фильмах люблю замечать детали на фоне.');

    INSERT OR IGNORE INTO comments (comment_id, post_id, author_id, parent_comment_id, body)
    VALUES
      (1, 1, 2, NULL, 'И музыка Янна Тьерсена очень подходит этому фильму.'),
      (2, 1, 1, 1, 'Согласна, сразу хочется пересмотреть.');

    INSERT OR IGNORE INTO post_likes (user_id, post_id) VALUES (1, 2), (2, 1);

    INSERT OR IGNORE INTO watchlist_entries
      (user_id, film_id, status, watched_at, rating)
    VALUES
      (1, 1, 'watched', '2026-11-01 20:00:00', 5),
      (1, 2, 'want_to_watch', NULL, NULL),
      (2, 2, 'want_to_watch', NULL, NULL);

    INSERT OR IGNORE INTO collections (collection_id, owner_id, name, description)
    VALUES (1, 1, 'Тёплые вечера', 'Фильмы для уютного вечера.');

    INSERT OR IGNORE INTO collection_films (collection_id, film_id, position)
    VALUES (1, 1, 1), (1, 2, 2);

    INSERT OR IGNORE INTO rooms (room_id, host_id, film_id, name, scheduled_at, status)
    VALUES (1, 1, 2, 'Вечер старого кино', '2026-11-20 20:30:00', 'scheduled');

    INSERT OR IGNORE INTO room_participants (room_id, user_id) VALUES (1, 1), (1, 2);

    INSERT OR IGNORE INTO room_invitations
      (invitation_id, room_id, sender_id, recipient_id, status)
    VALUES (1, 1, 1, 2, 'accepted');

    INSERT OR IGNORE INTO tracks (track_id, title, artist, album, duration_seconds)
    VALUES (1, 'Comptine d''un autre été', 'Yann Tiersen', 'Amélie', 140);

    INSERT OR IGNORE INTO favorite_tracks (user_id, track_id) VALUES (1, 1);

    INSERT OR IGNORE INTO monthly_mysteries
      (mystery_id, mystery_month, title, story, answer_hash, reveal_text)
    VALUES
      (1, '2026-11-01', 'Кто оставил свет включённым?',
       'В старом кинотеатре каждую ночь горит лампа в аппаратной.',
       'demo_answer_hash', 'Свет оставлял старый киномеханик.');

    INSERT OR IGNORE INTO mystery_clues (clue_id, mystery_id, post_id, clue_number)
    VALUES (1, 1, 1, 1), (2, 1, 2, 2), (3, 1, 3, 3);

    INSERT OR IGNORE INTO monthly_mysteries
      (mystery_id,mystery_month,title,story,answer_hash,reveal_text)
    VALUES
      (2,'2026-12-01','Письмо до полуночи',
       'Каждую ночь в старом кинотеатре за стеклом аппаратной загорается свет, а в 23:17 гаснет. В декабре нашли записку: «Оставить лампу до последнего сеанса». Кто её написал?',
       'demo_answer_hash_dec','Письмо оставил старый киномеханик: он каждый декабрь писал записку зрителю, который приходил один.');
    INSERT OR IGNORE INTO mystery_clues (clue_id,mystery_id,post_id,clue_number)
    VALUES (4,2,1,1),(5,2,2,2),(6,2,3,3);

    INSERT OR IGNORE INTO found_clues (user_id, clue_id) VALUES (1, 1), (1, 2);

    INSERT OR IGNORE INTO clubs (club_id,owner_id,name,description,category,icon) VALUES
      (1,1,'Кадры и чувства','Истории, после которых хочется поговорить.','Драмы и мелодрамы','♡'),
      (2,2,'После полуночи','Триллеры, загадки и теории до рассвета.','Триллеры','☾'),
      (3,3,'Далёкие миры','Фантастика и фильмы, которые расширяют реальность.','Фантастика','✦'),
      (4,4,'Старый экран','Классика, которую хочется смотреть вместе.','Классика','▣');
    INSERT OR IGNORE INTO club_members (club_id,user_id) VALUES (1,1),(1,2),(2,1),(2,3),(3,1),(4,2);

    INSERT OR IGNORE INTO events (event_id,owner_id,title,description,starts_at) VALUES
      (1,1,'Кино, похожее на воспоминание','Собираем фильмы, которые остаются с нами.','2026-12-14 19:00:00'),
      (2,2,'Семь вечеров загадок','Неделя психологических триллеров и обсуждений.','2026-12-16 20:00:00'),
      (3,3,'Открываем азиатское кино','Совместные просмотры и подборки участников.','2026-12-20 18:00:00');
    INSERT OR IGNORE INTO event_participants (event_id,user_id) VALUES (1,1),(1,2),(2,3),(3,4);

    INSERT OR IGNORE INTO theories (theory_id,author_id,film_id,title,body,has_spoiler) VALUES
      (1,2,2,'Почему они решили встретиться снова?','Их разговор будто проверяет, изменились ли они за эти годы. Возможно, важнее не то, вместе ли они останутся, а кем стали рядом друг с другом.',0),
      (2,3,1,'Что осталось за кадром?','Мелкие детали в фоне связывают начало и финал истории. Кажется, герой заметил это раньше зрителя.',1);
    INSERT OR IGNORE INTO theory_votes (theory_id,user_id) VALUES (1,1),(1,3),(2,1);

    INSERT OR IGNORE INTO conversations (conversation_id,title,is_group,created_by) VALUES
      (1,'',0,1),(2,'',0,1),(3,'',0,1);
    INSERT OR IGNORE INTO conversation_members (conversation_id,user_id) VALUES
      (1,1),(1,2),(2,1),(2,3),(3,1),(3,4);
    INSERT OR IGNORE INTO direct_messages (message_id,conversation_id,sender_id,body) VALUES
      (1,1,2,'Хочу пересмотреть что-нибудь старое и красивое.'),
      (2,1,1,'Касабланка сегодня? Я пришлю тебе билет 🎟'),
      (3,2,3,'Нашёл саундтрек к «Амели» — он всё ещё волшебный.'),
      (4,3,4,'Спасибо за рекомендацию! Финал до сих пор в голове.');

    INSERT OR IGNORE INTO user_notifications (notification_id,user_id,category,body) VALUES
      (1,1,'rooms','maria.frames пригласила тебя в комнату «Вечер старого кино»'),
      (2,1,'clubs','В клубе «Кадры и чувства» началось обсуждение');
    INSERT OR IGNORE INTO gifts (gift_id,sender_id,recipient_id,film_id,note)
    VALUES (1,2,1,1,'Этот фильм напомнил мне о тебе');
    INSERT OR IGNORE INTO user_notification_preferences (user_id,category,enabled) VALUES
      (1,'rooms',1),(1,'replies',1),(1,'clubs',1),(1,'likes',0),(1,'activity',1);
    INSERT OR IGNORE INTO room_messages (room_message_id,room_id,sender_id,body) VALUES
      (1,1,2,'Всем привет! Готовы к просмотру?'),(2,1,1,'Уже приготовила чай ☕');
    COMMIT;
  `);

  // Храним в схеме только хэш ответа; обновляет и ранее созданную демо-запись.
  const mysteryAnswerHash = createHash("sha256").update("старый киномеханик").digest("hex");
  const mysteryMigration = db.prepare("UPDATE monthly_mysteries SET answer_hash = ? WHERE answer_hash = 'demo_answer_hash'").run(mysteryAnswerHash);
  db.prepare("UPDATE monthly_mysteries SET answer_hash = ? WHERE answer_hash = 'demo_answer_hash_dec'").run(mysteryAnswerHash);
  // Сбрасываем только старую стартовую заглушку, а не прохождение после первого запуска.
  if (mysteryMigration.changes > 0) db.prepare("DELETE FROM mystery_solves WHERE user_id = 1 AND mystery_id = 1").run();

  const tables = db.prepare(`
    SELECT COUNT(*) AS count FROM sqlite_master
    WHERE type = 'table' AND name NOT LIKE 'sqlite_%'
  `).get().count;
  const foreignKeyProblems = db.prepare("PRAGMA foreign_key_check").all();

  if (foreignKeyProblems.length > 0) {
    throw new Error("Проверь связи между таблицами: найдены ошибки внешних ключей.");
  }

  console.log(`Готово: создана база bloom.db, таблиц: ${tables}.`);
} finally {
  db.close();
}
