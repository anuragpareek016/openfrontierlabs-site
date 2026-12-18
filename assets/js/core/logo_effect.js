document.addEventListener('DOMContentLoaded', () => {
    const logo = document.querySelector('.logo');
    const welcomeCard = document.getElementById('welcome-card');
    const welcomeTextElement = document.querySelector('.welcome-text');

    const messages = [
        "OpenFrontier Labs",
        "Zero Agency Bloat",
        "400x PDF Pipelines",
        "<30ms Vector Lookup",
        "Postgres RLS Ready",
        "US / UK / EU Overlap",
        "Let's Ship Cleanly!"
    ];

    let typingInterval;

    if (logo && welcomeCard && welcomeTextElement) {
        logo.addEventListener('mouseenter', () => {
            welcomeCard.classList.add('visible');
            clearInterval(typingInterval);
            welcomeTextElement.textContent = '';

            const messageText = messages[Math.floor(Math.random() * messages.length)];
            const characters = Array.from(messageText);
            let charIndex = 0;

            const cursor = document.createElement('span');
            cursor.className = 'welcome-cursor';
            welcomeTextElement.appendChild(cursor);

            typingInterval = setInterval(() => {
                if (charIndex < characters.length) {
                    cursor.before(characters[charIndex]);
                    charIndex++;
                } else {
                    clearInterval(typingInterval);
                }
            }, 1100 / characters.length);
        });

        logo.addEventListener('mouseleave', () => {
            clearInterval(typingInterval);
            welcomeCard.classList.remove('visible');
            welcomeTextElement.textContent = '';
        });
    }
});
