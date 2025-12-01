import Ball from './ball';

/* TYPE Animation */
export default class Animation {

  constructor(canvas) {
    this.canvas=canvas;
    this.ball =[];
    this.raf = null;
    this.running=false;
  }

  addball() {
    const x = Math.floor(Math.random()*this.canvas.width);
    const y = Math.floor(Math.random()*this.canvas.height);

    let deltaX = this.alea(11) - 5;
    let deltaY = this.alea(11) - 5;

    if(deltaX==0){
      deltaX=1;
    }

    if(deltaY==0){
      deltaY=1;
    }

    const newBall = new Ball(x,y,deltaX,deltaY);
    this.ball.push(newBall);

  }

  alea(n){
    return Math.floor(Math.random()*n)
  }

  animate(){
    this.canvas.getContext('2d').clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ball.forEach(ball => {
      ball.move(this.canvas);
      ball.draw(this.canvas.getContext('2d')); 
    });
    this.raf=window.requestAnimationFrame(this.animate.bind(this));
  }
  /* start the animation or stop it if previously running */
  startAndStop() {
    if (this.running){
      window.cancelAnimationFrame(this.raf);
      this.running=false;
    }
    this.running=true;
    this.raf=window.requestAnimationFrame(this.animate.bind(this));
  }
}
