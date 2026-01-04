import {useNavigate} from "react-router";
import {getLobbyMatch} from "../services/lobbyService.ts";

export const useWaitForGame = () => {
    const navigate = useNavigate();

    const waitForGameAndNavigate = async (lobbyId: string | undefined) => {
        const maxAttempts = 10;
        const pollInterval = 500;

        for (let i = 0; i < maxAttempts; i++) {
            try {
                const match = await getLobbyMatch(lobbyId!);
                if (match) {
                    navigate(`/match/${lobbyId}`);
                    return true;
                }
            } catch (error) {

            }

            if (i < maxAttempts - 1) {
                await new Promise(resolve => setTimeout(resolve, pollInterval));
            }
        }

        return false;
    };

    return { waitForGameAndNavigate };
};