const state = {
      startScore: 501,
      outRule: "double",
      matchSets: 3,
      legsPerSet: 3,
      players: [
        { name: "Player 1", score: 501, legWins: 0, setWins: 0, setLegWins: 0 },
        { name: "Player 2", score: 501, legWins: 0, setWins: 0, setLegWins: 0 }
      ],
      currentSet: 1,
      currentLeg: 1,
      currentPlayer: 0,
      currentTurn: [],
      turnStartScore: 501,
      gameOver: false,
      turnHistory: [],
      legHistory: [],
      completedSets: [],
      isDecisionSet: false,
      isDecisionLeg: false,
      activeHistoryLeg: "set-1-leg-1",
      selectedMultiplier: 1,
      setupPlayers: [
        { name: "Player 1" },
        { name: "Player 2" }
      ]
    };

    const translations = {
      en: {
        documentTitle: "Dart Counter",
        languageLabel: "Language",
        newGame: "New game",
        setupIntro: "Choose the starting score, out rule, match format, and names.",
        gameMode: "Game mode",
        outRule: "Out rule",
        matchSets: "Sets in match",
        legsPerSet: "Legs per set",
        oneSet: "1 set",
        sets: "{{n}} sets",
        oneLeg: "1 leg",
        legs: "{{n}} legs",
        singleOut: "Single Out",
        doubleOut: "Double Out",
        masterOut: "Master Out",
        playerSetupAria: "Add or remove players",
        player: "Player {{n}}",
        remove: "Remove",
        removePlayerAria: "Remove player {{n}}",
        maxPlayers: "Maximum 8 players",
        addPlayer: "+ Add player",
        startGame: "Start game",
        currentGame: "Current game",
        gameCanStart: "The game can begin.",
        newGameButton: "New game",
        currentTurn: "Current turn",
        enterDart: "Enter dart",
        inputMethod: "Input method",
        numberFields: "Number fields",
        dartboard: "Dartboard",
        multiplier: "Multiplier",
        selectMultiplier: "Select multiplier",
        single: "Single",
        double: "Double",
        triple: "Triple",
        numbersAria: "Numbers from 0 to 20",
        howTo: "How to use:",
        numberHint: "Select a multiplier, then click a number. After a double or triple, the selection returns to single.",
        interactiveDartboard: "Interactive dartboard",
        miss: "Miss (0)",
        boardHint: "Click or tap a segment. The outer coloured rings are double and triple.",
        thrownDarts: "Thrown darts",
        noDart: "No dart yet",
        turnPoints: "Turn: {{points}} points",
        endTurn: "End turn",
        history: "Game history",
        turns: "Turns",
        legsAria: "Select legs",
        noTurn: "No turn recorded yet.",
        activePlayer: "Active player",
        checkout: "Checkout",
        noCheckout: "No checkout combination calculated yet.",
        notStarted: "No game started yet.",
        matchInfo: "{{score}} · {{outRule}} · Best of {{sets}} sets, {{legs}} legs",
        turnStatus: "{{player}} is throwing · {{set}}, {{leg}}",
        matchWonStatus: "{{player}} wins the match.",
        won: "Won",
        throwing: "Throwing",
        waiting: "Waiting",
        winnerTurn: "{{player}} has won.",
        playersInMatch: "{{n}} players are in the match.",
        maxPlayersStatus: "A maximum of 8 players can take part.",
        setLabel: "Set {{n}}",
        legLabel: "Leg {{n}}",
        decisionSetLabel: "Deciding set {{n}}",
        decisionLegLabel: "Deciding leg {{n}}",
        decisionSuffix: " · Deciding",
        setContinues: "{{set}} continues with {{leg}}.",
        decisionLegStatus: "Tie in the set. {{leg}} decides {{set}}.",
        setBegins: "{{set}} begins.",
        decisionSetStatus: "Tie in sets. A deciding set determines the match.",
        matchWon: "{{player}} wins the match!",
        bustShort: "Bust · 0",
        checkoutShort: "Checkout",
        points: "{{points}} points",
        remaining: "Remaining: {{score}}",
        noDarts: "No darts",
        turnAlreadyFull: "This turn already contains three darts.",
        scoreBelowZero: "The score would fall below 0.",
        restOne: "A remaining score of 1 is not possible with this out rule.",
        invalidFinish: "The last dart does not satisfy the selected out rule.",
        bustStatus: "{{player}}: Bust. {{reason}} The score remains at {{score}}.",
        dartAdded: "{{dart}} entered.",
        turnScored: "{{player}} scored {{points}} points.",
        noDartThrown: "No dart has been thrown yet.",
        turnEnded: "{{player}} ends the turn with {{points}} points.",
        matchScore: "{{legs}} legs total · {{sets}} sets · {{setLegs}} legs in set",
        turnStat: "Turns",
        average: "Average",
        firstNineAverage: "First-nine average",
        checkoutGameWon: "{{player}} has won the game.",
        checkoutWithDarts: "Possible routes with {{n}} darts remaining:",
        noCheckoutLastDart: "No checkout is possible with the last dart.",
        noCheckoutRoute: "No checkout route found.",
        historyPoints: "{{points}} points"
      },
      de: {
        documentTitle: "Dart Counter",
        languageLabel: "Sprache",
        newGame: "Neues Spiel",
        setupIntro: "Wähle Startpunktestand, Out-Regel, Match-Format und die Namen.",
        gameMode: "Spielmodus",
        outRule: "Out-Regel",
        matchSets: "Sets im Match",
        legsPerSet: "Legs pro Set",
        oneSet: "1 Set",
        sets: "{{n}} Sets",
        oneLeg: "1 Leg",
        legs: "{{n}} Legs",
        singleOut: "Single Out",
        doubleOut: "Double Out",
        masterOut: "Master Out",
        playerSetupAria: "Spieler hinzufügen oder entfernen",
        player: "Spieler {{n}}",
        remove: "Entfernen",
        removePlayerAria: "Spieler {{n}} entfernen",
        maxPlayers: "Maximal 8 Spieler",
        addPlayer: "+ Spieler hinzufügen",
        startGame: "Spiel starten",
        currentGame: "Aktuelles Spiel",
        gameCanStart: "Das Spiel kann beginnen.",
        newGameButton: "Neues Spiel",
        currentTurn: "Aktuelle Aufnahme",
        enterDart: "Dart eingeben",
        inputMethod: "Eingabemethode",
        numberFields: "Zahlenfelder",
        dartboard: "Dartscheibe",
        multiplier: "Multiplikator",
        selectMultiplier: "Multiplikator auswählen",
        single: "Single",
        double: "Double",
        triple: "Triple",
        numbersAria: "Zahlen von 0 bis 20",
        howTo: "Bedienung:",
        numberHint: "Multiplikator auswählen und anschließend eine Zahl anklicken. Nach einem Double oder Triple springt die Auswahl automatisch auf Single zurück.",
        interactiveDartboard: "Interaktive Dartscheibe",
        miss: "Fehlwurf (0)",
        boardHint: "Auf ein Segment tippen oder klicken. Die äußeren farbigen Ringe sind Double und Triple.",
        thrownDarts: "Geworfene Darts",
        noDart: "Noch kein Dart",
        turnPoints: "Aufnahme: {{points}} Punkte",
        endTurn: "Aufnahme beenden",
        history: "Spielverlauf",
        turns: "Aufnahmen",
        legsAria: "Legs auswählen",
        noTurn: "Noch keine Aufnahme erfasst.",
        activePlayer: "Aktiver Spieler",
        checkout: "Check-Out",
        noCheckout: "Noch keine Check-Out-Kombination berechnet.",
        notStarted: "Noch kein Spiel gestartet.",
        matchInfo: "{{score}} · {{outRule}} · Best of {{sets}} Sets, {{legs}} Legs",
        turnStatus: "{{player}} ist am Zug · {{set}}, {{leg}}",
        matchWonStatus: "{{player}} gewinnt das Match.",
        won: "Gewonnen",
        throwing: "Am Zug",
        waiting: "Wartet",
        winnerTurn: "{{player}} hat gewonnen.",
        playersInMatch: "{{n}} Spieler sind im Match.",
        maxPlayersStatus: "Es können maximal 8 Spieler teilnehmen.",
        setLabel: "Set {{n}}",
        legLabel: "Leg {{n}}",
        decisionSetLabel: "Entscheidungssatz {{n}}",
        decisionLegLabel: "Entscheidungsleg {{n}}",
        decisionSuffix: " · Entscheidung",
        setContinues: "{{set}} geht weiter mit {{leg}}.",
        decisionLegStatus: "Gleichstand im Set. {{leg}} entscheidet {{set}}.",
        setBegins: "{{set}} beginnt.",
        decisionSetStatus: "Gleichstand bei den Sets. Ein Entscheidungssatz entscheidet das Match.",
        matchWon: "{{player}} gewinnt das Match!",
        bustShort: "Bust · 0",
        checkoutShort: "Checkout",
        points: "{{points}} Punkte",
        remaining: "Rest: {{score}}",
        noDarts: "Keine Darts",
        turnAlreadyFull: "Diese Aufnahme enthält bereits drei Darts.",
        scoreBelowZero: "Der Punktestand würde unter 0 fallen.",
        restOne: "Ein Reststand von 1 ist bei dieser Out-Regel nicht möglich.",
        invalidFinish: "Der letzte Dart erfüllt die gewählte Out-Regel nicht.",
        bustStatus: "{{player}}: Bust. {{reason}} Der Punktestand bleibt bei {{score}}.",
        dartAdded: "{{dart}} wurde eingetragen.",
        turnScored: "{{player}} hat {{points}} Punkte erzielt.",
        noDartThrown: "Es wurde noch kein Dart geworfen.",
        turnEnded: "{{player}} beendet die Aufnahme mit {{points}} Punkten.",
        matchScore: "{{legs}} Legs gesamt · {{sets}} Sets · {{setLegs}} Legs im Set",
        turnStat: "Aufnahmen",
        average: "Average",
        firstNineAverage: "First-Nine Average",
        checkoutGameWon: "{{player}} hat das Spiel gewonnen.",
        checkoutWithDarts: "Mögliche Wege mit {{n}} verbleibenden Darts:",
        noCheckoutLastDart: "Kein Checkout mit dem letzten Dart möglich.",
        noCheckoutRoute: "Kein Checkout-Weg gefunden.",
        historyPoints: "{{points}} Punkte"
      },
      fr: {
        documentTitle: "Compteur de fléchettes",
        languageLabel: "Langue",
        newGame: "Nouvelle partie",
        setupIntro: "Choisis le score de départ, la règle de sortie, le format du match et les noms.",
        gameMode: "Mode de jeu",
        outRule: "Règle de sortie",
        matchSets: "Sets du match",
        legsPerSet: "Legs par set",
        oneSet: "1 set",
        sets: "{{n}} sets",
        oneLeg: "1 leg",
        legs: "{{n}} legs",
        singleOut: "Sortie simple",
        doubleOut: "Sortie double",
        masterOut: "Sortie master",
        playerSetupAria: "Ajouter ou retirer des joueurs",
        player: "Joueur {{n}}",
        remove: "Retirer",
        removePlayerAria: "Retirer le joueur {{n}}",
        maxPlayers: "8 joueurs maximum",
        addPlayer: "+ Ajouter un joueur",
        startGame: "Démarrer la partie",
        currentGame: "Partie en cours",
        gameCanStart: "La partie peut commencer.",
        newGameButton: "Nouvelle partie",
        currentTurn: "Tour actuel",
        enterDart: "Saisir une fléchette",
        inputMethod: "Méthode de saisie",
        numberFields: "Pavé numérique",
        dartboard: "Cible",
        multiplier: "Multiplicateur",
        selectMultiplier: "Choisir le multiplicateur",
        single: "Simple",
        double: "Double",
        triple: "Triple",
        numbersAria: "Nombres de 0 à 20",
        howTo: "Utilisation :",
        numberHint: "Choisis un multiplicateur puis un nombre. Après un double ou un triple, la sélection revient sur simple.",
        interactiveDartboard: "Cible interactive",
        miss: "Raté (0)",
        boardHint: "Appuie ou clique sur un segment. Les anneaux colorés extérieurs sont le double et le triple.",
        thrownDarts: "Fléchettes lancées",
        noDart: "Aucune fléchette",
        turnPoints: "Tour : {{points}} points",
        endTurn: "Terminer le tour",
        history: "Historique",
        turns: "Tours",
        legsAria: "Choisir les legs",
        noTurn: "Aucun tour enregistré.",
        activePlayer: "Joueur actif",
        checkout: "Checkout",
        noCheckout: "Aucune combinaison de checkout calculée.",
        notStarted: "Aucune partie commencée.",
        matchInfo: "{{score}} · {{outRule}} · Best of {{sets}} sets, {{legs}} legs",
        turnStatus: "{{player}} joue · {{set}}, {{leg}}",
        matchWonStatus: "{{player}} gagne le match.",
        won: "Gagné",
        throwing: "À toi",
        waiting: "En attente",
        winnerTurn: "{{player}} a gagné.",
        playersInMatch: "{{n}} joueurs participent au match.",
        maxPlayersStatus: "8 joueurs maximum peuvent participer.",
        setLabel: "Set {{n}}",
        legLabel: "Leg {{n}}",
        decisionSetLabel: "Set décisif {{n}}",
        decisionLegLabel: "Leg décisif {{n}}",
        decisionSuffix: " · Décisif",
        setContinues: "{{set}} continue avec {{leg}}.",
        decisionLegStatus: "Égalité dans le set. {{leg}} décide {{set}}.",
        setBegins: "{{set}} commence.",
        decisionSetStatus: "Égalité des sets. Un set décisif déterminera le match.",
        matchWon: "{{player}} gagne le match !",
        bustShort: "Bust · 0",
        checkoutShort: "Checkout",
        points: "{{points}} points",
        remaining: "Reste : {{score}}",
        noDarts: "Aucune fléchette",
        turnAlreadyFull: "Ce tour contient déjà trois fléchettes.",
        scoreBelowZero: "Le score passerait sous zéro.",
        restOne: "Un score restant de 1 n'est pas possible avec cette règle de sortie.",
        invalidFinish: "La dernière fléchette ne respecte pas la règle de sortie choisie.",
        bustStatus: "{{player}} : bust. {{reason}} Le score reste à {{score}}.",
        dartAdded: "{{dart}} enregistré.",
        turnScored: "{{player}} a marqué {{points}} points.",
        noDartThrown: "Aucune fléchette n'a encore été lancée.",
        turnEnded: "{{player}} termine le tour avec {{points}} points.",
        matchScore: "{{legs}} legs au total · {{sets}} sets · {{setLegs}} legs dans le set",
        turnStat: "Tours",
        average: "Moyenne",
        firstNineAverage: "Moyenne des neuf premières",
        checkoutGameWon: "{{player}} a gagné la partie.",
        checkoutWithDarts: "Parcours possibles avec {{n}} fléchettes restantes :",
        noCheckoutLastDart: "Aucun checkout possible avec la dernière fléchette.",
        noCheckoutRoute: "Aucun checkout trouvé.",
        historyPoints: "{{points}} points"
      },
      it: {
        documentTitle: "Contatore di freccette",
        languageLabel: "Lingua",
        newGame: "Nuova partita",
        setupIntro: "Scegli il punteggio iniziale, la regola di uscita, il formato della partita e i nomi.",
        gameMode: "Modalità di gioco",
        outRule: "Regola di uscita",
        matchSets: "Set della partita",
        legsPerSet: "Leg per set",
        oneSet: "1 set",
        sets: "{{n}} set",
        oneLeg: "1 leg",
        legs: "{{n}} leg",
        singleOut: "Single Out",
        doubleOut: "Double Out",
        masterOut: "Master Out",
        playerSetupAria: "Aggiungi o rimuovi giocatori",
        player: "Giocatore {{n}}",
        remove: "Rimuovi",
        removePlayerAria: "Rimuovi giocatore {{n}}",
        maxPlayers: "Massimo 8 giocatori",
        addPlayer: "+ Aggiungi giocatore",
        startGame: "Avvia partita",
        currentGame: "Partita attuale",
        gameCanStart: "La partita può iniziare.",
        newGameButton: "Nuova partita",
        currentTurn: "Turno attuale",
        enterDart: "Inserisci freccetta",
        inputMethod: "Metodo di inserimento",
        numberFields: "Tasti numerici",
        dartboard: "Bersaglio",
        multiplier: "Moltiplicatore",
        selectMultiplier: "Seleziona moltiplicatore",
        single: "Singolo",
        double: "Doppio",
        triple: "Triplo",
        numbersAria: "Numeri da 0 a 20",
        howTo: "Come usare:",
        numberHint: "Seleziona un moltiplicatore e poi un numero. Dopo un doppio o un triplo, la selezione torna a singolo.",
        interactiveDartboard: "Bersaglio interattivo",
        miss: "Mancato (0)",
        boardHint: "Tocca o fai clic su un segmento. Gli anelli colorati esterni sono doppio e triplo.",
        thrownDarts: "Freccette lanciate",
        noDart: "Nessuna freccetta",
        turnPoints: "Turno: {{points}} punti",
        endTurn: "Termina turno",
        history: "Cronologia della partita",
        turns: "Turni",
        legsAria: "Seleziona i leg",
        noTurn: "Nessun turno registrato.",
        activePlayer: "Giocatore attivo",
        checkout: "Checkout",
        noCheckout: "Nessuna combinazione di checkout calcolata.",
        notStarted: "Nessuna partita iniziata.",
        matchInfo: "{{score}} · {{outRule}} · Best of {{sets}} set, {{legs}} leg",
        turnStatus: "Tocca a {{player}} · {{set}}, {{leg}}",
        matchWonStatus: "{{player}} vince la partita.",
        won: "Vinto",
        throwing: "Tocca a te",
        waiting: "In attesa",
        winnerTurn: "{{player}} ha vinto.",
        playersInMatch: "{{n}} giocatori nella partita.",
        maxPlayersStatus: "Possono partecipare al massimo 8 giocatori.",
        setLabel: "Set {{n}}",
        legLabel: "Leg {{n}}",
        decisionSetLabel: "Set decisivo {{n}}",
        decisionLegLabel: "Leg decisivo {{n}}",
        decisionSuffix: " · Decisivo",
        setContinues: "{{set}} continua con {{leg}}.",
        decisionLegStatus: "Parità nel set. {{leg}} decide {{set}}.",
        setBegins: "Inizia {{set}}.",
        decisionSetStatus: "Parità nei set. Un set decisivo determinerà la partita.",
        matchWon: "{{player}} vince la partita!",
        bustShort: "Bust · 0",
        checkoutShort: "Checkout",
        points: "{{points}} punti",
        remaining: "Rimanenti: {{score}}",
        noDarts: "Nessuna freccetta",
        turnAlreadyFull: "Questo turno contiene già tre freccette.",
        scoreBelowZero: "Il punteggio scenderebbe sotto zero.",
        restOne: "Un punteggio rimanente di 1 non è possibile con questa regola di uscita.",
        invalidFinish: "L'ultima freccetta non rispetta la regola di uscita scelta.",
        bustStatus: "{{player}}: bust. {{reason}} Il punteggio resta a {{score}}.",
        dartAdded: "{{dart}} registrato.",
        turnScored: "{{player}} ha segnato {{points}} punti.",
        noDartThrown: "Non è stata ancora lanciata alcuna freccetta.",
        turnEnded: "{{player}} termina il turno con {{points}} punti.",
        matchScore: "{{legs}} leg totali · {{sets}} set · {{setLegs}} leg nel set",
        turnStat: "Turni",
        average: "Media",
        firstNineAverage: "Media delle prime nove",
        checkoutGameWon: "{{player}} ha vinto la partita.",
        checkoutWithDarts: "Percorsi possibili con {{n}} freccette rimanenti:",
        noCheckoutLastDart: "Nessun checkout possibile con l'ultima freccetta.",
        noCheckoutRoute: "Nessun checkout trovato.",
        historyPoints: "{{points}} punti"
      },
      es: {
        documentTitle: "Contador de dardos",
        languageLabel: "Idioma",
        newGame: "Nueva partida",
        setupIntro: "Elige la puntuación inicial, la regla de salida, el formato del partido y los nombres.",
        gameMode: "Modo de juego",
        outRule: "Regla de salida",
        matchSets: "Sets del partido",
        legsPerSet: "Legs por set",
        oneSet: "1 set",
        sets: "{{n}} sets",
        oneLeg: "1 leg",
        legs: "{{n}} legs",
        singleOut: "Salida simple",
        doubleOut: "Salida doble",
        masterOut: "Salida master",
        playerSetupAria: "Añadir o quitar jugadores",
        player: "Jugador {{n}}",
        remove: "Quitar",
        removePlayerAria: "Quitar jugador {{n}}",
        maxPlayers: "Máximo 8 jugadores",
        addPlayer: "+ Añadir jugador",
        startGame: "Iniciar partida",
        currentGame: "Partida actual",
        gameCanStart: "La partida puede comenzar.",
        newGameButton: "Nueva partida",
        currentTurn: "Turno actual",
        enterDart: "Introducir dardo",
        inputMethod: "Método de entrada",
        numberFields: "Números",
        dartboard: "Diana",
        multiplier: "Multiplicador",
        selectMultiplier: "Seleccionar multiplicador",
        single: "Simple",
        double: "Doble",
        triple: "Triple",
        numbersAria: "Números del 0 al 20",
        howTo: "Cómo usarlo:",
        numberHint: "Selecciona un multiplicador y después un número. Tras un doble o triple, la selección vuelve a simple.",
        interactiveDartboard: "Diana interactiva",
        miss: "Fallo (0)",
        boardHint: "Toca o haz clic en un segmento. Los anillos exteriores de color son doble y triple.",
        thrownDarts: "Dardos lanzados",
        noDart: "Aún no hay dardos",
        turnPoints: "Turno: {{points}} puntos",
        endTurn: "Terminar turno",
        history: "Historial de la partida",
        turns: "Turnos",
        legsAria: "Seleccionar legs",
        noTurn: "Aún no hay ningún turno registrado.",
        activePlayer: "Jugador activo",
        checkout: "Checkout",
        noCheckout: "Aún no se ha calculado ninguna combinación de checkout.",
        notStarted: "Aún no se ha iniciado ninguna partida.",
        matchInfo: "{{score}} · {{outRule}} · Best of {{sets}} sets, {{legs}} legs",
        turnStatus: "Turno de {{player}} · {{set}}, {{leg}}",
        matchWonStatus: "{{player}} gana el partido.",
        won: "Ganador",
        throwing: "Tu turno",
        waiting: "Esperando",
        winnerTurn: "{{player}} ha ganado.",
        playersInMatch: "{{n}} jugadores participan en el partido.",
        maxPlayersStatus: "Pueden participar como máximo 8 jugadores.",
        setLabel: "Set {{n}}",
        legLabel: "Leg {{n}}",
        decisionSetLabel: "Set decisivo {{n}}",
        decisionLegLabel: "Leg decisivo {{n}}",
        decisionSuffix: " · Decisivo",
        setContinues: "{{set}} continúa con {{leg}}.",
        decisionLegStatus: "Empate en el set. {{leg}} decide {{set}}.",
        setBegins: "Comienza {{set}}.",
        decisionSetStatus: "Empate en sets. Un set decisivo determinará el partido.",
        matchWon: "¡{{player}} gana el partido!",
        bustShort: "Bust · 0",
        checkoutShort: "Checkout",
        points: "{{points}} puntos",
        remaining: "Restante: {{score}}",
        noDarts: "Sin dardos",
        turnAlreadyFull: "Este turno ya contiene tres dardos.",
        scoreBelowZero: "La puntuación bajaría de cero.",
        restOne: "No es posible quedar en 1 con esta regla de salida.",
        invalidFinish: "El último dardo no cumple la regla de salida seleccionada.",
        bustStatus: "{{player}}: bust. {{reason}} La puntuación se mantiene en {{score}}.",
        dartAdded: "{{dart}} registrado.",
        turnScored: "{{player}} ha conseguido {{points}} puntos.",
        noDartThrown: "Todavía no se ha lanzado ningún dardo.",
        turnEnded: "{{player}} termina el turno con {{points}} puntos.",
        matchScore: "{{legs}} legs en total · {{sets}} sets · {{setLegs}} legs en el set",
        turnStat: "Turnos",
        average: "Media",
        firstNineAverage: "Media de los primeros nueve",
        checkoutGameWon: "{{player}} ha ganado la partida.",
        checkoutWithDarts: "Rutas posibles con {{n}} dardos restantes:",
        noCheckoutLastDart: "No es posible hacer checkout con el último dardo.",
        noCheckoutRoute: "No se encontró ninguna ruta de checkout.",
        historyPoints: "{{points}} puntos"
      }
    };

    const languageState = { current: "en" };

    function t(key, values = {}) {
      const language = translations[languageState.current] || translations.en;
      let text = language[key] || translations.en[key] || key;
      Object.entries(values).forEach(([name, value]) => {
        text = text.replaceAll(`{{${name}}}`, String(value));
      });
      return text;
    }

    function refreshSetupOptionLabels() {
      [...matchSetsSelect.options].forEach((option) => {
        const value = Number(option.value);
        option.textContent = value === 1 ? t("oneSet") : t("sets", { n: value });
      });

      [...legsPerSetSelect.options].forEach((option) => {
        const value = Number(option.value);
        option.textContent = value === 1 ? t("oneLeg") : t("legs", { n: value });
      });

      [...outRuleSelect.options].forEach((option) => {
        option.textContent = t(`${option.value}Out`);
      });
    }

    function translatePage() {
      document.documentElement.lang = languageState.current;
      document.title = t("documentTitle");
      document.querySelectorAll("[data-i18n]").forEach((element) => {
        element.textContent = t(element.dataset.i18n);
      });
      document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
        element.setAttribute("aria-label", t(element.dataset.i18nAria));
      });
      refreshSetupOptionLabels();
      renderPlayerSetup();
      createDartboard();
      if (!gamePanel.classList.contains("hidden")) {
        renderAll();
      }
    }

    const languageSelect = document.querySelector("#languageSelect");
    const setupPanel = document.querySelector("#setupPanel");
    const gamePanel = document.querySelector("#gamePanel");
    const gameModeSelect = document.querySelector("#gameMode");
    const outRuleSelect = document.querySelector("#outRule");
    const matchSetsSelect = document.querySelector("#matchSets");
    const legsPerSetSelect = document.querySelector("#legsPerSet");
    const playerSetupList = document.querySelector("#playerSetupList");
    const addPlayerButton = document.querySelector("#addPlayerButton");
    const scoreboard = document.querySelector("#scoreboard");
    const checkoutPanel = document.querySelector("#checkoutPanel");
    const startGameButton = document.querySelector("#startGameButton");
    const newGameButton = document.querySelector("#newGameButton");
    const matchInfo = document.querySelector("#matchInfo");
    const turnStatus = document.querySelector("#turnStatus");
    const statusText = document.querySelector("#status");

    const numberModeButton = document.querySelector("#numberModeButton");
    const boardModeButton = document.querySelector("#boardModeButton");
    const numberInputPanel = document.querySelector("#numberInputPanel");
    const boardInputPanel = document.querySelector("#boardInputPanel");
    const singleButton = document.querySelector("#singleButton");
    const doubleButton = document.querySelector("#doubleButton");
    const tripleButton = document.querySelector("#tripleButton");
    const numberButtons = [...document.querySelectorAll(".number-button")];
    const missButton = document.querySelector("#missButton");
    const endTurnButton = document.querySelector("#endTurnButton");
    const dartboard = document.querySelector("#dartboard");
    const currentTurnPlayer = document.querySelector("#currentTurnPlayer");
    const turnCounter = document.querySelector("#turnCounter");
    const turnDartsText = document.querySelector("#turnDarts");
    const turnSumText = document.querySelector("#turnSum");

    const checkoutMessage = document.querySelector("#checkoutMessage");
    const checkoutOptions = document.querySelector("#checkoutOptions");
    const historyCount = document.querySelector("#historyCount");
    const legTabs = document.querySelector("#legTabs");
    const turnHistoryList = document.querySelector("#turnHistory");
    const historyEmpty = document.querySelector("#historyEmpty");

    const SVG_NS = "http://www.w3.org/2000/svg";
    const BOARD_CENTER = 300;
    const BOARD_RADIUS = 270;
    const DOUBLE_OUTER = 255;
    const DOUBLE_INNER = 225;
    const TRIPLE_OUTER = 185;
    const TRIPLE_INNER = 155;
    const BULL_OUTER = 62;
    const BULL_INNER = 27;
    const SECTOR_ORDER = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];

    const checkoutDarts = createCheckoutDarts();

    function getOutRuleLabel(outRule) {
      return t(`${outRule}Out`);
    }

    function getMultiplierLabel(multiplier) {
      return { 1: "S", 2: "D", 3: "T" }[multiplier];
    }

    function createDart(multiplier, number) {
      if (number === "SB") {
        return { label: "SB", value: 25, multiplier: 1, number: null };
      }

      if (number === "DB") {
        return { label: "DB", value: 50, multiplier: 2, number: null };
      }

      if (number === 0) {
        return { label: "0", value: 0, multiplier: 1, number: null };
      }

      const numericNumber = Number(number);
      return {
        label: `${getMultiplierLabel(multiplier)}${numericNumber}`,
        value: multiplier * numericNumber,
        multiplier,
        number: numericNumber
      };
    }


    function canFinish(dart, outRule) {
      if (outRule === "single") {
        return true;
      }

      if (outRule === "double") {
        return dart.multiplier === 2;
      }

      if (outRule === "master") {
        return dart.multiplier === 2 || dart.multiplier === 3;
      }

      return false;
    }

    function createCheckoutDarts() {
      const darts = [];

      for (let number = 1; number <= 20; number++) {
        darts.push(createDart(1, number));
        darts.push(createDart(2, number));
        darts.push(createDart(3, number));
      }

      darts.push(createDart(1, "SB"));
      darts.push(createDart(2, "DB"));
      return darts;
    }

    function isValidCheckoutRoute(route, score, outRule) {
      let remaining = score;

      for (let index = 0; index < route.length; index++) {
        const dart = route[index];
        const isLastDart = index === route.length - 1;
        remaining -= dart.value;

        if (remaining < 0) {
          return false;
        }

        if (remaining === 0) {
          return isLastDart && canFinish(dart, outRule);
        }

        if (!isLastDart && remaining === 1 && outRule !== "single") {
          return false;
        }
      }

      return false;
    }

    function getDoublePreference(dart) {
      // Diese Reihenfolge bevorzugt gängige und gut erreichbare Doubles.
      // D20 und D16 stehen bewusst vor weniger günstigen Abschlussfeldern.
      const preferredDoubles = {
        20: 100,
        16: 96,
        18: 92,
        12: 88,
        10: 84,
        8: 80,
        14: 76,
        6: 72,
        4: 68,
        2: 64,
        1: 60
      };

      return preferredDoubles[dart.number] || 0;
    }

    function getRoutePreference(route) {
      const lastDart = route[route.length - 1];
      const setupDarts = route.slice(0, -1);
      let preference = 0;

      // Ein-Dart-Checkouts sind immer die erste Wahl.
      if (route.length === 1) {
        preference += 1000;
      }

      // Ein Double als letzter Dart ist bei Double- und Master-Out
      // die klarste und sinnvollste Abschlussvariante.
      if (lastDart.multiplier === 2) {
        preference += 300 + getDoublePreference(lastDart);
      } else if (lastDart.multiplier === 3) {
        preference += 140;
      } else {
        preference += 20;
      }

      // Bei Zwei-Dart-Checkouts zuerst einfache Set-up-Würfe zeigen:
      // Single + Double vor Double + Double und Triple + Double.
      if (route.length === 2) {
        const setupDart = setupDarts[0];
        if (setupDart.multiplier === 1 && setupDart.number !== null) {
          preference += 500;
        } else if (setupDart.multiplier === 2) {
          preference += 260;
        } else if (setupDart.multiplier === 3) {
          preference += 100;
        }
      }

      // Bei Drei-Dart-Routen bleiben einfache Singles vor aggressiveren
      // Triple-Würfen, sofern beide Wege denselben Abschluss ermöglichen.
      if (route.length === 3) {
        setupDarts.forEach((dart) => {
          if (dart.multiplier === 1 && dart.number !== null) preference += 90;
          if (dart.multiplier === 2) preference += 45;
          if (dart.multiplier === 3) preference += 15;
          if (dart.label === "SB") preference -= 10;
        });
      }

      return preference;
    }

    function getCheckoutOptions(score, outRule, maxDarts = 3) {
      if (score <= 0 || !Number.isInteger(score) || maxDarts < 1) {
        return [];
      }

      const options = [];
      const seenRoutes = new Set();
      const allowedLastDarts = checkoutDarts.filter((dart) => canFinish(dart, outRule));

      function addRoute(route) {
        if (route.length > maxDarts) {
          return;
        }

        if (!isValidCheckoutRoute(route, score, outRule)) {
          return;
        }

        const routeKey = route.map((dart) => dart.label).join("|");
        if (seenRoutes.has(routeKey)) {
          return;
        }

        seenRoutes.add(routeKey);
        options.push(route);
      }

      for (const lastDart of allowedLastDarts) {
        if (lastDart.value === score) {
          addRoute([lastDart]);
        }

        if (maxDarts < 2) {
          continue;
        }

        for (const firstDart of checkoutDarts) {
          if (firstDart.value + lastDart.value === score) {
            addRoute([firstDart, lastDart]);
          }

          if (maxDarts < 3) {
            continue;
          }

          for (const secondDart of checkoutDarts) {
            if (firstDart.value + secondDart.value + lastDart.value === score) {
              addRoute([firstDart, secondDart, lastDart]);
            }
          }
        }
      }

      return options
        .sort((firstRoute, secondRoute) => {
          if (firstRoute.length !== secondRoute.length) {
            return firstRoute.length - secondRoute.length;
          }

          return getRoutePreference(secondRoute) - getRoutePreference(firstRoute);
        })
        .slice(0, 12);
    }

    function setMultiplier(multiplier) {
      state.selectedMultiplier = multiplier;

      [singleButton, doubleButton, tripleButton].forEach((button) => {
        const isActive = Number(button.dataset.multiplier) === multiplier;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
    }

    function selectNumber(number) {
      if (number === 0) {
        addDart(createDart(1, 0));
        return;
      }

      addDart(createDart(state.selectedMultiplier, number));
    }

    function renderPlayerSetup() {
      playerSetupList.innerHTML = "";

      state.setupPlayers.forEach((setupPlayer, index) => {
        const row = document.createElement("div");
        row.className = "player-setup-row";

        const number = document.createElement("span");
        number.className = "player-number";
        number.textContent = `${index + 1}`;
        number.setAttribute("aria-hidden", "true");

        const label = document.createElement("label");
        label.className = "field-label";
        label.setAttribute("for", `setupPlayerName${index}`);
        label.textContent = t("player", { n: index + 1 });

        const input = document.createElement("input");
        input.id = `setupPlayerName${index}`;
        input.type = "text";
        input.maxLength = 30;
        input.value = setupPlayer.name;
        input.setAttribute("aria-label", t("player", { n: index + 1 }));
        input.addEventListener("input", () => {
          state.setupPlayers[index].name = input.value;
        });
        label.appendChild(input);

        const removeButton = document.createElement("button");
        removeButton.className = "remove-player-button secondary-button";
        removeButton.type = "button";
        removeButton.textContent = t("remove");
        removeButton.setAttribute("aria-label", t("removePlayerAria", { n: index + 1 }));
        removeButton.disabled = state.setupPlayers.length <= 2;
        removeButton.addEventListener("click", () => {
          state.setupPlayers.splice(index, 1);
          renderPlayerSetup();
        });

        row.append(number, label, removeButton);
        playerSetupList.appendChild(row);
      });

      addPlayerButton.disabled = state.setupPlayers.length >= 8;
      addPlayerButton.textContent = state.setupPlayers.length >= 8
        ? t("maxPlayers")
        : t("addPlayer");
    }

    function addPlayer() {
      if (state.setupPlayers.length >= 8) {
        statusText.textContent = t("maxPlayersStatus");
        return;
      }

      const nextNumber = state.setupPlayers.length + 1;
      state.setupPlayers.push({ name: t("player", { n: nextNumber }) });
      renderPlayerSetup();

      const newInput = document.querySelector(`#setupPlayerName${nextNumber - 1}`);
      newInput?.focus();
    }

    function startGame() {
      state.startScore = Number(gameModeSelect.value);
      state.outRule = outRuleSelect.value;
      state.matchSets = Number(matchSetsSelect.value);
      state.legsPerSet = Number(legsPerSetSelect.value);
      state.currentSet = 1;
      state.currentLeg = 1;
      state.currentPlayer = 0;
      state.currentTurn = [];
      state.turnStartScore = state.startScore;
      state.gameOver = false;
      state.turnHistory = [];
      state.legHistory = [];
      state.completedSets = [];
      state.isDecisionSet = false;
      state.isDecisionLeg = false;
      state.activeHistoryLeg = "set-1-leg-1";
      state.selectedMultiplier = 1;
      setMultiplier(1);

      state.players = state.setupPlayers.map((setupPlayer, index) => ({
        name: setupPlayer.name.trim() || t("player", { n: index + 1 }),
        score: state.startScore,
        legWins: 0,
        setWins: 0,
        setLegWins: 0
      }));

      setupPanel.classList.add("hidden");
      gamePanel.classList.remove("hidden");
      statusText.textContent = t("playersInMatch", { n: state.players.length });
      renderAll();
    }

    function showSetup() {
      gamePanel.classList.add("hidden");
      setupPanel.classList.remove("hidden");
      statusText.textContent = t("notStarted");
    }

    function recordTurn(result, scoreAfter) {
      const player = state.players[state.currentPlayer];
      const darts = [...state.currentTurn];
      const thrownPoints = darts.reduce((sum, dart) => sum + dart.value, 0);
      const scoredPoints = result === "bust" ? 0 : state.turnStartScore - scoreAfter;

      state.turnHistory.unshift({
        playerIndex: state.currentPlayer,
        playerName: player.name,
        setNumber: state.currentSet,
        legNumber: state.currentLeg,
        legKey: getLegKey(),
        darts: darts.map((dart) => dart.label),
        thrownPoints,
        scoredPoints,
        endScore: scoreAfter,
        result,
        isDecisionSet: state.isDecisionSet,
        isDecisionLeg: state.isDecisionLeg
      });
    }

    function getLegKey(setNumber = state.currentSet, legNumber = state.currentLeg) {
      return `set-${setNumber}-leg-${legNumber}`;
    }

    function getLegWinTarget() {
      return Math.floor(state.legsPerSet / 2) + 1;
    }

    function getSetWinTarget() {
      return Math.floor(state.matchSets / 2) + 1;
    }

    function resetLegScores() {
      state.players.forEach((player) => {
        player.score = state.startScore;
      });
    }

    function resetSetLegWins() {
      state.players.forEach((player) => {
        player.setLegWins = 0;
      });
    }

    function getSetLeaders() {
      const highestScore = Math.max(...state.players.map((player) => player.setLegWins));
      return state.players
        .map((player, index) => ({ index, score: player.setLegWins }))
        .filter((player) => player.score === highestScore)
        .map((player) => player.index);
    }

    function getMatchLeaders() {
      const highestScore = Math.max(...state.players.map((player) => player.setWins));
      return state.players
        .map((player, index) => ({ index, score: player.setWins }))
        .filter((player) => player.score === highestScore)
        .map((player) => player.index);
    }

    function getSetLabel(setNumber = state.currentSet) {
      return state.isDecisionSet
        ? t("decisionSetLabel", { n: setNumber })
        : t("setLabel", { n: setNumber });
    }

    function getLegLabel(legNumber = state.currentLeg) {
      return state.isDecisionLeg
        ? t("decisionLegLabel", { n: legNumber })
        : t("legLabel", { n: legNumber });
    }

    function finishMatch(winnerIndex) {
      const winner = state.players[winnerIndex];
      state.gameOver = true;
      state.currentPlayer = winnerIndex;
      state.currentTurn = [];
      state.turnStartScore = winner.score;
      state.activeHistoryLeg = getLegKey();
      statusText.textContent = t("matchWon", { player: winner.name });
      renderAll();
    }

    function startNextLeg(starterIndex) {
      state.isDecisionLeg = false;
      state.currentLeg += 1;
      state.currentTurn = [];
      state.currentPlayer = starterIndex;
      resetLegScores();
      state.turnStartScore = state.startScore;
      state.activeHistoryLeg = getLegKey();
      statusText.textContent = t("setContinues", { set: getSetLabel(), leg: getLegLabel() });
      renderAll();
    }

    function startDecisionLeg(starterIndex) {
      state.isDecisionLeg = true;
      state.currentLeg = state.legsPerSet + 1;
      state.currentTurn = [];
      state.currentPlayer = starterIndex;
      resetLegScores();
      state.turnStartScore = state.startScore;
      state.activeHistoryLeg = getLegKey();
      statusText.textContent = t("decisionLegStatus", { set: getSetLabel(), leg: getLegLabel() });
      renderAll();
    }

    function startNextSet(starterIndex) {
      state.currentSet += 1;
      state.currentLeg = 1;
      state.isDecisionSet = false;
      state.isDecisionLeg = false;
      resetSetLegWins();
      resetLegScores();
      state.currentTurn = [];
      state.currentPlayer = starterIndex;
      state.turnStartScore = state.startScore;
      state.activeHistoryLeg = getLegKey();
      statusText.textContent = t("setBegins", { set: getSetLabel() });
      renderAll();
    }

    function startDecisionSet(starterIndex) {
      state.isDecisionSet = true;
      state.isDecisionLeg = false;
      state.currentSet = state.matchSets + 1;
      state.currentLeg = 1;
      resetSetLegWins();
      resetLegScores();
      state.currentTurn = [];
      state.currentPlayer = starterIndex;
      state.turnStartScore = state.startScore;
      state.activeHistoryLeg = getLegKey();
      statusText.textContent = t("decisionSetStatus");
      renderAll();
    }

    function finishSet(winnerIndex) {
      const winner = state.players[winnerIndex];
      const finishedSetNumber = state.currentSet;
      const wasDecisionSet = state.isDecisionSet;

      winner.setWins += 1;
      state.completedSets.push({
        setNumber: finishedSetNumber,
        winnerIndex,
        winnerName: winner.name,
        isDecisionSet: wasDecisionSet
      });

      if (wasDecisionSet || winner.setWins >= getSetWinTarget()) {
        finishMatch(winnerIndex);
        return;
      }

      if (state.currentSet >= state.matchSets) {
        const matchLeaders = getMatchLeaders();
        if (matchLeaders.length === 1) {
          finishMatch(matchLeaders[0]);
          return;
        }

        startDecisionSet(winnerIndex);
        return;
      }

      startNextSet(winnerIndex);
    }

    function finishLeg(winnerIndex) {
      const winner = state.players[winnerIndex];
      const finishedLegNumber = state.currentLeg;
      const finishedSetNumber = state.currentSet;
      const wasDecisionLeg = state.isDecisionLeg;

      winner.legWins += 1;
      winner.setLegWins += 1;
      state.legHistory.push({
        key: getLegKey(),
        setNumber: finishedSetNumber,
        legNumber: finishedLegNumber,
        winnerIndex,
        winnerName: winner.name,
        isDecisionSet: state.isDecisionSet,
        isDecisionLeg: wasDecisionLeg
      });

      if (wasDecisionLeg) {
        finishSet(winnerIndex);
        return;
      }

      if (winner.setLegWins >= getLegWinTarget()) {
        finishSet(winnerIndex);
        return;
      }

      if (state.currentLeg >= state.legsPerSet) {
        const setLeaders = getSetLeaders();
        if (setLeaders.length === 1) {
          finishSet(setLeaders[0]);
          return;
        }

        startDecisionLeg(winnerIndex);
        return;
      }

      startNextLeg(winnerIndex);
    }

    function switchPlayer() {
      state.currentTurn = [];
      state.currentPlayer = (state.currentPlayer + 1) % state.players.length;
      state.turnStartScore = state.players[state.currentPlayer].score;
      renderAll();
    }

    function handleBust(reason) {
      const player = state.players[state.currentPlayer];
      player.score = state.turnStartScore;
      recordTurn("bust", player.score);
      state.currentTurn = [];
      statusText.textContent = t("bustStatus", { player: player.name, reason, score: player.score });
      switchPlayer();
    }

    function addDart(dart) {
      if (state.gameOver) {
        return;
      }

      if (state.currentTurn.length >= 3) {
        statusText.textContent = t("turnAlreadyFull");
        return;
      }

      if (!dart) {
        return;
      }

      const player = state.players[state.currentPlayer];
      const nextScore = player.score - dart.value;
      state.currentTurn.push(dart);

      // Double oder Triple gilt nur für den nächsten Dart.
      setMultiplier(1);

      if (nextScore < 0) {
        handleBust(t("scoreBelowZero"));
        return;
      }

      if (nextScore === 1 && state.outRule !== "single") {
        handleBust(t("restOne"));
        return;
      }

      if (nextScore === 0 && !canFinish(dart, state.outRule)) {
        handleBust(t("invalidFinish"));
        return;
      }

      player.score = nextScore;

      if (nextScore === 0) {
        recordTurn("checkout", nextScore);
        finishLeg(state.currentPlayer);
        return;
      }

      if (state.currentTurn.length === 3) {
        const turnScore = state.turnStartScore - player.score;
        recordTurn("normal", player.score);
        state.currentTurn = [];
        statusText.textContent = t("turnScored", { player: player.name, points: turnScore });
        switchPlayer();
        return;
      }

      statusText.textContent = t("dartAdded", { dart: dart.label });
      renderAll();
    }

    function endTurn() {
      if (state.gameOver) {
        return;
      }

      if (state.currentTurn.length === 0) {
        statusText.textContent = t("noDartThrown");
        return;
      }

      const player = state.players[state.currentPlayer];
      const turnScore = state.turnStartScore - player.score;
      recordTurn("normal", player.score);
      state.currentTurn = [];
      statusText.textContent = t("turnEnded", { player: player.name, points: turnScore });
      switchPlayer();
    }

    function getPlayerStatistics(playerIndex) {
      // Die Historie wird neueste zuerst gespeichert. Für den First-Nine
      // Average drehen wir sie deshalb in chronologische Reihenfolge.
      const playerTurns = state.turnHistory
        .filter((turn) => turn.playerIndex === playerIndex)
        .reverse();

      const average = playerTurns.length > 0
        ? playerTurns.reduce((sum, turn) => sum + turn.scoredPoints, 0) / playerTurns.length
        : 0;

      const firstNineTurns = playerTurns.slice(0, 3);
      const firstNineAverage = firstNineTurns.length > 0
        ? firstNineTurns.reduce((sum, turn) => sum + turn.scoredPoints, 0) / firstNineTurns.length
        : 0;

      return {
        turns: playerTurns.length,
        average,
        firstNineAverage
      };
    }

    function formatAverage(value) {
      return value.toFixed(1).replace(".", ",");
    }

    function renderScoreboard() {
      matchInfo.textContent = t("matchInfo", {
        score: state.startScore,
        outRule: getOutRuleLabel(state.outRule),
        sets: state.matchSets,
        legs: state.legsPerSet
      });
      turnStatus.textContent = state.gameOver
        ? t("matchWonStatus", { player: state.players[state.currentPlayer].name })
        : t("turnStatus", {
            player: state.players[state.currentPlayer].name,
            set: getSetLabel(),
            leg: getLegLabel()
          });

      scoreboard.innerHTML = "";
      scoreboard.dataset.playerCount = state.players.length;

      state.players.forEach((player, index) => {
        const playerColumn = document.createElement("div");
        playerColumn.className = "player-column";
        playerColumn.dataset.playerIndex = index;

        const card = document.createElement("article");
        card.className = "player-card";
        card.classList.toggle("active", index === state.currentPlayer);

        const label = document.createElement("p");
        label.className = "player-label";
        label.textContent = state.gameOver && index === state.currentPlayer
          ? t("won")
          : index === state.currentPlayer
            ? t("throwing")
            : t("waiting");

        const name = document.createElement("h3");
        name.textContent = player.name;

        const score = document.createElement("p");
        score.className = "player-score";
        score.textContent = player.score;

        const matchScore = document.createElement("p");
        matchScore.className = "player-match-score";
        matchScore.textContent = t("matchScore", {
          legs: player.legWins,
          sets: player.setWins,
          setLegs: player.setLegWins
        });

        const statistics = getPlayerStatistics(index);
        const stats = document.createElement("div");
        stats.className = "player-statistics";

        const turns = document.createElement("div");
        turns.className = "player-stat";
        turns.innerHTML = `<span>${t("turnStat")}</span><strong>${statistics.turns}</strong>`;

        const average = document.createElement("div");
        average.className = "player-stat";
        average.innerHTML = `<span>${t("average")}</span><strong>${formatAverage(statistics.average)}</strong>`;

        const firstNineAverage = document.createElement("div");
        firstNineAverage.className = "player-stat player-stat-wide";
        firstNineAverage.innerHTML = `<span>${t("firstNineAverage")}</span><strong>${formatAverage(statistics.firstNineAverage)}</strong>`;

        stats.append(turns, average, firstNineAverage);
        card.append(label, name, score, matchScore, stats);
        playerColumn.appendChild(card);

        if (index === state.currentPlayer) {
          playerColumn.appendChild(checkoutPanel);
        }

        scoreboard.appendChild(playerColumn);
      });
    }

    function renderTurn() {
      const player = state.players[state.currentPlayer];
      currentTurnPlayer.textContent = state.gameOver
        ? t("winnerTurn", { player: player.name })
        : t("turnStatus", { player: player.name, set: getSetLabel(), leg: getLegLabel() });

      turnCounter.textContent = `${state.currentTurn.length} / 3`;

      if (state.currentTurn.length === 0) {
        turnDartsText.textContent = t("noDart");
        turnSumText.textContent = t("turnPoints", { points: 0 });
      } else {
        turnDartsText.textContent = state.currentTurn.map((dart) => dart.label).join(" · ");
        const turnSum = state.currentTurn.reduce((sum, dart) => sum + dart.value, 0);
        turnSumText.textContent = t("turnPoints", { points: turnSum });
      }

      const inputDisabled = state.gameOver || state.currentTurn.length >= 3;
      numberButtons.forEach((button) => {
        button.disabled = inputDisabled;
      });
      [singleButton, doubleButton, tripleButton].forEach((button) => {
        button.disabled = inputDisabled;
      });
      missButton.disabled = inputDisabled;
      endTurnButton.disabled = state.gameOver || state.currentTurn.length === 0;
      dartboard.classList.toggle("board-disabled", inputDisabled);
    }

    function renderCheckoutHelp() {
      const player = state.players[state.currentPlayer];
      const score = player.score;
      const remainingDarts = 3 - state.currentTurn.length;
      checkoutOptions.innerHTML = "";

      if (state.gameOver) {
        checkoutMessage.textContent = t("checkoutGameWon", { player: player.name });
        return;
      }

      const options = getCheckoutOptions(
        score,
        state.outRule,
        remainingDarts
      );

      if (options.length === 0) {
        checkoutMessage.textContent = remainingDarts === 1
          ? t("noCheckoutLastDart")
          : t("noCheckoutRoute");
        return;
      }

      checkoutMessage.textContent = t("checkoutWithDarts", { n: remainingDarts });
      options.forEach((route) => {
        const item = document.createElement("li");
        item.textContent = `${route.map((dart) => dart.label).join(" + ")} = ${score}`;
        checkoutOptions.appendChild(item);
      });
    }

    function getAvailableLegs() {
      const legs = new Map();

      state.turnHistory.forEach((turn) => {
        legs.set(turn.legKey, {
          key: turn.legKey,
          setNumber: turn.setNumber,
          legNumber: turn.legNumber
        });
      });

      state.legHistory.forEach((leg) => {
        legs.set(leg.key, {
          key: leg.key,
          setNumber: leg.setNumber,
          legNumber: leg.legNumber,
          isDecisionSet: Boolean(leg.isDecisionSet),
          isDecisionLeg: Boolean(leg.isDecisionLeg),
          winnerName: leg.winnerName
        });
      });

      const currentKey = getLegKey();
      legs.set(currentKey, {
        key: currentKey,
        setNumber: state.currentSet,
        legNumber: state.currentLeg,
        isDecisionSet: state.isDecisionSet,
        isDecisionLeg: state.isDecisionLeg
      });

      return [...legs.values()].sort((firstLeg, secondLeg) => {
        return firstLeg.setNumber - secondLeg.setNumber ||
          firstLeg.legNumber - secondLeg.legNumber;
      });
    }

    function renderLegTabs() {
      legTabs.innerHTML = "";
      const availableLegs = getAvailableLegs();

      if (!availableLegs.some((leg) => leg.key === state.activeHistoryLeg)) {
        state.activeHistoryLeg = getLegKey();
      }

      availableLegs.forEach((leg) => {
        const button = document.createElement("button");
        button.className = "leg-tab";
        button.type = "button";
        button.role = "tab";
        const decisionLabel = leg.isDecisionLeg || leg.isDecisionSet ? t("decisionSuffix") : "";
        button.textContent = `${t("setLabel", { n: leg.setNumber })} · ${t("legLabel", { n: leg.legNumber })}${decisionLabel}`;
        button.setAttribute("aria-selected", String(state.activeHistoryLeg === leg.key));
        button.classList.toggle("active", state.activeHistoryLeg === leg.key);
        button.addEventListener("click", () => {
          state.activeHistoryLeg = leg.key;
          renderHistory();
        });
        legTabs.appendChild(button);
      });
    }

    function renderHistory() {
      renderLegTabs();
      turnHistoryList.innerHTML = "";
      const activeTurns = state.turnHistory.filter((turn) => turn.legKey === state.activeHistoryLeg);
      historyCount.textContent = activeTurns.length;
      historyEmpty.classList.toggle("hidden", activeTurns.length > 0);

      activeTurns.forEach((turn) => {
        const item = document.createElement("li");
        item.className = `history-entry ${turn.result}`;

        const info = document.createElement("div");
        info.className = "history-info";

        const player = document.createElement("strong");
        player.textContent = turn.playerName;

        const darts = document.createElement("span");
        darts.className = "history-darts";
        darts.textContent = turn.darts.length ? turn.darts.join(" · ") : t("noDarts");
        info.append(player, darts);

        const outcome = document.createElement("div");
        outcome.className = "history-outcome";

        const result = document.createElement("strong");
        if (turn.result === "bust") {
          result.textContent = t("bustShort");
        } else if (turn.result === "checkout") {
          result.textContent = t("checkoutShort");
        } else {
          result.textContent = t("historyPoints", { points: turn.scoredPoints });
        }

        const remaining = document.createElement("span");
        remaining.textContent = t("remaining", { score: turn.endScore });
        outcome.append(result, remaining);
        item.append(info, outcome);
        turnHistoryList.appendChild(item);
      });
    }

    function renderAll() {
      renderScoreboard();
      renderTurn();
      renderCheckoutHelp();
      renderHistory();
    }

    function setInputMode(mode) {
      const numberActive = mode === "number";
      numberInputPanel.classList.toggle("hidden", !numberActive);
      boardInputPanel.classList.toggle("hidden", numberActive);
      numberModeButton.classList.toggle("active", numberActive);
      boardModeButton.classList.toggle("active", !numberActive);
      numberModeButton.setAttribute("aria-selected", String(numberActive));
      boardModeButton.setAttribute("aria-selected", String(!numberActive));
    }

    function polarPoint(radius, angleDegrees) {
      const radians = angleDegrees * Math.PI / 180;
      return {
        x: BOARD_CENTER + radius * Math.sin(radians),
        y: BOARD_CENTER - radius * Math.cos(radians)
      };
    }

    function ringPath(innerRadius, outerRadius, startAngle, endAngle) {
      const innerStart = polarPoint(innerRadius, startAngle);
      const outerStart = polarPoint(outerRadius, startAngle);
      const outerEnd = polarPoint(outerRadius, endAngle);
      const innerEnd = polarPoint(innerRadius, endAngle);

      return [
        `M ${innerStart.x} ${innerStart.y}`,
        `L ${outerStart.x} ${outerStart.y}`,
        `A ${outerRadius} ${outerRadius} 0 0 1 ${outerEnd.x} ${outerEnd.y}`,
        `L ${innerEnd.x} ${innerEnd.y}`,
        `A ${innerRadius} ${innerRadius} 0 0 0 ${innerStart.x} ${innerStart.y}`,
        "Z"
      ].join(" ");
    }

    function addBoardHit(element, dart) {
      element.classList.add("board-hit");
      element.setAttribute("role", "button");
      element.setAttribute("tabindex", "0");
      element.setAttribute("aria-label", `${dart.label}, ${dart.value} ${t("points", { points: "" }).trim()}`);
      element.addEventListener("click", () => addDart(dart));
      element.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          addDart(dart);
        }
      });
      dartboard.appendChild(element);
    }

    function createDartboard() {
      dartboard.innerHTML = "";

      const background = document.createElementNS(SVG_NS, "circle");
      background.setAttribute("cx", BOARD_CENTER);
      background.setAttribute("cy", BOARD_CENTER);
      background.setAttribute("r", BOARD_RADIUS + 13);
      background.setAttribute("fill", "#0e151e");
      background.setAttribute("class", "board-outline");
      dartboard.appendChild(background);

      // Der äußere schwarze Ring steht für einen Fehlwurf (0 Punkte).
      const missRing = document.createElementNS(SVG_NS, "circle");
      missRing.setAttribute("cx", BOARD_CENTER);
      missRing.setAttribute("cy", BOARD_CENTER);
      missRing.setAttribute("r", BOARD_RADIUS);
      missRing.setAttribute("fill", "#0e151e");
      addBoardHit(missRing, createDart(1, 0));

      SECTOR_ORDER.forEach((number, index) => {
        const centerAngle = index * 18;
        const startAngle = centerAngle - 9;
        const endAngle = centerAngle + 9;
        const dark = index % 2 === 0;

        const bands = [
          { inner: BULL_OUTER, outer: TRIPLE_INNER, multiplier: 1, fill: dark ? "#25374c" : "#e9dec7" },
          { inner: TRIPLE_INNER, outer: TRIPLE_OUTER, multiplier: 3, fill: dark ? "#d95d50" : "#46ad8e" },
          { inner: TRIPLE_OUTER, outer: DOUBLE_INNER, multiplier: 1, fill: dark ? "#25374c" : "#e9dec7" },
          { inner: DOUBLE_INNER, outer: DOUBLE_OUTER, multiplier: 2, fill: dark ? "#d95d50" : "#46ad8e" }
        ];

        bands.forEach((band) => {
          const path = document.createElementNS(SVG_NS, "path");
          path.setAttribute("d", ringPath(band.inner, band.outer, startAngle, endAngle));
          path.setAttribute("fill", band.fill);
          addBoardHit(path, createDart(band.multiplier, number));
        });
      });

      const outerBull = document.createElementNS(SVG_NS, "circle");
      outerBull.setAttribute("cx", BOARD_CENTER);
      outerBull.setAttribute("cy", BOARD_CENTER);
      outerBull.setAttribute("r", BULL_OUTER);
      outerBull.setAttribute("fill", "#46ad8e");
      addBoardHit(outerBull, createDart(1, "SB"));

      const innerBull = document.createElementNS(SVG_NS, "circle");
      innerBull.setAttribute("cx", BOARD_CENTER);
      innerBull.setAttribute("cy", BOARD_CENTER);
      innerBull.setAttribute("r", BULL_INNER);
      innerBull.setAttribute("fill", "#d95d50");
      addBoardHit(innerBull, createDart(2, "DB"));

      [BULL_OUTER, TRIPLE_INNER, TRIPLE_OUTER, DOUBLE_INNER, DOUBLE_OUTER].forEach((radius) => {
        const ring = document.createElementNS(SVG_NS, "circle");
        ring.setAttribute("cx", BOARD_CENTER);
        ring.setAttribute("cy", BOARD_CENTER);
        ring.setAttribute("r", radius);
        ring.setAttribute("fill", "none");
        ring.setAttribute("stroke", "rgba(16, 24, 33, 0.78)");
        ring.setAttribute("stroke-width", "2");
        ring.setAttribute("class", "board-outline");
        dartboard.appendChild(ring);
      });

      SECTOR_ORDER.forEach((number, index) => {
        const point = polarPoint(294, index * 18);
        const label = document.createElementNS(SVG_NS, "text");
        label.setAttribute("x", point.x);
        label.setAttribute("y", point.y);
        label.setAttribute("class", "board-number");
        label.textContent = number;
        dartboard.appendChild(label);
      });
    }

    startGameButton.addEventListener("click", startGame);
    addPlayerButton.addEventListener("click", addPlayer);
    newGameButton.addEventListener("click", showSetup);
    endTurnButton.addEventListener("click", endTurn);

    [singleButton, doubleButton, tripleButton].forEach((button) => {
      button.addEventListener("click", () => {
        setMultiplier(Number(button.dataset.multiplier));
      });
    });

    numberButtons.forEach((button) => {
      button.addEventListener("click", () => {
        selectNumber(Number(button.dataset.number));
      });
    });

    numberModeButton.addEventListener("click", () => setInputMode("number"));
    boardModeButton.addEventListener("click", () => setInputMode("board"));
    missButton.addEventListener("click", () => addDart(createDart(1, 0)));
    languageSelect.addEventListener("change", () => {
      languageState.current = languageSelect.value;
      translatePage();
    });

    languageSelect.value = languageState.current;
    translatePage();
    setMultiplier(1);
    setInputMode("number");
