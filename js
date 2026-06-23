// Função para rolagem suave ao clicar nos botões ou links do menu
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Vincula o evento de rolagem suave a todos os links do menu interno automaticamente
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

// Efeito dinâmico simples: Altera a opacidade do cabeçalho ao rolar a página
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(74, 21, 37, 0.95)'; // Transparência leve ao rolar
    } else {
        header.style.backgroundColor = '#4A1525'; // Cor sólida original
    }
});
