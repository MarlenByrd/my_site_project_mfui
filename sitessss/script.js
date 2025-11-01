// Массив мемов для случайного выбора
const memes = [
    "https://i.imgur.com/3vT3rZf.jpg",
    "https://i.imgur.com/5Qz5bBz.jpg",
    "https://i.imgur.com/8xM8k1H.jpg",
    "https://i.imgur.com/9QZ5W9z.jpg",
    "https://i.imgur.com/1R1R1R1.jpg",
    "https://i.imgur.com/2S2S2S2.jpg"
];

// Массив забавных фактов
const facts = [
    "Коты спят в среднем 16 часов в день",
    "Медузы не имеют мозга, но они живут уже миллионы лет",
    "Шариковые ручки были изобретены всего 60 лет назад",
    "Осьминоги имеют три сердца и голубую кровь",
    "Слоны могут слышать друг друга на расстоянии 6 миль",
    "Бананы радиоактивны, но не настолько, чтобы быть опасными"
];

// Функция для получения случайного элемента из массива
function getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// Функция для обновления случайного мема
function updateRandomMeme() {
    const memeElement = document.getElementById('randomMeme');
    if (memeElement) {
        memeElement.src = getRandomElement(memes);
        
        // Анимация
        memeElement.style.transform = 'scale(1.1)';
        setTimeout(() => {
            memeElement.style.transform = 'scale(1)';
        }, 300);
    }
}

// Функция для отображения нового факта
function showNewFact() {
    const factsList = document.getElementById('factsList');
    if (factsList) {
        const randomFact = getRandomElement(facts);
        const li = document.createElement('li');
        li.textContent = randomFact;
        factsList.appendChild(li);
        
        // Анимация
        li.style.opacity = '0';
        li.style.transform = 'translateX(20px)';
        setTimeout(() => {
            li.style.transition = 'all 0.5s ease';
            li.style.opacity = '1';
            li.style.transform = 'translateX(0)';
        }, 10);
        
        // Ограничиваем количество фактов до 5
        if (factsList.children.length > 5) {
            factsList.removeChild(factsList.firstChild);
        }
    }
}

// Функция для инициализации главной страницы
function initMainPage() {
    const startButton = document.getElementById('startButton');
    const newMemeButton = document.getElementById('newMeme');
    const newFactButton = document.getElementById('newFact');
    
    if (startButton) {
        startButton.addEventListener('click', function() {
            alert('ПОЕХАЛИ! 🚀 Добро пожаловать в мир веселья!');
            this.textContent = 'ЕЩЁ РАЗ!';
            this.classList.add('pulse');
        });
    }
    
    if (newMemeButton) {
        newMemeButton.addEventListener('click', updateRandomMeme);
    }
    
    if (newFactButton) {
        newFactButton.addEventListener('click', showNewFact);
    }
}

// Функция для инициализации страницы "О нас"
function initAboutPage() {
    const generateButton = document.getElementById('generateMeme');
    const topTextInput = document.getElementById('topTextInput');
    const bottomTextInput = document.getElementById('bottomTextInput');
    const topText = document.getElementById('topText');
    const bottomText = document.getElementById('bottomText');
    
    if (generateButton) {
        generateButton.addEventListener('click', function() {
            if (topTextInput && topText) {
                topText.textContent = topTextInput.value || 'ВЕРХНИЙ ТЕКСТ';
            }
            if (bottomTextInput && bottomText) {
                bottomText.textContent = bottomTextInput.value || 'НИЖНИЙ ТЕКСТ';
            }
            
            // Анимация
            const memePreview = document.querySelector('.meme-preview');
            memePreview.style.transform = 'scale(1.05)';
            setTimeout(() => {
                memePreview.style.transform = 'scale(1)';
            }, 200);
        });
    }
}

// Функция для инициализации страницы контактов
function initContactPage() {
    // Инициализация формы
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            
            if (name && email) {
                formMessage.textContent = `Спасибо, ${name}! Мы свяжемся с вами по адресу ${email} в ближайшее время! 📧`;
                formMessage.style.color = 'green';
                contactForm.reset();
            } else {
                formMessage.textContent = 'Пожалуйста, заполните все поля! 😕';
                formMessage.style.color = 'red';
            }
        });
    }
    
    // Инициализация кликера
    const clickerButton = document.getElementById('clickerButton');
    const clickerScore = document.getElementById('clickerScore');
    const clickerTimer = document.getElementById('clickerTimer');
    
    if (clickerButton) {
        let score = 0;
        let timeLeft = 10;
        let timer;
        let gameActive = false;
        
        clickerButton.addEventListener('click', function() {
            if (!gameActive) {
                // Начинаем игру
                gameActive = true;
                score = 0;
                timeLeft = 10;
                clickerScore.textContent = score;
                clickerTimer.textContent = timeLeft;
                
                // Запускаем таймер
                timer = setInterval(() => {
                    timeLeft--;
                    clickerTimer.textContent = timeLeft;
                    
                    if (timeLeft <= 0) {
                        clearInterval(timer);
                        gameActive = false;
                        this.textContent = 'ВРЕМЯ ВЫШЛО!';
                        setTimeout(() => {
                            this.textContent = 'ИГРАТЬ СНОВА!';
                        }, 2000);
                    }
                }, 1000);
            }
            
            if (gameActive) {
                score++;
                clickerScore.textContent = score;
                
                // Анимация
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 100);
            }
        });
    }
    
    // Инициализация котиков
    const newCatButton = document.getElementById('newCat');
    const catImage = document.getElementById('catImage');
    
    if (newCatButton && catImage) {
        newCatButton.addEventListener('click', function() {
            catImage.src = `https://cataas.com/cat?width=300&height=300&${new Date().getTime()}`;
            
            // Анимация
            catImage.style.opacity = '0';
            setTimeout(() => {
                catImage.style.transition = 'opacity 0.5s ease';
                catImage.style.opacity = '1';
            }, 10);
        });
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Определяем текущую страницу по URL
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
        case 'index.html':
        case '':
            initMainPage();
            break;
        case 'about.html':
            initAboutPage();
            break;
        case 'contact.html':
            initContactPage();
            break;
    }
    
    // Добавляем общие обработчики
    // Анимация при наведении на кнопки
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});
