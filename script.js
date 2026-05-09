// Wedding Invitation Logic

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Reveal on Scroll
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) e.target.classList.add('active');
        });
    }, { threshold: 0.15 });

    reveals.forEach(r => observer.observe(r));

    // 2. Parallax Hero
    const heroImg = document.getElementById('hero-img');
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        heroImg.style.transform = `scale(1.05) translateY(${y * 0.4}px)`;
    });

    // 3. Music Player
    const toggle = document.getElementById('play-toggle');
    const player = document.getElementById('player');
    const iconPlay = document.getElementById('icon-play');
    const iconPause = document.getElementById('icon-pause');
    let playing = false;

    toggle.addEventListener('click', () => {
        if (playing) {
            player.pause();
            iconPlay.style.display = 'block';
            iconPause.style.display = 'none';
        } else {
            player.play().catch(() => alert("Музыка заблокирована браузером. Нажмите Play еще раз."));
            iconPlay.style.display = 'none';
            iconPause.style.display = 'block';
        }
        playing = !playing;
    });

    // 4. Drink Tags
    const tags = document.querySelectorAll('.tag');
    const drinksInput = document.getElementById('drinks-input');
    let selected = [];

    tags.forEach(t => {
        t.addEventListener('click', () => {
            const val = t.dataset.val;
            if (selected.includes(val)) {
                selected = selected.filter(v => v !== val);
                t.classList.remove('active');
            } else {
                selected.push(val);
                t.classList.add('active');
            }
            drinksInput.value = selected.join(', ');
        });
    });

    // 5. Countdown
    const target = new Date('2026-06-06T15:00:00').getTime();
    
    const count = () => {
        const now = new Date().getTime();
        const gap = target - now;
        
        if (gap < 0) return;

        const d = Math.floor(gap / (1000 * 60 * 60 * 24));
        const h = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));

        document.getElementById('d').innerText = d.toString().padStart(2, '0');
        document.getElementById('h').innerText = h.toString().padStart(2, '0');
        document.getElementById('m').innerText = m.toString().padStart(2, '0');
    };

    setInterval(count, 1000);
    count();

    // 6. Form Submit (AJAX for Formspree)
    const form = document.getElementById('rsvp-form');
    const formStatus = document.getElementById('form-status');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const btn = form.querySelector('button');
        
        btn.disabled = true;
        btn.innerText = 'Отправка...';

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                form.style.display = 'none';
                formStatus.style.display = 'block';
            } else {
                alert('Ой! Произошла ошибка. Пожалуйста, проверьте поля и попробуйте еще раз.');
                btn.disabled = false;
                btn.innerText = 'Отправить ответ';
            }
        } catch (error) {
            alert('Ошибка сети. Проверьте интернет-соединение.');
            btn.disabled = false;
            btn.innerText = 'Отправить ответ';
        }
    });
});
