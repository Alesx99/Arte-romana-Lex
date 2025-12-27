// Variabili globali
let nodes = [...initialData.nodes];
let arrows = [...initialData.arrows];
let selectedNode = null;
let isDragging = false;
let dragOffset = { x: 0, y: 0 };
let startX = 0, startY = 0;
let nextNodeId = Math.max(...nodes.map(n => n.id)) + 1;
let arrowsVisible = true;

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const tooltip = document.getElementById('tooltip');

// Inizializza il testo del pulsante e altre impostazioni al caricamento
document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('toggleArrowsBtn');
    if (btn) {
        btn.textContent = '👁️ Nascondi Frecce';
    }

    // Inizializza il diagramma
    init();

    // Carica le descrizioni salvate dal localStorage
    const savedNodeInfo = localStorage.getItem('nodeInfo');
    if (savedNodeInfo) {
        try {
            const loadedNodeInfo = JSON.parse(savedNodeInfo);
            // Unisci le descrizioni caricate con quelle predefinite
            Object.assign(nodeInfo, loadedNodeInfo);
            console.log('Descrizioni caricate dal localStorage');
        } catch (error) {
            console.error('Errore nel caricamento delle descrizioni:', error);
        }
    }

    // Setup Drag & Drop sul canvas per caricare file
    setupFileDragAndDrop();
});

// Inizializzazione
function init() {
    render();
    setupEventListeners();
}

// Setup Drag & Drop per caricamento file
function setupFileDragAndDrop() {
    const container = document.querySelector('.container');

    container.addEventListener('dragover', function(e) {
        e.preventDefault();
        e.stopPropagation();
        container.style.boxShadow = '0 0 50px rgba(102, 126, 234, 0.6)';
    });

    container.addEventListener('dragleave', function(e) {
        e.preventDefault();
        e.stopPropagation();
        container.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.1)';
    });

    container.addEventListener('drop', function(e) {
        e.preventDefault();
        e.stopPropagation();
        container.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.1)';

        const file = e.dataTransfer.files[0];
        if (file && file.name.endsWith('.json')) {
            loadDiagramFromFile(file);
        } else {
            alert('Per favore rilascia un file JSON valido.');
        }
    });
}

// Setup event listeners
function setupEventListeners() {
    // Aggiungi event listener per il click sul canvas per deselezionare
    canvas.addEventListener('click', function(e) {
        // Se clicchi sul canvas (non su un nodo), deseleziona
        if (e.target === canvas) {
            selectedNode = null;
            updateNodeSelection();
            render();
        }
    });

    // Aggiungi event listener globali per il drag
    document.addEventListener('mousemove', handleGlobalMouseMove);
    document.addEventListener('mouseup', handleGlobalMouseUp);
}

// Gestione eventi mouse
function handleGlobalMouseMove(e) {
    if (selectedNode && isDragging) {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        selectedNode.x = x - dragOffset.x;
        selectedNode.y = y - dragOffset.y;
        render();
    }
}

function handleGlobalMouseUp() {
    isDragging = false;
    // Reset delle variabili di drag
    // Nota: non resettiamo selectedNode qui per permettere la selezione
    render();
}

// Funzioni di utilità
function getNodeAtPosition(x, y) {
    return nodes.find(node =>
        x >= node.x && x <= node.x + 120 &&
        y >= node.y && y <= node.y + 60
    );
}

function updateNodeSelection() {
    nodes.forEach(node => {
        const element = document.querySelector(`[data-node-id="${node.id}"]`);
        if (element) {
            element.classList.toggle('selected', node === selectedNode);
        }
    });
}

// Rendering
function render() {
    // Pulisci canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Rimuovi tutte le frecce esistenti
    const existingArrows = document.querySelectorAll('.arrow');
    existingArrows.forEach(arrow => arrow.remove());

    // Rimuovi tutte le icone info esterne esistenti
    const existingInfoIcons = document.querySelectorAll('.info-icon-external');
    existingInfoIcons.forEach(icon => icon.remove());

    // Disegna frecce solo se visibili
    if (arrowsVisible) {
        arrows.forEach(arrow => {
            drawArrow(arrow);
        });
    }

    // Rimuovi tutti i nodi esistenti
    const existingNodes = document.querySelectorAll('.node');
    existingNodes.forEach(node => node.remove());

    // Disegna nodi
    nodes.forEach(node => {
        drawNode(node);
    });
}

