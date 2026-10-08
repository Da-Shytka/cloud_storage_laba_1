# Лабораторная работа №1: Docker

React-фронтенд получает сообщение от API на Node.js и Express.
Приложение запускается локально, через Docker или Docker Compose.

## Требования

Для локального запуска: Node.js 22 с npm.
Для контейнеров: запущенный Docker Desktop с Linux-контейнерами
и установленным Docker Compose.

## Компоненты

- frontend: React; в контейнере файлы раздаёт Nginx.
- backend: Express API, порт 3000.
- scripts: PowerShell-скрипты управления Compose.

Команды ниже выполняются из корня репозитория.
Режимы запуска используют одинаковые порты: перед сменой режима
нужно остановить ранее запущенное приложение.

## Локальный запуск

В первом терминале:

    npm --prefix backend ci
    node backend/src/server.js

Во втором терминале:

    npm --prefix frontend ci
    npm --prefix frontend run dev

Frontend: http://localhost:5173.
Остановка каждого процесса: Ctrl+C в его терминале.

## Сборка Docker-образов

    docker build -t laba-1-backend ./backend
    docker build -t laba-1-frontend ./frontend

## Запуск через Docker

    docker run -d --rm --name laba-1-backend-manual -p 3000:3000 laba-1-backend
    docker run -d --rm --name laba-1-frontend-manual -p 8080:80 laba-1-frontend

Frontend: http://localhost:8080.
API: http://localhost:3000/api/message.
Проверка API: http://localhost:3000/api/health.

Остановка и автоматическое удаление этих контейнеров:

    docker stop laba-1-frontend-manual laba-1-backend-manual

## Запуск через Docker Compose

    docker compose -f docker-compose.yaml up -d --build

Compose запускает backend и frontend. Frontend стартует после
успешной проверки здоровья backend. Адреса совпадают с Docker-запуском.

Состояние: `docker compose ps`. Логи: `docker compose logs`.
Остановка и удаление контейнеров и сети: `docker compose down`.

## Скрипты

Запуск со сборкой: `& .\scripts\start-compose.ps1`.
Остановка: `& .\scripts\stop-compose.ps1`.
Скрипты находят корень проекта относительно своей папки.
Образы сохраняются после остановки.