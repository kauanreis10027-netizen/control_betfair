/*======================================================
            BETFAIR CONTROL PRO
                 SCRIPT.JS
                  PARTE 1
======================================================*/


//======================================================
// ESTADO DA APLICAÇÃO
//======================================================

const App = {

    apostas: [],

    bancaInicial: 0,

    metaBanca: 0,

    comissao: 6.5,

    editandoId: null,

    excluirId: null

};



//======================================================
// ELEMENTOS DA TELA
//======================================================

const DOM = {

    // Dashboard

    lucroTotal: document.getElementById("lucroTotal"),
    roi: document.getElementById("roi"),
    greens: document.getElementById("greens"),
    reds: document.getElementById("reds"),
    winrate: document.getElementById("winrate"),
    bancaAtual: document.getElementById("bancaAtual"),

    lucroHoje: document.getElementById("lucroHoje"),
    lucroSemana: document.getElementById("lucroSemana"),
    lucroMes: document.getElementById("lucroMes"),

    progresso: document.getElementById("progresso"),
    textoMeta: document.getElementById("textoMeta"),


    // Nova aposta

    data: document.getElementById("data"),
    entrada: document.getElementById("entrada"),
    mercado: document.getElementById("mercado"),
    stake: document.getElementById("stake"),
    odd: document.getElementById("odd"),
    resultado: document.getElementById("resultado"),
    campoRed: document.getElementById("campoRed"),
    valorRed: document.getElementById("valorRed"),
    observacao: document.getElementById("observacao"),

    salvar: document.getElementById("salvar"),
    limpar: document.getElementById("limpar"),


    // Histórico

    historicoBody: document.getElementById("historicoBody"),
    historicoCards: document.getElementById("historicoCards"),

    pesquisa: document.getElementById("pesquisa"),
    filtroResultado: document.getElementById("filtroResultado"),
    limparFiltros: document.getElementById("limparFiltros"),


    // Estatísticas

    maiorGreen: document.getElementById("maiorGreen"),
    maiorRed: document.getElementById("maiorRed"),
    stakeMedia: document.getElementById("stakeMedia"),
    oddMedia: document.getElementById("oddMedia"),
    lucroMedio: document.getElementById("lucroMedio"),
    totalApostas: document.getElementById("totalApostas"),
    seqGreen: document.getElementById("seqGreen"),
    seqRed: document.getElementById("seqRed"),
    melhorEntrada: document.getElementById("melhorEntrada"),


    // Gestão

    bancaInicial: document.getElementById("bancaInicial"),
    metaBanca: document.getElementById("metaBanca"),
    salvarBanca: document.getElementById("salvarBanca"),


    // Configurações

    comissao: document.getElementById("comissao"),
    salvarConfig: document.getElementById("salvarConfig"),
    exportar: document.getElementById("exportar"),
    importar: document.getElementById("importar"),
    arquivoBackup: document.getElementById("arquivoBackup"),
    limparHistorico: document.getElementById("limparHistorico"),


    // Modais

    modalEditar: document.getElementById("modalEditar"),
    modalExcluir: document.getElementById("modalExcluir"),

    cancelarEditar: document.getElementById("cancelarEditar"),
    confirmarEditar: document.getElementById("confirmarEditar"),

    cancelarExcluir: document.getElementById("cancelarExcluir"),
    confirmarExcluir: document.getElementById("confirmarExcluir"),

    toast: document.getElementById("toast"),
    loader: document.getElementById("loader"),

    // Navegação

    menu: document.querySelectorAll(".menu li"),
    secoes: document.querySelectorAll("[data-secao]"),

    dashboard: document.querySelector(".cards"),
    meta: document.querySelector(".meta-card"),
    resumo: document.querySelector(".resumo")

};



//======================================================
// INICIALIZAÇÃO
//======================================================

window.addEventListener("DOMContentLoaded", iniciarSistema);

function iniciarSistema(){

    carregarStorage();

    configurarData();

    configurarMenu();

    configurarEventos();

    atualizarInterface();

}



//======================================================
// STORAGE
//======================================================

