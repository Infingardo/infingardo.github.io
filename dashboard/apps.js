// Elenco delle app della dashboard. Unico file da modificare per aggiungere o togliere un link.
// cat: 'Medicina' | 'Altro'; sub: etichetta del filtro; hue: tinta (0-360) della sottocategoria.
(function (root) {
  'use strict';

  var HUE = {
    Oncologia: 215, Vasi: 0, Cute: 140, GI: 38, IIC: 265, Molecolare: 195,
    Ematologia: 172, Multiorgano: 185, ORL: 85, SNC: 285, Citologia: 160, Altro: 330
  };

  var B = 'https://infingardo.github.io/';
  var APPS = [
    { cat: 'Medicina', sub: 'Vasi',        name: 'Arterie - Biopsia arteria temporale', url: B + 'arteriti/', description: 'Checklist istologica secondo il consensus SCVP 2023 (nessun punteggio)' },
    { cat: 'Medicina', sub: 'Citologia',   name: 'Citologia urinaria - Sistema di Parigi (TPS 2022)', url: B + 'paris-urine/', description: 'Categorizzazione TPS e generazione del referto' },
    { cat: 'Medicina', sub: 'Cute',        name: 'Cute - Dermatiti', url: B + 'dermatiti/', description: 'Dermatopatologia: ranking ragionato dei pattern infiammatori' },
    { cat: 'Medicina', sub: 'Cute',        name: 'Cute - Lesioni spitzoidi', url: B + 'melanoma/', description: 'Spitz vs melanoma: stratificazione del rischio nelle lesioni melanocitiche spitzoidi' },
    { cat: 'Medicina', sub: 'Cute',        name: 'Cute - Neoplasie basaloidi', url: B + 'basaloid-diagnostic-tool/', description: 'DD lesioni basaloidi e BCC' },
    { cat: 'Medicina', sub: 'GI',          name: 'Esofago - Esofagiti', url: B + 'Esofagiti/', description: 'Algoritmo diagnostico istologico per l\'esofagite eosinofila (EoE)' },
    { cat: 'Medicina', sub: 'GI',          name: 'Fegato - Epatiti', url: B + 'Epatiti/', description: 'Referto istologico epatico: scoring (Ishak, NAS, IAIHG) e pattern morfologico' },
    { cat: 'Medicina', sub: 'Oncologia',   name: 'Ghiandole Salivari - Neoplasie', url: B + 'ghiandole_salivari/', description: 'Orientamento diagnostico: gestione, fenotipo ed entità compatibili' },
    { cat: 'Medicina', sub: 'IIC',         name: 'IIC - Generale (CUP)', url: B + 'IHC/', description: 'Motore di supporto alla diagnosi differenziale in anatomia patologica' },
    { cat: 'Medicina', sub: 'IIC',         name: 'IIC - p53', url: B + 'p53/', description: 'Quando richiedere p53 IHC e come interpretarla (pattern-based)' },
    { cat: 'Medicina', sub: 'IIC',         name: 'IIC - PDL-1', url: B + 'PDL1/', description: 'Valutazione IHC di PD-L1: clone, metodo di scoring, cutoff e referto' },
    { cat: 'Medicina', sub: 'IIC',         name: 'Immunoistochimica - HER2', url: B + 'HER2/', description: 'Calcolatore didattico HER2 con protocolli espliciti' },
    { cat: 'Medicina', sub: 'GI',          name: 'Intestino - Malattie infiammatorie', url: B + 'IBD/', description: 'Supporto decisionale per la diagnosi istologica delle malattie infiammatorie croniche intestinali' },
    { cat: 'Medicina', sub: 'Ematologia',  name: 'Linfonodo - Linfomi (LNH e HL)', url: B + 'LNH/', description: 'Algoritmo diagnostico LNH e HL — B, T/NK, Hodgkin (WHO-HAEM5 / ICC 2022)' },
    { cat: 'Medicina', sub: 'Oncologia',   name: 'Mammella - TILs (sTILs)', url: B + 'TILS/', description: 'Atlante pratico per la valutazione dei linfociti infiltranti lo stroma (IBCWG)' },
    { cat: 'Medicina', sub: 'Ematologia',  name: 'Midollo Osseo - Neoplasie mieloidi croniche', url: B + 'NMC/', description: 'Collegio diagnostico su biopsia osteomidollare (WHO-HAEM5 2022)' },
    { cat: 'Medicina', sub: 'Multiorgano', name: 'Multiorgano - IgG4-RD', url: B + 'IgG4/', description: 'Supporto istopatologico per sospetta malattia IgG4-correlata: pattern, IHC, referto' },
    { cat: 'Medicina', sub: 'Molecolare',  name: 'NGS', url: B + 'NGS/', description: 'Supporto decisionale per il pannello NGS Diatech Pharmacogenetics (SNV, fusioni, CNV, MSI)' },
    { cat: 'Medicina', sub: 'ORL',         name: 'ORL - Polipi', url: B + 'polipi/', description: 'Polipi nasosinusali (CRSwNP): endotipi EPOS 2020 e candidabilità ai biologici' },
    { cat: 'Medicina', sub: 'Multiorgano', name: 'Placenta - Esame macro e microscopico', url: B + 'placenta/', description: 'Refertazione istologica e algoritmo diagnostico' },
    { cat: 'Medicina', sub: 'SNC',         name: 'Sistema Nervoso Centrale - Gliomi', url: B + 'snc-diagnostic-tool/', description: 'Gliomi e meningiomi (WHO CNS5 2021): morfologia, IHC, NGS' },
    { cat: 'Medicina', sub: 'GI',          name: 'Stomaco - Gastriti (USS e OLGA)', url: B + 'Gastriti/', description: 'Patologie gastriche e Helicobacter pylori' },
    { cat: 'Medicina', sub: 'Oncologia',   name: 'TNM 9ª Ed. - Stadiazione oncologica', url: B + 'TNM/', description: 'Classificazione TNM 9ª ed. UICC (2025): staging interattivo e referto' },
    { cat: 'Medicina', sub: 'Oncologia',   name: 'Urotelio - Proliferazioni e neoplasie', url: B + 'Urologia/urotelio/', description: 'Checklist WHO 2022 (5ª ed.) delle proliferazioni e neoplasie uroteliali' },

    { cat: 'Altro', sub: 'Altro', name: 'Bretagna + Normandia 2026', url: B + 'bretagna-normandia-2026/', description: 'Dossier di viaggio interattivo, 1-13 agosto 2026' },
    { cat: 'Altro', sub: 'Altro', name: 'Dizionario Sinonimi', url: B + 'sinonimi-dizionario/', description: 'Dizionario dei sinonimi' },
    { cat: 'Altro', sub: 'Altro', name: 'Enigmistica', url: B + 'Enigmistica/', description: 'Giochi di parole e rebus' },
    { cat: 'Altro', sub: 'Altro', name: 'GeoBussola', url: B + 'GeoBussola/', description: 'La sfida delle capitali' },
    { cat: 'Altro', sub: 'Altro', name: 'Incroci equini', url: B + 'equini-breeding-app/', description: 'Gestione allevamento equini' },
        { cat: 'Altro', sub: 'Altro', name: 'NutriLens', url: B + 'NutriLens/', description: 'Valutazione clinico-nutrizionale per porzione' },
    { cat: 'Altro', sub: 'Altro', name: 'Scacco Sprint', url: B + 'scacco-sprint/', description: 'Laboratorio di scacchi offline: posizioni e ripasso degli errori' }
  ];

  var DATA = { apps: APPS, hue: HUE, cats: ['Medicina', 'Altro'] };
  if (typeof module !== 'undefined' && module.exports) module.exports = DATA;
  else root.DASH_DATA = DATA;
})(typeof self !== 'undefined' ? self : this);