function drawNode(node) {
    const element = document.createElement('div');
    element.className = `node ${node.type}`;
    element.style.left = node.x + 'px';
    element.style.top = node.y + 'px';
    element.setAttribute('data-node-id', node.id);

    if (node === selectedNode) {
        element.classList.add('selected');
    }

    // Contenuto semplice del nodo senza icona info interna
    element.innerHTML = `<div class="node-text">${node.text}</div>`;

    // Aggiungi event listener per il drag sul nodo principale
    element.addEventListener('mousedown', function(e) {
        e.stopPropagation(); // Previeni la propagazione al canvas
        console.log('Mouse down su nodo:', node.id, node.text);
        selectedNode = node;
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        const rect = canvas.getBoundingClientRect();
        dragOffset.x = e.clientX - rect.left - node.x;
        dragOffset.y = e.clientY - rect.top - node.y;
        updateNodeSelection();
        render();
    });

    // Aggiungi event listener per il doppio click sul nodo
    element.addEventListener('dblclick', function(e) {
        e.stopPropagation(); // Previeni la propagazione al canvas
        console.log('Doppio click su nodo:', node.id, node.text);
        selectedNode = node;
        updateNodeSelection();
        render();
        editNode(node);
    });

    document.getElementById('canvasContainer').appendChild(element);

    // Crea icona info esterna al box del nodo
    const infoIcon = document.createElement('div');
    infoIcon.className = 'info-icon-external';
    infoIcon.innerHTML = 'ℹ️';
    infoIcon.title = 'Informazioni';
    infoIcon.tabIndex = 0; // Rende l'elemento focusable
    infoIcon.style.position = 'absolute';
    // Posiziona l'icona a destra del nodo (120px di larghezza minima + 8px di spazio)
    infoIcon.style.left = (node.x + 120 + 8) + 'px';
    // Posiziona l'icona al centro verticale del nodo (60px di altezza stimata)
    infoIcon.style.top = (node.y + 30 - 12) + 'px';
    infoIcon.style.width = '24px';
    infoIcon.style.height = '24px';
    infoIcon.style.backgroundColor = '#667eea';
    infoIcon.style.border = '2px solid #333';
    infoIcon.style.borderRadius = '50%';
    infoIcon.style.display = 'flex';
    infoIcon.style.alignItems = 'center';
    infoIcon.style.justifyContent = 'center';
    infoIcon.style.cursor = 'pointer';
    infoIcon.style.fontSize = '14px';
    infoIcon.style.color = '#fff';
    infoIcon.style.zIndex = '1001';
    infoIcon.style.boxShadow = '0 2px 6px rgba(0,0,0,0.3)';
    infoIcon.style.transition = 'all 0.2s ease';

    // Hover effect
    infoIcon.addEventListener('mouseenter', () => {
        infoIcon.style.transform = 'scale(1.1)';
        infoIcon.style.backgroundColor = '#5a6fd8';
        infoIcon.style.boxShadow = '0 4px 8px rgba(0,0,0,0.4)';
    });

    infoIcon.addEventListener('mouseleave', () => {
        infoIcon.style.transform = 'scale(1)';
        infoIcon.style.backgroundColor = '#667eea';
        infoIcon.style.boxShadow = '0 2px 6px rgba(0,0,0,0.3)';
    });

    // Click event per il popup
    infoIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        console.log('Click su icona info per nodo:', node.id);
        showInfoPopupById(node.id);
    });

    // Mouseup event per assicurarsi che il click venga registrato
    infoIcon.addEventListener('mouseup', (e) => {
        e.stopPropagation();
        e.preventDefault();
        showInfoPopupById(node.id);
    });

    // Touch event per dispositivi mobili
    infoIcon.addEventListener('touchstart', (e) => {
        e.stopPropagation();
        e.preventDefault();
        showInfoPopupById(node.id);
    });

    // Keyboard event per accessibilità
    infoIcon.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.stopPropagation();
            e.preventDefault();
            showInfoPopupById(node.id);
        }
    });

    document.getElementById('canvasContainer').appendChild(infoIcon);
}

