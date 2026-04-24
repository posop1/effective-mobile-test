CREATE DATABASE IF NOT EXISTS user_service_shadow CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

GRANT ALL PRIVILEGES ON user_service_shadow.* TO 'app_user'@'%';
FLUSH PRIVILEGES;
