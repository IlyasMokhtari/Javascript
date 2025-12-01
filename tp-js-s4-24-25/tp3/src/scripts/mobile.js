// class for Mobile
export default class Mobile{

    /**
     * builds a Mobile
     * @param {integer} x the x coordinate of the mobile
     * @param {integer} y the y coordinate of the mobile
     * @param {integer} dx the variation in the X coordinate
     * @param {integer} dy the variation in the Y coordinate
     * @param {String} imgSrc the image source
     */
    constructor(x,y,dx=0,dy=0,imgSrc){
        this.x=x;
        this.y=y;
        this.image = this.#createImage(imgSrc);
        this.dx=dx;
        this.dy=dy;
    }

    /**
     * draw the image
     * @param {context} context the context
     */
    draw(context){
        context.drawImage(this.image,this.x,this.y);
    }

    /**
     * moves the mobile in the direction X and Y
     */
    move(){
        this.x += this.dx;
        this.y += this.dy;
    }

    /**
     * creates the image with the given imageSource
     * @param {String} imageSource 
     * @returns the created image.
     */
    #createImage(imageSource) {
        const newImg = new Image();
        newImg.src = imageSource;
        return newImg;
    }

    /**
     * gets the image's width
     * @returns the width of the image.
     */
    get width() {
      return this.image.width;
    }

    /**
     * gets the image's height
     * @returns the height of the image.
     */
    get height() {
      return this.image.height;
    }

  
}