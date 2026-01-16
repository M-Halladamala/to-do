-- Use the to-do database
USE `to-do`;

-- Insert sample users (for testing)
-- Note: Passwords are plain text here. In production, use hashed passwords!
INSERT INTO `users` (`email`, `password`) VALUES
('demo@example.com', 'password123'),
('user@example.com', 'password123');

-- Insert sample todos for first user
INSERT INTO `todos` (`user_id`, `text`, `completed`) VALUES
(1, 'Complete project documentation', 0),
(1, 'Review code changes', 0),
(1, 'Update dependencies', 1),
(1, 'Write unit tests', 0),
(1, 'Deploy to production', 1);

-- Insert sample todos for second user
INSERT INTO `todos` (`user_id`, `text`, `completed`) VALUES
(2, 'Buy groceries', 0),
(2, 'Call the dentist', 0),
(2, 'Pay bills', 1);

-- Display inserted data
SELECT 'Sample data inserted successfully!' AS status;
SELECT COUNT(*) AS total_users FROM `users`;
SELECT COUNT(*) AS total_todos FROM `todos`;
