import './App.css'
import {BrowserRouter, Navigate, Route, Routes, useLocation} from "react-router";
import {
    Box,
    createTheme,
    ThemeProvider
} from "@mui/material";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {LoginPage} from "./pages/LoginPage.tsx";
import {StorePage} from "./pages/StorePage.tsx";
import {RouteGuard} from "./components/RouteGuard.tsx";
import SecurityContextProvider from "./context/SecurityContextProvider.tsx";
import {useSecurity} from "./hooks/useSecurity.ts";
import {LobbyPage} from "./pages/LobbyPage.tsx";
import {LobbyDetailPage} from "./pages/LobbyDetailPage.tsx";
import {darkThemeOptions, lightThemeOptions} from "./components/theme.ts";
import {MenuBar} from "./components/bars/MenuBar.tsx";
import {LibraryPage} from "./pages/LibraryPage.tsx";
import { GameDetailPage } from "./pages/GameDetailPage.tsx";
import {BasketPage} from "./pages/BasketPage.tsx";

const queryClient = new QueryClient()
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const theme = createTheme(prefersDark ? darkThemeOptions : lightThemeOptions);

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <SecurityContextProvider>
                <BrowserRouter>
                    <ThemeProvider theme={theme}>
                        <AppContent/>
                    </ThemeProvider>
                </BrowserRouter>
            </SecurityContextProvider>
        </QueryClientProvider>
    );
}


function AppContent() {
    const location = useLocation();
    const showNavbar = location.pathname !== "/login";
    const {isAuthenticated} = useSecurity();
    const isLoggedIn = isAuthenticated();

    return (
        <div>
            {showNavbar && (
                <Box sx={{flexGrow: 1}}>
                    <MenuBar/>
                </Box>
            )}
            <Routes>
                <Route path="/store" element={<RouteGuard><StorePage/></RouteGuard>}/>
                <Route path="/library" element={<RouteGuard><LibraryPage/></RouteGuard>}/>
                <Route path="/community" element={<RouteGuard><div>Community Page</div></RouteGuard>}/>
                <Route path="/lobby" element={<RouteGuard><LobbyPage/></RouteGuard>}/>
                <Route path="/lobby/:lobbyId" element={<RouteGuard><LobbyDetailPage/></RouteGuard>}/>
                <Route path="/login" element={<LoginPage/>}/>
                <Route path="/" element={<Navigate to={isLoggedIn ? "/store" : "/login"}/>}/>
                <Route path="*" element={<Box display="flex" alignItems="center">
                    <img src="/src/assets/images/errorImage.png" alt="Something Went Wrong"
                         style={{maxHeight: 800, marginLeft: 200}}/>
                </Box>}/>
                <Route path="/store/game/:gameId" element={<RouteGuard><GameDetailPage/></RouteGuard>}/>
                <Route path="/basket" element={<RouteGuard><BasketPage></BasketPage></RouteGuard>}/>
            </Routes>
        </div>
    );
}

export default App