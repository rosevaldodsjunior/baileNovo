document.addEventListener('DOMContentLoaded', (event) => {
    // Defina a data e hora de término da contagem regressiva
    const endDate = new Date('Nov 23, 2024 21:00:00').getTime();

    // Atualize a contagem regressiva a cada segundo
    const countdown = setInterval(() => {
        const now = new Date().getTime();
        const distance = endDate - now;

        // Calcule os dias, horas, minutos e segundos restantes
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Exiba a contagem regressiva no elemento HTML
        document.getElementById('timer').innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;

        // Se a contagem regressiva terminar, exiba uma mensagem
        if (distance < 0) {
            clearInterval(countdown);
            document.getElementById('timer').innerHTML = 'EXPIRED';
        }
    }, 1000);
});
