// 적 로직 전용 클래스
export class Enemy {
    constructor(x, y, w, h, img) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.img = img;
        this.speed = 3; // 기본(phase1)
        this.scoreValue = 5; // 기본(phase1)
    }

    update() {
        this.y += this.speed;
    }

    draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y);
    }
}

export class Enemy2 extends Enemy {
    constructor(x, y, w, h, img) {
        super(x, y, w, h, img);
        this.speed = 6;
        this.scoreValue = 10;
    }
}

export class Enemy3 extends Enemy {
    constructor(x, y, w, h, img) {
        super(x, y, w, h, img);
        this.speed = 9;
        this.scoreValue = 20;
    }
}
