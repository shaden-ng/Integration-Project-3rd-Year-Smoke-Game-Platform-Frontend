import { Box } from "@mui/material";
import { keyframes } from "@emotion/react";

const gradientShift = keyframes`
  0% {
    background-position: 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 50%;
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0) translateX(0);
  }
  25% {
    transform: translateY(-20px) translateX(10px);
  }
  50% {
    transform: translateY(-10px) translateX(-10px);
  }
  75% {
    transform: translateY(-30px) translateX(5px);
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.6;
  }
`;

export function AnimatedBackground() {
    return (
        <>
            {/* Animated gradient background */}
            <Box
                sx={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    zIndex: -2,
                    background: 'linear-gradient(-45deg, #0a0a0f, #14141f, #0f1419, #1a0f1f)',
                    backgroundSize: '400% 400%',
                    animation: `${gradientShift} 15s ease infinite`,
                }}
            />

            {/* Particle layer 1 - Cyan particles */}
            <Box
                sx={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    zIndex: -1,
                    overflow: 'hidden',
                    pointerEvents: 'none',
                }}
            >
                {/* Particle 1 */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: '10%',
                        left: '10%',
                        width: '150px',
                        height: '150px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(0, 217, 255, 0.15) 0%, transparent 70%)',
                        animation: `${float} 20s ease-in-out infinite, ${pulse} 8s ease-in-out infinite`,
                    }}
                />
                {/* Particle 2 */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: '60%',
                        left: '80%',
                        width: '200px',
                        height: '200px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 70%)',
                        animation: `${float} 25s ease-in-out infinite 5s, ${pulse} 10s ease-in-out infinite 2s`,
                    }}
                />
                {/* Particle 3 */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: '30%',
                        left: '70%',
                        width: '100px',
                        height: '100px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(255, 0, 110, 0.12) 0%, transparent 70%)',
                        animation: `${float} 18s ease-in-out infinite 3s, ${pulse} 7s ease-in-out infinite 1s`,
                    }}
                />
                {/* Particle 4 */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: '70%',
                        left: '20%',
                        width: '120px',
                        height: '120px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(57, 255, 20, 0.1) 0%, transparent 70%)',
                        animation: `${float} 22s ease-in-out infinite 7s, ${pulse} 9s ease-in-out infinite 3s`,
                    }}
                />
                {/* Particle 5 */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: '15%',
                        left: '45%',
                        width: '180px',
                        height: '180px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(0, 217, 255, 0.12) 0%, transparent 70%)',
                        animation: `${float} 28s ease-in-out infinite 4s, ${pulse} 11s ease-in-out infinite 5s`,
                    }}
                />
                {/* Particle 6 */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: '80%',
                        left: '60%',
                        width: '140px',
                        height: '140px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, transparent 70%)',
                        animation: `${float} 24s ease-in-out infinite 6s, ${pulse} 8s ease-in-out infinite 4s`,
                    }}
                />
                {/* Particle 7 */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: '45%',
                        left: '5%',
                        width: '160px',
                        height: '160px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(255, 234, 0, 0.08) 0%, transparent 70%)',
                        animation: `${float} 26s ease-in-out infinite 8s, ${pulse} 10s ease-in-out infinite 6s`,
                    }}
                />
            </Box>
        </>
    );
}
