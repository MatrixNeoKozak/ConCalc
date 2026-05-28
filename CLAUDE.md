# Tikinti — PWA для учёта бюджета строительства

## Что это
Мобильное PWA приложение для прорабов и хозяев строительства. Позволяет вести учёт этапов, позиций, работ, материалов и подрядчиков. Основная аудитория — частное строительство в Азербайджане/СНГ.

## Сайт
https://demohi6.github.io/ConCalc/

## Технический стек
- **Файлы**: `index.html` (4KB) + `style.css` (21KB) + `app.js` (136KB)
- **Хранилище**: IndexedDB (основное) + localStorage (fallback)
- **Деплой**: GitHub Actions → GitHub Pages (автоматически при каждом коммите в main)
- **Шрифты**: Unbounded, Mulish, DM Mono (Google Fonts)
- **Язык**: Vanilla JS, без фреймворков

## Структура данных
```
DB → objects[] → stages[] → positions[] → works[] + mats[]
```
- **Object**: id, name, icon, totalBudget, stages[]
- **Stage**: id, name, icon, color, status, positions[], endDate, note
- **Position**: id, name, status, works[], mats[]
- **Work**: id, name, contractAmount, paid, contractor, phone, startDate, endDate, note, done
- **Mat**: id, name, qty, unit, price, note

## Ключевые функции
- Многоязычность: RU / AZ / EN (функция `t(key)`)
- Переводы шаблонов: `tr(key)` через словарь `TPL_TR`
- IndexedDB: `idbSave()`, `idbLoad()`, `initDB()`
- Расчёт долга: `stageDebt(s)`, `posDebt(p)`, `stagePaid(s)`, `stageContract(s)`
- Просрочка: `isOverdue(w)`, `posHasOverdue(p)`, `stageHasOverdue(s)`
- Автостатус этапа: `autoStageStatus(stageId)`
- PDF экспорт: `exportPDF()`
- База подрядчиков: `loadContractors()`, `saveContractors()`, `upsertContractor()`, `searchContractors()`

## Навигация (3 страницы)
- `pageDash` — дашборд со списком этапов
- `pageDetail` — страница этапа со списком позиций
- `pagePos` — страница позиции с работами и материалами

## Таб бар
HTML таб бар находится в `index.html` внутри `#app`, перед `#toast`:
```html
<div class="tab-bar" id="tabBar">
  🏠 Главная | 👷 Мастера | ➕ | 📁 Проекты | ••• Ещё
</div>
```
Табы переключаются через `switchTab(tab)`, метки обновляются через `updateTabLabels()`.

## CSS переменные
```css
--bg: #0D0F14
--bg2: #13161C
--bg3: #1A1E27
--gold: #C9AA7C
--green: #80C89A
--red: #CC7B7B
--blue: #7BB8CC
--text: #EAE6DE
--text2: rgba(234,230,222,.55)
--text3: rgba(234,230,222,.28)
```

## Важные правила при редактировании
1. **Файлы разделены**: HTML в `index.html`, стили в `style.css`, логика в `app.js` — редактировать каждый отдельно
2. **Всегда проверять синтаксис JS**: проверить `app.js` через `node --check app.js`
2. **Осторожно с кавычками**: JS строки с HTML внутри легко ломаются — использовать data-атрибуты вместо onclick с параметрами
3. **После изменений**: `git add . && git commit -m "описание" && git push` — GitHub Actions сам задеплоит
4. **Бэкап перед большими изменениями**: обновить `index_backup.html`

## Цели проекта (ROADMAP)
1. ✅ UX и функционал (в работе)
2. 🔄 База подрядчиков (добавлена, нужна доработка)
3. ✅ Таб бар (починен)
4. ⏳ Роли (прораб/хозяин/мастер/бухгалтер)
5. ⏳ Аккаунты + Firebase облако
6. ⏳ Рейтинг и маркетплейс
7. ⏳ Кроссплатформ (Capacitor для APK, Tauri для desktop)

## Что нужно сделать прямо сейчас
1. ✅ Разбить index.html на отдельные файлы (app.js, style.css) — сделано
2. ✅ Починить таб бар — сделано, HTML добавлен в index.html
3. ⏳ Почистить код от мусора старых версий (ringHTML, неиспользуемые CSS классы)
