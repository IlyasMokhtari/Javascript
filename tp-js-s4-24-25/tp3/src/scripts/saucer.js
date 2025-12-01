import Mobile from './mobile'

import imgSrc from './assets/images/flyingSaucer-petit.png';

// A class for Saucer
export default class Saucer extends Mobile{

    /**
     * builds a saucer of given coordinates and canvas
     * @param {integer} x the X coordinate of the saucer
     * @param {integer} y the Y coordinate of the saucer
     * @param {canvas} canvas the canvas of the saucer
     */
    constructor(x,y,canvas){
        super(x,y,-3,0,imgSrc);
        this.canvas=canvas;
        this.outOfBounds=false;
    }

    /**
     * moves the saucer from the right to the left and detects when it's out of bounds.
     */
    move(){
        this.x+=this.dx;
        this.y+=this.dy;
        if(this.x < 0 || this.y+this.height > this.canvas.height) {
            this.outOfBounds=true;
        }
    }
    /**
     * moves the saucer to the ground
     */
    crash(){
        this.dx=0;
        this.dy=3;
    }

    /**
     * returns true if the left bound is touched and false otherwise
     * @returns true if the left bound is touched and false otherwise
     */
    touchLeftBound(){
        return this.x < 0;
    }
}