
    BEGIN;
    INSERT INTO users
      (user_id, email, password_hash, username, display_name, bio, avatar_color)
    VALUES
      (1, 'alina@example.com', 'demo_hash_1', 'alina.mov', 'Алина', 'Люблю кино и музыку.', '#9a7065'),
      (2, 'maria@example.com', 'demo_hash_2', 'maria.frames', 'Мария', 'Люблю обсуждать фильмы.', '#86595e'),
      (3, 'kostya@example.com', 'demo_hash_3', 'kostya.jpg', 'Костя', 'Собираю саундтреки и теории.', '#6f7558'),
      (4, 'sonya@example.com', 'demo_hash_4', 'sonya.after', 'Соня', 'Кино после полуночи.', '#526379') ON CONFLICT DO NOTHING;

    INSERT INTO user_preferences (user_id, theme, seasonal_effect)
    VALUES (1, 'bloom', 'petals'), (2, 'olive', 'off') ON CONFLICT DO NOTHING;

    INSERT INTO films (film_id, title, original_title, release_year, description)
    VALUES
      (1, 'Амели', 'Le Fabuleux Destin d''Amélie Poulain', 2001, 'Парижская история о маленьких чудесах.'),
      (2, 'Касабланка', 'Casablanca', 1942, 'Классическая история любви и выбора.') ON CONFLICT DO NOTHING;

    INSERT INTO posts (post_id, author_id, film_id, body)
    VALUES
      (1, 1, 1, 'В Амели каждый маленький поступок меняет чью-то жизнь.'),
      (2, 2, 2, 'Пересмотрела Касабланку, финал всё ещё трогает.'),
      (3, 1, 2, 'В старых фильмах люблю замечать детали на фоне.') ON CONFLICT DO NOTHING;

    INSERT INTO comments (comment_id, post_id, author_id, parent_comment_id, body)
    VALUES
      (1, 1, 2, NULL, 'И музыка Янна Тьерсена очень подходит этому фильму.'),
      (2, 1, 1, 1, 'Согласна, сразу хочется пересмотреть.') ON CONFLICT DO NOTHING;

    INSERT INTO post_likes (user_id, post_id) VALUES (1, 2), (2, 1) ON CONFLICT DO NOTHING;

    INSERT INTO watchlist_entries
      (user_id, film_id, status, watched_at, rating)
    VALUES
      (1, 1, 'watched', '2026-11-01 20:00:00', 5),
      (1, 2, 'want_to_watch', NULL, NULL),
      (2, 2, 'want_to_watch', NULL, NULL) ON CONFLICT DO NOTHING;

    INSERT INTO collections (collection_id, owner_id, name, description)
    VALUES (1, 1, 'Тёплые вечера', 'Фильмы для уютного вечера.') ON CONFLICT DO NOTHING;

    INSERT INTO collection_films (collection_id, film_id, position)
    VALUES (1, 1, 1), (1, 2, 2) ON CONFLICT DO NOTHING;

    INSERT INTO rooms (room_id, host_id, film_id, name, scheduled_at, status)
    VALUES (1, 1, 2, 'Вечер старого кино', '2026-11-20 20:30:00', 'scheduled') ON CONFLICT DO NOTHING;

    INSERT INTO room_participants (room_id, user_id) VALUES (1, 1), (1, 2) ON CONFLICT DO NOTHING;

    INSERT INTO room_invitations
      (invitation_id, room_id, sender_id, recipient_id, status)
    VALUES (1, 1, 1, 2, 'accepted') ON CONFLICT DO NOTHING;

    INSERT INTO tracks (track_id, title, artist, album, duration_seconds)
    VALUES (1, 'Comptine d''un autre été', 'Yann Tiersen', 'Amélie', 140) ON CONFLICT DO NOTHING;

    INSERT INTO favorite_tracks (user_id, track_id) VALUES (1, 1) ON CONFLICT DO NOTHING;

    INSERT INTO monthly_mysteries
      (mystery_id, mystery_month, title, story, answer_hash, reveal_text)
    VALUES
      (1, '2026-11-01', 'Кто оставил свет включённым?',
       'В старом кинотеатре каждую ночь горит лампа в аппаратной.',
       'demo_answer_hash', 'Свет оставлял старый киномеханик.') ON CONFLICT DO NOTHING;

    INSERT INTO mystery_clues (clue_id, mystery_id, post_id, clue_number)
    VALUES (1, 1, 1, 1), (2, 1, 2, 2), (3, 1, 3, 3) ON CONFLICT DO NOTHING;

    INSERT INTO monthly_mysteries
      (mystery_id,mystery_month,title,story,answer_hash,reveal_text)
    VALUES
      (2,'2026-12-01','Письмо до полуночи',
       'Каждую ночь в старом кинотеатре за стеклом аппаратной загорается свет, а в 23:17 гаснет. В декабре нашли записку: «Оставить лампу до последнего сеанса». Кто её написал?',
       'demo_answer_hash_dec','Письмо оставил старый киномеханик: он каждый декабрь писал записку зрителю, который приходил один.') ON CONFLICT DO NOTHING;
    INSERT INTO mystery_clues (clue_id,mystery_id,post_id,clue_number)
    VALUES (4,2,1,1),(5,2,2,2),(6,2,3,3) ON CONFLICT DO NOTHING;

    INSERT INTO found_clues (user_id, clue_id) VALUES (1, 1), (1, 2) ON CONFLICT DO NOTHING;

    INSERT INTO clubs (club_id,owner_id,name,description,category,icon) VALUES
      (1,1,'Кадры и чувства','Истории, после которых хочется поговорить.','Драмы и мелодрамы','♡'),
      (2,2,'После полуночи','Триллеры, загадки и теории до рассвета.','Триллеры','☾'),
      (3,3,'Далёкие миры','Фантастика и фильмы, которые расширяют реальность.','Фантастика','✦'),
      (4,4,'Старый экран','Классика, которую хочется смотреть вместе.','Классика','▣') ON CONFLICT DO NOTHING;
    INSERT INTO club_members (club_id,user_id) VALUES (1,1),(1,2),(2,1),(2,3),(3,1),(4,2) ON CONFLICT DO NOTHING;

    INSERT INTO events (event_id,owner_id,title,description,starts_at) VALUES
      (1,1,'Кино, похожее на воспоминание','Собираем фильмы, которые остаются с нами.','2026-12-14 19:00:00'),
      (2,2,'Семь вечеров загадок','Неделя психологических триллеров и обсуждений.','2026-12-16 20:00:00'),
      (3,3,'Открываем азиатское кино','Совместные просмотры и подборки участников.','2026-12-20 18:00:00') ON CONFLICT DO NOTHING;
    INSERT INTO event_participants (event_id,user_id) VALUES (1,1),(1,2),(2,3),(3,4) ON CONFLICT DO NOTHING;

    INSERT INTO theories (theory_id,author_id,film_id,title,body,has_spoiler) VALUES
      (1,2,2,'Почему они решили встретиться снова?','Их разговор будто проверяет, изменились ли они за эти годы. Возможно, важнее не то, вместе ли они останутся, а кем стали рядом друг с другом.',0),
      (2,3,1,'Что осталось за кадром?','Мелкие детали в фоне связывают начало и финал истории. Кажется, герой заметил это раньше зрителя.',1) ON CONFLICT DO NOTHING;
    INSERT INTO theory_votes (theory_id,user_id) VALUES (1,1),(1,3),(2,1) ON CONFLICT DO NOTHING;

    INSERT INTO conversations (conversation_id,title,is_group,created_by) VALUES
      (1,'',0,1),(2,'',0,1),(3,'',0,1) ON CONFLICT DO NOTHING;
    INSERT INTO conversation_members (conversation_id,user_id) VALUES
      (1,1),(1,2),(2,1),(2,3),(3,1),(3,4) ON CONFLICT DO NOTHING;
    INSERT INTO direct_messages (message_id,conversation_id,sender_id,body) VALUES
      (1,1,2,'Хочу пересмотреть что-нибудь старое и красивое.'),
      (2,1,1,'Касабланка сегодня? Я пришлю тебе билет 🎟'),
      (3,2,3,'Нашёл саундтрек к «Амели» — он всё ещё волшебный.'),
      (4,3,4,'Спасибо за рекомендацию! Финал до сих пор в голове.') ON CONFLICT DO NOTHING;

    INSERT INTO user_notifications (notification_id,user_id,category,body) VALUES
      (1,1,'rooms','maria.frames пригласила тебя в комнату «Вечер старого кино»'),
      (2,1,'clubs','В клубе «Кадры и чувства» началось обсуждение') ON CONFLICT DO NOTHING;
    INSERT INTO gifts (gift_id,sender_id,recipient_id,film_id,note)
    VALUES (1,2,1,1,'Этот фильм напомнил мне о тебе') ON CONFLICT DO NOTHING;
    INSERT INTO user_notification_preferences (user_id,category,enabled) VALUES
      (1,'rooms',1),(1,'replies',1),(1,'clubs',1),(1,'likes',0),(1,'activity',1) ON CONFLICT DO NOTHING;
    INSERT INTO room_messages (room_message_id,room_id,sender_id,body) VALUES
      (1,1,2,'Всем привет! Готовы к просмотру?'),(2,1,1,'Уже приготовила чай ☕') ON CONFLICT DO NOTHING;
    COMMIT;
  
