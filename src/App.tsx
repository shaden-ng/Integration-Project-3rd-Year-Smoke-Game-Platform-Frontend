import './App.css'
import {BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate} from "react-router";
import {
    alpha,
    Badge,
    Box,
    createTheme,
    IconButton,
    InputBase,
    styled,
    ThemeProvider,
    Typography,
    Button
} from "@mui/material";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {LoginPage} from "./pages/LoginPage.tsx";
import {StorePage} from "./pages/StorePage.tsx";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import SearchIcon from '@mui/icons-material/Search';
import AccountCircle from '@mui/icons-material/AccountCircle';
import MailIcon from '@mui/icons-material/Mail';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MoreIcon from '@mui/icons-material/MoreVert';
import {RouteGuard} from "./components/RouteGuard.tsx";
import SecurityContextProvider from "./context/SecurityContextProvider.tsx";
import { useSecurity } from "./hooks/useSecurity.ts"; // ✅ ADDED

const queryClient = new QueryClient()

const theme = createTheme({
    colorSchemes: {
        dark: true,
        light: true,
    }
})

const Search = styled('div')(({theme}) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    '&:hover': {
        backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginRight: theme.spacing(2),
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
        marginLeft: theme.spacing(3),
        width: 'auto',
    },
}));

const SearchIconWrapper = styled('div')(({theme}) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({theme}) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
        padding: theme.spacing(1, 1, 1, 0),
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create('width'),
        width: '100%',
        [theme.breakpoints.up('md')]: {
            width: '20ch',
        },
    },
}));

const pages = [
    { name: 'Store', path: '/store' },
    { name: 'Library', path: '/library' },
    { name: 'Community', path: '/community' },
    { name: 'Lobby', path: '/lobby' }
];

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
    const navigate = useNavigate();
    const { isAuthenticated, isInitialised, logout } = useSecurity();

    const isLoggedIn = isAuthenticated();
    const showNavbar = location.pathname !== "/login";

    if (!isInitialised) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            {showNavbar && (
                <Box sx={{flexGrow: 1}}>
                    <AppBar position="static">
                        <Toolbar>
                            <Typography
                                variant="h6"
                                noWrap
                                component="div"
                                sx={{display: {xs: 'none', sm: 'block'}}}
                            >
                                Smoke
                            </Typography>
                            <Search>
                                <SearchIconWrapper>
                                    <SearchIcon/>
                                </SearchIconWrapper>
                                <StyledInputBase
                                    placeholder="Search…"
                                    inputProps={{'aria-label': 'search'}}
                                />
                            </Search>
                            {/*spacer*/}
                            <Box sx={{flexGrow: 1}}/>

                            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                                {pages.map((page) => {
                                    const isActive = location.pathname === page.path;
                                    return (
                                        <Button
                                            key={page.name}
                                            onClick={() => navigate(page.path)}
                                            sx={{
                                                my: 2,
                                                color: 'white',
                                                display: 'block',
                                                borderBottom: isActive ? '2px solid white' : '2px solid transparent',
                                                borderRadius: 0,
                                                '&:hover': {
                                                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                                }
                                            }}
                                        >
                                            {page.name}
                                        </Button>
                                    );
                                })}
                            </Box>
                            {/*spacer*/}
                            <Box sx={{flexGrow: 1}}/>

                            {isLoggedIn && (
                                <>
                                    <Box sx={{display: {xs: 'none', md: 'flex'}}}>
                                        <IconButton size="large" aria-label="show 4 new mails" color="inherit">
                                            <Badge badgeContent={4} color="error">
                                                <MailIcon/>
                                            </Badge>
                                        </IconButton>
                                        <IconButton
                                            size="large"
                                            aria-label="show 17 new notifications"
                                            color="inherit"
                                        >
                                            <Badge badgeContent={17} color="error">
                                                <NotificationsIcon/>
                                            </Badge>
                                        </IconButton>
                                        <IconButton
                                            size="large"
                                            edge="end"
                                            aria-label="account of current user"
                                            onClick={logout}
                                            color="inherit"
                                        >
                                            <AccountCircle/>
                                        </IconButton>
                                    </Box>
                                    <Box sx={{display: {xs: 'flex', md: 'none'}}}>
                                        <IconButton
                                            size="large"
                                            aria-label="show more"
                                            onClick={logout}
                                            color="inherit"
                                        >
                                            <MoreIcon/>
                                        </IconButton>
                                    </Box>
                                </>
                            )}
                        </Toolbar>
                    </AppBar>
                </Box>
            )}

            <Routes>
                <Route path="/store" element={<RouteGuard><StorePage/></RouteGuard>}/>
                <Route path="/library" element={<RouteGuard><div>Library Page</div></RouteGuard>}/>
                <Route path="/community" element={<RouteGuard><div>Community Page</div></RouteGuard>}/>
                <Route path="/lobby" element={<RouteGuard><div>Lobby Page</div></RouteGuard>}/>
                <Route path="/login" element={<LoginPage/>}/>
                <Route path="/" element={<Navigate to={isLoggedIn ? "/store" : "/login"}/>}/>
            </Routes>
        </div>
    );
}

export default App