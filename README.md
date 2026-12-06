# MatchLab

MatchLab — футбольный статистический агрегатор для Android.

## Стек
- Mobile: Expo SDK 58, React Native 0.88, TypeScript, Expo Router
- API: Node.js, Fastify, TypeScript
- Shared contracts: TypeScript

## Структура
- `apps/mobile` — мобильное приложение
- `services/api` — HTTP API
- `packages/shared` — общие типы
- `docs` — архитектура, источники данных и план

## Быстрый старт
Требования: Node.js 22.13+ и pnpm 10+.

```bash
pnpm install
pnpm dev:mobile
```

Запуск API отдельно:
```bash
cp services/api/.env.example services/api/.env
# Добавь FOOTBALL_DATA_TOKEN в services/api/.env
pnpm dev:api
```

Для мобильного приложения скопируй `apps/mobile/.env.example` в `apps/mobile/.env`. На Android Emulator используй `http://10.0.2.2:3000`; на физическом телефоне — LAN IP компьютера.

## Статус
Матчи и список турниров подключены к серверному адаптеру football-data.org при наличии API-токена. Без токена приложение остаётся в демо-режиме.

## Сборка Android
После установки зависимостей и настройки Android build profile:
```bash
cd apps/mobile
npx expo run:android
```
Для облачной сборки можно настроить EAS Build. Не публикуйте API-ключи в репозитории.
