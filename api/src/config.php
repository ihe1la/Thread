<?php
// Populate $_ENV from the process environment (Apache/PHP do not always
// expose container environment variables through $_ENV). Defaults match
// docker-compose.yml and are local-lab credentials only.
foreach (['DB_HOST', 'DB_NAME', 'DB_USER', 'DB_PASSWORD', 'ALLOWED_ORIGINS'] as $key) {
    $value = getenv($key);
    if ($value !== false && $value !== '') {
        $_ENV[$key] = $value;
    }
}
$_ENV['DB_HOST'] = $_ENV['DB_HOST'] ?? 'db';
$_ENV['DB_NAME'] = $_ENV['DB_NAME'] ?? 'hackerboard';
$_ENV['DB_USER'] = $_ENV['DB_USER'] ?? 'hackerboard';
// DB_PASSWORD has no default: it must come from the environment (compose).
$_ENV['ALLOWED_ORIGINS'] = $_ENV['ALLOWED_ORIGINS'] ?? 'http://localhost:3000';
