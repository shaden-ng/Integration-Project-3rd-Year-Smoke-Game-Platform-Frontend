import type {Game} from "../../model/Game.ts";
import {Button, Card, CardActions, CardContent, CardMedia, Typography, Box} from "@mui/material";

interface GameProps {
    game: Game;
    onClick: () => void;
}

export function GameView({game, onClick}: GameProps) {

    return (
        <Card
            onClick={onClick}
            sx={{
                maxWidth: 400,
                minWidth: 300,
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                background: 'background.paper',
                boxShadow: 2,
                transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease, border-color 0.3s ease',
                "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: '0 12px 32px rgba(0, 229, 255, 0.25), 0 0 30px rgba(0, 229, 255, 0.15)',
                    borderColor: 'primary.main',
                    cursor: "pointer",
                },
            }}>
            <CardMedia
                component="img"
                height="140"
                image={game.displayImage}
            />
            <Box sx={{display: "flex", justifyContent: "flex-start"}}>
                <CardContent>
                    <Typography gutterBottom variant="h3" fontSize={"1.5rem"} fontWeight={"bolder"}>
                        {game.name}
                    </Typography>
                    <Typography variant="body2" >
                        {game.description}
                    </Typography>
                    <Typography gutterBottom variant="h6" fontWeight={"bolder"} style={{textAlign: "end", paddingLeft: "9rem", }}>
                        {game.price === 0 ? "Free" : `€${game.price}`}
                    </Typography>
                </CardContent>
            </Box>
            <CardActions>
                <Button variant={"contained"} fullWidth>
                    {game.price === 0 ? "Add To Library" : `Buy Now`}
                </Button>
            </CardActions>
        </Card>
    );
}