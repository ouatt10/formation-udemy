var i = 0;
var tableau = [];

document.getElementById("envoyer-1").addEventListener("click", function() {
    var taille = document.getElementById("taille").value;
    
    document.getElementById("envoyer-2").addEventListener("click", function() {
        if (i < taille) {
            var chiffre = document.getElementById("tab").value;
            tableau.push(chiffre);
            i++;
        } else {
            console.log("Le tableau est plein."+" Valeurs dans le tableau : " + tableau.join(", "))
            document.getElementById("envoyer-2").value = "Generate!";
            document.getElementById("envoyer-2").addEventListener("mouseover", function() { 
                document.getElementById("moyenne").textContent = moyenne(tableau);
                document.getElementById("variance").textContent = variance(tableau);
                document.getElementById("ecart-type").textContent = ecartType(tableau);
                    
                
            });
        }
    });
}); 
document.getElementById("reset-1").addEventListener("click", function() {
    document.location.reload(true);
});
document.getElementById("reset-2").addEventListener("click", function() {
    document.location.reload(true);
});

function moyenne(tableau) {
    sum = 0;
    for (var i = 0; i < tableau.length; i++) {
        sum += parseFloat(tableau[i]);
    }
    return sum / tableau.length;
}
 function variance(tableau) {
    var moy = moyenne(tableau);
    var sum = 0;
    for (var i = 0; i < tableau.length; i++) {
        sum += Math.pow(parseFloat(tableau[i]) - moy, 2);
    }
    return sum / tableau.length;
}
function ecartType(tableau) {
    return Math.sqrt(variance(tableau));
}