// Массив изображений с описаниями
const images = [
    {
      url: "https://img.freepik.com/free-photo/painting-mountain-lake-with-mountain-background_188544-9126.jpg",
        description: "Живописное горное озеро с отражением вершин"
    },
    {
        url: "https://img.freepik.com/free-photo/landscape-mountains_1417-2100.jpg",
        description: "Горный пейзаж с озерами и зелеными долинами"
    },
    {
        url: "https://img.freepik.com/free-photo/landscape-morning-fog-mountains-with-hot-air-balloons-sunrise_1417-1058.jpg",
        description: "Утренний туман в горах с воздушными шарами на восходе"
    },
    {
        url: "https://img.freepik.com/free-photo/beautiful-shot-of-a-clear-lake-next-to-a-forest_181624-1706.jpg",
        description: "Кристально чистое озеро рядом с хвойным лесом"
    },
    {
        url: "https://img.freepik.com/free-photo/beautiful-view-of-the-mountain-range_181624-29295.jpg",
        description: "Панорамный вид на горную цепь с облаками"
    },
    {
        url: "https://img.freepik.com/free-photo/beautiful-shot-of-a-river-in-the-middle-of-a-forest_181624-1707.jpg",
        description: "Река, протекающая через густой лес в солнечный день"
    }
];
// Элементы DOM
const slider = document.querySelector('.slider');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const sliderInfo = document.getElementById('sliderInfo');
const imageDescription = document.getElementById('imageDescription');
const sliderDots = document.getElementById('sliderDots');

let currentSlide = 0;
let autoSlideInterval;

// Инициализация слайдера
function initSlider() {
    // Добавляем изображения в слайдер
    images.forEach((image, index) => {
        // Создаем элемент изображения
        const slide = document.createElement('img');
        slide.className = 'slide';
        slide.src = `${image.url}?w=900&h=400&fit=crop`;
        slide.alt = `Изображение ${index + 1}`;
        slide.loading = 'lazy';
        
        // Добавляем изображение в слайдер
        slider.appendChild(slide);
        
        // Создаем точку навигации
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.dataset.index = index;
        dot.addEventListener('click', () => goToSlide(index));
        sliderDots.appendChild(dot);
    });
    
    // Обновляем информацию о слайдере
    updateSliderInfo();
}

// Переход к определенному слайду
function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    updateSlider();
}

// Переход к следующему слайду
function nextSlide() {
    currentSlide = (currentSlide + 1) % images.length;
    updateSlider();
}

// Переход к предыдущему слайду
function prevSlide() {
    currentSlide = (currentSlide - 1 + images.length) % images.length;
    updateSlider();
}

// Обновление слайдера
function updateSlider() {
    // Перемещаем слайдер
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Обновляем активную точку
    document.querySelectorAll('.dot').forEach((dot, index) => {
        if (index === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
    
    // Обновляем информацию о слайдере
    updateSliderInfo();
}

// Обновление информации о текущем слайде
function updateSliderInfo() {
    sliderInfo.textContent = `Изображение ${currentSlide + 1} из ${images.length}`;
    imageDescription.textContent = images[currentSlide].description;
}

// Запуск автоматического перелистывания
function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 5000);
}

// Остановка автоматического перелистывания
function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
initSlider();
    
    // Назначаем обработчики событий для кнопок
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    // Добавляем поддержку клавиатуры
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
    });
    
    // Автоматическое перелистывание каждые 5 секунд
    startAutoSlide();
    
    // Останавливаем авто-перелистывание при наведении на слайдер
    slider.addEventListener('mouseenter', stopAutoSlide);
    
    // Возобновляем авто-перелистывание при уходе мыши
    slider.addEventListener('mouseleave', startAutoSlide);
});