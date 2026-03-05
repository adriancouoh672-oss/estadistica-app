/**
 * main.js
 * Controlador de UI y flujo de la aplicación.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Selectores UI
    const manualInput = document.getElementById('manual-data');
    const btnProcess = document.getElementById('btn-process');
    const btnRandom = document.getElementById('btn-random');
    const tableBody = document.querySelector('#freq-table tbody');
    
    const combN = document.getElementById('comb-n');
    const combR = document.getElementById('comb-r');
    const combRes = document.getElementById('comb-res');

    // Navegación Responsive
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');

    burger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        burger.classList.toggle('toggle');
    });

    // EVENTOS PRINCIPALES
    btnProcess.addEventListener('click', () => {
        const raw = manualInput.value.trim();
        if (!raw) return alert('Por favor, ingresa datos.');
        
        // Parse y validación
        const data = raw.split(',')
                        .map(n => n.trim())
                        .filter(n => !isNaN(n) && n !== "")
                        .map(Number);
        
        if (data.length < 2) return alert('Se necesitan al menos 2 datos válidos.');
        
        updateApp(data);
    });

    btnRandom.addEventListener('click', () => {
        const randomData = Array.from({ length: 20 }, () => Math.floor(Math.random() * 100));
        manualInput.value = randomData.join(', ');
        updateApp(randomData);
    });

    // Combinatoria en tiempo real
    [combN, combR].forEach(el => {
        el.addEventListener('input', () => {
            const n = parseInt(combN.value);
            const r = parseInt(combR.value);
            if (!isNaN(n) && !isNaN(r)) {
                combRes.innerText = Engine.combinations(n, r);
            }
        });
    });

    /**
     * Actualiza todos los componentes de la app
     */
    function updateApp(data) {
        // 1. Estadísticas Descriptivas
        const stats = Engine.calculateStats(data);
        document.getElementById('stat-mean').innerText = stats.mean.toFixed(2);
        document.getElementById('stat-median').innerText = stats.median;
        document.getElementById('stat-mode').innerText = stats.mode;
        document.getElementById('stat-std').innerText = stats.stdDev.toFixed(2);

        // 2. Tabla de Frecuencias
        const tableData = Engine.generateFrequencyTable(data);
        renderTable(tableData);

        // 3. Gráficos
        Charts.clearCharts();
        Charts.renderHistogram(document.getElementById('chart-histogram'), tableData);
        Charts.renderOgive(document.getElementById('chart-ogive'), tableData);
        Charts.renderPareto(document.getElementById('chart-pareto'), tableData);
        Charts.renderPolygon(document.getElementById('chart-polygon'), tableData);
    }

    function renderTable(tableData) {
        tableBody.innerHTML = '';
        tableData.forEach(row => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${row.x}</td>
                <td>${row.fi}</td>
                <td>${row.fr}%</td>
                <td>${row.Fi}</td>
                <td>${row.Fr}%</td>
            `;
            tableBody.appendChild(tr);
        });
    }

    // Inicializar con algunos datos de ejemplo si se desea
    btnRandom.click();
});