function carregarStorage(){

    App.apostas = JSON.parse(

        localStorage.getItem("apostas")

    ) || [];

    App.bancaInicial = Number(

        localStorage.getItem("bancaInicial")

    ) || 0;

    App.metaBanca = Number(

        localStorage.getItem("metaBanca")

    ) || 0;

    App.comissao = Number(

        localStorage.getItem("comissao")

    ) || 6.5;

    DOM.bancaInicial.value = App.bancaInicial;

    DOM.metaBanca.value = App.metaBanca;

    DOM.comissao.value = App.comissao;

}



function salvarStorage(){

    localStorage.setItem(

        "apostas",

        JSON.stringify(App.apostas)

    );

    localStorage.setItem(

        "bancaInicial",

        App.bancaInicial

    );

    localStorage.setItem(

        "metaBanca",

        App.metaBanca

    );

    localStorage.setItem(

        "comissao",

        App.comissao

    );

}



//======================================================
// DATA
//======================================================

function configurarData(){

    const hoje = new Date();

    DOM.data.value = hoje.toISOString().split("T")[0];

    const dataAtual = document.getElementById("dataAtual");

    if(dataAtual){

        dataAtual.textContent = hoje.toLocaleDateString(

            "pt-BR"

        );

    }

}



//======================================================
// MENU
//======================================================

function configurarMenu(){

    mostrarDashboard();

    DOM.menu.forEach((item,index)=>{

        item.addEventListener("click",()=>{

            DOM.menu.forEach(li=>{

                li.classList.remove("ativo");

            });

            item.classList.add("ativo");

            esconderTudo();

            switch(index){

                case 0:

                    mostrarDashboard();

                break;

                case 1:

                    mostrarSecao("nova");

                break;

                case 2:

                    mostrarSecao("historico");

                break;

                case 3:

                    mostrarSecao("estatisticas");

                break;

                case 4:

                    mostrarSecao("banca");

                break;

                case 5:

                    mostrarSecao("config");

                break;

            }

        });

    });

}



function esconderTudo(){

    DOM.dashboard.style.display="none";

    DOM.meta.style.display="none";

    DOM.resumo.style.display="none";

    DOM.secoes.forEach(sec=>{

        sec.style.display="none";

    });

}



function mostrarDashboard(){

    esconderTudo();

    DOM.dashboard.style.display="grid";

    DOM.meta.style.display="block";

    DOM.resumo.style.display="grid";

}



function mostrarSecao(nome){

    const secao = document.querySelector(

        `[data-secao="${nome}"]`

    );

    if(secao){

        secao.style.display="block";

    }

}



//======================================================
// EVENTOS
//======================================================

function configurarEventos(){

    DOM.resultado.addEventListener(

        "change",

        ()=>{

            DOM.campoRed.style.display =

            DOM.resultado.value==="Red"

            ?

            "block"

            :

            "none";

        }

    );

}



//======================================================
// UTILITÁRIOS
//======================================================

function gerarId(){

    return Date.now()+Math.floor(Math.random()*1000);

}



function moeda(valor){

    return Number(valor).toLocaleString(

        "pt-BR",

        {

            style:"currency",

            currency:"BRL"

        }

    );

}



function percentual(valor){

    return Number(valor).toFixed(2)+"%";

}



function atualizarInterface(){

    // Parte 2
    // Dashboard

    // Parte 3
    // Histórico

    // Parte 4
    // Estatísticas

}
//======================================================
// CRUD DAS APOSTAS
//======================================================


//------------------------------------------------------
// EVENTOS
//------------------------------------------------------

DOM.salvar.addEventListener("click", salvarOuAtualizarAposta);

DOM.limpar.addEventListener("click", limparFormulario);



//------------------------------------------------------
// SALVAR OU EDITAR
//------------------------------------------------------

function salvarOuAtualizarAposta(){

    if(!validarFormulario()) return;

    if(App.editandoId){

        atualizarAposta();

    }else{

        adicionarAposta();

    }

}



//------------------------------------------------------
// ADICIONAR
//------------------------------------------------------

