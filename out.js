document.addEventListener('DOMContentLoaded', () => {
  const pawsEl = document.getElementById('paws');
  const noBtn = document.getElementById('noBtn');
  const yesBtn = document.getElementById('yesBtn');
  const hint = document.getElementById('hint');
  const result = document.getElementById('result');
  const question = document.getElementById('question');
  const subtitle = document.querySelector('.sub');

  let dodges = 0;

  const excuses = [
    'meow? wrong button',
    'try again 🙈',
    'nope, not that one',
    'getting warmer... to yes',
    'you sure about that?',
    'come on now, kitten',
    'my paw slipped, click yes'
  ];

  const heartEmojis = ['🐱', '💕', '🐾', '✨', '😻'];

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const createFloatingPaws = () => {
    for (let i = 0; i < 26; i += 1) {
      const paw = document.createElement('div');
      paw.className = 'paw';
      paw.textContent = '🐾';
      paw.style.left = `${Math.random() * 100}%`;
      paw.style.top = `${Math.random() * 100}%`;
      paw.style.animationDelay = `${Math.random() * 6}s`;
      paw.style.fontSize = `${14 + Math.random() * 14}px`;
      pawsEl.appendChild(paw);
    }
  };

  const updateHint = (message) => {
    hint.textContent = message;
  };

  const moveNoButton = () => {
    dodges += 1;
    const { width, height } = noBtn.getBoundingClientRect();
    const maxX = Math.max(16, window.innerWidth - width - 24);
    const maxY = Math.max(16, window.innerHeight - height - 24);

    noBtn.classList.add('fixed-position');
    noBtn.style.left = `${Math.random() * maxX}px`;
    noBtn.style.top = `${Math.random() * maxY}px`;

    updateHint(excuses[clamp(dodges - 1, 0, excuses.length - 1)]);

    yesBtn.style.transform = `scale(${Math.min(1 + dodges * 0.06, 1.5)})`;
    yesBtn.style.fontSize = `${Math.min(18 + dodges, 26)}px`;
  };

  const launchHearts = () => {
    for (let i = 0; i < 20; i += 1) {
      window.setTimeout(() => {
        const heart = document.createElement('div');
        heart.className = 'paw-float';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.fontSize = `${16 + Math.random() * 20}px`;
        heart.style.setProperty('--drift', `${Math.random() * 160 - 80}px`);
        heart.style.setProperty('--spin', `${Math.random() * 360 - 180}deg`);
        heart.style.animationDuration = `${3 + Math.random() * 2.5}s`;
        document.body.appendChild(heart);
        window.setTimeout(() => heart.remove(), 6000);
      }, i * 80);
    }
  };

  const handleYes = () => {
    document.querySelector('.buttons').style.display = 'none';
    updateHint('');
    question.textContent = 'She said yes 🎉';
    subtitle.textContent = 'now go pick a date and time';
    result.textContent = "purrfect. can't wait.";
    result.style.display = 'block';
    launchHearts();
  };

  noBtn.addEventListener('pointerenter', moveNoButton);
  noBtn.addEventListener('click', moveNoButton);
  yesBtn.addEventListener('click', handleYes);

  createFloatingPaws();
});
