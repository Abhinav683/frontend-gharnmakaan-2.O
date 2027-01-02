
import { useState } from "react";

import {
    Box,
    Typography,
    Stack,
    Button,
    IconButton,
    Chip,
    Divider,
} from "@mui/material";

import {
    MdFavoriteBorder,
    MdFavorite,
    MdShare,
    MdLocationOn,
    MdBed,
    MdBathtub,
    MdSquareFoot,
    MdPool,
    MdElevator,
    MdDirectionsRun,
    MdBolt,
    MdApartment,
    MdChevronRight,
    MdVerified,
    MdPhone,
} from "react-icons/md";

const PropertyCard = ({
    property = {},
    onContact,
    onViewPhone,
    onClick,
}) => {
    const [isFavorite, setIsFavorite] = useState(false);

    const {
        title = "3 BHK Premium Apartment",
        location = "Sector 8, Dwarka, New Delhi",
        image = "",
        images = [],
        price = "₹95 Lac",
        pricePerSqft = "₹5,491",
        area = "1,196 sqft",
        bedrooms = 3,
        bathrooms = 2,
        status = "Ready to Move",
        floor = "5 out of 9",
        owner = "Property Owner",
        propertyType = "Apartment",
        posted = "Updated 1 week ago",
        verified = false,
        amenities = [
            { name: "Swimming Pool", icon: "pool" },
            { name: "Lift", icon: "lift" },
            { name: "Power Backup", icon: "power" },
            { name: "Jogging Track", icon: "jogging" },
        ],
    } = property;

    const propertyImage = images[0] || image;
    const imageCount = images.length || 1;

    const amenityIcons = {
        pool: MdPool,
        lift: MdElevator,
        power: MdBolt,
        jogging: MdDirectionsRun,
    };

    const handleShare = async () => {
        const shareData = {
            title,
            text: `${title} - ${location}`,
            url: window.location.href,
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(
                    window.location.href
                );
            }
        } catch (error) {
            if (error.name !== "AbortError") {
                console.error("Unable to share property:", error);
            }
        }
    };

    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    md: "minmax(250px, 31%) minmax(0, 1fr)",
                },
                bgcolor: "#fff",
                border: "1px solid #e8e8e8",
                borderRadius: "12px",
                overflow: "hidden",
                transition: "all 0.25s ease",
                "&:hover": {
                    borderColor: "#c9c9c9",
                    boxShadow: "0 5px 20px rgba(0,0,0,0.07)",
                },
            }}
        >
            {/* PROPERTY IMAGE */}
            <Box
                onClick={onClick}
                sx={{
                    position: "relative",
                    height: {
                        xs: 230,
                        sm: 260,
                        md: "100%",
                    },
                    minHeight: { md: 250 },
                    overflow: "hidden",
                    bgcolor: "#f3f3f3",
                    cursor: "pointer",
                }}
            >
                {propertyImage ? (
                    <Box
                        component="img"
                        src={propertyImage}
                        alt={title}
                        sx={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                            transition: "transform 0.4s ease",
                            "&:hover": {
                                transform: "scale(1.04)",
                            },
                        }}
                    />
                ) : (
                    <Box
                        sx={{
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#aaa",
                        }}
                    >
                        <MdApartment size={65} />
                    </Box>
                )}

                {/* TOP BADGES */}
                <Stack
                    direction="row"
                    spacing={0.7}
                    sx={{
                        position: "absolute",
                        top: 12,
                        left: 12,
                    }}
                >
                    <Chip
                        label="ZERO BROKERAGE"
                        size="small"
                        sx={{
                            height: 24,
                            bgcolor: "#172b3a",
                            color: "#fff",
                            fontWeight: 700,
                            fontSize: 10,
                            borderRadius: "4px",
                        }}
                    />

                    {verified && (
                        <Chip
                            icon={<MdVerified size={13} />}
                            label="VERIFIED"
                            size="small"
                            sx={{
                                height: 24,
                                bgcolor: "#e6f5ed",
                                color: "#16834a",
                                fontWeight: 700,
                                fontSize: 10,
                                borderRadius: "4px",
                            }}
                        />
                    )}
                </Stack>

                {/* FAVORITE */}
                <IconButton
                    aria-label="Like property"
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsFavorite((prev) => !prev);
                    }}
                    sx={{
                        position: "absolute",
                        top: 9,
                        right: 10,
                        bgcolor: "rgba(255,255,255,0.95)",
                        width: 34,
                        height: 34,
                        "&:hover": {
                            bgcolor: "#fff",
                        },
                    }}
                >
                    {isFavorite ? (
                        <MdFavorite color="#e53935" size={20} />
                    ) : (
                        <MdFavoriteBorder size={20} />
                    )}
                </IconButton>

                {/* IMAGE FOOTER */}
                <Box
                    sx={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        px: 1.5,
                        py: 1,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        background:
                            "linear-gradient(transparent, rgba(0,0,0,0.7))",
                    }}
                >
                    <Typography
                        sx={{
                            color: "#fff",
                            fontSize: 11,
                            fontWeight: 500,
                        }}
                    >
                        {posted}
                    </Typography>

                    <Typography
                        sx={{
                            color: "#fff",
                            fontSize: 11,
                            fontWeight: 600,
                            bgcolor: "rgba(0,0,0,0.5)",
                            px: 1,
                            py: 0.4,
                            borderRadius: "5px",
                        }}
                    >
                        1/{imageCount}
                    </Typography>
                </Box>
            </Box>

            {/* PROPERTY INFORMATION */}
            <Box
                sx={{
                    p: { xs: 1.8, sm: 2 },
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                {/* TITLE AND ACTIONS */}
                <Stack
                    direction="row"
                    gap={1}
                    sx={{
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                    }}
                >
                    <Box sx={{ minWidth: 0 }}>
                        <Typography
                            onClick={onClick}
                            sx={{
                                fontSize: { xs: 12, md: 19 },
                                fontWeight: 700,
                                color: "#252525",
                                cursor: "pointer",
                                lineHeight: 1.4,
                                "&:hover": {
                                    color: "#d32f2f",
                                },
                            }}
                        >
                            {title}
                        </Typography>

                        <Stack
                            direction="row"
                            alignItems="center"
                            spacing={0.5}
                            sx={{ mt: 0.6 }}
                        >
                            <MdLocationOn
                                size={16}
                                color="#888"
                                style={{ flexShrink: 0 }}
                            />

                            <Typography
                                sx={{
                                       fontSize: { xs: 10, md: 12 },
                                    color: "#777",
                                }}
                            >
                                {location}
                            </Typography>
                        </Stack>
                    </Box>

                    <Stack direction="row" spacing={0.7}>
                        <IconButton
                            size="small"
                            aria-label="Share property"
                            onClick={handleShare}
                            sx={{
                                border: "1px solid #e5e5e5",
                                borderRadius: "50%",
                                width: 30,
                                height: 30,
                                color: "#555",
                                flexShrink: 0,
                                "&:hover": {
                                    color: "#1976d2",
                                    borderColor: "#1976d2",
                                    bgcolor: "#f0f7ff",
                                },
                            }}
                        >
                            <MdShare size={18} />
                        </IconButton>

                        <IconButton
                            size="small"
                            aria-label="Like property"
                            onClick={() =>
                                setIsFavorite((prev) => !prev)
                            }
                            sx={{
                                border: "1px solid #e5e5e5",
                                borderRadius: "50%",
                                width: 30,
                                height: 30,
                                color: isFavorite ? "#e53935" : "#555",
                                flexShrink: 0,
                                "&:hover": {
                                    color: "#e53935",
                                    borderColor: "#e53935",
                                    bgcolor: "#fff5f5",
                                },
                            }}
                        >
                            {isFavorite ? (
                                <MdFavorite size={19} />
                            ) : (
                                <MdFavoriteBorder size={19} />
                            )}
                        </IconButton>
                    </Stack>
                </Stack>

                {/* PROPERTY CONFIGURATION */}
                <Stack
                    direction="row"
                    spacing={{ xs: 1.8, sm: 2.5 }}
                    sx={{
                        mt: 2,
                        flexWrap: "wrap",
                        rowGap: 1.5,
                    }}
                >
                    <Stack
                        direction="row"
                        spacing={0.7}
                        alignItems="center"
                    >
                        <MdBed size={18} color="#777" />
                        <Typography variant="caption" color="#444">
                            {bedrooms} Bedrooms
                        </Typography>
                    </Stack>

                    <Stack
                        direction="row"
                        spacing={0.7}
                        alignItems="center"
                    >
                        <MdBathtub size={18} color="#777" />
                        <Typography variant="caption" color="#444">
                            {bathrooms} Bathrooms
                        </Typography>
                    </Stack>

                    <Stack
                        direction="row"
                        spacing={0.7}
                        alignItems="center"
                    >
                        <MdSquareFoot size={18} color="#777" />
                        <Typography variant="caption" color="#444">
                            {area}
                        </Typography>
                    </Stack>
                </Stack>

                <Divider
                    sx={{
                        my: 1.8,
                        borderColor: "#eee",
                    }}
                />

                {/* PROPERTY DETAILS - HORIZONTAL SCROLL */}
                <Box sx={{ minWidth: 0 }}>
                    <Stack
                        direction="row"
                        spacing={2.5}
                        divider={
                            <Divider
                                orientation="vertical"
                                flexItem
                            />
                        }
                        sx={{
                            overflowX: "auto",
                            overflowY: "hidden",
                            flexWrap: "nowrap",
                            pb: 0.8,
                            scrollbarWidth: "none",
                            "&::-webkit-scrollbar": {
                                display: "none",
                            },
                        }}
                    >
                        {[
                            {
                                label: "PROPERTY TYPE",
                                value: propertyType,
                            },
                            {
                                label: "STATUS",
                                value: status,
                            },
                            {
                                label: "FLOOR",
                                value: floor,
                            },
                        ].map((item) => (
                            <Box
                                key={item.label}
                                sx={{
                                    flexShrink: 0,
                                    minWidth: "fit-content",
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontSize: 10,
                                        color: "#999",
                                        fontWeight: 600,
                                        letterSpacing: 0.4,
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    {item.label}
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: 12,
                                        color: "#444",
                                        fontWeight: 500,
                                        mt: 0.4,
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    {item.value}
                                </Typography>
                            </Box>
                        ))}
                    </Stack>
                </Box>

                {/* AMENITIES - HORIZONTAL SCROLL */}
                <Box sx={{ mt: 2, minWidth: 0 }}>
                    <Typography
                        sx={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: "#777",
                            mb: 1,
                            letterSpacing: 0.4,
                        }}
                    >
                        AMENITIES
                    </Typography>

                    <Stack
                        direction="row"
                        spacing={2.5}
                        sx={{
                            overflowX: "auto",
                            overflowY: "hidden",
                            flexWrap: "nowrap",
                            pb: 0.8,
                            scrollbarWidth: "none",
                            "&::-webkit-scrollbar": {
                                display: "none",
                            },
                        }}
                    >
                        {amenities.map((amenity, index) => {
                            const Icon =
                                amenityIcons[amenity.icon] ||
                                MdApartment;

                            return (
                                <Stack
                                    key={`${amenity.name}-${index}`}
                                    direction="row"
                                    spacing={0.6}
                                    alignItems="center"
                                    sx={{
                                        flexShrink: 0,
                                        minWidth: "fit-content",
                                    }}
                                >
                                    <Icon
                                        size={17}
                                        color="#a18432"
                                    />

                                    <Typography
                                        sx={{
                                            fontSize: 11.5,
                                            color: "#555",
                                            fontWeight: 500,
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        {amenity.name}
                                    </Typography>
                                </Stack>
                            );
                        })}
                    </Stack>
                </Box>

                {/* OWNER */}
                <Typography
                    sx={{
                        mt: 1.5,
                        fontSize: 11.5,
                        color: "#888",
                    }}
                >
                    Listed by:{" "}
                    <Box
                        component="span"
                        sx={{
                            color: "#444",
                            fontWeight: 600,
                        }}
                    >
                        {owner} (Dealer)
                    </Box>
                </Typography>

                <Divider
                    sx={{
                        mt: 1.8,
                        mb: 1.5,
                        borderColor: "#eee",
                    }}
                />

                {/* PRICE AND CONTACT BUTTONS */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 1,
                        flexWrap: "nowrap",
                    }}
                >
                    {/* PRICE */}
                    <Box sx={{ minWidth: 0 }}>
                        <Typography
                            sx={{
                                fontSize: 10,
                                color: "#999",
                                fontWeight: 600,
                                letterSpacing: 0.5,
                            }}
                        >
                            EXPECTED PRICE
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: {
                                    xs: 18,
                                    sm: 22,
                                },
                                fontWeight: 800,
                                color: "#252525",
                                whiteSpace: "nowrap",
                            }}
                        >
                            {price}
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: 11,
                                color: "#888",
                                whiteSpace: "nowrap",
                            }}
                        >
                            {pricePerSqft} per sqft
                        </Typography>
                    </Box>

                    {/* CONTACT BUTTONS */}
                    <Stack
                        direction="row"
                        spacing={0.8}
                        sx={{
                            alignItems: "center",
                            flexShrink: 0,
                        }}
                    >
                        <Button
                            variant="contained"
                            onClick={onContact}
                            sx={{
                                textTransform: "none",
                                fontSize: {
                                    xs: 10,
                                    sm: 13,
                                },
                                fontWeight: 700,
                                borderRadius: "7px",
                                px: {
                                    xs: 1,
                                    sm: 2,
                                },
                                py: 0.9,
                                minWidth: 0,
                                whiteSpace: "nowrap",
                                bgcolor: "#d32f2f",
                                boxShadow: "none",
                                "&:hover": {
                                    bgcolor: "#b71c1c",
                                    boxShadow: "none",
                                },
                            }}
                        >
                            Contact Owner
                        </Button>

                        <Button
                            variant="outlined"
                            onClick={onViewPhone}
                            startIcon={<MdPhone size={15} />}
                            sx={{
                                textTransform: "none",
                                fontSize: {
                                    xs: 10,
                                    sm: 13,
                                },
                                fontWeight: 600,
                                borderRadius: "7px",
                                px: {
                                    xs: 0.8,
                                    sm: 1.8,
                                },
                                py: 0.9,
                                minWidth: 0,
                                whiteSpace: "nowrap",
                                color: "#d32f2f",
                                borderColor: "#d32f2f",
                                "&:hover": {
                                    borderColor: "#b71c1c",
                                    bgcolor: "#fff5f5",
                                },
                            }}
                        >
                            View Phone
                        </Button>
                    </Stack>
                </Box>

                {/* TRUSTED LISTING */}
                <Divider
                    sx={{
                        my: 1.5,
                        borderColor: "#eee",
                    }}
                />

                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    flexWrap="wrap"
                    gap={1}
                >
                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={0.7}
                    >
                        <MdVerified
                            color="#15945c"
                            size={17}
                        />

                        <Typography
                            sx={{
                                fontSize: 11,
                                fontWeight: 600,
                                color: "#555",
                            }}
                        >
                            Trusted Property Listing
                        </Typography>
                    </Stack>

                    <Button
                        size="small"
                        endIcon={<MdChevronRight />}
                        onClick={onClick}
                        sx={{
                            color: "#555",
                            textTransform: "none",
                            fontSize: 11,
                            p: 0,
                            "&:hover": {
                                color: "#d32f2f",
                                bgcolor: "transparent",
                            },
                        }}
                    >
                        View Property Details
                    </Button>
                </Stack>
            </Box>
        </Box>
    );
};

export default PropertyCard;
