// --- DOM MANIPULATION ---
export function gerarBotoes(lista, callbackTrocarItem) {
    const container = document.getElementById('botoes-container');
    container.innerHTML = '';
    lista.forEach((item, index) => {
        const btn = document.createElement('button');
        btn.className = 'btn-prato';
        btn.innerText = item.nome;
        btn.onclick = () => callbackTrocarItem(index);
        container.appendChild(btn);
    });
}

export function atualizarCardInfo(item) {
    document.getElementById('txt-nome').innerText = item.nome;
    document.getElementById('txt-preco').innerText = item.preco;
    document.getElementById('txt-desc').innerText = item.desc;

    const ul = document.getElementById('lista-ul');
    ul.innerHTML = '';
    item.ing.forEach(i => {
        const li = document.createElement('li');
        li.innerText = i;
        ul.appendChild(li);
    });
}

export function highlightBotao(index) {
    const btns = document.querySelectorAll('.btn-prato');
    btns.forEach((btn, i) => {
        if (i === index) btn.classList.add('active');
        else btn.classList.remove('active');
    });
}

// --- VIDEO & INGREDIENTES ---
let listaAberta = false;
export function toggleIng() {
    listaAberta = !listaAberta;
    const lista = document.getElementById('lista-box');
    if (listaAberta) lista.classList.add('ativo');
    else lista.classList.remove('ativo');
}

export function toggleVideo(abrir, urlVideo = '') {
    const pip = document.getElementById('pip-window');
    const player = document.getElementById('player');

    if (abrir) {
        if (urlVideo) player.src = urlVideo;
        pip.classList.add('show');
        player.play();
    } else {
        player.pause();
        pip.classList.remove('show');
    }
}

// --- DRAG & RESIZE LOGIC ---
export function initDragAndResize() {
    const pipWindow = document.getElementById("pip-window");
    const dragHandle = document.getElementById("pip-drag-handle");
    const resizeHandle = document.getElementById("pip-resize-handle");

    let isDragging = false;
    let currentX, currentY, initialX, initialY, xOffset = 0, yOffset = 0;

    // Drag Events
    if (dragHandle) {
        const dragStart = (e) => {
            if (e.type === "touchstart") {
                initialX = e.touches[0].clientX - xOffset;
                initialY = e.touches[0].clientY - yOffset;
            } else {
                initialX = e.clientX - xOffset;
                initialY = e.clientY - yOffset;
            }
            if (e.target.closest('#pip-drag-handle')) isDragging = true;
        };
        const dragEnd = () => { initialX = currentX; initialY = currentY; isDragging = false; };
        const drag = (e) => {
            if (isDragging) {
                e.preventDefault();
                if (e.type === "touchmove") {
                    currentX = e.touches[0].clientX - initialX;
                    currentY = e.touches[0].clientY - initialY;
                } else {
                    currentX = e.clientX - initialX;
                    currentY = e.clientY - initialY;
                }
                xOffset = currentX; yOffset = currentY;
                pipWindow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
            }
        };

        dragHandle.addEventListener("touchstart", dragStart, { passive: false });
        dragHandle.addEventListener("touchend", dragEnd, { passive: false });
        dragHandle.addEventListener("touchmove", drag, { passive: false });
        dragHandle.addEventListener("mousedown", dragStart);
        dragHandle.addEventListener("mouseup", dragEnd);
        document.addEventListener("mousemove", drag);
    }

    // Resize Events
    let isResizing = false;
    let originalWidth = 0, originalMouseX = 0;

    if (resizeHandle) {
        const resizeStart = (e) => {
            e.preventDefault(); isResizing = true;
            originalWidth = parseFloat(getComputedStyle(pipWindow).width);
            originalMouseX = e.type === "touchstart" ? e.touches[0].pageX : e.pageX;
        };
        const resize = (e) => {
            if (isResizing) {
                const currentMouseX = e.type === "touchmove" ? e.touches[0].pageX : e.pageX;
                const widthChange = currentMouseX - originalMouseX;
                pipWindow.style.width = (originalWidth + widthChange) + 'px';
            }
        };
        const resizeEnd = () => { isResizing = false; };

        resizeHandle.addEventListener("touchstart", resizeStart, { passive: false });
        resizeHandle.addEventListener("touchend", resizeEnd, { passive: false });
        resizeHandle.addEventListener("touchmove", resize, { passive: false });
        resizeHandle.addEventListener("mousedown", resizeStart);
        document.addEventListener("mouseup", resizeEnd);
        document.addEventListener("mousemove", resize);
    }
}