-- Keep generated integer identifiers above the seeded rows.
SELECT setval(pg_get_serial_sequence('users','user_id'), GREATEST(COALESCE((SELECT MAX(user_id) FROM users),1),1), EXISTS(SELECT 1 FROM users));
SELECT setval(pg_get_serial_sequence('films','film_id'), GREATEST(COALESCE((SELECT MAX(film_id) FROM films),1),1), EXISTS(SELECT 1 FROM films));
SELECT setval(pg_get_serial_sequence('posts','post_id'), GREATEST(COALESCE((SELECT MAX(post_id) FROM posts),1),1), EXISTS(SELECT 1 FROM posts));
SELECT setval(pg_get_serial_sequence('comments','comment_id'), GREATEST(COALESCE((SELECT MAX(comment_id) FROM comments),1),1), EXISTS(SELECT 1 FROM comments));
SELECT setval(pg_get_serial_sequence('collections','collection_id'), GREATEST(COALESCE((SELECT MAX(collection_id) FROM collections),1),1), EXISTS(SELECT 1 FROM collections));
SELECT setval(pg_get_serial_sequence('rooms','room_id'), GREATEST(COALESCE((SELECT MAX(room_id) FROM rooms),1),1), EXISTS(SELECT 1 FROM rooms));
SELECT setval(pg_get_serial_sequence('room_invitations','invitation_id'), GREATEST(COALESCE((SELECT MAX(invitation_id) FROM room_invitations),1),1), EXISTS(SELECT 1 FROM room_invitations));
SELECT setval(pg_get_serial_sequence('tracks','track_id'), GREATEST(COALESCE((SELECT MAX(track_id) FROM tracks),1),1), EXISTS(SELECT 1 FROM tracks));
SELECT setval(pg_get_serial_sequence('monthly_mysteries','mystery_id'), GREATEST(COALESCE((SELECT MAX(mystery_id) FROM monthly_mysteries),1),1), EXISTS(SELECT 1 FROM monthly_mysteries));
SELECT setval(pg_get_serial_sequence('mystery_clues','clue_id'), GREATEST(COALESCE((SELECT MAX(clue_id) FROM mystery_clues),1),1), EXISTS(SELECT 1 FROM mystery_clues));
SELECT setval(pg_get_serial_sequence('conversations','conversation_id'), GREATEST(COALESCE((SELECT MAX(conversation_id) FROM conversations),1),1), EXISTS(SELECT 1 FROM conversations));
SELECT setval(pg_get_serial_sequence('direct_messages','message_id'), GREATEST(COALESCE((SELECT MAX(message_id) FROM direct_messages),1),1), EXISTS(SELECT 1 FROM direct_messages));
SELECT setval(pg_get_serial_sequence('clubs','club_id'), GREATEST(COALESCE((SELECT MAX(club_id) FROM clubs),1),1), EXISTS(SELECT 1 FROM clubs));
SELECT setval(pg_get_serial_sequence('events','event_id'), GREATEST(COALESCE((SELECT MAX(event_id) FROM events),1),1), EXISTS(SELECT 1 FROM events));
SELECT setval(pg_get_serial_sequence('theories','theory_id'), GREATEST(COALESCE((SELECT MAX(theory_id) FROM theories),1),1), EXISTS(SELECT 1 FROM theories));
SELECT setval(pg_get_serial_sequence('gifts','gift_id'), GREATEST(COALESCE((SELECT MAX(gift_id) FROM gifts),1),1), EXISTS(SELECT 1 FROM gifts));
SELECT setval(pg_get_serial_sequence('user_notifications','notification_id'), GREATEST(COALESCE((SELECT MAX(notification_id) FROM user_notifications),1),1), EXISTS(SELECT 1 FROM user_notifications));
SELECT setval(pg_get_serial_sequence('room_messages','room_message_id'), GREATEST(COALESCE((SELECT MAX(room_message_id) FROM room_messages),1),1), EXISTS(SELECT 1 FROM room_messages));