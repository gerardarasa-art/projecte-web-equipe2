const curiositats = [
    "L'Oktoberfest de Munic és la festa popular més gran del món.",
    "Tot i dir-se Oktoberfest, la major part de la festa se celebra al setembre per aprofitar el bon temps.",
    "La cervesa que es serveix ha de complir unes normes estrictes de pureza i ser de les cerveseries de Munic.",
    "El recinte firal on se celebra s'anomena 'Theresienwiese' en honor a la princesa Teresa.",
    "Més de 6 milions de persones visiten la festa cada any.",
    "La festa comença oficialment quan l'alcalde de Munic obre el primer barril al crit d''O'zapft is!' (Ja està obert!).",
    "Les gerres de cervesa tradicionals s'anomenen 'Maß' i tenen una capacitat d'un litre sencer.",
    "Albert Einstein va treballar a l'Oktoberfest l'any 1896 ajudant a instal·lar el sistema elèctric d'una de les carpes.",
    "La primera edició de 1810 es va celebrar amb una gran cursa de cavalls per festejar el casament reial.",
    "Es consumeixen més de 7 milions de litres de cervesa i centenars de milers de pollastres rostits durant les dues setmanes.",
    "L'oficina d'objectes perduts recull cada any milers d'articles curiosos, incloent-hi passaports, mòbils i fins i tot dentadures postisses.",
    "Només sis cerveseries històriques de Munic tenen permís oficial per servir la seva cervesa dins del recinte.",
    "La posició del llaç al davantal tradicional femení (Dirndl) indica si la persona està soltera, casada o és vídua.",
    "Les carpes més grans del recinte poden acollir fins a 10.000 persones assegudes alhora.",
    "En més de dos segles d'història, la festa s'ha cancel·lat 26 vegades per motius com guerres, epidèmies o hiperinflació.",
];

const boto = document.getElementById("boto-curiositat");
const textCuriositat = document.getElementById("curiositat");

let indexAnterior = -1;

boto.addEventListener("click", function() {
    let indexAleatori;
    
    do {
        indexAleatori = Math.floor(Math.random() * curiositats.length);
    } while (indexAleatori === indexAnterior);
    
    indexAnterior = indexAleatori;
    
    textCuriositat.textContent = curiositats[indexAleatori];

});