function drawArrow(arrow) {
    const fromNode = nodes.find(n => n.id === arrow.from);
    const toNode = nodes.find(n => n.id === arrow.to);

    if (!fromNode || !toNode) return;

    const fromX = fromNode.x + 60;
    const fromY = fromNode.y + 30;
    const toX = toNode.x + 60;
    const toY = toNode.y + 30;

    // Calcola punti di controllo per curva
    const dx = toX - fromX;
    const dy = toY - fromY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const offset = Math.min(distance * 0.2, 30);

    const controlX = fromX + dx * 0.5;
    const controlY = fromY + dy * 0.5 + offset;

    // Crea elemento SVG per la freccia
    const arrowElement = document.createElement('div');
    arrowElement.className = 'arrow';
    arrowElement.style.left = '0px';
    arrowElement.style.top = '0px';
    arrowElement.style.width = canvas.width + 'px';
    arrowElement.style.height = canvas.height + 'px';

    const svg = `
        <svg width="${canvas.width}" height="${canvas.height}">
            <defs>
                <marker id="arrowhead" markerWidth="8" markerHeight="6"
                        refX="7" refY="3" orient="auto">
                    <polygon points="0 0, 8 3, 0 6" fill="#2c3e50"/>
                </marker>
            </defs>
            <path d="M ${fromX} ${fromY} Q ${controlX} ${controlY} ${toX} ${toY}"
                  stroke="#2c3e50" stroke-width="2" fill="none" marker-end="url(#arrowhead)"/>
            ${arrow.label ? `<text x="${controlX}" y="${controlY - 8}" text-anchor="middle"
                font-size="10" fill="#2c3e50" font-weight="600">${arrow.label}</text>` : ''}
        </svg>
    `;

    arrowElement.innerHTML = svg;
    document.getElementById('canvasContainer').appendChild(arrowElement);
}

// Funzioni per i controlli
function addNode() {
    document.getElementById('modalTitle').textContent = 'Aggiungi Nodo';
    document.getElementById('nodeText').value = '';
    document.getElementById('nodeType').value = 'architecture';
    document.getElementById('nodeX').value = '100';
    document.getElementById('nodeY').value = '100';
    document.getElementById('nodeModal').style.display = 'block';
}

function editSelected() {
    if (!selectedNode) {
        alert('Seleziona prima un nodo da modificare');
        return;
    }
    editNode(selectedNode);
}

function editNode(node) {
    document.getElementById('modalTitle').textContent = 'Modifica Nodo';
    document.getElementById('nodeText').value = node.text;
    document.getElementById('nodeType').value = node.type;
    document.getElementById('nodeX').value = node.x;
    document.getElementById('nodeY').value = node.y;
    document.getElementById('nodeModal').style.display = 'block';
}

function saveNode() {
    const text = document.getElementById('nodeText').value.trim();
    const type = document.getElementById('nodeType').value;
    const x = parseInt(document.getElementById('nodeX').value);
    const y = parseInt(document.getElementById('nodeY').value);

    if (!text) {
        alert('Inserisci un testo per il nodo');
        return;
    }

    if (selectedNode) {
        // Modifica nodo esistente
        selectedNode.text = text;
        selectedNode.type = type;
        selectedNode.x = x;
        selectedNode.y = y;
    } else {
        // Aggiungi nuovo nodo
        const newNode = {
            id: nextNodeId++,
            text: text,
            type: type,
            x: x,
            y: y
        };
        nodes.push(newNode);
    }

    closeModal();
    render();
}

function addArrow() {
    const fromSelect = document.getElementById('arrowFrom');
    const toSelect = document.getElementById('arrowTo');

    fromSelect.innerHTML = '';
    toSelect.innerHTML = '';

    nodes.forEach(node => {
        const fromOption = document.createElement('option');
        fromOption.value = node.id;
        fromOption.textContent = node.text;
        fromSelect.appendChild(fromOption);

        const toOption = document.createElement('option');
        toOption.value = node.id;
        toOption.textContent = node.text;
        toSelect.appendChild(toOption);
    });

    document.getElementById('arrowLabel').value = '';
    document.getElementById('arrowModal').style.display = 'block';
}

