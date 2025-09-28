const EMOJI_ICONS = ['🎉', '👍', '☕', '🎊', '💸'];
const ANIMATION_DURATION_MS = 1600;
const EMOJI_SIZE_PX = 40;

function startEmojiWave(parentEl, initialDelay = 0) {
    const activeEmojis = [];

    setTimeout(
        () => {
            const addInterval = setInterval(
                () => {
                    const emoji = createEmojiElement();
                    parentEl.appendChild(emoji);

                    setTimeout(() => {
                        activeEmojis.push(emoji);
                    }, ANIMATION_DURATION_MS);
                },
                Math.floor((ANIMATION_DURATION_MS + 100) / 3)
            );

            const cleanupInterval = setInterval(() => {
                activeEmojis.forEach((el) => el.remove());
                activeEmojis.length = 0;
            }, ANIMATION_DURATION_MS);

            parentEl.dataset.addInterval = addInterval;
            parentEl.dataset.cleanupInterval = cleanupInterval;
        },
        _.random(initialDelay + 400)
    );
}

function initializeEmojiParents() {
    const numberOfLanes = calculateEmojiLanes();
    const wrapper = document.querySelector('.emojiWrapper');

    _.range(numberOfLanes).forEach(() => {
        const parentEl = document.createElement('div');
        parentEl.classList.add('emojiParent');
        parentEl.style.setProperty('--size', `${EMOJI_SIZE_PX}px`);
        wrapper.appendChild(parentEl);
    });

    const parents = document.querySelectorAll('.emojiParent');
    parents.forEach((parent) => startEmojiWave(parent));
}

function createEmojiElement() {
    const el = document.createElement('div');
    el.setAttribute('aria-hidden', 'true');
    el.classList.add('emoji');
    el.style.setProperty('--duration', `${ANIMATION_DURATION_MS}ms`);
    el.style.setProperty('--size', `${EMOJI_SIZE_PX}px`);
    el.innerText = EMOJI_ICONS[_.random(0, EMOJI_ICONS.length - 1)];
    return el;
}

function calculateEmojiLanes() {
    const wrapper = document.querySelector('.emojiWrapper');
    const wrapperWidth = wrapper.getBoundingClientRect().width;
    return Math.floor(wrapperWidth / EMOJI_SIZE_PX / 2);
}

function cleanup() {
    const wrapper = document.querySelector('.emojiWrapper');
    wrapper.innerHTML = '';
}

document.addEventListener('DOMContentLoaded', () => {
    initializeEmojiParents();
});

window.addEventListener('resize', () => {
    cleanup();
    initializeEmojiParents();
});
