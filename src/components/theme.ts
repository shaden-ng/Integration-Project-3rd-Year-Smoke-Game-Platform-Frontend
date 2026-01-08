import type {ThemeOptions} from "@mui/material";

const cyberpunkTypography = {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 15,
    h1: {
        fontFamily: 'Rajdhani, sans-serif',
        fontWeight: 700,
    },
    h2: {
        fontFamily: 'Rajdhani, sans-serif',
        fontWeight: 700,
    },
    h3: {
        fontFamily: 'Rajdhani, sans-serif',
        fontWeight: 600,
    },
    h4: {
        fontFamily: 'Rajdhani, sans-serif',
        fontWeight: 600,
    },
    h5: {
        fontFamily: 'Rajdhani, sans-serif',
        fontWeight: 500,
    },
    h6: {
        fontFamily: 'Rajdhani, sans-serif',
        fontWeight: 500,
    },
    button: {
        fontFamily: 'Rajdhani, sans-serif',
        fontWeight: 600,
        letterSpacing: '0.05em',
    },
    caption: {
        fontFamily: 'Inter, system-ui, sans-serif',
        fontWeight: 400,
    },
    overline: {
        fontFamily: 'Rajdhani, sans-serif',
        fontWeight: 500,
        letterSpacing: '0.1em',
    },
};

export const lightThemeOptions: ThemeOptions = {
    palette: {
        mode: 'light',
        primary: {
            main: '#00d9ff',
            dark: '#00a8cc',
            light: '#33e1ff',
        },
        secondary: {
            main: '#a855f7',
            light: '#c084fc',
            dark: '#7c3aed',
        },
        background: {
            default: '#0a0a0f',
            paper: '#14141f',
        },
        error: {
            main: '#ff006e',
        },
        warning: {
            main: '#ffea00',
        },
        info: {
            main: '#00d9ff',
        },
        success: {
            main: '#39ff14',
        },
        text: {
            primary: '#e0e0ff',
            secondary: '#9ca3af',
            disabled: '#4b5563',
        },
    },
    typography: cyberpunkTypography,
};

export const darkThemeOptions: ThemeOptions = {
    palette: {
        mode: "dark",
        primary: {
            main: "#00d9ff",
            dark: '#00a8cc',
            light: '#33e1ff',
        },
        secondary: {
            main: "#a855f7",
            light: '#c084fc',
            dark: '#7c3aed',
        },
        background: {
            default: "#0a0a0f",
            paper: "#14141f",
        },
        error: {
            main: "#ff006e",
        },
        warning: {
            main: "#ffea00",
        },
        info: {
            main: "#00d9ff",
        },
        success: {
            main: "#39ff14",
        },
        text: {
            primary: '#e0e0ff',
            secondary: '#9ca3af',
            disabled: '#4b5563',
        },
    },
    typography: cyberpunkTypography,
};