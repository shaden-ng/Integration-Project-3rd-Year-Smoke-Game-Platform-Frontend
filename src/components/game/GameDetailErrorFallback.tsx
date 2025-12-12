import {Alert, Box} from "@mui/material";
import './gamedetailpage.scss'

export function GameDetailErrorFallback() {
    return (
        <Box display="flex" justifyContent="center" p={4}>
            <Alert severity="error">
                <strong>Failed to load game detail page</strong>
                <br/>
                Please try again later.
            </Alert>
        </Box>
    );
}