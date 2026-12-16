/**
 * Кастомные выпадающие списки + выбор времени (часы и минуты).
 * Скрипт сгенерирован с помощью ИИ (ChatGPT) по запросу:
 * «Кастомные dropdown-ы в стиле сайта, отдельные селекты для часов 00–23
 * и минут 00–59, сборка значения в скрытое поле формата HH:MM».
 */

document.addEventListener('DOMContentLoaded', function () {

    /* =========================================================
       1. Генерация опций для часов (00–23) и минут (00–59)
       ========================================================= */
    const hoursList = document.querySelector('[data-select="time"] [data-part="hours"] .custom-select__list');
    const minutesList = document.querySelector('[data-select="time"] [data-part="minutes"] .custom-select__list');

    if (hoursList) {
        for (let h = 0; h <= 23; h++) {
            const value = String(h).padStart(2, '0');
            const li = document.createElement('li');
            li.className = 'custom-select__option';
            li.setAttribute('role', 'option');
            li.dataset.value = value;
            li.textContent = value;
            hoursList.appendChild(li);
        }
    }

    if (minutesList) {
        for (let m = 0; m <= 59; m++) {
            const value = String(m).padStart(2, '0');
            const li = document.createElement('li');
            li.className = 'custom-select__option';
            li.setAttribute('role', 'option');
            li.dataset.value = value;
            li.textContent = value;
            minutesList.appendChild(li);
        }
    }

    /* =========================================================
       2. Инициализация всех кастомных селектов
       ========================================================= */
    const selects = document.querySelectorAll('.custom-select');

    selects.forEach(function (select) {
        const trigger = select.querySelector('.custom-select__trigger');
        const valueEl = select.querySelector('.custom-select__value');
        const list = select.querySelector('.custom-select__list');

        trigger.addEventListener('click', function (e) {
            e.stopPropagation();
            const isOpen = select.classList.contains('is-open');
            closeAllSelects();
            if (!isOpen) {
                select.classList.add('is-open');
                trigger.setAttribute('aria-expanded', 'true');
                const active = list.querySelector('.is-selected');
                if (active) active.scrollIntoView({ block: 'nearest' });
            }
        });

        // Делегирование: опции могут создаваться динамически
        list.addEventListener('click', function (e) {
            e.stopPropagation();
            const option = e.target.closest('.custom-select__option');
            if (!option) return;

            list.querySelectorAll('.custom-select__option').forEach(function (o) {
                o.classList.remove('is-selected');
            });
            option.classList.add('is-selected');

            valueEl.textContent = option.textContent;
            valueEl.classList.remove('is-placeholder');

            const timePicker = select.closest('.time-picker');
            if (timePicker) {
                updateTimeValue(timePicker);
            } else {
                const hidden = select.querySelector('input[type="hidden"]');
                if (hidden) {
                    hidden.value = option.dataset.value;
                    hidden.dispatchEvent(new Event('change', { bubbles: true }));
                }
            }

            closeSelect(select);
        });
    });

    /* =========================================================
       3. Сборка значения времени HH:MM
       ========================================================= */
    function updateTimeValue(timePicker) {
        const hours = timePicker.querySelector('[data-part="hours"] .custom-select__value');
        const minutes = timePicker.querySelector('[data-part="minutes"] .custom-select__value');
        const hidden = timePicker.querySelector('input[type="hidden"]');

        const h = hours.classList.contains('is-placeholder') ? '' : hours.textContent;
        const m = minutes.classList.contains('is-placeholder') ? '' : minutes.textContent;

        if (h && m) {
            hidden.value = h + ':' + m;
            hidden.dispatchEvent(new Event('change', { bubbles: true }));
        } else {
            hidden.value = '';
        }
    }

    /* =========================================================
       4. Вспомогательные функции
       ========================================================= */
    function closeSelect(select) {
        select.classList.remove('is-open');
        const trigger = select.querySelector('.custom-select__trigger');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
    }

    function closeAllSelects(except) {
        document.querySelectorAll('.custom-select.is-open').forEach(function (s) {
            if (s !== except) closeSelect(s);
        });
    }

    /* =========================================================
       5. Клик вне — закрыть; Esc — закрыть
       ========================================================= */
    document.addEventListener('click', function () {
        closeAllSelects();
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeAllSelects();
    });

    /* =========================================================
       6. Начальные значения, если заданы через .is-selected
       ========================================================= */
    document.querySelectorAll('.custom-select').forEach(function (select) {
        const valueEl = select.querySelector('.custom-select__value');
        const preselected = select.querySelector('.custom-select__option.is-selected');
        if (preselected) {
            valueEl.textContent = preselected.textContent;
            valueEl.classList.remove('is-placeholder');
        }
    });
});

