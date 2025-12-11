import {ErrorBoundary} from "react-error-boundary";
import {Suspense} from "react";
import {Alert, Box} from "@mui/material";

export function GameDetailPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<GameDetailPageFallback />}>
                <GameDetailPageContent />
            </Suspense>
        </ErrorBoundary>
    );
}


function GameDetailPageContent() {

    return (
        <>
        </>
    )
}


function GameDetailPageFallback() {
    return "";
}

function ErrorFallback() {
    return (
        <Box display="flex" justifyContent="center" p={4}>
            <Alert severity="error">
                <strong>Failed to load game detail page</strong>
                <br />
                Please try again later.
            </Alert>
        </Box>
    );
}