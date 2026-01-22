function createChristmasLights() {
    const colors = ['#ff0000', '#00ff00', '#ffff00', '#ff00ff', '#00ffff'];
    const header = document.querySelector('header');
    
    if (header) {
        for (let i = 0; i < 20; i++) {
            const light = document.createElement('div');
            light.style.position = 'absolute';
            light.style.top = '5px';
            light.style.left = `${(i * 5)}%`;
            light.style.width = '10px';
            light.style.height = '10px';
            light.style.backgroundColor = colors[i % colors.length];
            light.style.borderRadius = '50%';
            light.style.boxShadow = '0 0 10px currentColor';
            light.style.animation = `lightBlink ${1 + Math.random()}s infinite alternate`;
            header.appendChild(light);
        }
        
        // Добавляем анимацию в стили
        const style = document.createElement('style');
        style.textContent = `
            @keyframes lightBlink {
                0%, 100% { opacity: 0.3; }
                50% { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
}

// 2. Падающие подарки
function createFallingGifts() {
    const gifts = ['🎁', '🎄', '🎅', '✨', '🔔', '⛄'];
    
    setInterval(() => {
        if (Math.random() > 0.7) {
            const gift = document.createElement('div');
            gift.textContent = gifts[Math.floor(Math.random() * gifts.length)];
            gift.style.position = 'fixed';
            gift.style.top = '-50px';
            gift.style.left = `${Math.random() * 100}vw`;
            gift.style.fontSize = `${20 + Math.random() * 20}px`;
            gift.style.zIndex = '9998';
            gift.style.pointerEvents = 'none';
            gift.style.animation = `giftFall ${3 + Math.random() * 2}s linear forwards`;
            
            document.body.appendChild(gift);
            
            setTimeout(() => gift.remove(), 5000);
        }
    }, 1000);
    
    // Добавляем анимацию
    const style = document.createElement('style');
    style.textContent = `
        @keyframes giftFall {
            to {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// 3. Новогодние сообщения
function showChristmasMessages() {
    const messages = [
        "🎄 С Новым Годом! 🎅",
        "📖 Хорошего чтения! ✨",
        "🎁 Книги - лучший подарок!",
        "🔔 Приятного времяпровождения!",
        "⛄ Уютного чтения у камина!"
    ];
    
    setInterval(() => {
        if (Math.random() > 0.8) {
            const message = messages[Math.floor(Math.random() * messages.length)];
            const toast = document.createElement('div');
            toast.textContent = message;
            toast.style.position = 'fixed';
            toast.style.bottom = '20px';
            toast.style.right = '20px';
            toast.style.background = 'linear-gradient(135deg, #c62828, #2e7d32)';
            toast.style.color = 'white';
            toast.style.padding = '15px 20px';
            toast.style.borderRadius = '10px';
            toast.style.boxShadow = '0 5px 15px rgba(0,0,0,0.3)';
            toast.style.zIndex = '10000';
            toast.style.animation = 'toastShow 3s forwards';
            
            document.body.appendChild(toast);
            
            setTimeout(() => toast.remove(), 3000);
        }
    }, 10000);
    
    // Анимация для тостов
    const style = document.createElement('style');
    style.textContent = `
        @keyframes toastShow {
            0% { opacity: 0; transform: translateX(100px); }
            20% { opacity: 1; transform: translateX(0); }
            80% { opacity: 1; transform: translateX(0); }
            100% { opacity: 0; transform: translateX(100px); }
        }
    `;
    document.head.appendChild(style);
}

// 4. Новогодние звуки (опционально)
function playChristmasSounds() {
    // Можно добавить тихие новогодние звуки при взаимодействии
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') {
            // Воспроизведение звука колокольчика
            try {
                const audio = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEAQB8AAEAfAAABAAgAZGF0YQ');
                audio.volume = 0.1;
                audio.play().catch(() => {});
            } catch (e) {}
        }
    });
}

// 5. Смена фоновых изображений
function changeBackgroundImages() {
    const backgrounds = [
        'linear-gradient(135deg, #1a237e 0%, #0d47a1 50%, #004d40 100%)',
        'linear-gradient(135deg, #311b92 0%, #4a148c 50%, #880e4f 100%)',
        'linear-gradient(135deg, #006064 0%, #004d40 50%, #1b5e20 100%)',
        'linear-gradient(135deg, #b71c1c 0%, #c62828 50%, #d32f2f 100%)'
    ];
    
    let current = 0;
    setInterval(() => {
        document.body.style.background = backgrounds[current];
        current = (current + 1) % backgrounds.length;
    }, 30000); // Меняем каждые 30 секунд
}

// 6. Инициализация графика прогресса
function initProgressChart() {
    // Получаем данные из data-атрибутов
    const statsElement = document.getElementById('stats-data');
    
    if (!statsElement) {
        console.error('Элемент статистики не найден');
        return;
    }
    
    const totalBooks = parseInt(statsElement.dataset.total) || 0;
    const readBooks = parseInt(statsElement.dataset.read) || 0;
    const readingBooks = parseInt(statsElement.dataset.reading) || 0;
    const plannedBooks = parseInt(statsElement.dataset.planned) || 0;
    
    console.log('Статистика из data-атрибутов:', {totalBooks, readBooks, readingBooks, plannedBooks});
    
    // Функция для безопасного вычисления процента
    function calculatePercentage(value) {
        if (totalBooks === 0 || isNaN(value)) return 0;
        return Math.round((value / totalBooks) * 100);
    }
    
    // Устанавливаем ширину баров с анимацией
    setTimeout(() => {
        const readBar = document.getElementById('chart-read');
        const readingBar = document.getElementById('chart-reading');
        const plannedBar = document.getElementById('chart-planned');
        
        if (readBar) {
            const readPercent = calculatePercentage(readBooks);
            readBar.style.width = readPercent + '%';
            readBar.innerHTML = `<span class="bar-label">Прочитано</span><span class="bar-percentage">${readPercent}%</span>`;
        }
        
        if (readingBar) {
            const readingPercent = calculatePercentage(readingBooks);
            readingBar.style.width = readingPercent + '%';
            readingBar.innerHTML = `<span class="bar-label">Читаю сейчас</span><span class="bar-percentage">${readingPercent}%</span>`;
        }
        
        if (plannedBar) {
            const plannedPercent = calculatePercentage(plannedBooks);
            plannedBar.style.width = plannedPercent + '%';
            plannedBar.innerHTML = `<span class="bar-label">Запланировано</span><span class="bar-percentage">${plannedPercent}%</span>`;
        }
    }, 500);
}

// 7. Инициализация статистики профиля
function animateStats() {
    // Анимация карточек статистики
    const statCards = document.querySelectorAll('.stat-card-christmas');
    statCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// 8. Эффекты для карточек книг
function initBookCardEffects() {
    const bookCards = document.querySelectorAll('.book-card-christmas');
    
    bookCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Добавляем эффект снежинок
            for (let i = 0; i < 3; i++) {
                setTimeout(() => createBookSnowflake(this), i * 100);
            }
        });
    });
    
    // Стили для снежинок книг
    const style = document.createElement('style');
    style.textContent = `
        @keyframes bookSnowflakeFall {
            0% { 
                transform: translateY(-20px) rotate(0deg); 
                opacity: 0; 
            }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { 
                transform: translateY(50px) rotate(180deg); 
                opacity: 0; 
            }
        }
        
        .bar-percentage {
            margin-left: auto;
            font-size: 0.9em;
            opacity: 0.9;
        }
    `;
    document.head.appendChild(style);
}

