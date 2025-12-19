import { Box } from "@mui/material";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

interface GameScreenshotCarouselProps {
    screenshots: string[];
    gameName: string;
    isOpen: boolean;
}

export function GameScreenshotCarousel({ screenshots, gameName, isOpen }: GameScreenshotCarouselProps) {
    return (
        <Box
            sx={{
                width: "100%",
                mb: 2,
                "& .carousel .slide": {
                    background: "#000",
                },
                "& .carousel .thumb": {
                    borderColor: "transparent !important",
                },
                "& .carousel .thumb.selected, & .carousel .thumb:hover": {
                    borderColor: "#67c1f5 !important",
                },
                "& .carousel.carousel-slider .control-arrow": {
                    bgcolor: "rgba(0, 0, 0, 0.5)",
                    "&:hover": {
                        bgcolor: "rgba(0, 0, 0, 0.8)",
                    },
                },
            }}
        >
            <Carousel
                showArrows={screenshots.length > 1}
                showThumbs={screenshots.length > 1}
                showStatus={false}
                infiniteLoop
                autoPlay={isOpen}
                stopOnHover={false}
                interval={2600}
                transitionTime={500}
                thumbWidth={80}
                renderThumbs={() =>
                    screenshots.map((screenshot, index) => (
                        <img
                            key={index}
                            src={screenshot}
                            alt={`${gameName} screenshot ${index + 1}`}
                            style={{
                                height: "50px",
                                objectFit: "cover",
                            }}
                        />
                    ))
                }
            >
                {screenshots.map((screenshot, index) => (
                    <div key={index}>
                        <img
                            src={screenshot}
                            alt={`${gameName} screenshot ${index + 1}`}
                            style={{
                                maxHeight: "300px",
                                objectFit: "contain",
                            }}
                        />
                    </div>
                ))}
            </Carousel>
        </Box>
    );
}
