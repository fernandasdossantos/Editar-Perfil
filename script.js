function mudarCor() {

    const diVazia = document.getElementsByClassName('div-vazia')[0];
    diVazia.innerText = "";
    diVazia.style.display = "flex";
    diVazia.style.flexDirection = "column"; 
    diVazia.style.alignItems = "center";    
    diVazia.style.width = "100%";

    const titulo = document.createElement('h1');
    titulo.innerText = "Selecione a cor do perfil desejada";
    titulo.style.color = "#000000";
    titulo.style.paddingBottom = "40px";
    titulo.style.width = "400px";
    titulo.style.textAlign = "center";

    const containerBotoes = document.createElement('div');
    containerBotoes.style.display = "flex";
    containerBotoes.style.gap = "20px";
    containerBotoes.style.marginBottom = "30px";

    const btn1 = document.createElement('button');
    btn1.style.width = "50px";
    btn1.style.height = "50px";
    btn1.style.borderRadius = "50%";
    btn1.style.border = "none";
    btn1.style.cursor = "pointer";
    btn1.style.background = "linear-gradient(45deg, #ff00cc, #3333ff)";
    btn1.onclick = () => {
        document.querySelector('.foto-perfil').style.background = "linear-gradient(45deg, #ff00cc, #3333ff)";
    };

    const btn2 = document.createElement('button');
    btn2.style.width = "50px";
    btn2.style.height = "50px";
    btn2.style.borderRadius = "50%";
    btn2.style.border = "none";
    btn2.style.cursor = "pointer";
    btn2.style.background = "linear-gradient(45deg, #00dbde, #fc00ff)";
    btn2.onclick = () => {
        document.querySelector('.foto-perfil').style.background = "linear-gradient(45deg, #00dbde, #fc00ff)";
    };

    const btn3 = document.createElement('button');
    btn3.style.width = "50px";
    btn3.style.height = "50px";
    btn3.style.borderRadius = "50%";
    btn3.style.border = "none";
    btn3.style.cursor = "pointer";
    btn3.style.background = "linear-gradient(45deg, #f8ff00, #3ad59f)";
    btn3.onclick = () => {
        document.querySelector('.foto-perfil').style.background = "linear-gradient(45deg, #f8ff00, #3ad59f)";
    };

    const botao = document.createElement('button');
    botao.innerText = "Aplicar";
    botao.onclick = () => { diVazia.innerHTML = ""; };

    containerBotoes.appendChild(btn1);
    containerBotoes.appendChild(btn2);
    containerBotoes.appendChild(btn3);

    diVazia.appendChild(titulo);
    diVazia.appendChild(containerBotoes);
    diVazia.appendChild(botao);
}

function mudarDescricao() {
    
    const diVazia = document.getElementsByClassName('div-vazia')[0];
    diVazia.innerText = "";
    diVazia.style.display = "flex";
    diVazia.style.flexDirection = "column"; 
    diVazia.style.alignItems = "center";    
    diVazia.style.width = "100%";

    const titulo = document.createElement('h1');
    titulo.innerText = "Selecione a cor do perfil desejada";
    titulo.style.color = "#000000";
    titulo.style.paddingBottom = "40px";
    titulo.style.width = "400px";
    titulo.style.textAlign = "center";
    titulo.style.justifyContent = "center";
    titulo.style.display = "flex";
    titulo.style.flexDirection = "row";

    const areaTexto = document.createElement('textarea');
    areaTexto.placeholder = "Digite sua nova biografia aqui...";
    areaTexto.classList.add('textarea-estilo');

    const botao = document.createElement('button');
    botao.innerText = "Aplicar";

    botao.onclick = () => {
        document.querySelector('.descricao-usuario').innerText = areaTexto.value;
        diVazia.innerHTML = "";
    };  

    diVazia.appendChild(titulo);
    diVazia.appendChild(areaTexto);
    diVazia.appendChild(botao);
}

function mudarNome() {
    
    const diVazia = document.getElementsByClassName('div-vazia')[0];
    diVazia.innerText = "";
    diVazia.style.display = "flex";
    diVazia.style.flexDirection = "column"; 
    diVazia.style.alignItems = "center";    
    diVazia.style.width = "100%";

    const titulo = document.createElement('h1');
    titulo.innerText = "Selecione a cor do perfil desejada";
    titulo.style.color = "#000000";
    titulo.style.paddingBottom = "40px";
    titulo.style.width = "400px";
    titulo.style.textAlign = "center";
    titulo.style.justifyContent = "center";
    titulo.style.display = "flex";
    titulo.style.flexDirection = "row";
    
    const nome = document.createElement('input');
    nome.placeholder = "Digite seu nickname";
    nome.classList.add('nome-usuario');

    const botao = document.createElement('button');
    botao.innerText = "Aplicar";

    botao.onclick = () => {
        document.querySelector('.nome-usuario').innerText = nome.value;
        diVazia.innerHTML = "";
    };  

    diVazia.appendChild(titulo);
    diVazia.appendChild(nome);
    diVazia.appendChild(botao);
}