import type {Game} from "../model/Game.ts";
import {Button, Card, CardActions, CardContent, CardMedia, Typography} from "@mui/material";

interface GameProps {
    game: Game;
}

export function GameView({game}: GameProps) {

    return (
        <Card sx={{maxWidth: 400}}>
            <CardMedia
                component="img"
                height="140"
                image="https://www.coolmathgames.com/sites/default/files/TicTacToe_OG-logo.jpg" //TODO moet veranderen naar game.banner?
            />
            <div style={{display: "flex", justifyContent: "flex-start"}}>
                <CardContent>
                    <Typography gutterBottom variant="h5">
                        {game.name}
                    </Typography>
                    <Typography variant="body2">
                        1,234 players online
                    </Typography>
                    <Typography gutterBottom variant="h5" fontWeight={"bolder"}>
                        {game.price === 0 ? "Free" : `$${game.price}`}
                    </Typography>
                </CardContent>
            </div>
            <CardActions>
                <Button fullWidth>Buy Now</Button>
            </CardActions>
        </Card>
    );
}