function adicionarAposta(){

    const aposta = criarAposta();

    App.apostas.push(aposta);

    salvarStorage();

    limparFormulario();

    atualizarInterface();

    mostrarToast("Aposta cadastrada com sucesso.");

}



//------------------------------------------------------
// CRIAR OBJETO
//------------------------------------------------------

function criarAposta(){

    const stake = Number(DOM.stake.value);

    const odd = Number(DOM.odd.value);

    const resultado = DOM.resultado.value;

    const cashout = Number(DOM.valorRed.value) || 0;

    return{

        id: gerarId(),

        data: DOM.data.value,

        entrada: DOM.entrada.value,

        mercado: DOM.mercado.value.trim(),

        stake,

        odd,

        resultado,

        cashout,

        observacao: DOM.observacao.value.trim(),

        lucro: calcularLucro(

            stake,

            odd,

            resultado,

            cashout

        ),

        criadoEm: new Date().toISOString()

    };

}



//------------------------------------------------------
// CALCULAR LUCRO
//------------------------------------------------------

function calcularLucro(

    stake,

    odd,

    resultado,

    cashout

){

    if(resultado==="Green"){

        const bruto =

        (odd-1)*stake;

        const liquido =

        bruto-(bruto*App.comissao/100);

        return Number(

            liquido.toFixed(2)

        );

    }

    if(cashout>0){

        return -cashout;

    }

    return -stake;

}



//------------------------------------------------------
// VALIDAR
//------------------------------------------------------

function validarFormulario(){

    if(!DOM.data.value){

        mostrarToast(

            "Informe a data.",

            false

        );

        return false;

    }

    if(DOM.mercado.value.trim()===""){

        mostrarToast(

            "Informe o mercado.",

            false

        );

        return false;

    }

    if(

        Number(DOM.stake.value)<=0

    ){

        mostrarToast(

            "Stake inválida.",

            false

        );

        return false;

    }

    if(

        Number(DOM.odd.value)<=1

    ){

        mostrarToast(

            "Odd inválida.",

            false

        );

        return false;

    }

    if(

        DOM.resultado.value==="Red"

        &&

        DOM.valorRed.value!==''

        &&

        Number(DOM.valorRed.value)<0

    ){

        mostrarToast(

            "Cash Out inválido.",

            false

        );

        return false;

    }

    return true;

}



//------------------------------------------------------
// LIMPAR
//------------------------------------------------------

function limparFormulario(){

    DOM.mercado.value="";

    DOM.stake.value="";

    DOM.odd.value="";

    DOM.resultado.value="Green";

    DOM.valorRed.value="";

    DOM.observacao.value="";

    DOM.campoRed.style.display="none";

    App.editandoId=null;

}



//------------------------------------------------------
// EDITAR
//------------------------------------------------------

function editarAposta(id){

    const aposta=

    App.apostas.find(

        a=>a.id===id

    );

    if(!aposta) return;

    App.editandoId=id;

    DOM.data.value=aposta.data;

    DOM.entrada.value=aposta.entrada;

    DOM.mercado.value=aposta.mercado;

    DOM.stake.value=aposta.stake;

    DOM.odd.value=aposta.odd;

    DOM.resultado.value=aposta.resultado;

    DOM.valorRed.value=aposta.cashout;

    DOM.observacao.value=

    aposta.observacao;

    DOM.campoRed.style.display=

    aposta.resultado==="Red"

    ?

    "block"

    :

    "none";

    mostrarSecao("nova");

}



//------------------------------------------------------
// ATUALIZAR
//------------------------------------------------------

function atualizarAposta(){

    const indice=

    App.apostas.findIndex(

        a=>a.id===App.editandoId

    );

    if(indice===-1) return;

    const antiga=

    App.apostas[indice];

    const nova=

    criarAposta();

    nova.id=antiga.id;

    nova.criadoEm=antiga.criadoEm;

    App.apostas[indice]=nova;

    salvarStorage();

    limparFormulario();

    atualizarInterface();

    mostrarToast(

        "Aposta atualizada."

    );

}



