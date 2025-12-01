import Mobile from './mobile'

import imgSrc from './assets/images/tir.png';

// A class for Shoot
export default class Shoot extends Mobile{

    /**
     * Builds a Shoot with given coordinates and canvas
     * @param {integer} x the X coordinate
     * @param {integer} y the Y coordinate
     * @param {integer} canvas the canvas of shoot
     */
    constructor(x,y,canvas){
        super(x,y,8,0,imgSrc);
        this.canvas=canvas;
    }

    /** moves the shoot from the left to right */
    move(){
        this.x+=this.dx;
    }

    /**
     * verifies if there is a collision between the shoot and the given mobile
     * @param {Mobile} mobile the mobile we want to know if there is a collision
     * @returns true if there is a collision with the given mobile and false otherwise
     */
    collision(mobile){
        const shootP1x= this.x;
        const shootP1y= this.y;
        const shootP2x= this.x + this.width;
        const shootP2y= this.y + this.height;

        const mobileP1x= mobile.x;
        const mobileP1y= mobile.y;
        const mobileP2x= mobile.x + mobile.width;
        const mobileP2y= mobile.y + mobile.height;

        const P1x= Math.max(shootP1x, mobileP1x);
        const P1y= Math.max(shootP1y, mobileP1y);
        const P2x= Math.min(shootP2x, mobileP2x);
        const P2y= Math.min(shootP2y, mobileP2y);

    return P1x <= P2x && P1y <= P2y;
    }

    /**
     * give a list of saucers with collision
     * @param {Saucer[]} saucers the ist of saucers to filter
     * @returns the list of saucers with collision
     */
    collisionSaucer(saucers){
        const saucersWithCollision=saucers.filter(saucersWithCollision => this.collision(saucersWithCollision));
        return saucersWithCollision;
    }


}