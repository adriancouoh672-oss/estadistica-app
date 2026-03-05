/**
 * charts.js
 * Configuración de Chart.js con estética minimalista.
 */

const Charts = {
    instances: {},

    clearCharts() {
        Object.values(this.instances).forEach(chart => chart.destroy());
        this.instances = {};
    },

    renderHistogram(ctx, tableData) {
        const labels = tableData.map(d => d.x);
        const data = tableData.map(d => d.fi);

        this.instances.histogram = new Chart(ctx, {
            type: 'bar',
            data: {
                labels,
                datasets: [{
                    label: 'Frecuencia Absoluta (fi)',
                    data,
                    backgroundColor: 'rgba(0, 71, 171, 0.7)', // Cobalto con transparencia
                    borderColor: '#0047ab',
                    borderWidth: 1,
                    barPercentage: 1, // Histograma real sin espacios
                    categoryPercentage: 1
                }]
            },
            options: this.commonOptions()
        });
    },

    renderOgive(ctx, tableData) {
        const labels = tableData.map(d => d.x);
        const data = tableData.map(d => d.Fi);

        this.instances.ogive = new Chart(ctx, {
            type: 'line',
            data: {
                labels,
                datasets: [{
                    label: 'Frecuencia Acumulada (Fi)',
                    data,
                    borderColor: '#2c3e50',
                    backgroundColor: 'rgba(44, 62, 80, 0.1)',
                    fill: true,
                    tension: 0.1
                }]
            },
            options: this.commonOptions()
        });
    },

    renderPareto(ctx, tableData) {
        // Ordenar datos para Pareto (descendente por fi)
        const sorted = [...tableData].sort((a, b) => b.fi - a.fi);
        const labels = sorted.map(d => d.x);
        const fiData = sorted.map(d => d.fi);
        
        // Calcular porcentaje acumulado
        const total = fiData.reduce((a, b) => a + b, 0);
        let currentFi = 0;
        const cumPercent = fiData.map(fi => {
            currentFi += fi;
            return ((currentFi / total) * 100).toFixed(2);
        });

        this.instances.pareto = new Chart(ctx, {
            data: {
                labels,
                datasets: [
                    {
                        type: 'bar',
                        label: 'Frecuencia',
                        data: fiData,
                        backgroundColor: '#0047ab'
                    },
                    {
                        type: 'line',
                        label: '% Acumulado',
                        data: cumPercent,
                        borderColor: '#e67e22',
                        yAxisID: 'y1',
                        tension: 0.3
                    }
                ]
            },
            options: {
                responsive: true,
                scales: {
                    y: { beginAtZero: true, title: { display: true, text: 'fi' } },
                    y1: { 
                        position: 'right', 
                        beginAtZero: true, 
                        max: 100,
                        title: { display: true, text: '%' },
                        grid: { drawOnChartArea: false }
                    }
                }
            }
        });
    },

    renderPolygon(ctx, tableData) {
        const labels = tableData.map(d => d.x);
        const data = tableData.map(d => d.fi);

        this.instances.polygon = new Chart(ctx, {
            type: 'line',
            data: {
                labels,
                datasets: [{
                    label: 'Polígono de Frecuencias',
                    data,
                    borderColor: '#3498db',
                    pointBackgroundColor: '#fff',
                    pointBorderWidth: 2,
                    fill: false,
                    tension: 0
                }]
            },
            options: this.commonOptions()
        });
    },

    commonOptions() {
        return {
            responsive: true,
            plugins: {
                legend: { position: 'bottom', labels: { font: { family: 'Montserrat' } } }
            },
            scales: {
                x: { grid: { display: false } },
                y: { beginAtZero: true }
            }
        };
    }
};
