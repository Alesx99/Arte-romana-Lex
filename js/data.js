// Dati iniziali dell'Arte Romana con informazioni dettagliate
const nodeInfo = {
    1: {
        title: "Arte Romana",
        description: "L'arte romana si sviluppò dal 753 a.C. al 476 d.C., caratterizzata da realismo, funzionalità e grandiosità. Influenzata dall'arte greca ed etrusca, si distinse per l'uso di materiali come marmo, travertino e laterizio.",
        period: "753 a.C. - 476 d.C."
    },
    2: {
        title: "Architettura",
        description: "L'architettura romana rappresenta uno dei massimi esempi di ingegneria antica. Caratterizzata da archi, volte e cupole, utilizzava tecniche innovative come il calcestruzzo romano.",
        features: "Archi, Volte, Cupole, Calcestruzzo"
    },
    3: {
        title: "Scultura",
        description: "La scultura romana si caratterizzò per il realismo e la ritrattistica. I busti imperiali e le statue celebrative erano strumenti di propaganda politica.",
        features: "Realismo, Ritrattistica, Propaganda"
    },
    4: {
        title: "Pittura",
        description: "La pittura romana includeva affreschi murali, ritratti su tavola e decorazioni parietali. Gli stili pompeiani mostrano la varietà delle tecniche pittoriche.",
        features: "Affreschi, Ritratti, Decorazioni"
    },
    5: {
        title: "Mosaico",
        description: "Il mosaico romano utilizzava tessere di marmo, vetro e pietra per creare decorazioni pavimentali e parietali. I mosaici di Villa del Casale a Piazza Armerina sono esempi eccezionali.",
        features: "Tessere, Pavimenti, Decorazioni"
    },
    6: {
        title: "Colosseo",
        description: "Anfiteatro Flavio (70-80 d.C.), simbolo dell'architettura romana. Poteva ospitare 50.000 spettatori per spettacoli gladiatori e naumachie.",
        period: "70-80 d.C.",
        capacity: "50.000 spettatori"
    },
    7: {
        title: "Pantheon",
        description: "Tempio dedicato a tutti gli dei, ricostruito da Adriano (118-128 d.C.). La cupola in calcestruzzo è un capolavoro di ingegneria antica.",
        period: "118-128 d.C.",
        feature: "Cupola in calcestruzzo"
    },
    8: {
        title: "Foro Romano",
        description: "Centro politico, religioso e commerciale di Roma antica. Conteneva templi, basiliche e monumenti celebrativi come la Colonna di Traiano.",
        function: "Centro politico e religioso"
    },
    9: {
        title: "Statue Imperiali",
        description: "Ritratti ufficiali degli imperatori romani, utilizzati per la propaganda politica. Esempi famosi: Augusto di Prima Porta, Marco Aurelio a cavallo.",
        purpose: "Propaganda politica"
    },
    10: {
        title: "Busti",
        description: "Ritratti scultorei della testa e delle spalle, molto diffusi nell'arte romana. Rappresentavano personaggi illustri e membri delle famiglie aristocratiche.",
        type: "Ritratti scultorei"
    },
    11: {
        title: "Affreschi",
        description: "Pitture murali realizzate su intonaco fresco. Gli affreschi di Pompei mostrano scene mitologiche, paesaggi e vita quotidiana.",
        technique: "Pittura su intonaco fresco"
    },
    12: {
        title: "Ritratti",
        description: "Dipinti su tavola o tela che rappresentavano personaggi. I ritratti del Fayyum in Egitto sono esempi eccezionali di pittura su tavola.",
        medium: "Tavola, Tela, Legno"
    },
    13: {
        title: "Mosaici Pavimentali",
        description: "Decorazioni pavimentali realizzate con tessere colorate. I mosaici di Villa del Casale mostrano scene di caccia e vita quotidiana.",
        location: "Pavimenti, Pareti"
    },
    14: {
        title: "Arco di Costantino",
        description: "Arco trionfale eretto nel 315 d.C. per celebrare la vittoria di Costantino su Massenzio. Decorato con rilievi provenienti da monumenti precedenti.",
        period: "315 d.C.",
        purpose: "Celebrazione vittoria"
    },
    15: {
        title: "Basilica",
        description: "Edificio pubblico per assemblee e tribunali. La basilica di Massenzio è uno degli esempi più grandiosi di architettura romana.",
        function: "Assemblee e tribunali"
    },
    16: {
        title: "Tempio",
        description: "Luogo di culto dedicato agli dei. I templi romani seguivano gli ordini architettonici greci con modifiche proprie.",
        purpose: "Culto religioso"
    },
    17: {
        title: "Terme",
        description: "Complessi termali pubblici per bagni e attività sociali. Le Terme di Caracalla sono uno degli esempi più grandiosi.",
        function: "Bagni pubblici e socialità"
    },
    18: {
        title: "Villa",
        description: "Residenza di campagna delle famiglie aristocratiche. Villa Adriana a Tivoli è un esempio eccezionale di villa imperiale.",
        type: "Residenza aristocratica"
    },
    19: {
        title: "Impero Romano",
        description: "Periodo dal 27 a.C. al 476 d.C. caratterizzato da stabilità politica e grandi opere architettoniche. L'arte raggiunse il massimo splendore.",
        period: "27 a.C. - 476 d.C."
    },
    20: {
        title: "Repubblica",
        description: "Periodo dal 509 a.C. al 27 a.C. in cui Roma si espanse e sviluppò le prime forme di arte pubblica e commemorativa.",
        period: "509 a.C. - 27 a.C."
    },
    21: {
        title: "Arco",
        description: "Elemento architettonico che permette di coprire aperture utilizzando la spinta laterale. Gli archi romani erano costruiti in pietra o calcestruzzo.",
        material: "Pietra, Calcestruzzo"
    },
    22: {
        title: "Volta",
        description: "Struttura curva che copre uno spazio utilizzando la spinta laterale. Le volte a botte e a crociera sono tipiche dell'architettura romana.",
        types: "Volta a botte, Volta a crociera"
    },
    23: {
        title: "Cupola",
        description: "Struttura emisferica che copre uno spazio circolare. La cupola del Pantheon è un capolavoro di ingegneria antica.",
        example: "Cupola del Pantheon"
    },
    24: {
        title: "Ordini Architettonici",
        description: "Sistemi di proporzioni e decorazioni architettoniche. I Romani utilizzarono gli ordini dorico, ionico e corinzio, aggiungendo l'ordine composito.",
        orders: "Dorico, Ionico, Corinzio, Composito"
    }
};