function saveArrow() {
    const from = parseInt(document.getElementById('arrowFrom').value);
    const to = parseInt(document.getElementById('arrowTo').value);
    const label = document.getElementById('arrowLabel').value.trim();

    if (from === to) {
        alert('Non puoi creare una freccia da un nodo a se stesso');
        return;
    }

    const newArrow = { from, to, label };
    arrows.push(newArrow);

    closeModal();
    render();
}

function deleteSelected() {
    if (!selectedNode) {
        alert('Seleziona prima un nodo da eliminare');
        return;
    }

    if (confirm(`Sei sicuro di voler eliminare il nodo "${selectedNode.text}"?`)) {
        // Rimuovi nodo
        nodes = nodes.filter(n => n.id !== selectedNode.id);

        // Rimuovi frecce collegate
        arrows = arrows.filter(a => a.from !== selectedNode.id && a.to !== selectedNode.id);

        selectedNode = null;
        render();
    }
}

function closeModal() {
    document.getElementById('nodeModal').style.display = 'none';
    document.getElementById('arrowModal').style.display = 'none';
    document.getElementById('descriptionModal').style.display = 'none';
}

function saveDiagram() {
    // Salviamo sia i dati del diagramma che le descrizioni
    const data = {
        nodes,
        arrows,
        nodeInfo
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'diagramma_arte_romana_completo.json';
    a.click();
    URL.revokeObjectURL(url);
}

function loadDiagram() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            loadDiagramFromFile(file);
        }
    };
    input.click();
}

function loadDiagramFromFile(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);

            // Supporto retrocompatibile per vecchi file che hanno solo nodes/arrows o solo nodeInfo
            if (data.nodes) nodes = data.nodes;
            if (data.arrows) arrows = data.arrows;

            // Se c'è nodeInfo nel file, aggiorniamo anche quello
            if (data.nodeInfo) {
                Object.assign(nodeInfo, data.nodeInfo);
                localStorage.setItem('nodeInfo', JSON.stringify(nodeInfo));
            } else if (!data.nodes && !data.arrows && !data.nodeInfo) {
                // Forse è solo un file di nodeInfo (vecchio formato esportazione)
                // Controlliamo se ha chiavi numeriche che sembrano ID
                const keys = Object.keys(data);
                if (keys.length > 0 && !isNaN(parseInt(keys[0]))) {
                     Object.assign(nodeInfo, data);
                     localStorage.setItem('nodeInfo', JSON.stringify(nodeInfo));
                     alert('Descrizioni importate con successo!');
                }
            }

            nextNodeId = Math.max(...nodes.map(n => n.id), 0) + 1;
            selectedNode = null;
            render();
            alert('Diagramma caricato con successo!');
        } catch (error) {
            alert('Errore nel caricamento del file: ' + error.message);
        }
    };
    reader.readAsText(file);
}

function resetDiagram() {
    if (confirm('Sei sicuro di voler resettare il diagramma? Questo cancellerà tutte le modifiche.')) {
        nodes = [...initialData.nodes];
        arrows = [...initialData.arrows];
        nextNodeId = Math.max(...nodes.map(n => n.id)) + 1;
        selectedNode = null;
        render();
    }
}

// Funzioni per modificare le descrizioni
function editDescriptions() {
    const select = document.getElementById('descriptionNodeSelect');
    select.innerHTML = '';

    nodes.forEach(node => {
        const option = document.createElement('option');
        option.value = node.id;
        option.textContent = `${node.text} (ID: ${node.id})`;
        select.appendChild(option);
    });

    // Se c'è un nodo selezionato, selezionalo nel dropdown
    if (selectedNode) {
        select.value = selectedNode.id;
        loadNodeDescription(selectedNode.id);
    } else {
        // Altrimenti carica la descrizione del primo nodo
        if (nodes.length > 0) {
            select.value = nodes[0].id;
            loadNodeDescription(nodes[0].id);
        }
    }

    document.getElementById('descriptionModal').style.display = 'block';
}

