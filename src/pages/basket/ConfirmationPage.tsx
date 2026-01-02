import { useNavigate } from "react-router";
import { Box, Button, Typography } from "@mui/material";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import "./confirmationpage.scss";

export function ConfirmationPage() {
    const navigate = useNavigate();

    const handleGoToLibrary = () => {
        navigate('/library');
    };

    return (
        <Box className="purchase-success-container">
            <Box className="success-content">
                <CheckCircleIcon
                    sx={{
                        fontSize: 80,
                        color: '#4caf50',
                        marginBottom: 2
                    }}
                />

                <Typography variant="h3" component="h1" gutterBottom>
                    Purchase Successful!
                </Typography>

                <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{ marginBottom: 4, maxWidth: 500, textAlign: 'center' }}
                >
                    Your games have been added to your library.
                    Start playing now!
                </Typography>

                <Button
                    variant="contained"
                    size="large"
                    onClick={handleGoToLibrary}
                    sx={{
                        paddingX: 4,
                        paddingY: 1.5,
                        fontSize: '1.1rem'
                    }}
                >
                    Go to Library
                </Button>
            </Box>
        </Box>
    );
}