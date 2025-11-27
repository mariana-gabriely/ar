import './js/components.js'; // Importa side-effects (AFRAME components)
import { menuSalgado, menuDoce } from './js/data.js';
import * as AR from './js/ar.js';
import * as UI from './js/ui.js';

// --- ESTADO GLOBAL ---
let menuAtual = menuSalgado;
let indiceAtual = 0;
let tipoAtual = 'salgado';
let videoAberto = false;

// --- ELEMENTOS DO DOM ---
const markerSalgado = document.getElementById('marker-salgado');
const markerDoce = document.getElementById('marker-doce');
const badge = document.getElementById('badge-cat');
const uiContainer = document.getElementById('ui-container');

// --- INICIALIZAÇÃO ---
window.onload = () => {
    document.getElementById('arjs-loading').style.display = 'none';
    UI.gerarBotoes(menuSalgado, trocarItem);
    UI.initDragAndResize();
    uiContainer.classList.add('inativo');
    
    // Configurar botões globais que chamam funções da UI
    window.toggleIng = UI.toggleIng;
    window.toggleVideo = (abrir) => {
        videoAberto = abrir;
        UI.toggleVideo(abrir, menuAtual[indiceAtual].video);
    };

    console.log('Sistema Inicializado');
};

// --- CONTROLE DE FLUXO ---
function trocarItem(index) {
    indiceAtual = index;
    const item = menuAtual[index];

    console.log('Trocando para:', item.nome);

    // Atualiza UI
    UI.atualizarCardInfo(item);
    UI.highlightBotao(index);

    if (videoAberto) {
        UI.toggleVideo(true, item.video);
    }

    // Atualiza AR
    AR.trocarModelo3D(item.modelo, item.escala, tipoAtual);
    AR.controlarFumaca(item.fumaca, tipoAtual);
}

function trocarContexto(tipo) {
    // Se está voltando para o mesmo contexto ativo
    if (tipo === tipoAtual && !uiContainer.classList.contains('inativo')) {
        uiContainer.classList.remove('inativo');
        const item = menuAtual[indiceAtual];
        AR.trocarModelo3D(item.modelo, item.escala, tipoAtual);
        return;
    }

    const mudouContexto = tipo !== tipoAtual;
    tipoAtual = tipo;
    uiContainer.classList.remove('inativo');

    // UI Updates
    badge.style.display = 'block';
    badge.className = 'categoria-badge ' + tipo;
    badge.innerText = tipo === 'salgado' ? 'Menu Principal' : 'Menu Sobremesas';

    // State Updates
    menuAtual = tipo === 'salgado' ? menuSalgado : menuDoce;
    UI.gerarBotoes(menuAtual, trocarItem);

    if (mudouContexto) {
        trocarItem(0);
    } else {
        trocarItem(indiceAtual);
    }
}

function checkLost() {
    setTimeout(() => {
        if ((!markerSalgado || !markerSalgado.object3D.visible) &&
            (!markerDoce || !markerDoce.object3D.visible)) {
            uiContainer.classList.add('inativo');
            badge.style.display = 'none';
        }
    }, 500);
}

// --- LISTENERS DOS MARCADORES ---
if (markerSalgado) {
    markerSalgado.addEventListener('markerFound', () => trocarContexto('salgado'));
    markerSalgado.addEventListener('markerLost', () => checkLost());
}

if (markerDoce) {
    markerDoce.addEventListener('markerFound', () => trocarContexto('doce'));
    markerDoce.addEventListener('markerLost', () => checkLost());
}