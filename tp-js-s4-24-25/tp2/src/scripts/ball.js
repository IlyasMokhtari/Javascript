
// la source de l'image à utiliser pour la balle
import ballImgSrc from './assets/images/ball.png';

/* TYPE Ball */
export default class Ball {

	static BALL_WIDTH = 48;
  static BALL_HEIGHT = 48;

  constructor(x,y,deltaX=+3,deltaY=-2) {
    this.x=x;
    this.y=y;
    this.deltaX=deltaX;
    this.deltaY=deltaY;
    this.image = this.#createImage(ballImgSrc);
  }

  /* draw this ball, using the given drawing 2d context */
  draw(context) {
    context.drawImage(this.image,this.x,this.y);
  }

  move(canvas) {
    if (this.x>=0 && this.x <= canvas.width){
      this.x=this.x+this.deltaX;

    }
    else{
      this.deltaX=-this.deltaX;
      this.x=this.x+this.deltaX;
    }

    if (this.y>=0 && this.y <= canvas.height){
      this.y=this.y+this.deltaY;
    }
    else{
      this.deltaY=-this.deltaY;
      this.y=this.y+this.deltaY;
    }
  }

  collisionWith(obstacle){

    const ballP1x= this.x;
    const ballP1y= this.y;
    const ballP2x= this.x + this.width;
    const ballP2y= this.y + this.height;

    const obstacleP1x= obstacle.x;
    const obstacleP1y= obstacle.y;
    const obstacleP2x= obstacle.x + obstacle.width;
    const obstacleP2y= obstacle.y + obstacle.height;

    const P1x= Math.max(ballP1x, obstacleP1x);
    const P1y= Math.max(ballP1y, obstacleP1y);
    const P2x= Math.min(ballP2x, obstacleP2x);
    const P2y= Math.min(ballP2y, obstacleP2y);

    return P1x < P2x && P1y <P2y;
  }


  /* crée l'objet Image à utiliser pour dessiner cette balle */
  #createImage(imageSource) {
	  const newImg = new Image();
  	newImg.src = imageSource;
  	return newImg;
  }
  get width() {
    return this.image.width;
  }
  get height() {
    return this.image.height;
  }


}
