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
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3), 0 2px 4px rgba(0, 0, 0, 0.2)",
            borderRadius: 2,
            transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
            "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 12px 24px rgba(0, 0, 0, 0.5), 0 8px 16px rgba(0, 0, 0, 0.3)",
                cursor: "pointer",
            },
        }}>
            <CardMedia
                component="img"
                height="140"
                image="https://www.coolmathgames.com/sites/default/files/TicTacToe_OG-logo.jpg" //TODO moet veranderen naar game.banner?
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
                        {game.price === 0 ? "Free" : `$${game.price}`}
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