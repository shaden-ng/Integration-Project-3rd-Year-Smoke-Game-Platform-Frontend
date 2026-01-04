import {Button, Card, CardActions, CardContent, CardMedia, Typography, Box} from "@mui/material";
import type {User} from "../../model/User.ts";

interface FriendProps {
    friend: User;
    onClick: () => void;
}

export function FriendView({friend, onClick}: FriendProps) {

    return (
        <Card
            onClick={onClick}
            sx={{
                maxWidth: 400,
                minWidth: 300,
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
                image={friend.profile_picture}
            />
            <Box sx={{display: "flex", justifyContent: "flex-start"}}>
                <CardContent>
                    <Typography gutterBottom variant="h3" fontSize={"1.5rem"} fontWeight={"bolder"}>
                        {friend.userName}
                    </Typography>
                    <Typography variant="body2" >
                        {friend.points}
                    </Typography>
                </CardContent>
            </Box>
            {/*<CardActions>*/}
            {/*    <Button variant={"contained"} fullWidth>*/}
            {/*        {game.price === 0 ? "Add To Library" : `Buy Now`}*/}
            {/*    </Button>*/}
            {/*</CardActions>*/}
        </Card>
    );
}