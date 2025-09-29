const EMOJI_ICONS = ['🎉', '👍', '☕', '🎊', '💸'];

const wrapper = document.querySelector('.emojiWrapper');

window.setInterval(() => {
    const animationDuration = _.random(1000,2000);
    const emoji = document.createElement('div');
    emoji.classList.add('emoji');
    emoji.innerText = EMOJI_ICONS[_.random(4)];
    emoji.style.setProperty(
        '--animation-duration',
        animationDuration + 'ms'
    );
    emoji.style.left = _.random(100) + '%';

    wrapper.appendChild(emoji);

    setTimeout(() => emoji.remove(), animationDuration);
}, 50);
