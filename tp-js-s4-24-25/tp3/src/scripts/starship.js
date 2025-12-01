import Mobile from './mobile'

import imgSrc from './assets/images/vaisseau-ballon-petit.png';

// A class for Starship
export default class Starship extends Mobile{

    /**
     * builds a starship of given coordonate
     * @param {integer} x the X coordinate
     * @param {integer} y the Y coordinate
     * @param {canvas} canvas the canvas of this starship
     */
    constructor(x,y,canvas){
        super(x,y,0,0,imgSrc);
        this.moving=0;
        this.canvas=canvas;

    }

    /**
     * says if the starship is going up
     * @return true if the starship is going up and false otherwise
     */
    get up() {
        return this.moving==1;
      }

    /**
     * says if the starship is going down
     * @return true if the starship is going down and false otherwise
     */
    get down() {
        return this.moving==-1;
      }

    /**
     * changes the value of dy to -8
    */
    moveUp(){
        this.dy=-8;
        this.moving = 1; 
    }

    /**
     * changes the value of dy to +8
    */
    moveDown(){
        this.dy=8; 
        this.moving = -1;
    }


    /**
     * moves the starship on the Y coordinate while staying within bounds
     */
    move(){
        if ((this.moving == 1 && this.y > 0) || (this.moving == -1 && this.y+this.height < this.canvas.height)){
            this.y += this.dy;
        }
    }

}