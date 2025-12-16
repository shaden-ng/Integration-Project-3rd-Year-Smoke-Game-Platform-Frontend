import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import errorImage from '../assets/images/errorImage.png';

interface ErrorPageProps {
    title?: string;
    message?: string;
    showHomeButton?: boolean;
}

export const ErrorPage = ({

                              message = "The page you're looking for doesn't exist or an error occurred.",
                              showHomeButton = true
                          }: ErrorPageProps) => {
    const navigate = useNavigate();

    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            minHeight="80vh"
            px={2}
            textAlign="center"
        >
            <img src={errorImage} alt="Something Went Wrong"
                 style={{maxHeight: 800}}/>

            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 , mt: -10}} fontSize={27}>
                {message}
            </Typography>
            {showHomeButton && (
                <Button
                    variant="contained"
                    onClick={() => navigate('/')}
                    size="large"
                >
                    Go Home
                </Button>
            )}
        </Box>
    );
};