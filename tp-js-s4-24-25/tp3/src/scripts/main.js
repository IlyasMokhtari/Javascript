
// importation de la classe Game.js
import Game from './game.js';


// mise en place de l'action des clics sur les boutons + les gestionnaires du clavier pour contrôler Greedy
const init = () => {
   const canvas = document.getElementById("stars");
   const game = new Game(canvas);
   document.getElementById("nouvelleSoucoupe").addEventListener("click", () => {
      game.addSaucer();
      document.activeElement.blur();
    });
    document.getElementById("flotteSoucoupes").addEventListener("click", () => {
      game.startAndStop();
      document.activeElement.blur();

    });
   game.animate();
}

window.addEventListener("load", init);

//
console.log('le bundle a été généré');
