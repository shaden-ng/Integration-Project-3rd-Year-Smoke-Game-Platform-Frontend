import { Box } from "@mui/material";
import { keyframes } from "@emotion/react";
import { useEffect, useState } from "react";

const fall = keyframes`
  0% {
    transform: translateY(-100vh) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(720deg);
    opacity: 0;
  }
`;

interface ConfettiPiece {
    id: number;
    left: number;
    delay: number;
    duration: number;
    color: string;
}

export function Confetti() {
    const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

    useEffect(() => {
        const colors = ['#00d9ff', '#a855f7', '#ff006e', '#39ff14', '#ffea00'];
        const newPieces: ConfettiPiece[] = [];

        for (let i = 0; i < 50; i++) {
            newPieces.push({
                id: i,
                left: Math.random() * 100,
                delay: Math.random() * 2,
                duration: 3 + Math.random() * 2,
                color: colors[Math.floor(Math.random() * colors.length)],
            });
        }

        setPieces(newPieces);
    }, []);

    return (
        <Box
            sx={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 9999,
                overflow: 'hidden',
            }}
        >
            {pieces.map((piece) => (
                <Box
                    key={piece.id}
                    sx={{
                        position: 'absolute',
                        top: -10,
                        left: `${piece.left}%`,
                        width: '10px',
                        height: '10px',
                        background: piece.color,
                        animation: `${fall} ${piece.duration}s linear ${piece.delay}s`,
                        clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
                        boxShadow: `0 0 10px ${piece.color}`,
                    }}
                />
            ))}
        </Box>
    );
}