//------------------------------------------------------
// EXCLUIR
//------------------------------------------------------

function removerAposta(id){

    App.apostas=

    App.apostas.filter(

        aposta=>aposta.id!==id

    );

    salvarStorage();

    atualizarInterface();

    mostrarToast(

        "Aposta removida."

    );

}
//======================================================
// DASHBOARD
//======================================================

function atualizarInterface(){

    atualizarDashboard();

    atualizarHistorico();

    atualizarEstatisticas();

}



//------------------------------------------------------
// DASHBOARD
//------------------------------------------------------

function atualizarDashboard(){

    const resumo = calcularResumo();

    DOM.lucroTotal.textContent =
    moeda(resumo.lucro);

    DOM.greens.textContent =
    resumo.greens;

    DOM.reds.textContent =
    resumo.reds;

    DOM.winrate.textContent =
    percentual(resumo.winRate);

    DOM.roi.textContent =
    percentual(resumo.roi);

    DOM.bancaAtual.textContent =
    moeda(resumo.bancaAtual);

    DOM.lucroHoje.textContent =
    moeda(resumo.hoje);

    DOM.lucroSemana.textContent =
    moeda(resumo.semana);

    DOM.lucroMes.textContent =
    moeda(resumo.mes);

    atualizarMeta(resumo.bancaAtual);

}



//------------------------------------------------------
// RESUMO GERAL
//------------------------------------------------------

function calcularResumo(){

    let lucro = 0;

    let stakeTotal = 0;

    let greens = 0;

    let reds = 0;

    let hoje = 0;

    let semana = 0;

    let mes = 0;

    const agora = new Date();

    App.apostas.forEach(aposta=>{

        lucro += aposta.lucro;

        stakeTotal += aposta.stake;

        if(aposta.resultado==="Green"){

            greens++;

        }else{

            reds++;

        }

        const data = new Date(aposta.data);

        if(

            mesmaData(

                data,

                agora

            )

        ){

            hoje += aposta.lucro;

        }

        if(

            estaNaSemana(

                data,

                agora

            )

        ){

            semana += aposta.lucro;

        }

        if(

            data.getMonth()===

            agora.getMonth()

            &&

            data.getFullYear()===

            agora.getFullYear()

        ){

            mes += aposta.lucro;

        }

    });

    const bancaAtual =

    App.bancaInicial + lucro;

    return{

        lucro,

        greens,

        reds,

        stakeTotal,

        bancaAtual,

        hoje,

        semana,

        mes,

        roi:

        stakeTotal>0

        ?

        (lucro/stakeTotal)*100

        :

        0,

        winRate:

        App.apostas.length

        ?

        (greens/App.apostas.length)*100

        :

        0

    };

}



//------------------------------------------------------
// META
//------------------------------------------------------

function atualizarMeta(

    bancaAtual

){

    DOM.textoMeta.textContent =

    `${moeda(bancaAtual)} / ${moeda(App.metaBanca)}`;

    if(App.metaBanca<=0){

        DOM.progresso.style.width="0%";

        return;

    }

    let progresso =

    (bancaAtual/App.metaBanca)*100;

    progresso =

    Math.min(

        progresso,

        100

    );

    DOM.progresso.style.width =

    progresso+"%";

}



//------------------------------------------------------
// HOJE
//------------------------------------------------------

function mesmaData(

    data1,

    data2

){

    return(

        data1.getDate()===

        data2.getDate()

        &&

        data1.getMonth()===

        data2.getMonth()

        &&

        data1.getFullYear()===

        data2.getFullYear()

    );

}



//------------------------------------------------------
// SEMANA
//------------------------------------------------------

function estaNaSemana(

    data,

    hoje

){

    const diff =

    hoje-data;

    const dias =

    diff/86400000;

    return dias<=7;

}



//------------------------------------------------------
// ALTERAR BANCA
//------------------------------------------------------

