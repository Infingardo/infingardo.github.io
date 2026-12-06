// Elenco delle app della dashboard. Unico file da modificare per aggiungere o togliere un link.
// cat: 'Medicina' | 'Altro'; sub: etichetta del filtro; hue: tinta (0-360) della sottocategoria.
(function (root) {
  'use strict';

  var HUE = {
    Oncologia: 215, Vasi: 0, Cute: 140, GI: 38, IIC: 265, Molecolare: 195,
    Ematologia: 172, Nutrizione: 105, Multiorgano: 185, ORL: 85, SNC: 285, Citologia: 160, Altro: 330
  };

  var B = 'https://infingardo.github.io/';
  var APPS = [
    { cat: 'Medicina', sub: 'Vasi',        name: 'Arterie - Arterite a cellule giganti', url: B + 'arteriti/', description: 'Scoring diagnostico GCA' },
    { cat: 'Medicina', sub: 'Citologia',   name: 'Citologia urinaria - Sistema di Parigi (TPS 2022)', url: B + 'paris-urine/', description: 'Categorizzazione TPS e generazione del referto' },
    { cat: 'Medicina', sub: 'Cute',        name: 'Cute - Dermatiti', url: B + 'dermatiti/', description: 'Patologie dermatologiche infiammatorie' },
    { cat: 'Medicina', sub: 'Cute',        name: 'Cute - Lesioni pigmentate', url: B + 'melanoma/', description: 'Neoplasie melanocitarie' },
    { cat: 'Medicina', sub: 'Cute',        name: 'Cute - Neoplasie basaloidi', url: B + 'basaloid-diagnostic-tool/', description: 'DD lesioni basaloidi e BCC' },
    { cat: 'Medicina', sub: 'GI',          name: 'Esofago - Esofagiti', url: B + 'Esofagiti/', description: 'Patologie esofagee infiammatorie' },
    { cat: 'Medicina', sub: 'GI',          name: 'Fegato - Epatiti', url: B + 'Epatiti/', description: 'Scoring istologico epatico (Ishak, NAS, IAIHG)' },
    { cat: 'Medicina', sub: 'Oncologia',   name: 'Ghiandole Salivari - Neoplasie', url: B + 'ghiandole_salivari/', description: 'DD PA vs ACC e altre neoplasie salivari' },
    { cat: 'Medicina', sub: 'IIC',         name: 'IIC - Generale (CUP)', url: B + 'IHC/', description: 'Diagnostic tool immunoistochimico CUP v2.22' },
    { cat: 'Medicina', sub: 'IIC',         name: 'IIC - p53', url: B + 'p53/', description: 'Genetica oncologica e proteina p53' },
    { cat: 'Medicina', sub: 'IIC',         name: 'IIC - PDL-1', url: B + 'PDL1/', description: 'Biomarcatori oncologici e checkpoint inhibitors' },
    { cat: 'Medicina', sub: 'IIC',         name: 'Immunoistochimica - HER2', url: B + 'HER2/', description: 'Calcolatore didattico HER2 con protocolli espliciti' },
    { cat: 'Medicina', sub: 'GI',          name: 'Intestino - Malattie infiammatorie', url: B + 'IBD/', description: 'Inflammatory Bowel Disease' },
    { cat: 'Medicina', sub: 'Ematologia',  name: 'Linfonodo - Linfomi (LNH e HL)', url: B + 'LNH/', description: 'Algoritmo diagnostico LNH e HL — B, T/NK, Hodgkin (WHO-HAEM5 / ICC 2022)' },
    { cat: 'Medicina', sub: 'Oncologia',   name: 'Mammella - TILs (sTILs)', url: B + 'TILS/', description: 'Atlante pratico per la valutazione dei linfociti infiltranti lo stroma (IBCWG)' },
    { cat: 'Medicina', sub: 'Ematologia',  name: 'Midollo Osseo - Neoplasie mieloproliferative', url: B + 'NMC/', description: 'NMC croniche - patologie ematologiche' },
    { cat: 'Medicina', sub: 'Multiorgano', name: 'Multiorgano - IgG4-RD', url: B + 'IgG4/', description: 'Algoritmo diagnostico malattia correlata IgG4' },
    { cat: 'Medicina', sub: 'Molecolare',  name: 'NGS', url: B + 'NGS/', description: 'Next Generation Sequencing - analisi molecolare' },
    { cat: 'Medicina', sub: 'ORL',         name: 'ORL - Polipi', url: B + 'polipi/', description: 'Algoritmo diagnostico polipi nasali' },
    { cat: 'Medicina', sub: 'Multiorgano', name: 'Placenta - Esame macro e microscopico', url: B + 'placenta/', description: 'Refertazione istologica e algoritmo diagnostico' },
    { cat: 'Medicina', sub: 'SNC',         name: 'Sistema Nervoso Centrale - Gliomi', url: B + 'snc-diagnostic-tool/', description: 'Neoplasie cerebrali WHO 2021' },
    { cat: 'Medicina', sub: 'GI',          name: 'Stomaco - Gastriti (USS e OLGA)', url: B + 'Gastriti/', description: 'Patologie gastriche e Helicobacter pylori' },
    { cat: 'Medicina', sub: 'Oncologia',   name: 'TNM 9ª Ed. - Stadiazione oncologica', url: B + 'TNM/', description: 'Classificazione TNM UICC 2025 — 26 sedi, staging interattivo, referto' },
    { cat: 'Medicina', sub: 'Nutrizione',  name: 'NutriLens', url: B + 'NutriLens/', description: 'Valutazione clinico-nutrizionale per porzione' },
    { cat: 'Medicina', sub: 'Oncologia',   name: 'Urotelio - Proliferazioni e neoplasie', url: B + 'Urologia/urotelio/', description: 'Checklist WHO 2022 (5ª ed.) delle proliferazioni e neoplasie uroteliali' },

    { cat: 'Altro', sub: 'Altro', name: 'Bretagna + Normandia 2026', url: B + 'bretagna-normandia-2026/', description: 'Dossier di viaggio interattivo, 1-13 agosto 2026' },
    { cat: 'Altro', sub: 'Altro', name: 'Dizionario Sinonimi', url: B + 'sinonimi-dizionario/', description: 'Dizionario dei sinonimi' },
    { cat: 'Altro', sub: 'Altro', name: 'Enigmistica', url: B + 'Enigmistica/', description: 'Giochi di parole e rebus' },
    { cat: 'Altro', sub: 'Altro', name: 'GeoBussola', url: B + 'GeoBussola/', description: 'La sfida delle capitali' },
    { cat: 'Altro', sub: 'Altro', name: 'Incroci equini', url: B + 'equini-breeding-app/', description: 'Gestione allevamento equini' },
        { cat: 'Altro', sub: 'Altro', name: 'Scacco Sprint', url: B + 'scacco-sprint/', description: 'Laboratorio di scacchi offline: posizioni e ripasso degli errori' }
  ];

  var DATA = { apps: APPS, hue: HUE, cats: ['Medicina', 'Altro'] };
  if (typeof module !== 'undefined' && module.exports) module.exports = DATA;
  else root.DASH_DATA = DATA;
})(typeof self !== 'undefined' ? self : this);
