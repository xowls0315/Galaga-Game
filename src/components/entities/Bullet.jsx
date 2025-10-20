// 총알 로직 전용 클래스
export class Bullet {
    constructor(x, y, w, h, img) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.img = img;
        this.alive = true;
        this.speed = 7;
    }

    update() {
        this.y -= this.speed;
        if (this.y + this.h < 0) this.alive = false;
    }

    draw(ctx) {
        if (!this.alive) return;
        ctx.drawImage(this.img, this.x, this.y);
    }
}
