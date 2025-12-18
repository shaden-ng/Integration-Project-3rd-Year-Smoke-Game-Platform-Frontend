import { Button } from "@mui/material";
import {useGetBasket} from "../hooks/useBasket.ts";
import {useSecurity} from "../hooks/useSecurity.ts";
import DeleteIcon from '@mui/icons-material/Delete';
import "./basketpage.scss";


export function BasketPage() {
    const {loggedInUser} = useSecurity();
    const playerId = loggedInUser?.id;
    const {isLoading, isError, basket} = useGetBasket(playerId);

    const handleRemoveGame = async (gameId: string) => {
        try {
            //todo remove game mutation
            console.log('Removing game:', gameId);
        } catch (err) {
            console.error('Error removing game:', err);
        }
    };

    const calculateTotal = () => {
        if (!basket) return 0;
        return basket.games.reduce((sum, game) => sum + game.price, 0);
    };

    const handleContinueToPayment = () => {
        console.log('Proceeding to payment...');
        //todo navigate to checkout page
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#8bb4c4] flex items-center justify-center">
                <div className="text-xl text-gray-700">Loading basket...</div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="min-h-screen bg-[#8bb4c4] flex items-center justify-center">
                <div className="text-xl text-red-600">Error loading basket</div>
            </div>
        );
    }

    const total = calculateTotal();
    const isEmpty = !basket || basket.games.length === 0;
    return (
        <div className="basket-page-container">
            <h2 className="basket-page-title">Basket overview</h2>
            <div className="basket-box">
                {/* Left box */}
                <div className="basket-left">
                    {isEmpty ? (
                        <p>Your basket is empty</p>
                    ) : (
                        <ul>
                            {basket.games.map((game) => (
                                <li key={game.id} className="basket-game-item">
                                    <span>{game.name}</span>
                                    <span>€{game.price.toFixed(2)}</span>
                                    <DeleteIcon
                                        className="basket-delete-icon"
                                        onClick={() => handleRemoveGame(game.id)}
                                    />
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Right box */}
                <div className="basket-right">
                    <p className="basket-total-label">Estimated total:</p>
                    <p className="basket-total-amount">€{total.toFixed(2)}</p>
                    <Button
                        variant="outlined"
                        onClick={handleContinueToPayment}
                        className="basket-continue-button"
                        disabled={isEmpty}
                    >
                        Continue to payment
                    </Button>
                </div>
            </div>
        </div>
    );
}

