import {ErrorBoundary} from "react-error-boundary";
import {Suspense} from "react";
import {Alert, Box, Skeleton} from "@mui/material";
import "../App.css"
import {DefaultButton} from "../components/DefaultButton.tsx";
import {useNavigate} from "react-router";

export function LoginPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback/>}>
            <Suspense fallback={<FloorsFallback/>}>
                <LoginPageContent/>
            </Suspense>
        </ErrorBoundary>
    )
}


function LoginPageContent() {
    const navigate = useNavigate(); //TODO reverse proxy
    const redirectUri = encodeURIComponent("http://localhost:5173/login");
    // const redirectUri = `http://localhost:8180/realms/smoke/account`

    const handleLoginClick = () => {
        navigate(
            `http://localhost:8180/realms/smoke/protocol/openid-connect/auth` +
            `?client_id=smoke` +
            `&redirect_uri=${redirectUri}` +
            `&response_type=code` +
            `&scope=openid`);

        // navigate(redirectUri)
    }


    return (
        <div className="background">
            <h1>Welcome to <strong>Zebbi!</strong></h1>
            <h3>A Brand New Game Library AND Launcher that supports <strong>1 000 000+</strong> games.</h3>
            <DefaultButton onClick={handleLoginClick}>Login</DefaultButton>
        </div>
    )
}

function FloorsFallback() {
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
        <div>
            <Box display="flex" justifyContent="center">
                <Alert severity="error">
                    <strong>Server Error. Try again later. (Server Might Be Down)</strong><br/>
                </Alert>
            </Box>
        </div>
    )
}