function loadNodeDescription(nodeId) {
    const info = nodeInfo[nodeId];
    if (info) {
        document.getElementById('descriptionTitle').value = info.title || '';
        document.getElementById('descriptionText').value = info.description || '';
        document.getElementById('descriptionPeriod').value = info.period || '';
        document.getElementById('descriptionFeatures').value = info.features || '';
        document.getElementById('descriptionFunction').value = info.function || '';
        document.getElementById('descriptionPurpose').value = info.purpose || '';
        document.getElementById('descriptionType').value = info.type || '';
        document.getElementById('descriptionTechnique').value = info.technique || '';
        document.getElementById('descriptionMedium').value = info.medium || '';
        document.getElementById('descriptionLocation').value = info.location || '';
        document.getElementById('descriptionMaterial').value = info.material || '';
        document.getElementById('descriptionExample').value = info.example || '';
    } else {
        // Pulisci tutti i campi se non ci sono informazioni
        document.getElementById('descriptionTitle').value = '';
        document.getElementById('descriptionText').value = '';
        document.getElementById('descriptionPeriod').value = '';
        document.getElementById('descriptionFeatures').value = '';
        document.getElementById('descriptionFunction').value = '';
        document.getElementById('descriptionPurpose').value = '';
        document.getElementById('descriptionType').value = '';
        document.getElementById('descriptionTechnique').value = '';
        document.getElementById('descriptionMedium').value = '';
        document.getElementById('descriptionLocation').value = '';
        document.getElementById('descriptionMaterial').value = '';
        document.getElementById('descriptionExample').value = '';
    }
}

function saveDescription() {
    const nodeId = parseInt(document.getElementById('descriptionNodeSelect').value);
    const title = document.getElementById('descriptionTitle').value.trim();
    const description = document.getElementById('descriptionText').value.trim();
    const period = document.getElementById('descriptionPeriod').value.trim();
    const features = document.getElementById('descriptionFeatures').value.trim();
    const function_ = document.getElementById('descriptionFunction').value.trim();
    const purpose = document.getElementById('descriptionPurpose').value.trim();
    const type = document.getElementById('descriptionType').value.trim();
    const technique = document.getElementById('descriptionTechnique').value.trim();
    const medium = document.getElementById('descriptionMedium').value.trim();
    const location = document.getElementById('descriptionLocation').value.trim();
    const material = document.getElementById('descriptionMaterial').value.trim();
    const example = document.getElementById('descriptionExample').value.trim();

    if (!title || !description) {
        alert('Il titolo e la descrizione principale sono obbligatori');
        return;
    }

    // Crea o aggiorna l'oggetto delle informazioni del nodo
    const nodeInfoObj = {
        title: title,
        description: description
    };

    // Aggiungi campi opzionali solo se non vuoti
    if (period) nodeInfoObj.period = period;
    if (features) nodeInfoObj.features = features;
    if (function_) nodeInfoObj.function = function_;
    if (purpose) nodeInfoObj.purpose = purpose;
    if (type) nodeInfoObj.type = type;
    if (technique) nodeInfoObj.technique = technique;
    if (medium) nodeInfoObj.medium = medium;
    if (location) nodeInfoObj.location = location;
    if (material) nodeInfoObj.material = material;
    if (example) nodeInfoObj.example = example;

    // Aggiorna nodeInfo
    nodeInfo[nodeId] = nodeInfoObj;

    // Salva nel localStorage
    localStorage.setItem('nodeInfo', JSON.stringify(nodeInfo));

    alert('Descrizione salvata con successo!');
    closeModal();
}

// Event listener per cambiare nodo nel modal delle descrizioni
document.addEventListener('DOMContentLoaded', function() {
    const descriptionNodeSelect = document.getElementById('descriptionNodeSelect');
    if (descriptionNodeSelect) {
        descriptionNodeSelect.addEventListener('change', function() {
            const nodeId = parseInt(this.value);
            loadNodeDescription(nodeId);
        });
    }
});

// Funzioni per esportare e importare descrizioni
function exportDescriptions() {
    const data = JSON.stringify(nodeInfo, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'descrizioni_arte_romana.json';
    a.click();
    URL.revokeObjectURL(url);
    alert('Descrizioni esportate con successo!');
}

function importDescriptions() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            loadDiagramFromFile(file);
        }
    };
    input.click();
}

