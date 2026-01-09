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
import {ToastProvider} from "./context/ToastContext.tsx";
import {ToastContainer} from "./components/toast/ToastContainer.tsx";
import {CommunityPage} from "./pages/CommunityPage.tsx";
import {PlayerDashboardPage} from "./pages/PlayerDashboardPage.tsx";
import {DirectMessagePage} from "./pages/DirectMessagePage.tsx";
import {AnimatedBackground} from "./components/background/AnimatedBackground.tsx";
import {PageTransition} from "./components/transitions/PageTransition.tsx";

const queryClient = new QueryClient()
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const theme = createTheme(prefersDark ? darkThemeOptions : lightThemeOptions);

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <SecurityContextProvider>
                <ToastProvider>
                    <AchievementToastProvider>
                        <BrowserRouter>
                            <ThemeProvider theme={theme}>
                                <AppContent/>
                            </ThemeProvider>
                        </BrowserRouter>
                    </AchievementToastProvider>
                </ToastProvider>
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
            <AnimatedBackground />
            <AchievementToastMonitor />
            <ToastContainer />
            {showNavbar && (
                <Box sx={{position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 1300}}>
                    <MenuBar/>
                </Box>
            )}
            <Box mt={8}>
                <Routes>
                    <Route path="/login" element={<PageTransition><LoginPage/></PageTransition>}/>
                    <Route path="/store" element={<RouteGuard><PageTransition><StorePage/></PageTransition></RouteGuard>}/>
                    <Route path="/achievements" element={<RouteGuard><PageTransition><MyAchievementsPage/></PageTransition></RouteGuard>}/>
                    <Route path="/library" element={<RouteGuard><PageTransition><LibraryPage/></PageTransition></RouteGuard>}/>
                    <Route path="/dashboard" element={<RouteGuard><PageTransition><PlayerDashboardPage/></PageTransition></RouteGuard>}/>
                    <Route path="/community" element={<RouteGuard><PageTransition><CommunityPage/></PageTransition></RouteGuard>}/>
                    <Route path="/lobby" element={<RouteGuard><PageTransition><LobbyPage/></PageTransition></RouteGuard>}/>
                    <Route path="/lobby/:lobbyId" element={<RouteGuard><PageTransition><LobbyDetailPage/></PageTransition></RouteGuard>}/>
                    <Route path="/match/:lobbyId" element={<RouteGuard><PageTransition><MatchPage/></PageTransition></RouteGuard>}/>
                    <Route path="/chat/:userId" element={<PageTransition><DirectMessagePage /></PageTransition>} />
                    <Route path="/" element={<Navigate to={isLoggedIn ? "/store" : "/login"}/>}/>
                    <Route path="*" element={<PageTransition><ErrorPage/></PageTransition>}/>
                    <Route path="/store/game/:gameId" element={<RouteGuard><PageTransition><GameDetailPage/></PageTransition></RouteGuard>}/>
                    <Route path="/basket" element={<RouteGuard><PageTransition><BasketPage></BasketPage></PageTransition></RouteGuard>}/>
                    <Route path="/success" element={<RouteGuard><PageTransition><ConfirmationPage></ConfirmationPage></PageTransition></RouteGuard>}/>
                    <Route path="/cancelled" element={<RouteGuard><PageTransition><CancelPage></CancelPage></PageTransition></RouteGuard>}/>
                </Routes>
            </Box>
        </div>
    );
}

export default App