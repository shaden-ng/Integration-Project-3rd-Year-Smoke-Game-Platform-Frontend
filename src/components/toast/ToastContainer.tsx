import { Box, Paper, Typography, IconButton } from "@mui/material";
import { keyframes } from "@emotion/react";
import { useToast } from "../../context/ToastContext";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import InfoIcon from '@mui/icons-material/Info';
import WarningIcon from '@mui/icons-material/Warning';
import CloseIcon from '@mui/icons-material/Close';
import type { ToastType } from "../../context/ToastContext";

const slideInRight = keyframes`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

const slideOutRight = keyframes`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`;

const getToastIcon = (type: ToastType) => {
    switch (type) {
        case "success":
            return <CheckCircleIcon sx={{ fontSize: 24 }} />;
        case "error":
            return <ErrorIcon sx={{ fontSize: 24 }} />;
        case "warning":
            return <WarningIcon sx={{ fontSize: 24 }} />;
        case "info":
        default:
            return <InfoIcon sx={{ fontSize: 24 }} />;
    }
};

const getToastColors = (type: ToastType) => {
    switch (type) {
        case "success":
            return {
                color: "#39ff14",
                border: "rgba(57, 255, 20, 0.4)",
                glow: "0 0 20px rgba(57, 255, 20, 0.3)",
                bg: "rgba(20, 46, 31, 0.95)",
            };
        case "error":
            return {
                color: "#ff006e",
                border: "rgba(255, 0, 110, 0.4)",
                glow: "0 0 20px rgba(255, 0, 110, 0.3)",
                bg: "rgba(46, 20, 31, 0.95)",
            };
        case "warning":
            return {
                color: "#ffea00",
                border: "rgba(255, 234, 0, 0.4)",
                glow: "0 0 20px rgba(255, 234, 0, 0.3)",
                bg: "rgba(46, 46, 20, 0.95)",
            };
        case "info":
        default:
            return {
                color: "#00d9ff",
                border: "rgba(0, 217, 255, 0.4)",
                glow: "0 0 20px rgba(0, 217, 255, 0.3)",
                bg: "rgba(20, 31, 46, 0.95)",
            };
    }
};

export function ToastContainer() {
    const { toasts, removeToast } = useToast();

    return (
        <Box
            sx={{
                position: "fixed",
                top: 80,
                right: 20,
                zIndex: 2000,
                display: "flex",
                flexDirection: "column",
                gap: 2,
                maxWidth: 400,
            }}
        >
            {toasts.map((toast) => {
                const colors = getToastColors(toast.type);

                return (
                    <Paper
                        key={toast.id}
                        sx={{
                            p: 2,
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                            background: colors.bg,
                            backdropFilter: "blur(20px)",
                            border: `1px solid ${colors.border}`,
                            boxShadow: colors.glow,
                            animation: `${slideInRight} 0.4s ease-out`,
                            clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
                        }}
                    >
                        <Box sx={{ color: colors.color }}>
                            {getToastIcon(toast.type)}
                        </Box>
                        <Typography
                            sx={{
                                flex: 1,
                                color: "text.primary",
                                fontSize: "0.95rem",
                            }}
                        >
                            {toast.message}
                        </Typography>
                        <IconButton
                            size="small"
                            onClick={() => removeToast(toast.id)}
                            sx={{
                                color: "text.secondary",
                                "&:hover": {
                                    color: colors.color,
                                    background: `${colors.border}40`,
                                },
                            }}
                        >
                            <CloseIcon fontSize="small" />
                        </IconButton>
                    </Paper>
                );
            })}
        </Box>
    );
}
