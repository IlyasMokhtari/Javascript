import Starship from './starship';
import Saucer from './saucer';
import Shoot from './shoot';

// A class for Game
export default class Game {

   #canvas;

   /**
    * builds a Game
    * @param {canvas} canvas the canvas of the game 
    */
   constructor(canvas) {
      this.#canvas = canvas;
      this.starship=new Starship(40,this.#canvas.height/2,this.#canvas);
      this.saucers=[];
      this.score=0;
      this.shoots=[];
      this.keyPressed();
      this.timer=null;

      
   }

   /** gives access to the canvas corresponding to the game zone */
   get canvas() {
      return this.#canvas;
   }

   /**animate the mobiles ans the shoots in the game */
   animate(){
      const ctxt = this.canvas.getContext("2d");
      ctxt.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.starship.move();
      this.starship.draw(ctxt);
      this.saucers=this.saucers.filter(saucer=>!saucer.outOfBounds);
      this.saucers.forEach(saucer =>{
         saucer.move(this.canvas);
         saucer.draw(this.#canvas.getContext('2d'));
         if (saucer.touchLeftBound()){
            this.removePoints();
         }
      })
      this.shoots.forEach(shoot =>{
         shoot.move(this.canvas);
         shoot.draw(this.#canvas.getContext('2d'));
      })

      this.saucers.forEach(saucer =>{
         this.shoots.forEach(shoot =>{
            this.shoots=this.shoots.filter(shoot=>!shoot.collision(saucer));
            if(shoot.collision(saucer)){
               saucer.crash();
               this.addPoints();
            }
         
      })})
      this.raf=window.requestAnimationFrame(() => this.animate());
   }

   /** permits to move up the starship when ArrowUp pressed, to move down the starship when ArrowDown pressed and shoot when spacebar pressed */
   keyPressed(){
      window.addEventListener("keydown", (event) => {
         if (event.code === "ArrowUp") {
            this.starship.moveUp();
         } 
         else if (event.code === "ArrowDown") {
            this.starship.moveDown();
         }
         else if (event.code === "Space") {
            this.addShoot();
         }
      });
      window.addEventListener("keyup", (event) => {
         if (event.code === "ArrowUp" || event.code ==="ArrowDown") {
            this.starship.moving = 0;
         }
      });
   }
   
   /** gives a random number between 0 and n
    * @param {integer} n the upper limit
    */
   alea = (n) => Math.floor(Math.random()*n);
   
    /** adds a saucer to the list of saucers */
   addSaucer(){
      this.saucers.push(new Saucer(this.canvas.width,this.alea(this.canvas.height),this.#canvas));
   }

   /** adds 200 points if saucer is killed */
   addPoints(){
      this.score+=200;
      const scoreElement = document.getElementById("score");
      scoreElement.textContent = this.score;
   }

   /** removes 1000 points when saucer pass on the left */
   removePoints(){
      this.score-=1000;
      const scoreElement = document.getElementById("score");
      scoreElement.textContent = this.score;
   }

   /** adds shoot to the list of shoots */
   addShoot() {
      const shoot = new Shoot(this.starship.x+this.starship.width-10,this.starship.y+(this.starship.height/2)-8,this.#canvas);
      this.shoots.push(shoot);
  }

  /** starts and stops the infinite animation  */
  startAndStop(){
   if (this.timer==null){
      this.timer=setInterval(this.addSaucer.bind(this),750);
   }
   else{
      clearInterval(this.timer);
      this.timer=null;
   }
  }


}



