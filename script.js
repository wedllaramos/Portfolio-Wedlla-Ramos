const menuToggle = document.querySelector(".menu-toggle");
const listHeader = document.querySelector(".list-header");
const linksMenu = document.querySelectorAll(".content-header a");

if (menuToggle && listHeader) {
    menuToggle.addEventListener("click", () => {
        const aberto = listHeader.classList.toggle("ativo");
        menuToggle.setAttribute("aria-expanded", aberto);

        const icone = menuToggle.querySelector("i");
        if (icone) {
            icone.classList.toggle("fa-bars", !aberto);
            icone.classList.toggle("fa-times", aberto);
        }
    });

    linksMenu.forEach((link) => {
        link.addEventListener("click", () => {
            listHeader.classList.remove("ativo");
            menuToggle.setAttribute("aria-expanded", "false");

            const icone = menuToggle.querySelector("i");
            if (icone) {
                icone.classList.add("fa-bars");
                icone.classList.remove("fa-times");
            }
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const elemento = document.getElementById("texto-digitando");
    const frase = "Eu sou Engenheira de Software";
    let indice = 0;

    function digitar() {
        if (indice < frase.length) {
            elemento.textContent += frase.charAt(indice);
            indice++;
            setTimeout(digitar, 80); // velocidade em ms (ajuste se quiser mais rápido ou mais lento)
        }
    }

    digitar();
});

const cardsProjetos = document.querySelectorAll(".container-projetos .projeto");

if (cardsProjetos.length > 0) {
    const observadorProjetos = new IntersectionObserver(
        (entradas, observer) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visivel");
                    observer.unobserve(entrada.target); // anima uma vez e mantém visível
                }
            });
        },
        {
            threshold: 0.2 // dispara quando 20% do card estiver visível na tela
        }
    );

    cardsProjetos.forEach((card) => observadorProjetos.observe(card));
}

document.querySelectorAll('.card-estudo[data-certificados]').forEach((card) => {
  const itens = card.querySelectorAll('.slider-item');
  const btnPrev = card.querySelector('.slider-seta.prev');
  const btnNext = card.querySelector('.slider-seta.next');
  const btnFechar = card.querySelector('.btn-fechar-cert');
  const dotsContainer = card.querySelector('.slider-dots');

  let indiceAtual = 0;

  itens.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = idx === 0 ? 'slider-dot ativo' : 'slider-dot';
    dot.setAttribute('aria-label', `Ir para certificado ${idx + 1}`);
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      card.classList.add('fixado');
      mostrarSlide(idx);
    });
    dotsContainer.appendChild(dot);
  });

  const dots = card.querySelectorAll('.slider-dot');

  function mostrarSlide(novoIndice) {
    indiceAtual = (novoIndice + itens.length) % itens.length;
    itens.forEach((item, i) => item.classList.toggle('ativo', i === indiceAtual));
    dots.forEach((dot, i) => dot.classList.toggle('ativo', i === indiceAtual));
  }

  card.addEventListener('mouseenter', () => {
    card.classList.add('aberto');
  });

  card.addEventListener('mouseleave', () => {
    if (!card.classList.contains('fixado')) {
      card.classList.remove('aberto');
    }
  });

  card.addEventListener('click', () => {
    const estaFixado = card.classList.toggle('fixado');
    if (estaFixado) {
      card.classList.add('aberto');
    } else {
      card.classList.remove('aberto');
    }
  });

  btnPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    card.classList.add('fixado');
    mostrarSlide(indiceAtual - 1);
  });

  btnNext.addEventListener('click', (e) => {
    e.stopPropagation();
    card.classList.add('fixado');
    mostrarSlide(indiceAtual + 1);
  });

  btnFechar.addEventListener('click', (e) => {
    e.stopPropagation();
    card.classList.remove('fixado', 'aberto');
  });
});