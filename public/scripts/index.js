import createCards from "./cards.js";


const btnSelecoes = document.getElementById('btnSelecoes');
const btnGrupos = document.getElementById('btnGrupos');
const main = document.getElementById('conteudo');

btnGrupos.addEventListener('click', async (event) => {
    event.preventDefault()
    main.innerHTML = ''
    const res = await fetch('/api/grupos');
    if (!res.ok) throw new Error('Não foi possível carregar os grupos.');
    const grupos = await res.json();
    const section = createSection("Grupos");
    grupos.forEach(grupo => {
        const card = document.createElement('div')
        card.innerHTML = `
            <h3 class="grupo_card">${grupo.grupo}</h3>
            <div class= "card_selecoes">
                <img class="selecoes_flag" src="https://api.fifa.com/api/v3/picture/flags-sq-1/${grupo.selecoes[0]}" alt="Bandeira ${grupo.selecoes[0]}">
                <span class="selecoes_sigla">${grupo.selecoes[0]}</span>
                <img class="selecoes_flag" src="https://api.fifa.com/api/v3/picture/flags-sq-1/${grupo.selecoes[1]}" alt="Bandeira ${grupo.selecoes[1]}">
                <span class="selecoes_sigla">${grupo.selecoes[1]}</span>
                <img class="selecoes_flag" src="https://api.fifa.com/api/v3/picture/flags-sq-1/${grupo.selecoes[2]}" alt="Bandeira ${grupo.selecoes[2]}">
                <span class="selecoes_sigla">${grupo.selecoes[2]}</span>
                <img class="selecoes_flag" src="https://api.fifa.com/api/v3/picture/flags-sq-1/${grupo.selecoes[3]}" alt="Bandeira ${grupo.selecoes[3]}">
                <span class="selecoes_sigla">${grupo.selecoes[3]}</span>
            </div>
        `
        section.appendChild(card)
    });
    main.appendChild(section);
})

btnSelecoes.addEventListener('click', async (event) => {
    event.preventDefault();
    main.innerHTML = '';
    const section = createSection("Seleções");
    await createCards(section);
    main.appendChild(section);
});

function createSection(titulo){
    const section = document.createElement('section');
    section.classList.add('dynamic-section', 'shadow-sm', 'mx-auto');
    section.innerHTML = `
        <div class="bg-nightblue p-2">
            <h2 class="font-bold text-icewhite text-lg text-center">${titulo}</h2>
        </div>`;
    return section;
}