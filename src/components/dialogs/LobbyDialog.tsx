import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Typography,
    Box,
} from '@mui/material';
import { useState } from 'react';

interface Game {
    id: string;
    name: string;
}


interface CreateLobbyDialogProps {
    open: boolean;
    onClose: () => void;
    onConfirm: (gameId: string) => void;
    availableGames: Game[];
}

export function LobbyDialog({
                                      open,
                                      onClose,
                                      onConfirm,
                                      availableGames,
                                  }: CreateLobbyDialogProps) {
    const [selectedGameId, setSelectedGameId] = useState<string>('');

    const handleConfirm = () => {
        if (selectedGameId) {
            onConfirm(selectedGameId);
            setSelectedGameId('');
            onClose();
        }
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>Create New Lobby</DialogTitle>
            <DialogContent>
                <Box sx={{ pt: 2 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Select a game to create a lobby for. Other players will be able to join
                        and play with you.
                    </Typography>
                    <FormControl fullWidth>
                        <InputLabel>Select Game</InputLabel>
                        <Select
                            value={selectedGameId}
                            onChange={(e) => setSelectedGameId(e.target.value)}
                            label="Select Game"
                        >
                            {availableGames.map((game) => (
                                <MenuItem key={game.id} value={game.id}>
                                    {game.name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button
                    onClick={handleConfirm}
                    variant="contained"
                    disabled={!selectedGameId}
                >
                    Create Lobby
                </Button>
            </DialogActions>
        </Dialog>
    );
}