DOM.salvarBanca.addEventListener(

    "click",

    ()=>{

        App.bancaInicial =

        Number(

            DOM.bancaInicial.value

        )||0;

        App.metaBanca =

        Number(

            DOM.metaBanca.value

        )||0;

        salvarStorage();

        atualizarDashboard();

        mostrarToast(

            "Banca atualizada."

        );

    }

);



//------------------------------------------------------
// ALTERAR COMISSÃO
//------------------------------------------------------

DOM.salvarConfig.addEventListener(

    "click",

    ()=>{

        App.comissao =

        Number(

            DOM.comissao.value

        )||6.5;

        salvarStorage();

        atualizarDashboard();

        mostrarToast(

            "Configurações salvas."

        );

    }

);//======================================================
// HISTÓRICO
//======================================================

function atualizarHistorico(){

    let lista = [...App.apostas];

    lista = aplicarPesquisa(lista);

    lista = aplicarFiltro(lista);

    lista.sort((a,b)=>{

        return new Date(b.data)-new Date(a.data);

    });

    renderizarTabela(lista);

    renderizarCards(lista);

}



//------------------------------------------------------
// PESQUISA
//------------------------------------------------------

function aplicarPesquisa(lista){

    const texto =

    DOM.pesquisa.value

    .trim()

    .toLowerCase();

    if(texto==="") return lista;

    return lista.filter(aposta=>{

        return (

            aposta.mercado

            .toLowerCase()

            .includes(texto)

            ||

            aposta.entrada

            .toLowerCase()

            .includes(texto)

        );

    });

}



//------------------------------------------------------
// FILTRO
//------------------------------------------------------

function aplicarFiltro(lista){

    const filtro =

    DOM.filtroResultado.value;

    if(filtro==="")

        return lista;

    return lista.filter(aposta=>

        aposta.resultado===filtro

    );

}



//------------------------------------------------------
// TABELA
//------------------------------------------------------

function renderizarTabela(lista){

    DOM.historicoBody.innerHTML="";

    lista.forEach(aposta=>{

        const tr=document.createElement("tr");

        tr.innerHTML=`

        <td>${formatarData(aposta.data)}</td>

        <td>${aposta.entrada}</td>

        <td>${aposta.mercado}</td>

        <td>${moeda(aposta.stake)}</td>

        <td>${aposta.odd.toFixed(2)}</td>

        <td>

            <span class="badge ${aposta.resultado.toLowerCase()}">

                ${aposta.resultado}

            </span>

        </td>

        <td class="${
            aposta.lucro>=0
            ?
            "lucro"
            :
            "prejuizo"
        }">

            ${moeda(aposta.lucro)}

        </td>

        <td>

            <button

                class="btn-editar"

                onclick="editarAposta(${aposta.id})"

            >

                ✏️

            </button>

            <button

                class="btn-excluir"

                onclick="removerAposta(${aposta.id})"

            >

                🗑️

            </button>

        </td>

        `;

        DOM.historicoBody.appendChild(tr);

    });

}



//------------------------------------------------------
// CARDS MOBILE
//------------------------------------------------------

function renderizarCards(lista){

    DOM.historicoCards.innerHTML="";

    lista.forEach(aposta=>{

        const card=document.createElement("div");

        card.className="historico-card";

        card.innerHTML=`

            <h3>

                ${aposta.mercado}

            </h3>

            <p>

                ${aposta.entrada}

            </p>

            <p>

                📅 ${formatarData(aposta.data)}

            </p>

            <p>

                Stake:

                ${moeda(aposta.stake)}

            </p>

            <p>

                Odd:

                ${aposta.odd.toFixed(2)}

            </p>

            <p>

                Resultado:

                <strong>

                ${aposta.resultado}

                </strong>

            </p>

            <h2 class="${
                aposta.lucro>=0
                ?
                "lucro"
                :
                "prejuizo"
            }">

                ${moeda(aposta.lucro)}

            </h2>

            <div class="acoes-card">

                <button

                    onclick="editarAposta(${aposta.id})"

                >

                    Editar

                </button>

                <button

                    onclick="removerAposta(${aposta.id})"

                >

                    Excluir

                </button>

            </div>

        `;

        DOM.historicoCards.appendChild(card);

    });

}



