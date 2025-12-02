import {Alert, Box, Skeleton, Typography} from "@mui/material";
import { Suspense } from "react";
import {ErrorBoundary} from "react-error-boundary";

export function LobbyPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback/>}>
            <Suspense fallback={<LobbyFallback/>}>
                <LobbyPageContent/>
            </Suspense>
        </ErrorBoundary>
    )
}

function LobbyPageContent() {
    return (
        <div>
            <iframe src="http://localhost:5174/" title={"tic tac toe"} width="500"
                    height="600"/>
        </div>
    );
}

function LobbyFallback() { //TODO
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