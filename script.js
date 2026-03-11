document.getElementById('btnFlower').addEventListener('click', function() {
    // 1. Música
    const musica = document.getElementById('musicaGirasol');
    if (musica) { musica.play().catch(e => console.log("Audio bloqueado")); }

    // 2. Iniciar lluvia de pétalos pequeños
    startFallingPetals();
    
    // 3. Ocultar botón
    this.style.opacity = '0';
    setTimeout(() => this.style.display = 'none', 500);

    const stem = document.getElementById('stem');
    const center = document.getElementById('center');
    const leaves = document.querySelectorAll('.leaf');
    const text = document.querySelector('.text-container');

    // SECUENCIA DE ARMADO
    // Tallo
    stem.style.height = '310px'; 
    setTimeout(() => {
        leaves.forEach(l => l.classList.add('leaf-show'));
    }, 1000);

    // Pétalos Amarillos
    setTimeout(() => {
        createPetals('petals-container-yellow', 22, 'yellow', 0.1);
    }, 1500);

    // Pétalos Naranjas
    const orangeStart = 1500 + (22 * 100 + 800);
    setTimeout(() => {
        createPetals('petals-container-orange', 16, 'orange', 0.15);
    }, orangeStart);

    // Centro y Texto
    const finalDelay = orangeStart + (16 * 150 + 1000);
    setTimeout(() => {
        center.style.opacity = '1';
        center.style.transform = 'translate(-50%, -50%) scale(1)';
        
        setTimeout(() => {
            text.style.opacity = '1';
        }, 1000);
    }, finalDelay);
});

function createPetals(containerId, count, colorClass, step) {
    const container = document.getElementById(containerId);
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = `petal ${colorClass}`;
        const angle = (360 / count) * i;
        p.style.setProperty('--angle', `${angle}deg`);
        p.style.animationDelay = `${i * step}s`;
        container.appendChild(p);
        setTimeout(() => p.classList.add('animate-petal'), 50);
    }
}

function startFallingPetals() {
    const container = document.getElementById('falling-petals-container');
    setInterval(() => {
        const p = document.createElement('div');
        p.className = 'ambient-petal';
        const size = Math.random() * 12 + 6 + 'px';
        p.style.width = size; p.style.height = size;
        p.style.left = Math.random() * 100 + 'vw';
        const duration = Math.random() * 3 + 4;
        p.style.animationDuration = duration + 's';
        container.appendChild(p);
        setTimeout(() => p.remove(), duration * 1000);
    }, 400);
}