const initialData = {
    nodes: [
        { id: 1, text: "Arte Romana", type: "period", x: 600, y: 50 },
        { id: 2, text: "Architettura", type: "architecture", x: 200, y: 150 },
        { id: 3, text: "Scultura", type: "sculpture", x: 400, y: 150 },
        { id: 4, text: "Pittura", type: "painting", x: 600, y: 150 },
        { id: 5, text: "Mosaico", type: "technique", x: 800, y: 150 },
        { id: 6, text: "Colosseo", type: "architecture", x: 100, y: 250 },
        { id: 7, text: "Pantheon", type: "architecture", x: 300, y: 250 },
        { id: 8, text: "Foro Romano", type: "architecture", x: 500, y: 250 },
        { id: 9, text: "Statue Imperiali", type: "sculpture", x: 700, y: 250 },
        { id: 10, text: "Busti", type: "sculpture", x: 900, y: 250 },
        { id: 11, text: "Affreschi", type: "painting", x: 200, y: 350 },
        { id: 12, text: "Ritratti", type: "painting", x: 400, y: 350 },
        { id: 13, text: "Mosaici Pavimentali", type: "technique", x: 600, y: 350 },
        { id: 14, text: "Arco di Costantino", type: "architecture", x: 800, y: 350 },
        { id: 15, text: "Basilica", type: "architecture", x: 100, y: 450 },
        { id: 16, text: "Tempio", type: "architecture", x: 300, y: 450 },
        { id: 17, text: "Terme", type: "architecture", x: 500, y: 450 },
        { id: 18, text: "Villa", type: "architecture", x: 700, y: 450 },
        { id: 19, text: "Impero Romano", type: "period", x: 900, y: 450 },
        { id: 20, text: "Repubblica", type: "period", x: 100, y: 550 },
        { id: 21, text: "Arco", type: "technique", x: 300, y: 550 },
        { id: 22, text: "Volta", type: "technique", x: 500, y: 550 },
        { id: 23, text: "Cupola", type: "technique", x: 700, y: 550 },
        { id: 24, text: "Ordini Architettonici", type: "technique", x: 900, y: 550 }
    ],
    arrows: [
        { from: 1, to: 2, label: "include" },
        { from: 1, to: 3, label: "include" },
        { from: 1, to: 4, label: "include" },
        { from: 1, to: 5, label: "include" },
        { from: 2, to: 6, label: "esempi" },
        { from: 2, to: 7, label: "esempi" },
        { from: 2, to: 8, label: "esempi" },
        { from: 2, to: 14, label: "esempi" },
        { from: 2, to: 15, label: "esempi" },
        { from: 2, to: 16, label: "esempi" },
        { from: 2, to: 17, label: "esempi" },
        { from: 2, to: 18, label: "esempi" },
        { from: 3, to: 9, label: "esempi" },
        { from: 3, to: 10, label: "esempi" },
        { from: 4, to: 11, label: "esempi" },
        { from: 4, to: 12, label: "esempi" },
        { from: 5, to: 13, label: "esempi" },
        { from: 6, to: 21, label: "usa" },
        { from: 7, to: 23, label: "usa" },
        { from: 8, to: 22, label: "usa" },
        { from: 14, to: 21, label: "usa" },
        { from: 15, to: 22, label: "usa" },
        { from: 16, to: 24, label: "usa" },
        { from: 17, to: 22, label: "usa" },
        { from: 18, to: 22, label: "usa" },
        { from: 19, to: 1, label: "periodo" },
        { from: 20, to: 1, label: "periodo" }
    ]
};