//------------------------------------------------------
// EVENTOS
//------------------------------------------------------

DOM.pesquisa.addEventListener(

    "input",

    atualizarHistorico

);

DOM.filtroResultado.addEventListener(

    "change",

    atualizarHistorico

);

DOM.limparFiltros.addEventListener(

    "click",

    ()=>{

        DOM.pesquisa.value="";

        DOM.filtroResultado.value="";

        atualizarHistorico();

    }

);



//------------------------------------------------------
// DATA
//------------------------------------------------------

function formatarData(data){

    return new Date(data)

    .toLocaleDateString(

        "pt-BR"

    );

}
//======================================================
// ESTATÍSTICAS
//======================================================

function atualizarEstatisticas(){

    if(App.apostas.length===0){

        limparEstatisticas();

        return;

    }

    calcularEstatisticas();

}



//------------------------------------------------------
// CALCULAR
//------------------------------------------------------

function calcularEstatisticas(){

    let maiorGreen = 0;

    let maiorRed = 0;

    let somaStake = 0;

    let somaOdd = 0;

    let somaLucro = 0;

    let maiorSeqGreen = 0;

    let maiorSeqRed = 0;

    let seqGreen = 0;

    let seqRed = 0;

    const entradas = {};

    App.apostas.forEach(aposta=>{

        somaStake += aposta.stake;

        somaOdd += aposta.odd;

        somaLucro += aposta.lucro;

        if(aposta.lucro>maiorGreen){

            maiorGreen = aposta.lucro;

        }

        if(aposta.lucro<maiorRed){

            maiorRed = aposta.lucro;

        }

        if(aposta.resultado==="Green"){

            seqGreen++;

            seqRed=0;

        }else{

            seqRed++;

            seqGreen=0;

        }

        if(seqGreen>maiorSeqGreen){

            maiorSeqGreen=seqGreen;

        }

        if(seqRed>maiorSeqRed){

            maiorSeqRed=seqRed;

        }

        if(!entradas[aposta.entrada]){

            entradas[aposta.entrada]={

                lucro:0,

                quantidade:0

            };

        }

        entradas[aposta.entrada].lucro += aposta.lucro;

        entradas[aposta.entrada].quantidade++;

    });

    DOM.maiorGreen.textContent =
    moeda(maiorGreen);

    DOM.maiorRed.textContent =
    moeda(maiorRed);

    DOM.stakeMedia.textContent =
    moeda(somaStake/App.apostas.length);

    DOM.oddMedia.textContent =
    (somaOdd/App.apostas.length).toFixed(2);

    DOM.lucroMedio.textContent =
    moeda(somaLucro/App.apostas.length);

    DOM.totalApostas.textContent =
    App.apostas.length;

    DOM.seqGreen.textContent =
    maiorSeqGreen;

    DOM.seqRed.textContent =
    maiorSeqRed;

    DOM.melhorEntrada.textContent =
    descobrirMelhorEntrada(entradas);

}



//------------------------------------------------------
// MELHOR ENTRADA
//------------------------------------------------------

function descobrirMelhorEntrada(entradas){

    let melhor = "-";

    let maiorLucro = Number.NEGATIVE_INFINITY;

    for(const entrada in entradas){

        if(

            entradas[entrada].lucro >

            maiorLucro

        ){

            maiorLucro =

            entradas[entrada].lucro;

            melhor = entrada;

        }

    }

    return melhor;

}



//------------------------------------------------------
// LIMPAR
//------------------------------------------------------

function limparEstatisticas(){

    DOM.maiorGreen.textContent = moeda(0);

    DOM.maiorRed.textContent = moeda(0);

    DOM.stakeMedia.textContent = moeda(0);

    DOM.oddMedia.textContent = "0.00";

    DOM.lucroMedio.textContent = moeda(0);

    DOM.totalApostas.textContent = "0";

    DOM.seqGreen.textContent = "0";

    DOM.seqRed.textContent = "0";

    DOM.melhorEntrada.textContent = "-";

}
//======================================================
// CONFIGURAÇÕES E UTILITÁRIOS
//======================================================


