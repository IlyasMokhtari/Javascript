
import Ball from './ball';           // peut être commenté après la Ex1 Q2 faite
import Animation from './animation';

import './assets/style/style-balles.css';
import Obstacle from './obstacle';
import AnimationWithObstacle from './AnimationWithObstacle';


/* setup */
const init = () => {
  const canvas = document.getElementById("terrain");

  // commenter les 2 lignes suivantes après la Ex1 Q2
  const ball = new Ball(50,50);
  document.getElementById("stopStartBall").addEventListener("click", () => {
    ball.draw(canvas.getContext('2d'));
    ball.move(canvas);
  }  );

  const obstacle = new Obstacle(canvas,100,100,100,100);
  const animation = new AnimationWithObstacle(canvas,obstacle);
  window.addEventListener('keydown', animation.keyDownActionHandler.bind(animation));
  window.addEventListener('keyup', animation.keyUpActionHandler.bind(animation));
  document.getElementById("stopStartBall").addEventListener("click", () => animation.startAndStop());
  document.getElementById("addBall").addEventListener("click", () => animation.addball());
  
}

window.addEventListener("DOMContentLoaded",init);


//
console.log('le bundle a été généré');
