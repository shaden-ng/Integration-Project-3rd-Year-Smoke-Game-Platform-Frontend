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
import {LobbyPage} from "./pages/lobby/LobbyPage.tsx";
import {LobbyDetailPage} from "./pages/lobby/LobbyDetailPage.tsx";
import {darkThemeOptions, lightThemeOptions} from "./components/theme.ts";
import {MenuBar} from "./components/bars/MenuBar.tsx";
import {LibraryPage} from "./pages/LibraryPage.tsx";
import {GameDetailPage} from "./pages/GameDetailPage.tsx";
import {MatchPage} from "./pages/MatchPage.tsx";
import {ErrorPage} from "./pages/ErrorPage.tsx";
import {BasketPage} from "./pages/basket/BasketPage.tsx";
import {ConfirmationPage} from "./pages/basket/ConfirmationPage.tsx";
import {CancelPage} from "./pages/basket/CancelPage.tsx";
import {MyAchievementsPage} from "./pages/MyAchievementsPage.tsx";
import {AchievementToastProvider} from "./context/AchievementToastContext.tsx";
import {AchievementToastMonitor} from "./components/AchievementToastMonitor.tsx";
import {CommunityPage} from "./pages/CommunityPage.tsx";
import {PlayerDashboardPage} from "./pages/PlayerDashboardPage.tsx";
import {DirectMessagePage} from "./pages/DirectMessagePage.tsx";

const queryClient = new QueryClient()
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const theme = createTheme(prefersDark ? darkThemeOptions : lightThemeOptions);

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <SecurityContextProvider>
                <AchievementToastProvider>
                    <BrowserRouter>
                        <ThemeProvider theme={theme}>
                            <AppContent/>
                        </ThemeProvider>
                    </BrowserRouter>
                </AchievementToastProvider>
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
            <AchievementToastMonitor />
            {showNavbar && (
                <Box sx={{position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 1300}}>
                    <MenuBar/>
                </Box>
            )}
            <Box mt={8}>
                <Routes>
                    <Route path="/login" element={<LoginPage/>}/>
                    <Route path="/store" element={<RouteGuard><StorePage/></RouteGuard>}/>
                    <Route path="/achievements" element={<RouteGuard><MyAchievementsPage/></RouteGuard>}/>
                    <Route path="/library" element={<RouteGuard><LibraryPage/></RouteGuard>}/>
                    <Route path="/dashboard" element={<RouteGuard><PlayerDashboardPage/></RouteGuard>}/>
                    <Route path="/community" element={<RouteGuard>
                        <div><CommunityPage/></div>
                    </RouteGuard>}/>
                    <Route path="/lobby" element={<RouteGuard><LobbyPage/></RouteGuard>}/>
                    <Route path="/lobby/:lobbyId" element={<RouteGuard><LobbyDetailPage/></RouteGuard>}/>
                    <Route path="/match/:lobbyId" element={<RouteGuard><MatchPage/></RouteGuard>}/>
                    <Route path="/chat/:userId" element={<DirectMessagePage />} />
                    <Route path="/" element={<Navigate to={isLoggedIn ? "/store" : "/login"}/>}/>
                    <Route path="*" element={<ErrorPage/>}/>
                    <Route path="/store/game/:gameId" element={<RouteGuard><GameDetailPage/></RouteGuard>}/>
                    <Route path="/basket" element={<RouteGuard><BasketPage></BasketPage></RouteGuard>}/>
                    <Route path="/success" element={<RouteGuard><ConfirmationPage></ConfirmationPage></RouteGuard>}/>
                    <Route path="/cancelled" element={<RouteGuard><CancelPage></CancelPage></RouteGuard>}/>
                </Routes>
            </Box>
        </div>
    );
}

export default App