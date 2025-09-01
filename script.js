document.addEventListener('DOMContentLoaded', function() {
    // Lista de competências para o ticker
    const skills = [
        "Hardware & Sistemas", "Manutenção de Computadores", "Configuração de Hardware",
        "Windows", "Diagnóstico de Problemas", "Software & Ferramentas",
        "Pacote Office Avançado", "Excel", "Sistemas de Monitoramento",
        "Suporte ao Usuário", "Redes & Conectividade", "Configuração de Redes",
        "Wi-Fi Setup", "Troubleshooting", "Suporte Técnico", "Banco de Dados",
        "SQL", "MySQL", "Modelagem de Dados", "Backup e Recuperação",
        "Em Desenvolvimento", "Lógica de Programação", "Python",
        "Inteligência Artificial", "Análise de Dados"
    ];

    const tickerContent = document.querySelector('.ticker-content');

    if (tickerContent) {
        // 1. Cria um contêiner para a lista original
        const originalList = document.createElement('div');
        originalList.classList.add('ticker-list');

        skills.forEach(skillText => {
            const span = document.createElement('span');
            span.className = 'ticker-item';
            span.textContent = skillText;
            originalList.appendChild(span);
        });

        // 2. Clona a lista original para criar a cópia
        const clonedList = originalList.cloneNode(true);

        // 3. Adiciona a lista original e a cópia ao contêiner principal
        tickerContent.appendChild(originalList);
        tickerContent.appendChild(clonedList);
    }
});

