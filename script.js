function enviarWhats(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    const texto = `Olá! Me chamo ${nome}.
Tenho interesse em contratar a UltraWeb.

Email: ${email}
Mensagem: ${mensagem}`;

    const url = `https://wa.me/+5549999109414?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank");
}

const elements = document.querySelectorAll('.reveal');

window.addEventListener('scroll', () => {
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screen = window.innerHeight;
        if (position < screen - 100) {
            el.classList.add('active');
        }
    });
});
