import Config from './Config.mjs';

const playFieldOffsetLeft = Config.padding;
const playFieldOffsetTop = Config.infoFieldHeight;

const collectibleSprite = Config.collectibleSprite;
const spriteWidth = collectibleSprite.width;
const spriteHeight = collectibleSprite.height;

class Collectible {
  constructor({ x, y, value = 1, id, spriteIndex = 0 }) {
    this.x = x;
    this.y = y;
    this.value = value;
    this.id = id;
    this.spriteIndex = spriteIndex;
  }

  setState({ x, y, value = 1, id, spriteIndex }) {
    this.x = x;
    this.y = y;
    this.value = value;
    this.id = id;
    this.spriteIndex = spriteIndex;
  }

  draw(ctx, sprites) {
    const x = this.x + playFieldOffsetLeft;
    const y = this.y + playFieldOffsetTop;
    const image = sprites[this.spriteIndex];
    ctx.drawImage(image, x, y, spriteWidth, spriteHeight);
  }
}

export default Collectible;
