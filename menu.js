// menu.js — рендер бокового меню
// Чтобы изменить/добавить пункт, правьте массив menuItems ниже.

const menuItems = [
    { href: "Игры которыми увлекаюсь.html", label: "🎮 Мои любимые игры" },
    { href: "Svetofor.html",                label: "🚦 Светофор" },
    { href: "Техническая литература.html",  label: "📚 Техническая литература" },
    { href: "Спорт.html",                   label: "⚽ Любимый спорт" },
    { href: "Опрос.html",                   label: "📝 Опрос" },
    { href: "Прямоугольник.html",           label: "📐 Прямоугольник" },
    { href: "6.1.Выбор картинки.html",      label: "🖼️ Выбор картинки" },
    { href: "VideoAndAudio.html",           label: "🎵 Видео и музыка 🎬" },
    { href: "25bilet.html",                 label: "📝 Тест (Билет 25)" },
    { href: "26bilet.html",                 label: "🖼️ Слайд-шоу (Билет 26)" },
     { href: "Карта.html",                 label: "🖼️ Карта" },
     { href: "Bilet18.html",                 label: "📝 Форма (Билет 18)" },
    { href: "Таблицы.html",                 label: "Таблицы" },
    {href: "21_12_2026.html",                 label: "Ромбики" },
];

document.addEventListener("DOMContentLoaded", () => {
    const nav = document.getElementById("sidebar");
    if (!nav) return;

    // Заголовок
    const title = document.createElement("h2");
    title.textContent = "📂 Навигация";
    nav.appendChild(title);

    // Текущая страница (имя файла из адреса)
    const currentPage = decodeURIComponent(
        (location.pathname.split("/").pop() || "index.html")
    );

    // Пункты меню
    menuItems.forEach(item => {
        const a = document.createElement("a");
        a.href = item.href;
        a.textContent = item.label;

        // Проверка, чтобы подсветить активный пункт
        if (item.href === currentPage) {
            a.classList.add("active");
            a.setAttribute("aria-current", "page");
        }

        nav.appendChild(a);
    });
});
