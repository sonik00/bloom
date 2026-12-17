// Демонстрация работы всех функций (для скриншота консоли).
// Запуск: node demo.js
const crud = require("./crud");

const show = (title, data) => {
  console.log(`\n=== ${title} ===`);
  console.log(data);
};

// 1. CREATE
const newId = crud.createPost(1, 1, "Новый пост про Амели — тестовая запись");
show("1. CREATE: создан пост с post_id", newId);

// 2. READ (все записи)
show("2. READ: все посты", crud.getAllPosts());

// 3. READ по ID
show(`3. READ по ID: пост ${newId}`, crud.getPostById(newId));

// 4. UPDATE
const updated = crud.updatePost(newId, "Текст поста изменён", 2);
show("4. UPDATE: изменено строк", updated);
show(`   пост ${newId} после изменения`, crud.getPostById(newId));

// 5. DELETE
const deleted = crud.deletePost(newId);
show("5. DELETE: удалено строк", deleted);
show(`   поиск поста ${newId} после удаления`, crud.getPostById(newId));

// Часть 2, вариант А: пост + все комментарии
show("6. ВАРИАНТ А: пост 1 и его комментарии (JOIN)", crud.getPostWithComments(1));

// Часть 2, вариант Б: агрегация
show("7. ВАРИАНТ Б: комментариев у каждого поста (COUNT + GROUP BY)", crud.countCommentsPerPost());