function createBookSnowflake(card) {
    const snowflake = document.createElement('div');
    snowflake.className = 'book-snowflake';
    snowflake.innerHTML = '❄';
    snowflake.style.position = 'absolute';
    snowflake.style.left = Math.random() * 100 + '%';
    snowflake.style.top = Math.random() * 100 + '%';
    snowflake.style.fontSize = Math.random() * 15 + 10 + 'px';
    snowflake.style.opacity = Math.random() * 0.5 + 0.3;
    snowflake.style.animation = 'bookSnowflakeFall 2s linear forwards';
    snowflake.style.pointerEvents = 'none';
    snowflake.style.zIndex = '10';
    
    card.appendChild(snowflake);
    
    setTimeout(() => {
        if (snowflake.parentNode) {
            snowflake.remove();
        }
    }, 2000);
}

// 9. Функция для установки целей чтения
function setReadingGoals() {
    const readingGoal = document.getElementById('reading_goal')?.value;
    const readingTime = document.getElementById('reading_time')?.value;
    
    if (readingGoal && readingTime) {
        // Создаем праздничный эффект
        createConfettiEffect();
        
        // Показываем сообщение
        alert(`🎯 Цели установлены!\n\n📚 Книг в год: ${readingGoal}\n⏰ Чтения в день: ${readingTime} минут\n\n🎄 Удачи в достижении целей!`);
        
        // Логируем в консоль
        console.log(`🎯 Новогодние цели установлены: ${readingGoal} книг, ${readingTime} минут в день`);
        
        // Сохраняем цели в localStorage
        localStorage.setItem('christmas_reading_goal', readingGoal);
        localStorage.setItem('christmas_reading_time', readingTime);
    } else {
        alert('🎅 Пожалуйста, заполните все поля для установки целей!');
    }
}

