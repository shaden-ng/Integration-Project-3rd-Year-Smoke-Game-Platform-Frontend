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
    const { login, isAuthenticated } = useSecurity(); // Use the security context

    // If already logged in, redirect to store
    useEffect(() => {
        if (isAuthenticated()) {
            navigate("/store");
        }
    }, [isAuthenticated, navigate]);

    const handleLoginClick = () => {
        login();
    }


    return (
        <div className="fullscreen background">
            <Typography variant={"h1"} fontWeight={"bold"}>Welcome to Smoke!</Typography>
            <Typography variant={"h5"}> A Brand New Game Library AND Launcher that supports 1 000 000+ games.</Typography>
            <Button sx={{width: 200, mt: "1rem"}} variant={"contained"} onClick={handleLoginClick}><Typography variant={"h6"}>Login</Typography></Button>
        </div>
    )
}

function LoginFallback() { //TODO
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
        <div className={"fullscreen error-image"}>
            <Box display="flex" justifyContent="center">
                <Alert severity="error" variant={"filled"}>
                    <Typography variant={"h5"}>Server Error. Couldn't Get Games. Try again later. (Server Might Be Down)</Typography>
                </Alert>
            </Box>
        </div>
    )
}