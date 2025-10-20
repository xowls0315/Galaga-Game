import { useCallback, useEffect, useRef, useState } from "react";
import { createImage, isRectOverlap } from "../lib/utils";
import { Bullet } from "../components/entities/Bullet";
import { Enemy, Enemy2, Enemy3 } from "../components/entities/Enemy";

const ENEMY_W = 32,
    ENEMY_H = 32;
const BULLET_W = 16,
    BULLET_H = 16;
const DEFAULT_W = 400,
    DEFAULT_H = 700;

export default function useSpaceShooter({ imageSrcs }) {
    const { bgSrc, shipSrc, bulletSrc, enemySrc, enemy2Src, enemy3Src } =
        imageSrcs;

    // Canvas & DPR
    const canvasRef = useRef(null);
    const ctxRef = useRef(null);
    const DPRRef = useRef(1);
    const canvasSizeRef = useRef({ w: DEFAULT_W, h: DEFAULT_H });

    // Images
    const imagesRef = useRef({
        bg: null,
        ship: null,
        bullet: null,
        enemy: null,
        enemy2: null,
        enemy3: null,
    });

    // Game State (refs)
    const keysDownRef = useRef({});
    const bulletsRef = useRef([]);
    const enemiesRef = useRef([]);
    const scoreRef = useRef(0);
    const gameOverRef = useRef(false);
    const shipXRef = useRef(0);
    const shipYRef = useRef(0);
    const phaseRef = useRef(1); // 1 → 2 → 3
    const startTimeRef = useRef(0); // ms

    // UI State
    const [score, setScore] = useState(0);
    const [gameOverUI, setGameOverUI] = useState(false);

    // Loop handles
    const enemyTimerRef = useRef(null);
    const rafRef = useRef(null);

    // ---------- Init Canvas ----------
    const setupCanvas = useCallback(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        ctxRef.current = ctx;

        const DPR = window.devicePixelRatio || 1;
        DPRRef.current = DPR;

        const { w, h } = canvasSizeRef.current;
        canvas.width = w * DPR;
        canvas.height = h * DPR;
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctx.scale(DPR, DPR);

        shipXRef.current = w / 2 - 32;
        shipYRef.current = h - 64;
        startTimeRef.current = performance.now();
        phaseRef.current = 1; // 리셋 대비
    }, []);

    // ---------- Input ----------
    useEffect(() => {
        const onKeyDown = (e) => {
            keysDownRef.current[e.code] = true;
            // 스페이스를 꾹 눌러 자동사격하고 싶다면 여기에 처리 가능
        };
        const onKeyUp = (e) => {
            delete keysDownRef.current[e.code];
            if (e.code === "Space") createBullet();
        };
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("keyup", onKeyUp);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("keyup", onKeyUp);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // ---------- Entities ----------
    const createBullet = useCallback(() => {
        const { bullet } = imagesRef.current;
        const b = new Bullet(
            shipXRef.current + 24,
            shipYRef.current,
            BULLET_W,
            BULLET_H,
            bullet
        );
        bulletsRef.current.push(b);
    }, []);

    const spawnEnemy = useCallback(() => {
        const { w } = canvasSizeRef.current;
        const { enemy, enemy2, enemy3 } = imagesRef.current;
        const x = Math.floor(Math.random() * (w - 37 - 5 + 1)) + 5; // 기존 로직 유지
        let e;
        if (phaseRef.current === 1) {
            e = new Enemy(x, 0, ENEMY_W, ENEMY_H, enemy);
        } else if (phaseRef.current === 2) {
            e = new Enemy2(x, 0, ENEMY_W, ENEMY_H, enemy2);
        } else {
            e = new Enemy3(x, 0, ENEMY_W, ENEMY_H, enemy3);
        }
        enemiesRef.current.push(e);
    }, []);

    // ---------- Update ----------
    const update = useCallback(() => {
        const keys = keysDownRef.current;
        const { w, h } = canvasSizeRef.current;

        if (keys["ArrowRight"]) shipXRef.current += 5;
        if (keys["ArrowLeft"]) shipXRef.current -= 5;

        if (shipXRef.current <= 0) shipXRef.current = 0;
        if (shipXRef.current >= w - 64) shipXRef.current = w - 64;

        // Bullets
        const bullets = bulletsRef.current;
        for (let i = 0; i < bullets.length; i++) {
            const b = bullets[i];
            if (!b.alive) continue;
            b.update();

            // Collisions
            for (let j = enemiesRef.current.length - 1; j >= 0; j--) {
                const e = enemiesRef.current[j];
                if (
                    isRectOverlap(b.x, b.y, b.w, b.h, e.x, e.y, e.w, e.h) &&
                    b.alive
                ) {
                    scoreRef.current += e.scoreValue ?? 5;
                    setScore(scoreRef.current);
                    b.alive = false;
                    enemiesRef.current.splice(j, 1);
                    break;
                }
            }
            if (b.y + b.h < 0) b.alive = false;
        }
        bulletsRef.current = bullets.filter((b) => b.alive);

        // Enemies
        for (let i = 0; i < enemiesRef.current.length; i++) {
            const e = enemiesRef.current[i];
            e.update();
            if (e.y >= h - 32) {
                gameOverRef.current = true;
                break;
            }
        }
    }, []);

    // ---------- Render ----------
    const render = useCallback(() => {
        const ctx = ctxRef.current;
        const { w, h } = canvasSizeRef.current;
        const { bg, ship } = imagesRef.current;

        ctx.drawImage(bg, 0, 0, w, h);
        ctx.drawImage(ship, shipXRef.current, shipYRef.current);

        ctx.fillStyle = "white";
        ctx.font = "20px Arial";
        ctx.fillText(`Score: ${scoreRef.current}`, 20, 40);

        for (const b of bulletsRef.current) b.draw(ctx);
        for (const e of enemiesRef.current) e.draw(ctx);
    }, []);

    // ---------- Game Loop ----------
    const startGameLoops = useCallback(() => {
        enemyTimerRef.current = setInterval(spawnEnemy, 1000);

        const loop = () => {
            update();
            render();
            // 경과 시간에 따라 페이즈 업
            const elapsed = (performance.now() - startTimeRef.current) / 1000; // s
            if (elapsed >= 60 && phaseRef.current < 3) phaseRef.current = 3;
            else if (elapsed >= 30 && phaseRef.current < 2)
                phaseRef.current = 2;

            if (!gameOverRef.current) {
                rafRef.current = requestAnimationFrame(loop);
            } else {
                setGameOverUI(true);
            }
        };
        rafRef.current = requestAnimationFrame(loop);
    }, [render, spawnEnemy, update]);

    const stopGameLoops = useCallback(() => {
        if (enemyTimerRef.current) clearInterval(enemyTimerRef.current);
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
    }, []);

    // ---------- Public API ----------
    const restart = useCallback(() => {
        bulletsRef.current = [];
        enemiesRef.current = [];
        scoreRef.current = 0;
        setScore(0);

        const { w, h } = canvasSizeRef.current;
        shipXRef.current = w / 2 - 32;
        shipYRef.current = h - 64;

        gameOverRef.current = false;
        setGameOverUI(false);
        startTimeRef.current = performance.now();
        phaseRef.current = 1;

        stopGameLoops();
        startGameLoops();
    }, [startGameLoops, stopGameLoops]);

    // ---------- Mount ----------
    useEffect(() => {
        setupCanvas();

        let cancelled = false;
        (async () => {
            const [bg, ship, bullet, enemy, enemy2, enemy3] = await Promise.all(
                [
                    createImage(bgSrc),
                    createImage(shipSrc),
                    createImage(bulletSrc),
                    createImage(enemySrc),
                    createImage(enemy2Src),
                    createImage(enemy3Src),
                ]
            );
            if (cancelled) return;
            imagesRef.current = { bg, ship, bullet, enemy, enemy2, enemy3 };
            startGameLoops();
        })();

        return () => {
            cancelled = true;
            stopGameLoops();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return {
        canvasRef,
        score,
        gameOverUI,
        restart,
    };
}