function createConfettiEffect() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-effect';
            confetti.innerHTML = '✨';
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-50px';
            confetti.style.fontSize = Math.random() * 20 + 15 + 'px';
            confetti.style.zIndex = '10000';
            confetti.style.animation = `confettiFall ${Math.random() * 2 + 1}s forwards`;
            confetti.style.pointerEvents = 'none';
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.remove();
                }
            }, 3000);
        }, i * 100);
    }
    
    // Добавляем стили для конфетти
    if (!document.querySelector('style[data-confetti]')) {
        const style = document.createElement('style');
        style.setAttribute('data-confetti', 'true');
        style.textContent = `
            @keyframes confettiFall {
                0% { 
                    transform: translateY(0) rotate(0deg); 
                    opacity: 1; 
                }
                100% { 
                    transform: translateY(100vh) rotate(720deg); 
                    opacity: 0; 
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// 10. Загрузка сохраненных целей
function loadSavedGoals() {
    const savedGoal = localStorage.getItem('christmas_reading_goal');
    const savedTime = localStorage.getItem('christmas_reading_time');
    
    if (savedGoal && document.getElementById('reading_goal')) {
        document.getElementById('reading_goal').value = savedGoal;
    }
    
    if (savedTime && document.getElementById('reading_time')) {
        document.getElementById('reading_time').value = savedTime;
    }
}

// 11. Новогоднее приветствие
function showChristmasGreeting() {
    const username = document.querySelector('.username-christmas')?.textContent || 'читатель';
    const totalBooks = document.getElementById('stats-data')?.dataset.total || '0';
    const readBooks = document.getElementById('stats-data')?.dataset.read || '0';
    
    // Новогоднее сообщение в консоли
    console.log('%c🎄 С Новым Годом, ' + username + '! 🎅', 'font-size: 18px; color: #c62828; font-weight: bold;');
    console.log('%cВаши новогодние достижения: 📚 ' + totalBooks + ' книг | ✅ ' + readBooks + ' прочитано', 'font-size: 14px; color: #2e7d32;');
    
    // Показываем баннер достижений
    if (parseInt(readBooks) >= 5) {
        createAchievementBanner('🏆 Читатель года!', 'Вы прочитали ' + readBooks + ' книг в этом году!');
    }
}

function createAchievementBanner(title, message) {
    const existingBanner = document.querySelector('.achievement-banner');
    if (existingBanner) return;
    
    const banner = document.createElement('div');
    banner.className = 'achievement-banner';
    banner.innerHTML = `
        <div class="banner-content">
            <div class="banner-icon">🏆</div>
            <div class="banner-text">
                <h4>${title}</h4>
                <p>${message}</p>
            </div>
            <button class="close-banner">×</button>
        </div>
    `;
    
    banner.style.position = 'fixed';
    banner.style.top = '20px';
    banner.style.right = '20px';
    banner.style.background = 'linear-gradient(135deg, #c62828, #2e7d32)';
    banner.style.color = 'white';
    banner.style.padding = '1rem';
    banner.style.borderRadius = '15px';
    banner.style.border = '3px solid #ffd700';
    banner.style.boxShadow = '0 5px 20px rgba(0,0,0,0.3)';
    banner.style.zIndex = '10000';
    banner.style.animation = 'achievementAppear 0.5s ease-out';
    
    document.body.appendChild(banner);
    
    // Кнопка закрытия
    banner.querySelector('.close-banner').addEventListener('click', function() {
        banner.style.animation = 'achievementDisappear 0.5s ease-out forwards';
        setTimeout(() => banner.remove(), 500);
    });
    
    // Автоматическое закрытие через 5 секунд
    setTimeout(() => {
        if (banner.parentNode) {
            banner.style.animation = 'achievementDisappear 0.5s ease-out forwards';
            setTimeout(() => banner.remove(), 500);
        }
    }, 5000);
    
    // Добавляем стили анимации
    if (!document.querySelector('style[data-achievement]')) {
        const style = document.createElement('style');
        style.setAttribute('data-achievement', 'true');
        style.textContent = `
            @keyframes achievementAppear {
                from { 
                    transform: translateX(100%) rotate(10deg); 
                    opacity: 0; 
                }
                to { 
                    transform: translateX(0) rotate(0deg); 
                    opacity: 1; 
                }
            }
            
            @keyframes achievementDisappear {
                from { 
                    transform: translateX(0) rotate(0deg); 
                    opacity: 1; 
                }
                to { 
                    transform: translateX(100%) rotate(10deg); 
                    opacity: 0; 
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// 12. Советы по чтению
let timeOnProfile = 0;
setInterval(() => {
    timeOnProfile += 1;
    
    // Показываем советы каждые 30 секунд
    if (timeOnProfile % 30 === 0) {
        showRandomTip();
    }
}, 1000);

function showRandomTip() {
    const tips = [
        "🎅 Совет: Составьте список книг для чтения в новом году!",
        "📚 Идея: Попробуйте новый жанр книг в следующем году!",
        "✨ Напоминание: Делитесь впечатлениями о книгах с друзьями!",
        "🎄 Совет: Читайте по 20 минут перед сном для лучшего отдыха!"
    ];
    
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    console.log('%c' + randomTip, 'font-size: 14px; color: #ffd700; font-weight: bold;');
}

// 13. Анимация снежинок (для inline-скрипта)
function initSnowflakes() {
    // Добавляем стили для снежинок книг
    const style = document.createElement('style');
    style.textContent = `
        @keyframes bookSnowflakeFall {
            0% { 
                transform: translateY(-20px) rotate(0deg); 
                opacity: 0; 
            }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { 
                transform: translateY(50px) rotate(180deg); 
                opacity: 0; 
            }
        }
        
        .bar-percentage {
            margin-left: auto;
            font-size: 0.9em;
            opacity: 0.9;
        }
    `;
    document.head.appendChild(style);
}

// 14. Новогодние звуки (для inline-скрипта)
function initChristmasSounds() {
    // Добавляем звуковые эффекты при клике
    document.querySelectorAll('.btn-book-action, .btn-christmas-explore, .btn-set-goals').forEach(btn => {
        btn.addEventListener('click', function() {
            console.log('🔔 Новогодний звук!');
        });
    });
}

// 15. Инициализация снежинок в профиле
function initProfileSnowflakes() {
    const snowflakesContainer = document.querySelector('.profile-snowflakes');
    if (snowflakesContainer) {
        const snowflakesCount = 20;
        
        // Удаляем существующие снежинки
        snowflakesContainer.innerHTML = '';
        
        // Создаем новые снежинки
        for (let i = 0; i < snowflakesCount; i++) {
            const snowflake = document.createElement('div');
            snowflake.className = 'snowflake';
            snowflake.innerHTML = '❄';
            snowflake.style.left = Math.random() * 100 + '%';
            snowflake.style.animationDelay = Math.random() * 10 + 's';
            snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';
            snowflake.style.opacity = Math.random() * 0.5 + 0.2;
            snowflakesContainer.appendChild(snowflake);
        }
    }
}

// Главная функция инициализации
document.addEventListener('DOMContentLoaded', function() {
    // Основные новогодние эффекты
    createChristmasLights();
    createFallingGifts();
    showChristmasMessages();
    playChristmasSounds();
    changeBackgroundImages();
    
    // Эффекты для профиля (если есть элементы профиля)
    if (document.getElementById('stats-data')) {
        initProgressChart();
        animateStats();
        initBookCardEffects();
        showChristmasGreeting();
        loadSavedGoals();
        initProfileSnowflakes();
    }
    
    // Добавляем новогодний курсор
    document.body.style.cursor = "url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMiAzMiI+PHBhdGggZmlsbD0iI2ZmZCIgZD0iTTE2IDMgQzE2IDMgOCAyIDggMTIgQzggMTkgMTAgMjQgMTYgMjQgQzIyIDI0IDI0IDE5IDI0IDEyIEMyNCAyIDE2IDMgMTYgMyBaIi8+PHBhdGggZmlsbD0iI2YwMCIgZD0iTTE2IDUgQzE2IDUgMTAgNCAxMCAxMiBDMTAgMTggMTIgMjIgMTYgMjIgQzIwIDIyIDIyIDE4IDIyIDEyIEMyMiA0IDE2IDUgMTYgNSBaIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE2IDcgQzE2IDcgMTIgNiAxMiAxMiBDMTIgMTYgMTMgMTkgMTYgMTkgQzE5IDE5IDIwIDE2IDIwIDEyIEMyMCA2IDE2IDcgMTYgNyBaIi8+PC9zdmc+'), auto";
    
    // Добавляем обработчик для кнопки установки целей
    const setGoalsBtn = document.querySelector('.btn-set-goals');
    if (setGoalsBtn) {
        setGoalsBtn.addEventListener('click', setReadingGoals);
    }
});

// Экспортируем функции для использования в других файлах
window.christmasEffects = {
    createChristmasLights,
    createFallingGifts,
    showChristmasMessages,
    playChristmasSounds,
    changeBackgroundImages,
    initProgressChart,
    animateStats,
    initBookCardEffects,
    setReadingGoals,
    showChristmasGreeting,
    loadSavedGoals,
    initSnowflakes,
    initChristmasSounds,
    initProfileSnowflakes
};

function supportsBackgroundClip() {
    const element = document.createElement('div');
    return 'backgroundClip' in element.style || 
           'WebkitBackgroundClip' in element.style || 
           'MozBackgroundClip' in element.style;
}