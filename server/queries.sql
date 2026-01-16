-- Useful queries for managing the to-do app

-- 1. View all users
SELECT `id`, `email`, `created_at` FROM `users`;

-- 2. View all todos with user email
SELECT 
  t.`id`, 
  t.`text`, 
  t.`completed`, 
  t.`created_at`,
  u.`email` AS user_email
FROM `todos` t
JOIN `users` u ON t.`user_id` = u.`id`
ORDER BY t.`created_at` DESC;

-- 3. View todos for a specific user
SELECT 
  `id`, 
  `text`, 
  `completed`, 
  `created_at`
FROM `todos`
WHERE `user_id` = (SELECT `id` FROM `users` WHERE `email` = 'demo@example.com')
ORDER BY `created_at` DESC;

-- 4. Count todos by completion status
SELECT 
  u.`email`,
  COUNT(CASE WHEN t.`completed` = 0 THEN 1 END) AS active_todos,
  COUNT(CASE WHEN t.`completed` = 1 THEN 1 END) AS completed_todos,
  COUNT(t.`id`) AS total_todos
FROM `users` u
LEFT JOIN `todos` t ON u.`id` = t.`user_id`
GROUP BY u.`id`, u.`email`;

-- 5. Delete a specific todo
DELETE FROM `todos` WHERE `id` = 1;

-- 6. Delete all completed todos
DELETE FROM `todos` WHERE `completed` = 1;

-- 7. Delete a user (cascades to todos)
DELETE FROM `users` WHERE `email` = 'demo@example.com';

-- 8. Mark all todos as complete
UPDATE `todos` SET `completed` = 1 WHERE `completed` = 0;

-- 9. Get recent todos (last 7 days)
SELECT 
  t.`id`, 
  t.`text`, 
  t.`completed`, 
  t.`created_at`,
  u.`email`
FROM `todos` t
JOIN `users` u ON t.`user_id` = u.`id`
WHERE t.`created_at` >= DATE_SUB(NOW(), INTERVAL 7 DAY)
ORDER BY t.`created_at` DESC;

-- 10. Export all user data
SELECT 
  u.`id`,
  u.`email`,
  u.`created_at` AS user_created,
  COUNT(t.`id`) AS total_todos,
  SUM(CASE WHEN t.`completed` = 0 THEN 1 ELSE 0 END) AS active_todos
FROM `users` u
LEFT JOIN `todos` t ON u.`id` = t.`user_id`
GROUP BY u.`id`, u.`email`, u.`created_at`;
