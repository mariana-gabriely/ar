export function trocarModelo3D(nomeModelo, escala, tipoAtual) {
    const container = tipoAtual === 'salgado'
        ? document.getElementById('conteudo-salgado')
        : document.getElementById('conteudo-kashipan');

    if (!container) return;

    // Remover modelo anterior (mantendo o sistema de fumaça se existir)
    const modeloAnterior = container.querySelector('.modelo-3d');
    if (modeloAnterior) {
        modeloAnterior.remove();
    }

    const assetId = `#modelo-${nomeModelo}`;
    const asset = document.querySelector(assetId);

    if (!asset) {
        console.error('Asset não encontrado:', assetId);
        return;
    }

    // Criar novo modelo
    const novoModelo = document.createElement('a-entity');
    novoModelo.className = 'modelo-3d';
    novoModelo.setAttribute('gltf-model', assetId);
    novoModelo.setAttribute('shadow', 'cast: true; receive: false');
    novoModelo.setAttribute('animation', 'property: rotation; to: 0 360 0; loop: true; dur: 20000; easing: linear');

    // Inserir
    if (container.firstChild) {
        container.insertBefore(novoModelo, container.firstChild);
    } else {
        container.appendChild(novoModelo);
    }

    // Animação de entrada
    novoModelo.addEventListener('model-loaded', function () {
        this.object3D.scale.set(0.1, 0.1, 0.1);
        setTimeout(() => {
            this.setAttribute('animation__scale', {
                property: 'scale',
                to: `${escala} ${escala} ${escala}`,
                dur: 300,
                easing: 'easeOutQuad'
            });
        }, 50);
    });

    // Fallback
    setTimeout(() => {
        if (novoModelo.object3D && novoModelo.object3D.scale.x < 0.2) {
            novoModelo.object3D.scale.set(escala, escala, escala);
        }
    }, 1000);
}

export function controlarFumaca(ativar, tipoAtual) {
    if (tipoAtual !== 'salgado') return;
    const steamSystem = document.querySelector('#conteudo-salgado [steam-system]');
    if (steamSystem) {
        steamSystem.object3D.visible = ativar;
    }
}