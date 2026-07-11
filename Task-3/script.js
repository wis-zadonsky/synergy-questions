// Массив с адресами изображений
const images = [
    "./photos/photo-1.jpg",
    "./photos/photo-2.jpg",
    "./photos/photo-3.jpg",
    "./photos/photo-4.jpg",
    "./photos/photo-5.jpg",
];

// Текущий индекс активного изображения
let currentIndex = 0;

// Получаем элементы DOM
const sliderImg = document.getElementById('slider-img');
const counter = document.getElementById('counter');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

// Функция обновления слайдера (картинка + текст)
function updateSlider() {
    sliderImg.src = images[currentIndex];
    counter.textContent = `Изображение ${currentIndex + 1} из ${images.length}`;
}

// Слушатель для кнопки "Вперед"
btnNext.addEventListener('click', () => {
    currentIndex++;
    // Зацикливание: если ушли за пределы массива — возвращаемся к первому
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    updateSlider();
});

// Слушатель для кнопки "Назад"
btnPrev.addEventListener('click', () => {
    currentIndex--;
    // Зацикливание: если ушли в минус — прыгаем на последнее изображение
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    updateSlider();
});

// Инициализация слайдера при первой загрузке страницы
updateSlider();
