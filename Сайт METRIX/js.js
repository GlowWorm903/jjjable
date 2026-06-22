document.addEventListener("DOMContentLoaded", function () {
    const dropdown = document.querySelector(".menu__item--dropdown");
    const submenu = dropdown.querySelector(".submenu");
    const menuLink = dropdown.querySelector(".menu__link");
    const submenuLinks = submenu.querySelectorAll(".submenu__link");

    menuLink.addEventListener("click", function (event) {
        event.preventDefault(); // Отменяем стандартный переход по ссылке
        submenu.classList.toggle("open"); // Открываем или закрываем меню
    });

    submenuLinks.forEach(function(link) {
        link.addEventListener("click", function () {
            submenu.classList.remove("open"); // Закрываем меню после выбора пункта
        });
    });

    // Закрытие меню при клике вне его
    document.addEventListener("click", function (event) {
        if (!dropdown.contains(event.target) && !menuLink.contains(event.target)) {
            submenu.classList.remove("open");
        }
    });
});

// для мобильной версии
document.addEventListener("DOMContentLoaded", function () {
    const burger = document.querySelector(".burger");
    const menu = document.querySelector(".menu__list");

    burger.addEventListener("click", function () {
        menu.classList.toggle("active");
        burger.classList.toggle("active"); // Добавляем/убираем класс
    });

    // Закрытие меню при клике вне его области
    document.addEventListener("click", function (e) {
        if (!menu.contains(e.target) && !burger.contains(e.target)) {
            menu.classList.remove("active");
            burger.classList.remove("active");
        }
    });
});


// для ссылки почты
document.getElementById("emailLink").addEventListener("click", function(event) {
    event.preventDefault(); // Отменяем стандартный переход по ссылке
    let menu = document.getElementById("emailOptions");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
    menu.style.position = "absolute";
    menu.style.left = event.pageX + "px";
    menu.style.top = event.pageY + "px";
});

document.getElementById("gmailLink").addEventListener("click", function(event) {
    event.preventDefault(); // Предотвращаем стандартное действие ссылки
    window.open("https://mail.google.com/mail/?view=cm&fs=1&to=hello@metrix-agency.com", "_blank");
});

document.getElementById("yandexLink").addEventListener("click", function(event) {
    event.preventDefault();
    window.open("https://mail.yandex.ru/compose?to=hello@metrix-agency.com", "_blank");
});

// Закрытие меню почты при клике вне его
document.addEventListener("click", function(event) {
    let emailLink = document.getElementById("emailLink");
    let emailOptions = document.getElementById("emailOptions");
    if (event.target !== emailLink && !emailOptions.contains(event.target)) {
        emailOptions.style.display = "none";
    }
});