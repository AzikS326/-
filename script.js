const btnNo = document.getElementById('btnNo');
const btnYes = document.getElementById('btnYes');
const btnSubmit = document.getElementById('btnSubmit');

const screen1 = document.getElementById('screen1');
const screen2 = document.getElementById('screen2');
const screen3 = document.getElementById('screen3');
const datePicker = document.getElementById('datePicker');

// --- ЗАБОРОНА ЗАДНЬОГО ЧИСЛА ---
// Отримуємо поточну дату в форматі YYYY-MM-DD
const today = new Date();
const yyyy = today.getFullYear();
let mm = today.getMonth() + 1; // Місяці рахуються з 0
let dd = today.getDate();

// Додаємо нуль попереду, якщо число або місяць менші за 10
if (mm < 10) mm = '0' + mm;
if (dd < 10) dd = '0' + dd;

const formattedToday = `${yyyy}-${mm}-${dd}`;
// Встановлюємо мінімальну дату для вибору
datePicker.min = formattedToday;
// ---------------------------------

// Функція для отримання маленького випадкового кроку (плюс або мінус)
function getRandomStep(min, max) {
    const step = Math.floor(Math.random() * (max - min)) + min;
    return Math.random() < 0.5 ? -step : step;
}

// Функція плавного втікання маленькими кроками без виходу за межі екрана
function moveButton() {
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const btnWidth = btnNo.offsetWidth;
    const btnHeight = btnNo.offsetHeight;

    if (btnNo.style.position !== 'fixed') {
        const rect = btnNo.getBoundingClientRect();
        btnNo.style.left = `${rect.left}px`;
        btnNo.style.top = `${rect.top}px`;
        btnNo.style.position = 'fixed';
        btnNo.style.margin = '0';
    }

    const currentLeft = parseFloat(btnNo.style.left);
    const currentTop = parseFloat(btnNo.style.top);

    let newLeft = currentLeft + getRandomStep(60, 100);
    let newTop = currentTop + getRandomStep(60, 100);

    const maxLeft = windowWidth - btnWidth - 20;
    const maxTop = windowHeight - btnHeight - 20;
    const minLeft = 20;
    const minTop = 20;

    if (newLeft < minLeft) {
        newLeft = minLeft + Math.floor(Math.random() * 50);
    } else if (newLeft > maxLeft) {
        newLeft = maxLeft - Math.floor(Math.random() * 50);
    }

    if (newTop < minTop) {
        newTop = minTop + Math.floor(Math.random() * 50);
    } else if (newTop > maxTop) {
        newTop = maxTop - Math.floor(Math.random() * 50);
    }

    btnNo.style.left = `${newLeft}px`;
    btnNo.style.top = `${newTop}px`;
}

// Обробники подій для кнопки "Ні"
btnNo.addEventListener('mouseover', moveButton);
btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveButton();
});

// Клік на ТАК -> Перехід до форми
btnYes.addEventListener('click', () => {
    screen1.classList.remove('active');
    screen2.classList.add('active');
});

// Відправка форми -> Фінальний екран
btnSubmit.addEventListener('click', () => {
    const date = datePicker.value;
    const time = document.getElementById('timePicker').value;
    const selectedFood = document.querySelector('input[name="food"]:checked');

    if (!date || !time || !selectedFood) {
        alert('Будь ласка, обери дату, час та смакоту! 🥺');
        return;
    }

    const formattedDate = date.split('-').reverse().join('.');

    screen2.classList.remove('active');
    screen3.classList.add('active');

    const summaryText = document.getElementById('summaryText');
    summaryText.innerHTML = `Домовились! Заїду за тобою <strong>${formattedDate}</strong> о <strong>${time}</strong>.<br>З мене — <strong>${selectedFood.value}</strong>! 🏎️💨`;
});