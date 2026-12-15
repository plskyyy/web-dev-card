document.addEventListener('DOMContentLoaded', () => {
    // 1. Переключение темы
    const themeBtn = document.getElementById('theme-toggle');
    const root = document.documentElement;
    const savedTheme = localStorage.getItem('theme') || 'dark';
    root.setAttribute('data-theme', savedTheme);
    themeBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    themeBtn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
    });

    // 2. Бургер-меню
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    burger.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        burger.setAttribute('aria-expanded', String(isOpen));
    });
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            burger.setAttribute('aria-expanded', 'false');
        });
    });

    // 3. Фильтр навыков
    const filterBtns = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const cat = btn.dataset.filter;
            skillCards.forEach(card => {
                const show = cat === 'all' || card.dataset.category === cat;
                card.classList.toggle('hidden', !show);
            });
        });
    });

    // 4. Модальные окна портфолио
    const projects = {
        p1: {
            title: 'Реестр мероприятий для пенсионеров «Добрые встречи»',
            body: `<p>Полноценное веб-приложение для записи на культурно-массовые мероприятия.</p>
                   <ul>
                       <li>Регистрация и вход с хешированием паролей (password_hash / password_verify).</li>
                       <li>Роли user/admin и проверка прав на сервере.</li>
                       <li>Личный кабинет с заявками, статусами и отзывами.</li>
                       <li>Админ-панель с фильтрацией, сортировкой, постраничным выводом и асинхронной сменой статусов через fetch + JSON.</li>
                       <li>Слайдер на JS и адаптивная вёрстка.</li>
                   </ul>
                   <p><strong>Стек:</strong> PHP, MySQL/MariaDB, PDO, HTML5, CSS3, JavaScript.</p>`
        },
        p2: {
            title: 'Сводная ведомость грузоперевозок',
            body: `<p>Учебная лабораторная работа по обработке данных из TXT-файла.</p>
                   <ul>
                       <li>Загрузка файла через форму и валидация строк.</li>
                       <li>Расчёт стоимости с учётом типа перевозки.</li>
                       <li>Статистика по категориям и формирование report.txt.</li>
                       <li>Демонстрация file_put_contents, fopen/fwrite в режиме 'a' и FILE_APPEND.</li>
                       <li>ООП-версия с наследованием и переопределением методов.</li>
                   </ul>
                   <p><strong>Стек:</strong> PHP (процедурный и ООП), работа с файлами.</p>`
        },
        p3: {
            title: 'Таблица Пифагора и обработка заказов кафе',
            body: `<p>Две лабораторные работы на циклы, массивы и условные конструкции.</p>
                   <ul>
                       <li>Таблица Пифагора с жёлтыми заголовками, розовой диагональю и чёт/нечет раскраской.</li>
                       <li>Обработка заказов: склад ингредиентов, статусы «в работе»/«отменён», расчёт доставки через switch.</li>
                       <li>Использование for, while, do while, foreach, continue, break.</li>
                       <li>Подсчёт порций по заказам в работе.</li>
                   </ul>
                   <p><strong>Стек:</strong> PHP, HTML, CSS.</p>`
        }
    };

    const modal = document.getElementById('project-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');
    const modalOverlay = modal.querySelector('.modal-overlay');

    function openModal(id) {
        const p = projects[id];
        if (!p) return;
        modalTitle.textContent = p.title;
        modalBody.innerHTML = p.body;
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
    }
    function closeModal() {
        modal.hidden = true;
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.open-modal').forEach(btn => {
        btn.addEventListener('click', () => openModal(btn.dataset.project));
    });
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !modal.hidden) closeModal();
    });

    // 5. Форма с JS-валидацией
    const form = document.getElementById('contact-form');
    const successMsg = document.getElementById('form-success');

    function setError(id, text) {
        document.getElementById('err-' + id).textContent = text;
    }

    form.addEventListener('submit', e => {
        e.preventDefault();
        successMsg.hidden = true;
        let valid = true;

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (name.length < 2) {
            setError('name', 'Введите имя (минимум 2 символа).');
            valid = false;
        } else setError('name', '');

        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (!emailOk) {
            setError('email', 'Введите корректный email.');
            valid = false;
        } else setError('email', '');

        if (message.length < 10) {
            setError('message', 'Сообщение слишком короткое (минимум 10 символов).');
            valid = false;
        } else setError('message', '');

        if (valid) {
            successMsg.hidden = false;
            form.reset();
        }
    });
});
