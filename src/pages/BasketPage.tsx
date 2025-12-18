import {useGetBasket} from "../hooks/useBasket.ts";
import { useSecurity } from "../hooks/useSecurity.ts";
import DeleteIcon from '@mui/icons-material/Delete';


export function BasketPage() {
    // Replace with your actual way of getting the logged-in player ID
    const { loggedInUser } = useSecurity();
    const playerId = loggedInUser?.id;
    const {isLoading, isError, basket} = useGetBasket(playerId);

    const handleRemoveGame = async (gameId: string) => {
        try {
            // Call your remove game mutation here
            console.log('Removing game:', gameId);
            // await removeGameMutation.mutate(gameId);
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
        // Navigate to your checkout page
        // window.location.href = '/checkout';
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
        <div className="min-h-screen bg-[#8bb4c4] py-8 px-4">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-bold text-white text-center mb-8">Basket overview</h1>

                <div className="bg-white rounded-lg shadow-lg p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Left side - Basket items */}
                        <div className="border-2 border-black p-6">
                            <h2 className="text-2xl font-mono mb-6">Basket overview</h2>

                            {isEmpty ? (
                                <div className="text-center py-12">
                                    <DeleteIcon className="w-16 h-16 mx-auto mb-4 text-gray-400"/>
                                    <p className="text-gray-600 text-lg">Your basket is empty</p>
                                </div>
                            ) : (
                                <ul className="space-y-4">
                                    {basket.games.map((game) => (
                                        <li key={game.id} className="flex items-center justify-between font-mono">
                                            <div className="flex items-center gap-2">
                                                <span className="text-lg">• {game.name}</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className="text-lg">€{game.price.toFixed(2)}</span>
                                                <button
                                                    onClick={() => handleRemoveGame(game.id)}
                                                    className="hover:bg-red-100 p-1 rounded transition-colors"
                                                    aria-label={`Remove ${game.name}`}
                                                >
                                                    <DeleteIcon className="w-5 h-5"/>
                                                </button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        {/* Right side - Total and checkout */}
                        <div className="border-2 border-black p-6 flex flex-col items-center justify-center">
                            <h2 className="text-2xl font-mono mb-6">Estimated total:</h2>
                            <p className="text-4xl font-mono mb-8">€{total.toFixed(2)}</p>
                            <button
                                onClick={handleContinueToPayment}
                                disabled={isEmpty}
                                className={`px-8 py-3 border-2 border-black rounded-lg font-mono text-lg transition-all
                  ${isEmpty
                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                    : 'bg-white hover:bg-gray-100 active:scale-95'
                                }`}
                            >
                                Continue to payment
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

