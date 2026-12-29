
import { useRef } from "react";
import { Link } from "react-router-dom";
import {
    Box,
    Container,
    Typography,
    IconButton,
} from "@mui/material";

import {
    MdArrowBackIosNew,
    MdArrowForwardIos,
    MdArrowOutward,
    MdLocationOn,
    MdOutlineBed,
    MdOutlineSquareFoot,
} from "react-icons/md";

const properties = [
    {
        id: 1,
        title: "Modern 3 BHK Apartment",
        location: "Sector 150, Noida",
        price: "₹1.85 Cr",
        bhk: "3 BHK",
        area: "1,700 sq.ft.",
        type: "Apartment",
        image:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700",
        posted: "Just now",
    },
    {
        id: 2,
        title: "Luxury 4 BHK Independent Villa",
        location: "Greater Kailash, Delhi",
        price: "₹4.50 Cr",
        bhk: "4 BHK",
        area: "2,800 sq.ft.",
        type: "Villa",
        image:
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700",
        posted: "2 hours ago",
    },
    {
        id: 3,
        title: "2 BHK Ready to Move Flat",
        location: "Indirapuram, Ghaziabad",
        price: "₹78 Lac",
        bhk: "2 BHK",
        area: "1,150 sq.ft.",
        type: "Apartment",
        image:
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700",
        posted: "4 hours ago",
    },
    {
        id: 4,
        title: "3 BHK Flat",
        location: "Dwarka Expressway, Gurgaon",
        price: "₹1.35 Cr",
        bhk: "3 BHK",
        area: "1,550 sq.ft.",
        type: "Apartment",
        image:
            "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=700",
        posted: "5 hours ago",
    },
    {
        id: 5,
        title: "2 BHK Apartment",
        location: "Vaishali, Ghaziabad",
        price: "₹65 Lac",
        bhk: "2 BHK",
        area: "1,050 sq.ft.",
        type: "Apartment",
        image:
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700",
        posted: "Yesterday",
    },
    {
        id: 6,
        title: "4 BHK Builder Floor",
        location: "South Extension, Delhi",
        price: "₹3.25 Cr",
        bhk: "4 BHK",
        area: "2,400 sq.ft.",
        type: "Builder Floor",
        image:
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=700",
        posted: "Yesterday",
    },
    {
        id: 7,
        title: "1 BHK Apartment",
        location: "Crossings Republik, Ghaziabad",
        price: "₹35 Lac",
        bhk: "1 BHK",
        area: "650 sq.ft.",
        type: "Apartment",
        image:
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700",
        posted: "2 days ago",
    },
];

