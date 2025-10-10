// Ждем загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // Получаем элементы
    const toggleSkillsBtn = document.getElementById('toggleSkills');
    const skillsList = document.getElementById('skillsList');
    const toggleBooksBtn = document.getElementById('toggleBooks');
    const booksList = document.getElementById('booksList');
    
    // Функция для переключения видимости элемента
    function toggleElement(element, button) {
        if (element.classList.contains('hidden')) {
            element.classList.remove('hidden');
            button.textContent = button.textContent.replace('Показать', 'Скрыть');
        } else {
            element.classList.add('hidden');
            button.textContent = button.textContent.replace('Скрыть', 'Показать');
        }
    }
    
    // Обработчик для кнопки навыков
    toggleSkillsBtn.addEventListener('click', function() {
        toggleElement(skillsList, toggleSkillsBtn);
    });
    
    // Обработчик для кнопки книг
    toggleBooksBtn.addEventListener('click', function() {
        toggleElement(booksList, toggleBooksBtn);
    });
    
    // Дополнительная интерактивность - анимация при наведении на элементы списка
    const listItems = document.querySelectorAll('li');
    listItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
    
    // Функция для добавления случайного факта о себе
    function addRandomFact() {
        const facts = [
            "Сертифицированный разработчик JavaScript на профессиональном уровне!",
            "Призер Межрегиональной олимпиады по информатике среди студентов вузов Челябинска.",
            "Специализируюсь на Fullstack-разработке с использованием современных технологий.",
            "Имею глубокие знания в работе с базами данных SQL Server и MongoDB.",
            "Создаю проекты, сочетающие PostgreSQL для статических данных и MongoDB для документов.",
            "Сертификат JavaScript получен после 53 часов интенсивного обучения на W3Schools."
        ];
        
        const randomFact = facts[Math.floor(Math.random() * facts.length)];
        
        // Создаем элемент для случайного факта
        const factElement = document.createElement('div');
        factElement.className = 'random-fact';
        factElement.innerHTML = `
            <h3>Интересный факт:</h3>
            <p>${randomFact}</p>
        `;
        
        // Добавляем стили
        factElement.style.cssText = `
            background: linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%);
            color: #222;
            padding: 20px;
            border-radius: 10px;
            margin: 20px 0;
            text-align: center;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        `;
        
        // Белый текст для p, чтобы выделялся на фоне
        factElement.querySelector('p').style.color = 'white';
        factElement.querySelector('p').style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        factElement.querySelector('p').style.padding = '10px';
        factElement.querySelector('p').style.borderRadius = '8px';
        factElement.querySelector('p').style.display = 'inline-block';
        
        // Вставляем после секции about
        const aboutSection = document.querySelector('.about');
        aboutSection.insertAdjacentElement('afterend', factElement);
        
        // Удаляем факт через 5 секунд
        setTimeout(() => {
            factElement.remove();
        }, 5000);
    }
    
    // Добавляем кнопку для показа случайного факта
    const aboutSection = document.querySelector('.about');
    const factButton = document.createElement('button');
    factButton.textContent = 'Показать интересный факт';
    factButton.className = 'toggle-btn';
    factButton.style.marginTop = '15px';
    
    factButton.addEventListener('click', addRandomFact);
    aboutSection.appendChild(factButton);
    
    
    // Анимация появления элементов при прокрутке
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Применяем анимацию к секциям
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    console.log('Страница "О себе" загружена успешно!');
});
