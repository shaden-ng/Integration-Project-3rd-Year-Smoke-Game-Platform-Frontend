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