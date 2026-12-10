# Документация процесса CI/CD

## 1. Название и назначение проекта

**Название:** WebLab — мой веб-проект.

Проект представляет собой учебный веб-сайт, созданный для изучения автоматической сборки и публикации с помощью Vite и GitHub Actions.

## 2. Используемые технологии и инструменты

- HTML
- CSS
- JavaScript
- Vite
- Node.js
- npm
- Git
- GitHub
- GitHub Actions
- GitHub Pages

## 3. Настройки Workflow

**Название Workflow:** Deploy Vite site to GitHub Pages.

**Файл конфигурации:** `.github/workflows/deploy.yml`

**События запуска:**
- push — отправка изменений в репозиторий.
- workflow_dispatch — ручной запуск.

**Основная ветка:** main.

## 4. Описание этапов CI/CD

1. Получение исходных файлов из GitHub.
2. Установка Node.js.
3. Установка зависимостей проекта.
4. Сборка сайта.
5. Загрузка готовых файлов из папки dist.
6. Публикация сайта на GitHub Pages.

## 5. Используемые команды и действия

- `npm ci` — установка зависимостей.
- `npm run build` — сборка проекта.
- `actions/checkout@v4` — получение файлов репозитория.
- `actions/setup-node@v4` — настройка Node.js.
- `actions/upload-pages-artifact@v3` — загрузка файлов сайта.
- `actions/deploy-pages@v4` — публикация сайта.

## 6. Результат выполнения Workflow

Последний запуск Workflow завершился успешно (Success).

Задания build и deploy выполнены без ошибок.

## 7. Ссылка на опубликованный сайт

https://alishka-glitch.github.io/vite-github-actions/

## 8. Ссылка на репозиторий GitHub

https://github.com/alishka-glitch/vite-github-actions

## 9. Скриншоты

Скриншоты конфигурации Workflow и успешного выполнения будут добавлены в документацию.
