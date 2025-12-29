import {useNavigate} from "react-router";
import {
    alpha,
    AppBar,
    Badge,
    Box,
    Button,
    IconButton,
    InputBase, keyframes,
    styled,
    Toolbar,
    Tooltip,
    Typography
} from "@mui/material";
import {useSecurity} from "../../hooks/useSecurity.ts";
import NotificationsIcon from '@mui/icons-material/Notifications';
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import {usePlayerInProgressLobby} from "../../hooks/useLobby.ts";
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';

const pulse = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
`;

export function MenuBar() {
    const navigate = useNavigate();
    const {loggedInUser, isAuthenticated, isInitialised, goToAccount} = useSecurity();
    const isLoggedIn = isAuthenticated();

    const { data: inProgressLobby } = usePlayerInProgressLobby(loggedInUser?.id);

    const pages = [
        {name: 'Store', path: '/store'},
        {name: 'Library', path: '/library'},
        {name: 'Community', path: '/community'},
        {name: 'Lobby', path: '/lobby'},
    ];
    const Search = styled('div')(({theme}) => ({
        position: 'relative',
        borderRadius: theme.shape.borderRadius,
        backgroundColor: alpha(theme.palette.common.white, 0.15),
        '&:hover': {
            backgroundColor: alpha(theme.palette.common.white, 0.25),
        },
        marginRight: theme.spacing(2),
        marginLeft: 0,
        width: '100%',
        [theme.breakpoints.up('sm')]: {
            marginLeft: theme.spacing(3),
            width: 'auto',
        },
    }));

    const SearchIconWrapper = styled('div')(({theme}) => ({
        padding: theme.spacing(0, 2),
        height: '100%',
        position: 'absolute',
        pointerEvents: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    }));

    const StyledInputBase = styled(InputBase)(({theme}) => ({
        color: 'inherit',
        '& .MuiInputBase-input': {
            padding: theme.spacing(1, 1, 1, 0),
            paddingLeft: `calc(1em + ${theme.spacing(4)})`,
            transition: theme.transitions.create('width'),
            width: '100%',
            [theme.breakpoints.up('md')]: {
                width: '20ch',
            },
        },
    }));

    if (!isInitialised) {
        return <div>Loading...</div>;
    }

    return (
        <AppBar position="static">
            <Toolbar sx={{flexWrap: 'wrap'}}>
                <Typography
                    variant="h4"
                    sx={{display: {xs: 'none', sm: 'block'}}}
                >
                    Smoke
                </Typography>

                <Search>
                    <SearchIconWrapper>
                        <SearchIcon/>
                    </SearchIconWrapper>
                    <StyledInputBase
                        placeholder="Search…"
                    />
                </Search>

                {/*spacer*/}
                <Box sx={{flexGrow: 1}}/>

                <Box sx={{flexGrow: 1, display: 'flex'}}>
                    {pages.map((page) => {
                        const isActive = location.pathname === page.path;
                        return (
                            <Button
                                key={page.name}
                                onClick={() => navigate(page.path)}
                                sx={{
                                    my: 2,
                                    color: 'white',
                                    display: 'block',
                                    borderBottom: isActive ? '2px solid white' : '2px solid transparent',
                                    borderRadius: 1,
                                    '&:hover': {
                                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                    }
                                }}
                            >
                                <Typography variant={"h5"} fontSize={"1rem"}>{page.name}</Typography>
                            </Button>
                        );
                    })}
                </Box>
                {/*spacer*/}
                <Box sx={{flexGrow: 1}}/>

                {isLoggedIn && (
                    <>
                        <Box sx={{display: 'flex'}}>
                            <IconButton color="inherit">
                                <ShoppingBasketIcon
                                    onClick={() => navigate('/basket')}
                                />
                            </IconButton>

                            {inProgressLobby && (
                                <Tooltip title="You have an active match! Click to continue.">
                                    <IconButton
                                        color="inherit"
                                        onClick={() => navigate(`/match/${inProgressLobby.id}`)}
                                        sx={{
                                            animation: `${pulse} 2s ease-in-out infinite`,
                                            mr: 1
                                        }}
                                    >
                                        <Badge
                                            badgeContent="!"
                                            color="error"
                                            sx={{
                                                '& .MuiBadge-badge': {
                                                    fontSize: '0.75rem',
                                                    height: '18px',
                                                    minWidth: '18px'
                                                }
                                            }}
                                        >
                                            <SportsEsportsIcon sx={{ fontSize: '1.75rem' }} />
                                        </Badge>
                                    </IconButton>
                                </Tooltip>
                            )}
                            <IconButton color="inherit">
                                <Badge badgeContent={4} color="error"> {/*TODO get amount of chats*/}
                                    <ChatBubbleOutlineOutlinedIcon/>
                                </Badge>
                            </IconButton>
                            <IconButton
                                color="inherit"
                            >
                                <Badge badgeContent={17}
                                       color="error"> {/*TODO get amount of notifications*/}
                                    <NotificationsIcon/>
                                </Badge>
                            </IconButton>
                            <IconButton
                                onClick={goToAccount}
                                color="inherit"
                            >
                                <Typography variant={"h6"}>
                                    {loggedInUser?.username}
                                </Typography>
                            </IconButton>
                        </Box>
                    </>
                )}
            </Toolbar>
        </AppBar>
    )
}