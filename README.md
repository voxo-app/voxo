<picture>
  <source media="(max-width: 600px)" srcset="media/cover-mobile.jpg">
  <img src="media/cover.jpg" width="100%" alt="VOXO на телевизоре и смартфоне. Кино, сериалы и прямой эфир бесплатно, без регистрации.">
</picture>

<p align="center">
  <strong><a href="https://github.com/voxo-app/voxo/releases/download/v1.0.0/voxo-android.apk">Скачать APK · 1.0.0</a></strong>　·　<a href="#экраны-voxo">Экраны</a>　·　<a href="#установка">Установка</a>　·　<strong><a href="https://t.me/voxoapp">Подписаться в Telegram</a></strong>
</p>

Я переписал VOXO на Kotlin. Один APK подходит для Android TV, приставок, смартфонов и планшетов. На телевизоре управляйте пультом, на телефоне листайте каталог пальцем. Для просмотра не нужен аккаунт VOXO.

Для обхода блокировок я встроил Cloudflare WARP через AmneziaWG и ByeDPI. Если не загружаются каталог или постеры, переключите режим в разделе «Настройки → Подключение».

## Экраны VOXO

<p>
  <a href="docs/assets/tv-film.webp"><img src="docs/assets/tv-film.webp" width="78%" alt="Карточка фильма на Android TV"></a>
  <a href="docs/assets/ph-film.webp"><img src="docs/assets/ph-film.webp" width="19.7%" alt="Тот же фильм на телефоне Nothing"></a>
</p>

**Фильмы и сериалы.** Выберите озвучку и источник. Качество можно менять в плеере, если у видео есть несколько вариантов. Для сериала выберите сезон и серию на карточке или во время просмотра.

<details>
<summary><strong>Все пять экранов на телевизоре и телефоне</strong></summary>

| Экран | Android TV | Смартфон |
| --- | --- | --- |
| Главная | [Открыть на ТВ](docs/assets/tv-home.webp) | [Открыть на телефоне](docs/assets/ph-home.webp) |
| Фильмы | [Открыть на ТВ](docs/assets/tv-movies.webp) | [Открыть на телефоне](docs/assets/ph-movies.webp) |
| Карточка фильма | [Открыть на ТВ](docs/assets/tv-film.webp) | [Открыть на телефоне](docs/assets/ph-film.webp) |
| Сериалы | [Открыть на ТВ](docs/assets/tv-series.webp) | [Открыть на телефоне](docs/assets/ph-series.webp) |
| Сезоны и серии | [Открыть на ТВ](docs/assets/tv-season.webp) | [Открыть на телефоне](docs/assets/ph-season.webp) |

</details>

**Прямой эфир.** Сохраняйте любимые телеканалы, следите за спортивными трансляциями и выбирайте выпуски ТВ-шоу по сезонам.

**В дороге.** Загрузите фильм или несколько серий на телефон либо планшет. Без сети их можно открыть из раздела «Загрузки».

<p align="center"><a href="docs/assets/tablet-player.png"><img src="docs/assets/tablet-player.png" width="76%" alt="Управление плеером VOXO на планшете Samsung"></a></p>
<p align="center"><sub>Плеер на Samsung · Big Buck Bunny © 2008 <a href="https://peach.blender.org/about/">Blender Foundation</a> · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a></sub></p>

## Установка

**Android 7.0 или новее · ARM64 или ARMv7.** 29,7 МБ · [SHA-256](https://github.com/voxo-app/voxo/releases/download/v1.0.0/SHA256SUMS.txt)

1. Скачайте [voxo-android.apk](https://github.com/voxo-app/voxo/releases/download/v1.0.0/voxo-android.apk). На телевизор его можно перенести с USB-накопителя.
2. Откройте файл. Если потребуется, разрешите установку из выбранного файлового менеджера.
3. Подтвердите установку в Android.

Версия 1.0.0 устанавливается рядом со старой версией с авторизацией. История и избранное остаются в старом приложении. Новые обновления VOXO проверяет при запуске. Установку каждого обновления вы подтверждаете сами.

## VOXO в Telegram

**[@voxoapp](https://t.me/voxoapp)** — новости проекта, инструкции и анонсы обновлений. Подписка по желанию.

[Конфиденциальность](PRIVACY.md) · Доступность каталога и видео зависит от внешних сервисов.

<img src="docs/assets/tmdb.svg" width="90" alt="TMDB">

This product uses the TMDB API but is not endorsed or certified by TMDB.
