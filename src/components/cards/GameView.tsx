import type {Game} from "../../model/Game.ts";
import {Button, Card, CardActions, CardContent, CardMedia, Typography, Box} from "@mui/material";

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