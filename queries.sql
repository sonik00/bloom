-- SQL-запросы для задания «Практическая реализация CRUD-операций» (проект Bloom).
-- Знак ? — параметр, который подставляется из кода (защита от SQL-инъекций).

-- ===== ЧАСТЬ 1. Сущность «Пост» (таблица posts) =====

-- CREATE (создание записи)
INSERT INTO posts (author_id, film_id, body) VALUES (?, ?, ?);

-- READ (все записи)
SELECT * FROM posts ORDER BY created_at DESC, post_id DESC;

-- READ по ID (поиск по первичному ключу)
SELECT * FROM posts WHERE post_id = ?;

-- UPDATE (изменение атрибутов одной записи)
UPDATE posts SET body = ?, film_id = ? WHERE post_id = ?;

-- DELETE (удаление одной записи)
DELETE FROM posts WHERE post_id = ?;

-- ===== ЧАСТЬ 2. Сущность «Комментарий» (таблица comments, связь с posts) =====

-- Вариант А: пост и все его комментарии (JOIN, связь «один-ко-многим»)
SELECT p.post_id, p.body AS post_body,
       c.comment_id, c.body AS comment_body,
       u.username AS comment_author
FROM posts p
LEFT JOIN comments c ON c.post_id = p.post_id
LEFT JOIN users u ON u.user_id = c.author_id
WHERE p.post_id = ?
ORDER BY c.created_at, c.comment_id;

-- Вариант Б: количество комментариев у каждого поста (агрегатная функция COUNT)
SELECT p.post_id, COUNT(c.comment_id) AS comments_count
FROM posts p
LEFT JOIN comments c ON c.post_id = p.post_id
GROUP BY p.post_id
ORDER BY p.post_id;
