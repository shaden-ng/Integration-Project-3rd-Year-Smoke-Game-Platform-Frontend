import {ErrorBoundary} from "react-error-boundary";
import {Suspense, useEffect} from "react";
import {Alert, Box, Skeleton, Button, Typography} from "@mui/material";
import "../App.css"
import {useNavigate} from "react-router";
import {useSecurity} from "../hooks/useSecurity.ts";

export function LoginPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback/>}>
            <Suspense fallback={<LoginFallback/>}>
                <LoginPageContent/>
            </Suspense>
        </ErrorBoundary>
    )
}


function LoginPageContent() {
    const navigate = useNavigate();
    const { login, isAuthenticated } = useSecurity();

    useEffect(() => {
        if (isAuthenticated()) {
            navigate("/store");
        }
    }, [isAuthenticated, navigate]);

    const handleLoginClick = () => {
        login();
    }


    return (
        <Box mt={-8} className="fullscreen background">
            <Box
                sx={{
                    position: 'relative',
                    zIndex: 2,
                    background: 'rgba(26, 31, 46, 0.75)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: 4,
                    padding: 6,
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    maxWidth: 800,
                    textAlign: 'center',
                }}
            >
                <Typography
                    variant="h1"
                    fontWeight="bold"
                    sx={{
                        background: 'linear-gradient(135deg, #00E5FF 0%, #BA68C8 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        mb: 3,
                    }}
                >
                    Welcome to Smoke!
                </Typography>
                <Typography variant="h5" sx={{ color: 'rgba(255, 255, 255, 0.9)', mb: 4 }}>
                    A Brand New Game Library AND Launcher that supports 1 000 000+ games.
                </Typography>
                <Button
                    sx={{
                        width: 200,
                        background: 'linear-gradient(135deg, #00E5FF 0%, #00BCD4 100%)',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #00BCD4 0%, #0097A7 100%)',
                            boxShadow: '0 8px 24px rgba(0, 229, 255, 0.4)',
                        },
                    }}
                    variant="contained"
                    onClick={handleLoginClick}
                >
                    Login / Sign up
                </Button>
            </Box>
        </Box>
    )
}

function LoginFallback() {
    return (
        <Box display="flex" flexDirection="column" gap={2} justifyContent="center" flexWrap="wrap"
             sx={{minHeight: 250}}>
            {Array.from({length: 3}).map((_, i) => (
                <Box key={i} sx={{width: 260}}>
                    <Skeleton variant="rounded" width={260} height={80}/>
                </Box>
            ))}
        </Box>
    )
}

function ErrorFallback() {
    return (
        <Box display="flex" alignItems="center">
            <img src="/src/assets/images/errorImage.png" alt="Something Went Wrong"
                 style={{maxHeight: 800, marginLeft: 200}}/>

            <Alert severity="error" variant={"standard"}>
                <Typography variant={"body1"}
                >
                    Couldn't Get Games. (Server Might Be Down)
                </Typography>
            </Alert>
        </Box>
    )
}