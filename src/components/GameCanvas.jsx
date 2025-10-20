import { forwardRef } from "react";

// 캔버스 DOM과 스타일만 담당 (로직은 훅으로 분리)
const GameCanvas = forwardRef(function GameCanvas(_, ref) {
    return (
        <canvas
            ref={ref}
            style={{
                display: "block",
                backgroundColor: "#000",
                borderRadius: 8,
                boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
            }}
        />
    );
});

export default GameCanvas;
