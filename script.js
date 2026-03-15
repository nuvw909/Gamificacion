// 1. Datos de juego
let stats = { Fuerza: 0, Inteligencia: 0, Disciplina: 0, Salud: 0, Social: 0 };
let niveles = { Fuerza: 1, Inteligencia: 1, Disciplina: 1, Salud: 1, Social: 1 };

// 2. Función para actualizar la pantalla
function actualizarInterfaz() {
    for (let cat in stats) {
        // Actualizar barra visual
        const barra = document.getElementById(`bar-${cat}`);
        if (barra) barra.style.width = stats[cat] + "%";

        // Actualizar texto 0/100
        const num = document.getElementById(`num-${cat}`);
        if (num) num.innerText = `${stats[cat]}/100`;

        // Actualizar nivel
        const lvl = document.getElementById(`lvl-${cat}`);
        if (lvl) lvl.innerText = niveles[cat];
    }
}

// 3. Crear misiones
document.getElementById('add-quest').addEventListener('click', () => {
    const name = document.getElementById('task-name').value;
    const reward = document.getElementById('reward-name').value;
    const category = document.getElementById('task-category').value;

    if (!name) return;

    const li = document.createElement('li');
    li.className = 'quest-item';
    li.innerHTML = `
        <div>
            ${name.toUpperCase()}<br>
            <small>> ${reward.toUpperCase()}</small>
        </div>
        <button class="done-btn">CHECK</button>
    `;

    // Lógica al completar (Check)
    li.querySelector('.done-btn').addEventListener('click', () => {
        // Sumamos 25 puntos por misión
        stats[category] += 25;

        // ¿Sube de nivel?
        if (stats[category] >= 100) {
            niveles[category] += 1;
            stats[category] = 0; // Reinicia barra
            alert(`¡LEVEL UP EN ${category.toUpperCase()}!`);
        }

        actualizarInterfaz();
        li.remove();
    });

    document.getElementById('task-list').appendChild(li);
    document.getElementById('task-name').value = "";
    document.getElementById('reward-name').value = "";
});