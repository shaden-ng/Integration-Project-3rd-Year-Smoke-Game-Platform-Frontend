import { useNavigate } from "react-router";
import { Box, Button, Typography } from "@mui/material";
import { useEffect } from "react";
import CancelIcon from '@mui/icons-material/Cancel';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import StorefrontIcon from '@mui/icons-material/Storefront';
import "./cancelpage.scss";
import { useToast } from "../../context/ToastContext.tsx";

export function CancelPage() {
    const navigate = useNavigate();
    const { showToast } = useToast();

    useEffect(() => {
        showToast("Payment cancelled. No charges made.", "warning", 4000);
    }, [showToast]);

    const handleBackToBasket = () => {
        navigate('/basket');
    };

    const handleBackToStore = () => {
        navigate('/store');
    };

    return (
        <Box className="order-cancel-container">
            <Box className="cancel-content">
                <CancelIcon
                    sx={{
                        fontSize: 80,
                        color: '#f44336',
                        marginBottom: 2
                    }}
                />

                <Typography variant="h3" component="h1" gutterBottom>
                    Order Cancelled
                </Typography>

                <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{ marginBottom: 4, maxWidth: 500, textAlign: 'center' }}
                >
                    Your payment was cancelled. No charges have been made to your account.
                    You can return to your basket to try again or continue browsing.
                </Typography>

                <Box className="button-group">
                    <Button
                        variant="contained"
                        size="large"
                        startIcon={<ShoppingCartIcon />}
                        onClick={handleBackToBasket}
                        sx={{
                            paddingX: 3,
                            paddingY: 1.5,
                            fontSize: '1rem'
                        }}
                    >
                        Back to Basket
                    </Button>

                    <Button
                        variant="outlined"
                        size="large"
                        startIcon={<StorefrontIcon />}
                        onClick={handleBackToStore}
                        sx={{
                            paddingX: 3,
                            paddingY: 1.5,
                            fontSize: '1rem'
                        }}
                    >
                        Continue Shopping
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}