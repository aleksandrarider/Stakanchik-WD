/*
 * Фильтр карточек меню по категориям.
 * Скрипт сгенерирован с помощью ИИ (ChatGPT) по запросу:
 * «Напиши простой JS-скрипт для фильтрации карточек по data-category
 * с переключением активной кнопки и сменой заголовка категории».
 */

document.addEventListener('DOMContentLoaded', function () {
    // 1. Находим все нужные элементы на странице
    const tabs = document.querySelectorAll('.menu-tab');
    const cards = document.querySelectorAll('#menu-grid .card');
    const titleEl = document.getElementById('category-title');

    // 2. Словарь: код категории → красивое название для заголовка
    const titles = {
        hot: 'Горячие напитки',
        cold: 'Холодные напитки',
        bakery: 'Выпечка'
    };

    // 3. Функция, которая применяет фильтр
    function applyFilter(category) {
        // 3.1. Скрываем/показываем карточки
        cards.forEach(function (card) {
            if (card.dataset.category === category) {
                card.classList.remove('is-hidden');
            } else {
                card.classList.add('is-hidden');
            }
        });

        // 3.2. Переключаем активный класс у кнопок
        tabs.forEach(function (tab) {
            if (tab.dataset.filter === category) {
                tab.classList.add('menu-tab--active');
            } else {
                tab.classList.remove('menu-tab--active');
            }
        });

        // 3.3. Меняем заголовок над сеткой
        titleEl.textContent = titles[category] || '';
    }

    // 4. Вешаем обработчик клика на каждую кнопку
    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            applyFilter(tab.dataset.filter);
        });
    });

    // 5. При загрузке показываем первую категорию («Горячие напитки»)
    if (tabs.length > 0) {
        applyFilter(tabs[0].dataset.filter);
    }
});

/**
 * Фильтр карточек меню по категориям с возможностью сброса.
 * Скрипт сгенерирован с помощью ИИ (ChatGPT) по запросу:
 * «Напиши JS-скрипт для фильтрации карточек по data-category
 * с кнопкой "Все" для отмены фильтра, переключением активной кнопки
 * и сменой заголовка категории».
 */

document.addEventListener('DOMContentLoaded', function () {
    const tabs = document.querySelectorAll('.menu-tab');
    const cards = document.querySelectorAll('#menu-grid .card');
    const titleEl = document.getElementById('category-title');

    // Словарь: код категории → заголовок над сеткой
    const titles = {
        all: 'Всё меню',
        hot: 'Горячие напитки',
        cold: 'Холодные напитки',
        bakery: 'Выпечка'
    };

    function applyFilter(category) {
        // 1. Показываем/скрываем карточки
        cards.forEach(function (card) {
            if (category === 'all' || card.dataset.category === category) {
                card.classList.remove('is-hidden');
            } else {
                card.classList.add('is-hidden');
            }
        });

        // 2. Переключаем активную кнопку
        tabs.forEach(function (tab) {
            if (tab.dataset.filter === category) {
                tab.classList.add('menu-tab--active');
            } else {
                tab.classList.remove('menu-tab--active');
            }
        });

        // 3. Меняем заголовок
        titleEl.textContent = titles[category] || '';
    }

    // Обработчик клика на каждую кнопку
    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            applyFilter(tab.dataset.filter);
        });
    });

    // При загрузке показываем все карточки (кнопка «Все» активна)
    if (tabs.length > 0) {
        applyFilter('all');
    }
});