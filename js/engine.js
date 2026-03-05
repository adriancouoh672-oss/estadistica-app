/**
 * engine.js
 * Lógica matemática para estadística y probabilidad.
 */

const Engine = {
    // ESTADÍSTICA DESCRIPTIVA
    calculateStats(data) {
        if (data.length === 0) return null;
        
        const sorted = [...data].sort((a, b) => a - b);
        const sum = data.reduce((a, b) => a + b, 0);
        const mean = sum / data.length;
        
        // Mediana
        const mid = Math.floor(sorted.length / 2);
        const median = sorted.length % 2 !== 0 
            ? sorted[mid] 
            : (sorted[mid - 1] + sorted[mid]) / 2;
            
        // Moda
        const counts = {};
        data.forEach(n => counts[n] = (counts[n] || 0) + 1);
        let maxCount = 0;
        let modes = [];
        for (let n in counts) {
            if (counts[n] > maxCount) {
                maxCount = counts[n];
                modes = [Number(n)];
            } else if (counts[n] === maxCount) {
                modes.push(Number(n));
            }
        }
        const mode = modes.length === data.length ? "No hay moda" : modes.join(', ');

        // Varianza y Desviación
        const variance = data.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / data.length;
        const stdDev = Math.sqrt(variance);
        
        const range = sorted[sorted.length - 1] - sorted[0];

        return { mean, median, mode, variance, stdDev, range, sorted };
    },

    // TABLA DE FRECUENCIAS
    generateFrequencyTable(data) {
        const counts = {};
        data.forEach(n => counts[n] = (counts[n] || 0) + 1);
        
        const uniqueValues = Object.keys(counts).map(Number).sort((a, b) => a - b);
        const total = data.length;
        let cumulativeFi = 0;
        
        return uniqueValues.map(val => {
            const fi = counts[val];
            const fr = (fi / total) * 100;
            cumulativeFi += fi;
            const Fr = (cumulativeFi / total) * 100;
            
            return {
                x: val,
                fi: fi,
                fr: fr.toFixed(2),
                Fi: cumulativeFi,
                Fr: Fr.toFixed(2)
            };
        });
    },

    // COMBINATORIA
    factorial(n) {
        if (n < 0) return 0;
        if (n === 0 || n === 1) return 1;
        let res = 1;
        for (let i = 2; i <= n; i++) res *= i;
        return res;
    },

    combinations(n, r) {
        if (r > n) return 0;
        return this.factorial(n) / (this.factorial(r) * this.factorial(n - r));
    },

    permutations(n, r) {
        if (r > n) return 0;
        return this.factorial(n) / this.factorial(n - r);
    },

    // PROBABILIDAD DE CONJUNTOS (Simulación básica)
    setOperations(setA, setB) {
        const union = new Set([...setA, ...setB]);
        const intersection = setA.filter(x => setB.includes(x));
        const diffAB = setA.filter(x => !setB.includes(x));
        
        return {
            union: Array.from(union),
            intersection,
            diffAB
        };
    }
};
