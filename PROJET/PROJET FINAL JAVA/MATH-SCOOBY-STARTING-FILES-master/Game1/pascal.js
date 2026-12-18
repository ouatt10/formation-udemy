document.getElementById("valider").addEventListener("click", function() {
    var taille = document.getElementById("infos").value;
    console.log(TrianglePascal(taille));
    afficherTriangle(TrianglePascal(taille));
});

function TrianglePascal(taille) {
    var tab = new Array(); //var tab = [];

    for (var i = 0; i < taille; i++) {
        tab[i] = new Array();
        for (var j = 0; j < i+1; j++) {
            if (j === 0 || j === i) {
                tab[i][j] = 1;
            } else {
                tab[i][j] = tab[i-1][j-1] + tab[i-1][j];
            }
        }
    }
    return tab;
}
function afficherTriangle(tab) {
    for (var i = 0; i < tab.length; i++) {
        for (var j = 0; j < tab[i].length; j++) {
            document.getElementById("res").innerHTML += tab[i][j] + " ";
        }
        document.getElementById("res").innerHTML += "<br>";
    }
}