export default function NewlyPostedProperties() {
    const carouselRef = useRef(null);

    const scrollCarousel = (direction) => {
        if (!carouselRef.current) return;

        carouselRef.current.scrollBy({
            left: direction * 280,
            behavior: "smooth",
        });
    };

    return (
        <Box
            component="section"
            sx={{
                width: "100%",
                py: { xs: 3, md: 4 },
                bgcolor: "var(--bg)",
            }}
        >
            <Container maxWidth="xl">
                {/* Section Header */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 2,
                        pb: 1.2,
                        borderBottom: "1px solid var(--border)",
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: { xs: 19, md: 21 },
                            fontWeight: 750,
                            color: "var(--text-h)",
                        }}
                    >
                        Newly Posted Properties
                    </Typography>

                    <Box
                        component={Link}
                        to="/properties"
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.5,
                            textDecoration: "none",
                            color: "var(--accent)",
                            fontSize: 13,
                            fontWeight: 600,
                            whiteSpace: "nowrap",
                            "&:hover": {
                                color: "var(--accent-hover)",
                            },
                        }}
                    >
                        See all
                        <MdArrowOutward size={15} />
                    </Box>
                </Box>

                {/* Property Carousel */}
                <Box sx={{ position: "relative" }}>
                    {/* Previous Button */}
                    <IconButton
                        onClick={() => scrollCarousel(-1)}
                        aria-label="Previous properties"
                        sx={{
                            position: "absolute",
                            left: -16,
                            top: "35%",
                            zIndex: 2,
                            bgcolor: "var(--bg)",
                            border: "1px solid var(--border)",
                            boxShadow: "0 2px 10px rgba(0,0,0,0.10)",
                            width: 36,
                            height: 36,
                            display: { xs: "none", md: "flex" },
                            "&:hover": {
                                bgcolor: "var(--bg-secondary)",
                                color: "var(--accent)",
                            },
                        }}
                    >
                        <MdArrowBackIosNew size={15} />
                    </IconButton>

                    {/* Scrollable Cards */}
                    <Box
                        ref={carouselRef}
                        sx={{
                            display: "flex",
                            gap: { xs: 2, md: 3 },
                            overflowX: "auto",
                            scrollBehavior: "smooth",
                            scrollbarWidth: "none",
                            scrollSnapType: "x mandatory",
                            "&::-webkit-scrollbar": {
                                display: "none",
                            },
                            pb: 1,
                        }}
                    >

                        {properties.map((property) => (
                            <Box
                                key={property.id}
                                sx={{
                                    flex: "0 0 auto",
                                    width: {
                                        xs: 260,
                                        sm: 275,
                                        md: 245,
                                        lg: 235,
                                    },
                                    minWidth: 0,
                                    scrollSnapAlign: "start",
                                    "&:hover .property-image": {
                                        transform: "scale(1.06)",
                                    },
                                    "&:hover .property-title": {
                                        color: "var(--accent)",
                                    },
                                }}
                            >
                                {/* Image */}
                                <Box
                                    component={Link}
                                    to={`/property/${property.id}`}
                                    sx={{
                                        position: "relative",
                                        display: "block",
                                        width: "100%",
                                        height: { xs: 165, md: 155 },
                                        overflow: "hidden",
                                        borderRadius: 2,
                                        bgcolor: "var(--bg-secondary)",
                                    }}
                                >
                                    <Box
                                        component="img"
                                        className="property-image"
                                        src={property.image}
                                        alt={property.title}
                                        loading="lazy"
                                        sx={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "cover",
                                            display: "block",
                                            transition: "transform 0.4s ease",
                                        }}
                                    />

                                    {/* Property Type */}
                                    <Box
                                        sx={{
                                            position: "absolute",
                                            top: 10,
                                            left: 10,
                                            px: 1.1,
                                            py: 0.55,
                                            borderRadius: 1,
                                            bgcolor: "rgba(255,255,255,0.95)",
                                            color: "var(--text-h)",
                                            fontSize: 10,
                                            fontWeight: 700,
                                            letterSpacing: 0.2,
                                            backdropFilter: "blur(6px)",
                                        }}
                                    >
                                        {property.type}
                                    </Box>
                                </Box>

                                {/* Property Details */}
                                <Box sx={{ pt: 1.3 }}>


                                    {/* Title */}
                                    <Typography
                                        component={Link}
                                        to={`/property/${property.id}`}
                                        className="property-title"
                                        sx={{
                                            display: "-webkit-box",
                                            WebkitLineClamp: 2,
                                            WebkitBoxOrient: "vertical",
                                            overflow: "hidden",
                                            textDecoration: "none",
                                            color: "var(--text-h)",
                                            fontSize: 13,
                                            fontWeight: 650,
                                            textAlign: "start",
                                            transition: "color 0.2s ease",
                                        }}
                                    >
                                        {property.title}
                                    </Typography>

                                    {/* Price */}
                                    <Typography
                                        sx={{
                                            fontSize: 19,
                                            textAlign: "start",
                                            fontWeight: 800,
                                            letterSpacing: "-0.6px",
                                            color: "var(--text-h)",
                                            mb: 0.5,
                                        }}
                                    >
                                        {property.price}
                                    </Typography>

                                    {/* Location */}
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 0.5,
                                            mt: 0.8,
                                            minWidth: 0,
                                            color: "var(--text)",
                                        }}
                                    >
                                        <MdLocationOn
                                            size={15}
                                            style={{
                                                flexShrink: 0,
                                                color: "var(--accent)",
                                            }}
                                        />

                                        <Typography
                                            sx={{
                                                fontSize: 11.5,
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            {property.location}
                                        </Typography>
                                    </Box>


                                </Box>
                            </Box>
                        ))}

                    </Box>

                    {/* Next Button */}
                    <IconButton
                        onClick={() => scrollCarousel(1)}
                        aria-label="Next properties"
                        sx={{
                            position: "absolute",
                            right: -16,
                            top: "35%",
                            zIndex: 2,
                            bgcolor: "var(--bg)",
                            border: "1px solid var(--border)",
                            boxShadow: "0 2px 10px rgba(0,0,0,0.10)",
                            width: 36,
                            height: 36,
                            display: { xs: "none", md: "flex" },
                            "&:hover": {
                                bgcolor: "var(--bg-secondary)",
                                color: "var(--accent)",
                            },
                        }}
                    >
                        <MdArrowForwardIos size={15} />
                    </IconButton>
                </Box>
            </Container>
        </Box>
    );
}
