# Обновить Android приложение после изменений в PWA
# Запускать после каждого изменения кода перед билдом

Write-Host "Копируем файлы в www..." -ForegroundColor Yellow

# Очищаем www
Remove-Item -Recurse -Force www -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force www | Out-Null

# Копируем файлы приложения
Copy-Item index.html www\
Copy-Item style.css www\
Copy-Item -Recurse js www\
Copy-Item -Recurse icons www\
if (Test-Path manifest.json) { Copy-Item manifest.json www\ }
if (Test-Path sw.js) { Copy-Item sw.js www\ }
if (Test-Path favicon.ico) { Copy-Item favicon.ico www\ }

Write-Host "Синхронизируем с Android..." -ForegroundColor Yellow
npx cap sync android

Write-Host "Готово! Открываем Android Studio..." -ForegroundColor Green
npx cap open android
