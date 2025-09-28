const btn = document.querySelector('.particleButton');
const stars = [];

btn.addEventListener('click', () => {
    range(0, 10).forEach(() => {
        const star = document.createElement('span');
        star.classList.add('star');
        star.style.top = random(100) + '%';
        star.style.left = random(100) + '%';
        star.innerHTML = '⭐';
        stars.push(star);
    });
    stars.forEach((star) => document.body.appendChild(star));
});
