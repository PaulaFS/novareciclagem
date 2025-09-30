const track = document.getElementById("carousel-track");

// define quantos itens cortar dependendo da largura
let sliceCount = window.innerWidth <= 768 ? 2 : 5; // 3 no mobile, 5 no desktop


// pega os primeiros elementos de acordo com o sliceCount
const items = Array.from(track.children).slice(0,  sliceCount);
// duplica e adiciona no final
items.forEach(el => {
    track.appendChild(el.cloneNode(true));
});

// mede a largura dos 5 primeiros (originais)
let originalWidth = 0;
items.forEach(el => {
    originalWidth += el.offsetWidth;
    const style = window.getComputedStyle(el);
    originalWidth += parseFloat(style.marginLeft) + parseFloat(style.marginRight);
});

let pos = 0;
let speed = 2.7; // pixels por frame (~30px/s em 60fps)

function animate() {
    pos -= speed;

    // quando o primeiro clonado atinge o meio da tela → reseta
    if (Math.abs(pos) >= (track.clientWidth - originalWidth)) {
        pos = 0;
    }

    track.style.transform = "translateX(" + pos + "px)";
    requestAnimationFrame(animate);
}

animate();


function toggleMobileMenu() {
    mobileMenu.classList.toggle("show");
}

// Fecha o menu se clicar fora
document.addEventListener("click", function(event) {
    const isClickInsideMenu = mobileMenu.contains(event.target);
    const isClickOnHamburger = hamburger.contains(event.target);

    if (!isClickInsideMenu && !isClickOnHamburger) {
        mobileMenu.classList.remove("show");
    }
});