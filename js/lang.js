const toggle = document.getElementById("langToggle");
let currentLang = "en";

const translations = {
    en: {
        hero_title: "rhimo studio — Web Development & Design",
        hero_subtitle: "We create adaptive, animated websites from idea to launch",
        hero_btn: "Explore our work",

        nav_services: "Services",
        nav_process: "Process",
        nav_contact: "Contact",

        services_title: "What we do",
        services_subtitle: "Full-cycle digital solutions — from idea to launch",

        service_1_title: "Websites from scratch",
        service_1_text:
            "Full cycle: structure, design, animations, development and launch",

        service_2_title: "Web design",
        service_2_text:
            "UI/UX, visual style, adaptive layouts and interactions",

        service_3_title: "Frontend",
        service_3_text:
            "Responsive layouts, animations and smooth user experience",

        service_4_title: "Backend",
        service_4_text:
            "Server logic, forms, databases and integrations",

        service_5_title: "Presentations",
        service_5_text:
            "Clean, modern presentations for business and startups",

        process_title: "How we work",
        process_subtitle: "Structured process from idea to launch",

        process_1_title: "Analysis",
        process_1_text: "Goals, context and audience",

        process_2_title: "Structure",
        process_2_text: "Logic and user flow",

        process_3_title: "Design",
        process_3_text: "UI, visuals and interactions",

        process_4_title: "Development",
        process_4_text: "Frontend & backend",

        process_5_title: "Launch",
        process_5_text: "Testing and release",

        proof_title: "This website is a live example of our work",
        proof_text:
            "Everything you see here — layout, animations, responsiveness and interactions — is exactly how we build projects for clients.",

        about_title: "About us",
        about_text_1:
            "We create websites and digital products from scratch — from idea to launch. We combine design, frontend and backend to build complete, working solutions.",
        about_text_2:
            "We focus on clean structure, meaningful animations and clear logic. We explain technical things in simple language and always aim for a result.",

        contact_title: "Let’s work together",
        contact_text:
            "Have a project in mind or just want to discuss an idea? Feel free to reach out.",

        to_top: "Back to top"
    },

    ru: {
        hero_title: "rhimo studio — веб-разработка и дизайн",
        hero_subtitle:
            "Создаём адаптивные анимационные сайты — от идеи до запуска",
        hero_btn: "Посмотреть работы",

        nav_services: "Услуги",
        nav_process: "Процесс",
        nav_contact: "Контакты",

        services_title: "Что мы делаем",
        services_subtitle:
            "Полный цикл цифровых решений — от идеи до запуска",

        service_1_title: "Сайты под ключ",
        service_1_text:
            "Полный цикл: структура, дизайн, анимации, разработка и запуск",

        service_2_title: "Веб-дизайн",
        service_2_text:
            "UI/UX, визуальный стиль, адаптив и интерактив",

        service_3_title: "Фронтенд",
        service_3_text:
            "Адаптивная верстка, анимации и плавный пользовательский опыт",

        service_4_title: "Бэкенд",
        service_4_text:
            "Серверная логика, формы, базы данных и интеграции",

        service_5_title: "Презентации",
        service_5_text:
            "Современные презентации для бизнеса и стартапов",

        process_title: "Как мы работаем",
        process_subtitle:
            "Понятный процесс, прозрачные шаги и предсказуемый результат",

        process_1_title: "Анализ",
        process_1_text:
            "Погружение в задачу, цели проекта и целевую аудиторию",

        process_2_title: "Структура",
        process_2_text:
            "Проектирование логики сайта и пользовательских сценариев",

        process_3_title: "Дизайн",
        process_3_text:
            "Визуальный стиль, UI/UX и интерактивные элементы",

        process_4_title: "Разработка",
        process_4_text:
            "Фронтенд, анимации и серверная логика",

        process_5_title: "Запуск",
        process_5_text:
            "Тестирование, оптимизация и поддержка после релиза",

        proof_title: "Этот сайт — живой пример нашей работы",
        proof_text:
            "Всё, что вы видите здесь — верстка, анимации, адаптивность и взаимодействия — именно так мы делаем проекты для клиентов.",

        about_title: "О нас",
        about_text_1:
            "Мы создаём сайты и цифровые продукты под ключ — от идеи до запуска. Объединяем дизайн, фронтенд и бэкенд, чтобы делать цельные рабочие решения.",
        about_text_2:
            "Мы делаем упор на чистую структуру, осмысленные анимации и понятную логику. Объясняем технические вещи простым языком и всегда доводим проекты до результата.",

        contact_title: "Давайте работать вместе",
        contact_text:
            "Есть проект или идея, которую хотите обсудить? Напишите нам — будем рады пообщаться.",

        to_top: "На главную"
    }
};

function applyLanguage(lang) {
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.dataset.i18n;
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
}

// стартовое состояние — EN
toggle.classList.add("active");
applyLanguage("en");

toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    currentLang = toggle.classList.contains("active") ? "en" : "ru";
    applyLanguage(currentLang);
});
