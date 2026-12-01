# AGENTS.md

## Назначение проекта

Это Telegram Mini App на React/TypeScript и Firebase.

- `frontend/` — клиентское приложение на React 18, Vite и Tailwind CSS.
- `functions/` — Firebase Functions на TypeScript/Node.js.
- Корневой `package.json` управляет npm-workspaces и Firebase-эмуляторами.

## Команды

Выполнять команды из корня проекта.

- Установка зависимостей: `npm install`
- Запуск frontend: `npm run dev`
- Сборка frontend: `npm run build`
- Сборка Functions: `npm run build:functions`
- Запуск emulator suite: `npm run emulators`
- Запуск всех отладочных эмуляторов с функциями inspect: `npm run debug`
- Сборка и деплой: `npm run deploy`

Для локального frontend необходимы файлы TLS-сертификатов в `frontend/.cert/` и переменные окружения в `frontend/.env.local`. Не коммитить сертификаты, секреты или файлы `.env*`.

## Структура frontend

- `frontend/src/main.tsx` — точка входа React.
- `frontend/src/App.tsx` — основной UI и Telegram/Firebase-поток авторизации.
- `frontend/src/config/firebase.ts` — инициализация Firebase и подключение к эмуляторам в `import.meta.env.DEV`.
- `frontend/src/context/` — React-контексты.
- `frontend/src/pages/` — страницы приложения.
- `frontend/src/types/` — локальные типы и объявления Telegram WebApp.
- `frontend/src/dist.css` — скомпилированный CSS Tailwind; исходные стили находятся в `frontend/src/index.css`.

Использовать существующие TypeScript-паттерны и декларации типов вместо обхода типизации через `any`. Не дублировать конфигурацию Firebase.

## Структура Functions

- `functions/src/index.ts` — HTTP-функции и серверная логика.
- `functions/src/types/` — локальные объявления типов.
- Сгенерированный каталог `functions/lib/` не редактировать вручную.

Текущая серверная функция `authTelegram` принимает Telegram `initData`, проверяет HMAC-SHA256 подпись с помощью секрета `TELEGRAM_BOT_TOKEN`, создает Firebase custom token и синхронизирует пользователя в Firestore.

## Переменные и секреты

- Ключи Firebase для Vite должны иметь префикс `VITE_` и читаться через `import.meta.env`.
- Секреты Functions задавать через Firebase Functions secrets, а не через код или переменные клиентской сборки.
- Никогда не логировать токены, `initData`, приватные ключи или содержимое секретов.

## Правила изменений

1. Перед изменением прочитать релевантные файлы и сохранить существующее разбиение между frontend и Functions.
2. Вносить только необходимые правки; не форматировать и не перестраивать несвязанные файлы.
3. Не коммитить `node_modules/`, `dist/`, `lib/`, логи, локальные сертификаты и `.env*.local`.
4. Для изменений авторизации сохранять проверку Telegram-подписи на стороне сервера. Не доверять данным Telegram только на клиенте.
5. После изменения кода выполнить минимальную проверку:
   - frontend: `npm run build`;
   - Functions или общий Firebase-код: `npm run build:functions`;
   - при затрагивании двух частей: сначала обе сборки, затем проверить эмуляторы командой `npm run emulators`.
6. Не удалять или менять `firebase.json`, emulator ports и runtime-конфигурацию без явной необходимости.
