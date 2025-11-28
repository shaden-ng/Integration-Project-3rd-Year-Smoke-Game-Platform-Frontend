import {Suspense} from "react";
import {ErrorBoundary} from "react-error-boundary";
// import {useNavigate} from "react-router";
import {Alert, Box, Skeleton} from "@mui/material";

export function StorePage(){
    return (
        <ErrorBoundary fallback={<ErrorFallback/>}>
            <Suspense fallback={<StoreFallback/>}>
                <StorePageContent/>
            </Suspense>
        </ErrorBoundary>
    )
}

function StorePageContent() {
    // const navigate = useNavigate();

    return (
        <div>
            <Card>
                
            </Card>
        </div>
    )
}

function StoreFallback() {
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