//------------------------------------------------------
// SALVAR CONFIGURAÇÕES
//------------------------------------------------------

if(DOM.salvarConfig){

    DOM.salvarConfig.addEventListener("click",()=>{

        App.comissao =
        Number(DOM.comissao.value) || 6.5;

        salvarStorage();

        mostrarToast(
            "Configurações salvas."
        );

        atualizarInterface();

    });

}



//------------------------------------------------------
// EXPORTAR BACKUP
//------------------------------------------------------

if(DOM.exportar){

    DOM.exportar.addEventListener("click",exportarBackup);

}

function exportarBackup(){

    const dados={

        apostas:App.apostas,

        bancaInicial:App.bancaInicial,

        metaBanca:App.metaBanca,

        comissao:App.comissao,

        data:new Date().toISOString()

    };

    const blob=new Blob(

        [

            JSON.stringify(

                dados,

                null,

                2

            )

        ],

        {

            type:"application/json"

        }

    );

    const url=URL.createObjectURL(blob);

    const a=document.createElement("a");

    a.href=url;

    a.download="betfair-backup.json";

    a.click();

    URL.revokeObjectURL(url);

    mostrarToast("Backup exportado.");

}



//------------------------------------------------------
// IMPORTAR BACKUP
//------------------------------------------------------

if(DOM.importar){

    DOM.importar.addEventListener("click",()=>{

        DOM.arquivoBackup.click();

    });

}

if(DOM.arquivoBackup){

    DOM.arquivoBackup.addEventListener(

        "change",

        importarBackup

    );

}

function importarBackup(e){

    const arquivo=e.target.files[0];

    if(!arquivo) return;

    const leitor=new FileReader();

    leitor.onload=function(){

        try{

            const dados=

            JSON.parse(leitor.result);

            App.apostas=

            dados.apostas || [];

            App.bancaInicial=

            dados.bancaInicial || 0;

            App.metaBanca=

            dados.metaBanca || 0;

            App.comissao=

            dados.comissao || 6.5;

            salvarStorage();

            carregarStorage();

            atualizarInterface();

            mostrarToast(

                "Backup importado."

            );

        }

        catch{

            mostrarToast(

                "Arquivo inválido.",

                false

            );

        }

    };

    leitor.readAsText(arquivo);

}



//------------------------------------------------------
// LIMPAR HISTÓRICO
//------------------------------------------------------

if(DOM.limparHistorico){

    DOM.limparHistorico.addEventListener(

        "click",

        ()=>{

            const confirmar=

            confirm(

                "Deseja apagar todas as apostas?"

            );

            if(!confirmar) return;

            App.apostas=[];

            salvarStorage();

            atualizarInterface();

            mostrarToast(

                "Histórico apagado."

            );

        }

    );

}



//------------------------------------------------------
// TOAST
//------------------------------------------------------

function mostrarToast(

    mensagem,

    sucesso=true

){

    if(!DOM.toast) return;

    DOM.toast.innerHTML=mensagem;

    DOM.toast.classList.add("show");

    DOM.toast.style.background=

    sucesso

    ?

    "#16a34a"

    :

    "#dc2626";

    setTimeout(()=>{

        DOM.toast.classList.remove(

            "show"

        );

    },2500);

}



//------------------------------------------------------
// LOADER
//------------------------------------------------------

function abrirLoader(){

    if(DOM.loader){

        DOM.loader.classList.add(

            "show"

        );

    }

}

function fecharLoader(){

    if(DOM.loader){

        DOM.loader.classList.remove(

            "show"

        );

    }

}



//------------------------------------------------------
// MODAIS
//------------------------------------------------------

function abrirModal(modal){

    if(modal){

        modal.classList.add("ativo");

    }

}

function fecharModal(modal){

    if(modal){

        modal.classList.remove("ativo");

    }

}



//------------------------------------------------------
// ATUALIZAÇÃO GERAL
//------------------------------------------------------

atualizarInterface();