// Funzioni per il popup informativo
function showInfoPopupById(nodeId) {
    const parsedId = parseInt(nodeId);

    const node = nodes.find(n => n.id === parsedId);
    if (node) {
        showInfoPopup(node);
    } else {
        // Fallback
        const nodeAlt = nodes.find(n => n.id == nodeId);
        if (nodeAlt) {
            showInfoPopup(nodeAlt);
        }
    }
}

function showInfoPopup(node) {
    console.log('showInfoPopup chiamata per nodo:', node.id, node.text);
    const info = nodeInfo[node.id];
    if (!info) {
        console.log('Nessuna informazione disponibile per il nodo:', node.id);
        alert('Nessuna informazione disponibile per questo elemento');
        return;
    }

    const popup = document.getElementById('infoPopup');
    const title = document.getElementById('popupTitle');
    const content = document.getElementById('popupContent');

    if (!popup || !title || !content) return;

    title.textContent = info.title;

    let contentHTML = `<p><strong>${info.description}</strong></p>`;

    // Aggiungi informazioni specifiche se disponibili
    if (info.period) contentHTML += `<p><strong>Periodo:</strong> ${info.period}</p>`;
    if (info.features) contentHTML += `<p><strong>Caratteristiche:</strong> ${info.features}</p>`;
    if (info.capacity) contentHTML += `<p><strong>Capacità:</strong> ${info.capacity}</p>`;
    if (info.feature) contentHTML += `<p><strong>Caratteristica:</strong> ${info.feature}</p>`;
    if (info.function) contentHTML += `<p><strong>Funzione:</strong> ${info.function}</p>`;
    if (info.purpose) contentHTML += `<p><strong>Scopo:</strong> ${info.purpose}</p>`;
    if (info.type) contentHTML += `<p><strong>Tipo:</strong> ${info.type}</p>`;
    if (info.technique) contentHTML += `<p><strong>Tecnica:</strong> ${info.technique}</p>`;
    if (info.medium) contentHTML += `<p><strong>Supporto:</strong> ${info.medium}</p>`;
    if (info.location) contentHTML += `<p><strong>Ubicazione:</strong> ${info.location}</p>`;
    if (info.material) contentHTML += `<p><strong>Materiale:</strong> ${info.material}</p>`;
    if (info.types) contentHTML += `<p><strong>Tipi:</strong> ${info.types}</p>`;
    if (info.example) contentHTML += `<p><strong>Esempio:</strong> ${info.example}</p>`;
    if (info.orders) contentHTML += `<p><strong>Ordini:</strong> ${info.orders}</p>`;

    content.innerHTML = contentHTML;

    // Posiziona il popup al centro dello schermo
    popup.style.display = 'block';
    popup.style.left = '50%';
    popup.style.top = '50%';
    popup.style.transform = 'translate(-50%, -50%)';
    popup.style.zIndex = '3000';
}

function closeInfoPopup() {
    document.getElementById('infoPopup').style.display = 'none';
}

// Chiudi popup cliccando fuori
document.addEventListener('click', function(e) {
    const popup = document.getElementById('infoPopup');
    if (popup && popup.style.display === 'block' && e.target === popup) {
        closeInfoPopup();
    }
});

// Funzione per mostrare/nascondere le frecce
function toggleArrows() {
    arrowsVisible = !arrowsVisible;
    const btn = document.getElementById('toggleArrowsBtn');

    if (arrowsVisible) {
        btn.textContent = '👁️ Nascondi Frecce';
        btn.className = 'btn btn-info';
    } else {
        btn.textContent = '👁️ Mostra Frecce';
        btn.className = 'btn btn-info';
    }

    render();
}

// Rendi le funzioni disponibili globalmente
window.showInfoPopupById = showInfoPopupById;
window.showInfoPopup = showInfoPopup;
window.closeInfoPopup = closeInfoPopup;
window.addNode = addNode;
window.addArrow = addArrow;
window.editSelected = editSelected;
window.deleteSelected = deleteSelected;
window.editDescriptions = editDescriptions;
window.exportDescriptions = exportDescriptions;
window.importDescriptions = importDescriptions;
window.saveDiagram = saveDiagram;
window.loadDiagram = loadDiagram;
window.resetDiagram = resetDiagram;
window.toggleArrows = toggleArrows;
window.closeModal = closeModal;
window.saveNode = saveNode;
window.saveArrow = saveArrow;
window.saveDescription = saveDescription;
