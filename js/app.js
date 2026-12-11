/* ===========================================
   VUE 3 — портфолио fullstack-разработчика
   =========================================== */
const { createApp } = Vue;

createApp({
    data() {
        return {
            currentLang: 'ru',
            sent: false,
            sending: false,
            form: { name: '', email: '', message: '' },
            translations: {
                ru: {
                    nav_about: 'Обо мне',
                    nav_skills: 'Навыки',
                    nav_works: 'Работы',
                    nav_diplomas: 'Дипломы',
                    nav_experience: 'Опыт',
                    nav_contact: 'Контакты',
                    hero_kicker: 'Fullstack Developer',
                    hero_title: 'Создаю <em>цифровые</em> продукты',
                    hero_subtitle: 'От идеи до продакшена. PHP · React · Vue 3 · PostgreSQL',
                    hero_cta1: 'Смотреть работы',
                    hero_cta2: 'Связаться',
                    scroll_hint: 'Прокрутите вниз',
                    about_title: 'Обо мне',
                    about_lead: 'Привет! Я fullstack-разработчик с математическим бэкграундом и страстью к чистой архитектуре.',
                    about_p1: 'Более 15 лет в IT: от преподавания в университете и техникуме до коммерческой разработки веб-приложений. Совмещаю инженерный подход с педагогическим опытом — умею объяснять сложное просто и строить команды.',
                    about_p2: 'Специализируюсь на создании полного цикла веб-продуктов: проектирование БД, backend на PHP, современный frontend на React и Vue 3, дизайн интерфейсов. Работаю с PostgreSQL, MySQL, REST API, Ajax.',
                    about_p3: 'Главный эксперт региональных чемпионатов «Профессионалы» в компетенциях «Веб-технологии» и «Цифровой дизайн». Эксперт-наставник итогового этапа в Санкт-Петербурге.',
                    skills_title: 'Навыки',
                    works_title: 'Работы',
                    works_subtitle: 'Проекты, которые я реализовал',
                    diplomas_title: 'Дипломы и сертификаты',
                    experience_title: 'Опыт и достижения',
                    contact_title: 'Связаться со мной',
                    contact_lead: 'Открыт к интересным проектам и сотрудничеству.',
                    form_name: 'Имя',
                    form_email: 'Email',
                    form_message: 'Сообщение',
                    form_submit: 'Отправить',
                    form_sending: 'Отправка...',
                    form_success: '✓ Спасибо! Я свяжусь с вами в ближайшее время.',
                    footer_copy: '© 2026. Все права защищены.',
                    footer_extra: 'Создано с любовью к коду и дизайну.'
                },
                en: {
                    nav_about: 'About',
                    nav_skills: 'Skills',
                    nav_works: 'Works',
                    nav_diplomas: 'Diplomas',
                    nav_experience: 'Experience',
                    nav_contact: 'Contact',
                    hero_kicker: 'Fullstack Developer',
                    hero_title: 'Building <em>digital</em> products',
                    hero_subtitle: 'From idea to production. PHP · React · Vue 3 · PostgreSQL',
                    hero_cta1: 'View works',
                    hero_cta2: 'Get in touch',
                    scroll_hint: 'Scroll down',
                    about_title: 'About me',
                    about_lead: "Hi! I'm a fullstack developer with a mathematical background and a passion for clean architecture.",
                    about_p1: 'Over 15 years in IT: from teaching at university and college to commercial web application development. I combine an engineering approach with pedagogical experience.',
                    about_p2: 'I specialize in full-cycle web products: database design, PHP backend, modern frontend with React and Vue 3, UI design. Working with PostgreSQL, MySQL, REST API, Ajax.',
                    about_p3: 'Chief expert of regional "Professionals" championships in "Web Technologies" and "Digital Design". Expert-mentor of the final stage in St. Petersburg.',
                    skills_title: 'Skills',
                    works_title: 'Works',
                    works_subtitle: 'Projects I have implemented',
                    diplomas_title: 'Diplomas & Certificates',
                    experience_title: 'Experience & Achievements',
                    contact_title: 'Get in touch',
                    contact_lead: 'Open to interesting projects and collaboration.',
                    form_name: 'Name',
                    form_email: 'Email',
                    form_message: 'Message',
                    form_submit: 'Send',
                    form_sending: 'Sending...',
                    form_success: '✓ Thank you! I will contact you soon.',
                    footer_copy: '© 2026. All rights reserved.',
                    footer_extra: 'Created with love for code and design.'
                }
            },
            skills: [
                { title: 'Frontend', items: 'React.js · Vue 3 · HTML5 · CSS3 · SASS/LESS · Bootstrap · jQuery · Ajax' },
                { title: 'Backend', items: 'PHP · REST API · Node.js · PostgreSQL · MySQL · проектирование БД' },
                { title: 'Design', items: 'UI/UX · Figma · адаптивная верстка · дизайн веб-приложений' },
                { title: 'Tooling', items: 'Git · Docker · Composer · npm · Webpack/Vite · CI/CD' },
                { title: 'Teaching', items: 'Преподавание веб-разработки · методика обучения · наставничество · экспертиза чемпионатов' },
                { title: 'Other', items: 'Системный анализ · оптимизация · техническая документация · защита БД' }
            ],
            works: [
                {
                    title: 'Корпоративный портал',
                    desc: 'Личный кабинет, REST API на PHP, SPA на Vue 3, ролевая модель доступа.',
                    tags: ['Vue 3', 'PHP', 'PostgreSQL'],
                    image: 'img/works/work1.jpg',
                    link: '#'
                },
                {
                    title: 'Интернет-магазин',
                    desc: 'Корзина, фильтры, интеграция платёжной системы, админ-панель.',
                    tags: ['React', 'Node.js', 'MySQL'],
                    image: 'img/works/work2.jpg',
                    link: '#'
                },
                {
                    title: 'Образовательная платформа',
                    desc: 'Курсы, тесты, статистика progress, личный кабинет студента и преподавателя.',
                    tags: ['Vue 3', 'PHP', 'Bootstrap'],
                    image: 'img/works/work3.jpg',
                    link: '#'
                }
            ],
            diplomas: [
                {
                    title: 'Кемеровский государственный университет',
                    subtitle: 'Математик, системный программист · 2002–2007',
                    image: 'img/diplomas/kemsu.jpg'
                },
                {
                    title: 'Fullstack — разработка на языке Java',
                    subtitle: 'РЭУ им. Г.В. Плеханова · 2022',
                    image: 'img/diplomas/java.jpg'
                },
                {
                    title: 'Педагогика и методика преподавания',
                    subtitle: 'АНО ДПО МИПК и ПП · 2019',
                    image: 'img/diplomas/pedagogy.jpg'
                },
                {
                    title: 'Серебряный значок ТехноГТО',
                    subtitle: 'Достижение · 2026',
                    image: 'img/diplomas/techno.jpg'
                }
            ],
            timeline: [
                { year: '2007–2011', title: 'Кемеровский государственный университет', desc: 'Кафедра «Автоматизации исследований и технической кибернетики» — преподаватель, инженер.' },
                { year: '2023', title: 'ООО «Профсоюз»', desc: 'Фронтенд-разработчик (стажировка).' },
                { year: '2023–наст. время', title: 'Сибирский политехнический техникум', desc: 'Преподаватель: «Технология разработки и защиты БД», «Проектирование, разработка и оптимизация веб-приложений», «Разработка дизайна веб-приложений».' },
                { year: '2024–наст. время', title: 'Фриланс', desc: 'Разработка веб-приложений полного цикла для клиентов.' },
                { year: '2025–наст. время', title: 'Онлайн-школа программирования EasyCode', desc: 'Преподаватель веб-разработки.' },
                { year: '2025', title: 'Чемпионат «Профессионалы-2025»', desc: 'Главный эксперт регионального этапа в Кузбассе, компетенция «Веб-технологии».' },
                { year: '2026', title: 'Чемпионат «Профессионалы-2026»', desc: 'Главный эксперт регионального этапа в Кузбассе, компетенция «Цифровой дизайн».' },
                { year: '2026', title: 'Итоговый этап «Профессионалы»', desc: 'Эксперт-наставник, компетенция «Цифровой дизайн», г. Санкт-Петербург.' }
            ]
        };
    },
    computed: {
        t() { return this.translations[this.currentLang]; }
    },
    mounted() {
        this.renderStaticTexts();
        this.initHeaderScroll();
        this.initBurger();
        this.initParallax();
        this.initLightbox();
        this.initNavScrollSpy();
    },
    methods: {
        renderStaticTexts() {
            document.documentElement.lang = this.currentLang;
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (this.t[key] !== undefined) el.innerHTML = this.t[key];
            });
        },
        switchLang(lang) {
            this.currentLang = lang;
            this.renderStaticTexts();
        },
        submitForm() {
            if (!this.form.name || !this.form.email || !this.form.message) return;
            this.sending = true;
            setTimeout(() => {
                this.sending = false;
                this.sent = true;
                this.form = { name: '', email: '', message: '' };
                setTimeout(() => { this.sent = false; }, 5000);
            }, 1200);
        },
        initHeaderScroll() {
            const header = document.getElementById('site-header');
            window.addEventListener('scroll', () => {
                header.classList.toggle('scrolled', window.scrollY > 60);
            });
        },
        initBurger() {
            const burger = document.querySelector('.burger');
            const menu = document.getElementById('mobileMenu');
            const backdrop = document.getElementById('mobileMenuBackdrop');
            const toggle = () => {
                const isOpen = menu.classList.toggle('open');
                backdrop.classList.toggle('active', isOpen);
                burger.classList.toggle('active', isOpen);
                document.body.style.overflow = isOpen ? 'hidden' : '';
            };
            burger.addEventListener('click', toggle);
            backdrop.addEventListener('click', toggle);
            menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
                if (menu.classList.contains('open')) toggle();
            }));
        },
        initParallax() {
            const els = document.querySelectorAll('.parallax');
            if (!els.length) return;
            let ticking = false;
            const update = () => {
                els.forEach(el => {
                    const speed = parseFloat(el.dataset.speed || 0.15);
                    const rect = el.getBoundingClientRect();
                    const offset = (window.innerHeight / 2 - rect.top - rect.height / 2) * speed;
                    el.style.transform = `translateY(${offset}px)`;
                });
                ticking = false;
            };
            window.addEventListener('scroll', () => {
                if (!ticking) { requestAnimationFrame(update); ticking = true; }
            });
            update();
        },
        initLightbox() {
            const lb = document.getElementById('lightbox');
            const lbImg = document.getElementById('lightboxImg');
            const lbClose = document.getElementById('lightboxClose');
            const open = (src, alt) => {
                lbImg.src = src; lbImg.alt = alt || '';
                lb.classList.add('active');
                document.body.style.overflow = 'hidden';
            };
            const close = () => {
                lb.classList.remove('active');
                document.body.style.overflow = '';
            };
            this.openLightbox = open;
            lbClose.addEventListener('click', close);
            lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && lb.classList.contains('active')) close();
            });
        },
        initNavScrollSpy() {
            document.querySelectorAll('a[href^="#"]').forEach(a => {
                a.addEventListener('click', function (e) {
                    const href = this.getAttribute('href');
                    if (href !== '#') {
                        e.preventDefault();
                        const target = document.querySelector(href);
                        if (target) target.scrollIntoView({ behavior: 'smooth' });
                    }
                });
            });
        }
    }
}).mount('#app');