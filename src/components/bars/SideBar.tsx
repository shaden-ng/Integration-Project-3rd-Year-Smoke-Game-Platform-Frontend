import {SideBarSection} from "./SideBarSection.tsx";
import {Box} from "@mui/material"

export function SideBar() {
    const browseButtons = [
        {label: "All Games", onClick: () => console.log("All Games clicked")},
        {label: "New Releases", onClick: () => console.log("New Releases clicked")},
        {label: "Popular", onClick: () => console.log("Popular clicked")},
        {label: "Free to Play", onClick: () => console.log("Free to Play clicked")},
    ];

    const genreButtons = [
        {label: "Strategy", onClick: () => console.log("Strategy clicked")},
        {label: "Puzzle", onClick: () => console.log("Puzzle clicked")},
        {label: "Board Games", onClick: () => console.log("Board Games clicked")},
        {label: "Card Games", onClick: () => console.log("Card Games clicked")},
    ];

    const featureButtons = [
        {label: "AI Opponent", onClick: () => console.log("AI Opponent clicked")},
        {label: "Multiplayer", onClick: () => console.log("Multiplayer clicked")},
    ];

    return (
        <Box sx={{backgroundColor: "primary.dark", minWidth: 210, minHeight: "100vh"}} paddingTop={11} paddingBottom={10} paddingX={3}>
            <SideBarSection sectionName={"Browse"} buttons={browseButtons}></SideBarSection>
            <SideBarSection sectionName={"Genre"} buttons={genreButtons}></SideBarSection>
            <SideBarSection sectionName={"Features"} buttons={featureButtons}></SideBarSection>
        </Box>
    )
}