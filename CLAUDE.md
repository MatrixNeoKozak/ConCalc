# Tikinti / Construct — PWA для учёта бюджета строительства

## Что это
Мобильное PWA приложение для прорабов и хозяев строительства. Учёт этапов, позиций, работ, материалов и подрядчиков. Аудитория — частное строительство в Азербайджане/СНГ. Пользователь — Дмитрий, работает в том числе на барже.

## Репозиторий и деплой
- GitHub: https://github.com/demohi6/ConCalc
- Сайт: https://demohi6.github.io/ConCalc/
- Деплой: GitHub Actions → GitHub Pages (автоматически при каждом push в main)
- Локальный сервер: `serve.ps1` (PowerShell HttpListener на порту 3000, SVG mime-тип добавлен)

## Технический стек
- **Файлы**: `index.html` + `style.css` + `app.js` (vanilla JS, без фреймворков)
- **Хранилище**: IndexedDB (основное) + localStorage (fallback, ключ `isapp_v9`)
- **Иконки**: Phosphor Icons (локальный шрифт `icons/phosphor/Fonts/regular/`, CSS в `icons/phosphor.css`)
- **Шрифты**: Unbounded, Mulish, DM Mono (Google Fonts)
- **Лого**: `icons/Construct-light.svg` (текст белый, знак золотой), оригинал `icons/Construct.svg` (чёрный, хранить)

## Структура данных
```
DB → objects[] → stages[] → positions[] → works[] + mats[]
```
- **Object**: id, name, icon (emoji), totalBudget, stages[]
- **Stage**: id, name, icon, color, status, positions[], endDate, note
- **Position**: id, name, status ('idle'|'active'|'done'), works[], mats[]
- **Work**: id, name, contractAmount, paid, contractor, phone, startDate, endDate, note, done
- **Mat**: id, name, qty, unit, price, note

## Ключевые функции
- `t(key)` — i18n (RU/AZ/EN), `tr(key)` — переводы шаблонов
- `idbSave()`, `idbLoad()`, `initDB()` — IndexedDB
- `stageDebt(s)`, `stageFact(s)`, `stageSmeta(s)` — финансовые расчёты
- `stageOverdueCount(s)`, `stageHasOverdue(s)` — просрочка
- `ringHTML(pct, color, size)` — SVG прогресс-кольцо
- `renderDash()` + `renderDashBottom()` — дашборд (разделены: карусель отдельно от расходов/этапов)
- `renderDetail()`, `renderPos()` — страницы этапа и позиции
- `renderMasters()`, `renderProjects()`, `renderMore()` — экраны табов
- `initCarouselDots()` — свайп карусели → меняет activeObjectId → вызывает renderDashBottom()

## Навигация (страницы в #app)
- `pageDash` — главная
- `pageDetail` — этап (drill-down из pageDash)
- `pagePos` — позиция (drill-down из pageDetail)
- `pageMasters` — подрядчики (таб)
- `pageProjects` — проекты (таб)
- `pageMore` — настройки (таб)

Переключение табов: `switchTab(tab)` показывает/скрывает через CSS классы `page-hidden-right`.

## Таб бар (index.html)
5 равных табов, `flex:1` каждый — структура симметрична:
```html
<div class="tab-item" id="tab-home">      ph-house
<div class="tab-item" id="tab-masters">   ph-hard-hat
<div class="tab-item tab-item-add" id="tabAdd">  .tab-add-bubble (золотой квадрат, без подписи)
<div class="tab-item" id="tab-projects">  ph-folder-open
<div class="tab-item" id="tab-more">      ph-dots-three
```

## Дашборд — структура renderDash()
1. Баннер установки PWA (если нужно)
2. Приветствие (грит по времени суток)
3. **Карусель проектов** `.proj-carousel` (88vw, scroll-snap, scroll-padding-left:16px, кольцо 68px)
   - Внутри каждой карточки: просрочка (красным), потрачено, бюджет, к выплате/остаток
4. Точки `.proj-dots`
5. `<div id="dashBottom">` — рендерится через `renderDashBottom()` отдельно

## CSS переменные
```css
--bg:#0D0F14  --bg2:#13161C  --bg3:#1A1E27
--gold:#C9AA7C  --green:#80C89A  --red:#CC7B7B  --blue:#7BB8CC
--text:#EAE6DE  --text2:rgba(234,230,222,.55)  --text3:rgba(234,230,222,.28)
```

## Что сделано (сессия 28 мая 2026)
- Разбит монолитный index.html → app.js + style.css
- Удалён drawer/burger, добавлен и отлажен таб бар
- Phosphor Icons подключены локально, все эмодзи в UI заменены иконками
- Лого Construct.svg → хедер полностью удалён (лого хранится в icons/)
- Горизонтальная карусель проектов с scroll-snap
- Свайп карусели переключает активный объект + обновляет данные без сброса карусели
- Убраны 4 блока статистики (Проектов / Остаток / Ср.выполнение / Просрочено)
- Каждый таб — отдельный полноценный экран (не модалка)
- Исправлен баг: `idbData.objects` пустой массив — truthy, перебивал localStorage → добавлен `.length>0`
- Исправлен баг: мёртвые ссылки на `headerTitle`/`headerSub` после удаления хедера
- Симметричный таббар без `justify-content:space-around`

## Правила при редактировании
1. Файлы разделены: HTML / CSS / JS — редактировать каждый отдельно
2. Node.js на машине нет — синтаксис проверять через `preview_eval` в браузере
3. Пуш: `git add [файлы] && git commit -m "..." && git push origin main`
4. Git credentials: при первом пуше открывается браузер (аккаунт demohi6)
5. Превью: `preview_start tikinti` (порт 3000); скриншот иногда таймаутит → перезапустить сервер
6. Тестовые данные: вставлять через `idbSave(data); db=data; renderDash()` в preview_eval
7. Бекапы (не коммитятся): app_backup.js, style_backup.css, index_backup.html

## ROADMAP
- ⏳ Экран Проектов — доработать UX
- ⏳ SSH с телефона (ошибка 0x80072F8F при установке OpenSSH, WiFi блокирует Windows Update)
- ⏳ Анимации переходов между табами
- ⏳ Роли (прораб / хозяин / мастер / бухгалтер)
- ⏳ Firebase облако + аккаунты
- ⏳ Кроссплатформ (Capacitor/Tauri)
