import { Box } from "@mui/material";
import { keyframes } from "@emotion/react";
import type { ReactNode } from "react";

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

interface PageTransitionProps {
    children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
    return (
        <Box
            sx={{
                animation: `${fadeInUp} 0.5s ease-out`,
                animationFillMode: 'both',
            }}
        >
            {children}
        </Box>
    );
}
