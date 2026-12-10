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

Workflow расположен в папке `.github/workflows/`.

## 4. События запуска автоматизации

Автоматизация запускается:
- При отправке изменений в ветку `main` (событие `push`).
- Вручную через кнопку Run workflow в разделе Actions.

## 5. Описание этапов CI/CD

1. Получение исходных файлов из репозитория GitHub.
2. Установка Node.js.
3. Установка зависимостей проекта.
4. Сборка сайта с помощью Vite.
5. Загрузка готовых файлов из папки `dist`.
6. Публикация сайта на GitHub Pages.

## 6. Используемые команды и действия GitHub Actions

- `npm ci` — установка зависимостей проекта.
- `npm run build` — сборка веб-сайта.
- `actions/checkout@v4` — получение файлов репозитория.
- `actions/setup-node@v4` — настройка Node.js версии 22.
- `actions/upload-pages-artifact@v3` — загрузка файлов для публикации.
- `actions/deploy-pages@v4` — публикация сайта на GitHub Pages.

## 7. Результат выполнения Workflow

Последний проверенный запуск Workflow завершился успешно (Success).

Оба задания — `build` и `deploy` — выполнены без ошибок.

## 8. Ссылка на опубликованный веб-сайт

https://alishka-glitch.github.io/vite-github-actions/

## 9. Скриншоты

### Конфигурация Workflow
![Конфигурация Workflow](docs/screenshots/workflow.png)

### Результат выполнения Workflow
![Успешное выполнение Workflow](docs/screenshots/workflow-success.png)
