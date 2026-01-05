import type {ThemeOptions} from "@mui/material";

export const lightThemeOptions: ThemeOptions = {
    palette: {
        mode: 'light',
        primary: {
            main: '#006064',
            dark: '#004d50',
        },
        secondary: {
            main: '#26a69a',
            light: '#b9d4e6',
        },
        background: {
            default: '#96aebb'
        },
        error: {
            main: '#8c3434',
        },
        warning: {
            main: '#a67046',
        },
        info: {
            main: '#3994bd',
        },
        success: {
            main: '#6c9e6e',
        },
    },
    typography: {
        fontFamily: 'Joan',
        fontSize: 15,
        h1: {
            fontFamily: 'Archivo Black',
        },
        h2: {
            fontFamily: 'Archivo Black',
        },
        h6: {
            fontFamily: 'Arapey',
        },
        h3: {
            fontFamily: 'Archivo Black',
        },
        h4: {
            fontFamily: 'Permanent Marker',
        },
        h5: {
            fontFamily: 'Permanent Marker',
        },
        button: {
            fontFamily: 'Arapey',
        },
        caption: {
            fontFamily: 'Newsreader',
        },
        overline: {
            fontFamily: 'Permanent Marker',
        },
    },
};

export const darkThemeOptions: ThemeOptions = {
    palette: {
        mode: "dark",
        primary: {main: "#272727",dark: '#1b1b1b',},
        secondary: {main: "#006064",light: '#828688'},
        background: {default: "#96aebb", paper: "#0e0e0f"},
        error: {main: "#cf6679"},
        warning: {main: "#d69e5e"},
        info: {main: "#64b5f6"},
        success: {main: "#81c784"},
    },
    typography: lightThemeOptions.typography,
};