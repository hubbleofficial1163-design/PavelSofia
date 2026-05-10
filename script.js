document.addEventListener('DOMContentLoaded', function() {
    // Плавная прокрутка при клике на индикатор
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const invitationMessage = document.querySelector('.invitation-message');
            if (invitationMessage) {
                invitationMessage.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    // Обработка формы RSVP
    const rsvpForm = document.getElementById('rsvpForm');
    const formMessage = document.getElementById('formMessage');
    
    if (rsvpForm) {
        rsvpForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            
            formMessage.textContent = `Благодарим вас, ${name}! Ваш ответ принят. Мы свяжемся с вами для уточнения деталей.`;
            formMessage.style.display = 'block';
            formMessage.style.backgroundColor = 'rgba(180, 189, 170, 0.3)';
            formMessage.style.color = '#4a5345';
            formMessage.style.border = '1px solid rgba(162, 172, 148, 0.5)';
            
            rsvpForm.reset();
            
            formMessage.scrollIntoView({ 
                behavior: 'smooth',
                block: 'center'
            });
            
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 6000);
        });
    }
    
    // === УПРАВЛЕНИЕ МУЗЫКОЙ ===
    const music = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');
    const musicText = document.querySelector('.music-text');
    
    if (music && musicToggle) {
        let isPlaying = false;
        
        musicToggle.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (isPlaying) {
                music.pause();
                musicText.textContent = 'Включить музыку';
                musicToggle.style.background = 'rgba(255, 255, 255, 0.95)';
                isPlaying = false;
            } else {
                music.play();
                musicText.textContent = 'Выключить музыку';
                musicToggle.style.background = 'rgba(255, 255, 255, 0.98)';
                isPlaying = true;
            }
        });
    }
});