import { Button } from "@mui/material";
import {useGetBasket, useRemoveGame} from "../../hooks/useBasket.ts";
import {useSecurity} from "../../hooks/useSecurity.ts";
import DeleteIcon from '@mui/icons-material/Delete';
import "./basketpage.scss";


export function BasketPage() {
    const {loggedInUser, token} = useSecurity();
    const playerId = loggedInUser?.id;
    const { basket, isLoading, isError } = useGetBasket(playerId);
    const { removeGame } = useRemoveGame(playerId);

    const handleRemoveGame = (gameId: string) => {
        removeGame(gameId);
    };

    const calculateTotal = () => {
        if (!basket) return 0;
        return basket.games.reduce((sum, game) => sum + game.price, 0);
    };

    const handleContinueToPayment = async () => {
        if (!basket || !playerId || !token) {
            console.error("Cannot proceed to payment: missing basket, playerId, or token");
            return;
        }
        try {
            const response = await fetch(
                `/stripe/checkout/${basket.id}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        playerId: playerId,
                        items: basket.games.map(game => ({
                            gameId: game.id,
                            name: game.name,
                            price: game.price,
                        })),
                        purchaseTime: new Date().toISOString(),
                    }),
                }
            );

            if (!response.ok) throw new Error("Failed to create Stripe checkout session");


            const data = await response.json();

            window.location.href = data.sessionUrl;
        } catch (error) {
            console.error("Checkout error:", error);
        }
    };



    if (isLoading) return <p>Loading basket..</p>
    if (isError) return <p>Error loading basket.</p>

    const total = calculateTotal();
    const isEmpty = !basket || basket.games.length === 0;
    return (
        <div className="basket-page-container">
            <h2 className="basket-page-title">Basket overview</h2>
            <div className="basket-box">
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

