import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Grid,
    Typography,
    Button,
    Stack,
    Chip,
    Divider,
    Card,
    Avatar,
    Breadcrumbs,
    Link,
    Paper,
    IconButton,
} from "@mui/material";

import {
    FaBed,
    FaBath,
    FaCar,
    FaRulerCombined,
    FaHeart,
    FaRegHeart,
    FaShareAlt,
    FaMapMarkerAlt,
    FaCheckCircle,
    FaShieldAlt,
    FaBuilding,
    FaCalendarAlt,
    FaHome,
    FaTree,
    FaDumbbell,
    FaSwimmingPool,
    FaWifi,
    FaChild,
    FaPhone,
    FaWhatsapp,
    FaRegClock,
    FaCouch,
    FaParking,
    FaImages,
    FaArrowRight,
    FaBolt,
} from "react-icons/fa";

import {
    MdOutlineBalcony,
    MdOutlineSecurity,
    MdOutlineLocalHospital,
    MdOutlineSchool,
    MdOutlineTrain,
    MdElevator,
} from "react-icons/md";

/* --------------------------------------------------
   COLORS
   Only colors from index.css are used.
-------------------------------------------------- */

const C = {
    primary: "var(--accent)",
    primaryHover: "var(--accent-hover)",
    background: "var(--bg)",
    surface: "var(--bg)",
    secondary: "var(--bg-secondary)",
    text: "var(--text-h)",
    muted: "var(--text)",
    border: "var(--border)",
    accentSoft: "color-mix(in srgb, var(--accent) 8%, var(--bg))",
};

/* --------------------------------------------------
   PROPERTY DATA
-------------------------------------------------- */

const property = {
    id: "PROP-10245",
    title: "Luxury 3 BHK Apartment in Premium Residential Society",
    location: "Sector 150, Noida, Uttar Pradesh",

    price: "₹1.85 Cr",
    pricePerSqft: "₹10,882 / sq.ft.",

    area: "1,700 sq.ft.",
    carpetArea: "1,420 sq.ft.",

    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    parking: 2,

    furnishing: "Semi-Furnished",
    propertyType: "Apartment",
    transaction: "Resale",
    possession: "Ready to Move",

    floor: "12th of 25 Floors",
    facing: "East",
    age: "2–5 Years",
    ownership: "Freehold",

    project: "ATS Pious Hideaways",
    builder: "ATS Infrastructure",
    rera: "UPRERAPRJ123456",

    posted: "2 days ago",

    description:
        "Experience premium living in this beautifully designed 3 BHK apartment located in one of Noida's most desirable residential communities. The property features spacious bedrooms, elegant interiors, a modern modular kitchen, excellent ventilation and large balconies overlooking landscaped green spaces. The society offers excellent security, premium amenities and convenient connectivity to major roads, schools, hospitals and commercial hubs.",
};

/* --------------------------------------------------
   PROPERTY IMAGES
-------------------------------------------------- */

const gallery = [
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
];

/* --------------------------------------------------
   AMENITIES
-------------------------------------------------- */

const amenities = [
    { name: "Swimming Pool", icon: FaSwimmingPool },
    { name: "Gymnasium", icon: FaDumbbell },
    { name: "24x7 Security", icon: MdOutlineSecurity },
    { name: "Power Backup", icon: FaShieldAlt },
    { name: "Lift", icon: MdElevator },
    { name: "Children's Play Area", icon: FaChild },
    { name: "Garden", icon: FaTree },
    { name: "Wi-Fi", icon: FaWifi },
    { name: "Clubhouse", icon: FaHome },
    { name: "Covered Parking", icon: FaParking },
];

/* --------------------------------------------------
   PROPERTY SPECIFICATIONS
-------------------------------------------------- */

const specifications = [
    ["Property Type", property.propertyType],
    ["Transaction Type", property.transaction],
    ["Carpet Area", property.carpetArea],
    ["Built-up Area", property.area],
    ["Floor", property.floor],
    ["Facing", property.facing],
    ["Furnishing", property.furnishing],
    ["Property Age", property.age],
    ["Ownership", property.ownership],
    ["Possession", property.possession],
    ["Project Name", property.project],
    ["Builder", property.builder],
    ["RERA Number", property.rera],
];

/* --------------------------------------------------
   NEARBY PLACES
-------------------------------------------------- */

const nearbyPlaces = [
    {
        name: "Delhi Public School",
        distance: "1.2 km",
        type: "School",
        icon: MdOutlineSchool,
    },
    {
        name: "Max Super Speciality Hospital",
        distance: "2.5 km",
        type: "Hospital",
        icon: MdOutlineLocalHospital,
    },
    {
        name: "Sector 148 Metro Station",
        distance: "1.8 km",
        type: "Metro Station",
        icon: MdOutlineTrain,
    },
];

/* --------------------------------------------------
   REUSABLE SECTION
-------------------------------------------------- */

function Section({ title, subtitle, children, action, id }) {
    return (
        <Card
            id={id}
            sx={{
                p: { xs: 2, md: 2.5 },
                border: `1px solid ${C.border}`,
                borderRadius: 2.5,
                bgcolor: C.surface,
                boxShadow: "0 2px 12px color-mix(in srgb, var(--text-h) 4%, transparent)",
            }}
        >
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                spacing={1}
                mb={2.2}
            >
                <Box>
                    <Typography
                        sx={{
                            fontSize: { xs: 16, md: 17 },
                            fontWeight: 750,
                            color: C.text,
                            letterSpacing: "-0.35px",
                            lineHeight: 1.3,
                        }}
                    >
                        {title}
                    </Typography>

                    {subtitle && (
                        <Typography
                            sx={{
                                fontSize: 12,
                                color: C.muted,
                                mt: 0.4,
                            }}
                        >
                            {subtitle}
                        </Typography>
                    )}
                </Box>

                {action}
            </Stack>

            {children}
        </Card>
    );
}

/* --------------------------------------------------
   PROPERTY HIGHLIGHT
-------------------------------------------------- */

function Highlight({ icon: Icon, label, value }) {
    return (
        <Stack
            direction="row"
            alignItems="center"
            spacing={1.2}
            sx={{
                minWidth: 0,
                flex: 1,
            }}
        >
            <Box
                sx={{
                    width: 37,
                    height: 37,
                    borderRadius: 1.8,
                    bgcolor: C.accentSoft,
                    color: C.primary,
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                }}
            >
                <Icon size={16} />
            </Box>

            <Box minWidth={0}>
                <Typography
                    sx={{
                        fontSize: 11,
                        color: C.muted,
                        lineHeight: 1.3,
                    }}
                >
                    {label}
                </Typography>

                <Typography
                    sx={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: C.text,
                        mt: 0.3,
                        whiteSpace: "nowrap",
                    }}
                >
                    {value}
                </Typography>
            </Box>
        </Stack>
    );
}

/* --------------------------------------------------
   SPECIFICATION ITEM
-------------------------------------------------- */

function Specification({ label, value }) {
    return (
        <Box
            sx={{
                pb: 1.3,
                borderBottom: `1px solid ${C.border}`,
                minWidth: 0,
            }}
        >
            <Typography
                sx={{
                    fontSize: 11.5,
                    color: C.muted,
                    mb: 0.4,
                }}
            >
                {label}
            </Typography>

            <Typography
                sx={{
                    fontSize: 13,
                    fontWeight: 650,
                    color: C.text,
                    overflowWrap: "anywhere",
                }}
            >
                {value}
            </Typography>
        </Box>
    );
}

/* --------------------------------------------------
   MAIN COMPONENT
-------------------------------------------------- */
const sectionLinks = [
    { id: "overview", label: "Overview" },
    { id: "about-property", label: "About" },
    { id: "property-details", label: "Property Details" },
    { id: "amenities", label: "Amenities" },
    { id: "floor-plan", label: "Floor Plan" },
    { id: "location", label: "Location" },
    { id: "price-details", label: "Price Details" },
    { id: "posted-by", label: "Posted By" },
];

export default function PropertyDetails() {
    const [selectedImage, setSelectedImage] = useState(0);
    const [liked, setLiked] = useState(false);
    const [showAllPhotos, setShowAllPhotos] = useState(false);

    const handleShare = async () => {
        const shareData = {
            title: property.title,
            text: property.location,
            url: window.location.href,
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else if (navigator.clipboard) {
                await navigator.clipboard.writeText(window.location.href);
            }
        } catch (error) {
            // User cancelled sharing or sharing is unavailable.
        }
    };
    const [activeSection, setActiveSection] = useState("overview");

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSections = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            b.intersectionRatio - a.intersectionRatio
                    );

                if (visibleSections.length > 0) {
                    setActiveSection(visibleSections[0].target.id);
                }
            },
            {
                rootMargin: "-120px 0px -65% 0px",
                threshold: [0, 0.2, 0.4, 0.6, 0.8],
            }
        );

        sectionLinks.forEach(({ id }) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);

        if (element) {
            element.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });

            setActiveSection(id);
        }
    };
    const handleContact = () => {
        document.getElementById("contact-owner")?.scrollIntoView({
            behavior: "smooth",
            block: "center",
        });
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                justifyItems: "center",
                justifyContent: "center",
                pb: { xs: 11, md: 6 },
            }}
        >
            <Box
                sx={{
                    minHeight: "100vh",
                    maxWidth: {
                        xs: "100vw",
                        md: "80vw",
                    },
                    pb: { xs: 11, md: 6 },
                }}
            >
                <Container
                    maxWidth="xl"
                    sx={{
                        pt: { xs: 1.5, md: 2.5 },
                        px: { xs: 1.5, sm: 2.5, md: 3 },
                    }}
                >
                    {/* BREADCRUMBS */}

                    <Breadcrumbs
                        separator="›"
                        sx={{
                            mb: 1.8,
                            "& .MuiBreadcrumbs-li": {
                                fontSize: 11.5,
                            },
                            "& a": {
                                color: C.muted,
                                textDecoration: "none",
                            },
                            "& a:hover": {
                                color: C.primary,
                            },
                        }}
                    >
                        <Link href="/">Home</Link>
                        <Link href="/properties">Properties</Link>
                        <Link href="/properties/noida">Noida</Link>
                        <Typography sx={{ fontSize: 11.5, color: C.text }}>
                            Property Details
                        </Typography>
                    </Breadcrumbs>

                    {/* PROPERTY HEADER */}

                    <Box
                        sx={{
                            mb: 2,
                            display: "flex",
                            flexDirection: { xs: "column", md: "row" },
                            justifyContent: "space-between",
                            alignItems: { md: "flex-end" },
                            gap: 1.5,
                        }}
                    >
                        <Box flex={1} minWidth={0}>
                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={0.8}
                                mb={0.8}
                                flexWrap="wrap"
                            >
                                <Chip
                                    icon={<FaCheckCircle size={10} />}
                                    label="Verified Property"
                                    size="small"
                                    sx={{
                                        height: 23,
                                        bgcolor: C.accentSoft,
                                        color: C.primary,
                                        fontSize: 10.5,
                                        fontWeight: 700,
                                        borderRadius: 1,
                                        "& .MuiChip-icon": {
                                            color: C.primary,
                                            ml: 0.8,
                                        },
                                    }}
                                />

                                <Chip
                                    label={property.transaction}
                                    size="small"
                                    sx={{
                                        height: 23,
                                        bgcolor: C.secondary,
                                        color: C.muted,
                                        fontSize: 10.5,
                                        fontWeight: 600,
                                        borderRadius: 1,
                                    }}
                                />
                            </Stack>

                            <Typography
                                sx={{
                                    fontSize: { xs: 19, sm: 22, md: 24 },
                                    lineHeight: 1.3,
                                    fontWeight: 800,
                                    color: C.text,
                                    letterSpacing: "-0.65px",
                                    maxWidth: 850,
                                }}
                            >
                                {property.title}
                            </Typography>

                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={0.7}
                                mt={0.7}
                            >
                                <FaMapMarkerAlt size={12} color={C.primary} />

                                <Typography
                                    sx={{
                                        fontSize: 12.5,
                                        color: C.muted,
                                    }}
                                >
                                    {property.location}
                                </Typography>
                            </Stack>

                            <Typography
                                sx={{
                                    fontSize: 10.5,
                                    color: C.muted,
                                    mt: 0.6,
                                }}
                            >
                                Property ID: {property.id} · Posted {property.posted}
                            </Typography>
                        </Box>

                        <Stack
                            direction="row"
                            spacing={0.8}
                            sx={{
                                flexShrink: 0,
                            }}
                        >
                            <Button
                                onClick={handleShare}
                                variant="outlined"
                                startIcon={<FaShareAlt size={12} />}
                                sx={{
                                    height: 34,
                                    px: 1.5,
                                    borderRadius: 1.5,
                                    borderColor: C.border,
                                    color: C.text,
                                    fontSize: 12,
                                    fontWeight: 650,
                                    textTransform: "none",
                                    "&:hover": {
                                        borderColor: C.primary,
                                        bgcolor: C.accentSoft,
                                    },
                                }}
                            >
                                Share
                            </Button>

                            <Button
                                onClick={() => setLiked(!liked)}
                                variant="outlined"
                                startIcon={
                                    liked ? (
                                        <FaHeart size={12} />
                                    ) : (
                                        <FaRegHeart size={12} />
                                    )
                                }
                                sx={{
                                    height: 34,
                                    px: 1.5,
                                    borderRadius: 1.5,
                                    borderColor: liked ? C.primary : C.border,
                                    color: liked ? C.primary : C.text,
                                    bgcolor: liked ? C.accentSoft : C.surface,
                                    fontSize: 12,
                                    fontWeight: 650,
                                    textTransform: "none",
                                    "&:hover": {
                                        borderColor: C.primary,
                                        bgcolor: C.accentSoft,
                                    },
                                }}
                            >
                                {liked ? "Saved" : "Save"}
                            </Button>
                        </Stack>
                    </Box>

                    {/* PHOTO GALLERY */}

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                md: "1.8fr 1fr",
                            },
                            gap: 1,
                            height: { xs: "auto", md: 370 },
                            mb: 2,
                        }}
                    >
                        {/* MAIN IMAGE */}

                        <Box
                            sx={{
                                position: "relative",
                                height: { xs: 260, sm: 330, md: "100%" },
                                borderRadius: 2,
                                overflow: "hidden",
                                bgcolor: C.secondary,
                            }}
                        >
                            <Box
                                component="img"
                                src={gallery[selectedImage]}
                                alt="Property interior"
                                sx={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    display: "block",
                                    transition: "transform 0.35s ease",
                                    "&:hover": {
                                        transform: "scale(1.025)",
                                    },
                                }}
                            />

                            <Chip
                                label="Property Photos"
                                size="small"
                                sx={{
                                    position: "absolute",
                                    top: 12,
                                    left: 12,
                                    height: 25,
                                    bgcolor: C.background,
                                    color: C.text,
                                    fontWeight: 700,
                                    fontSize: 10.5,
                                    borderRadius: 1,
                                }}
                            />

                            <Chip
                                icon={<FaImages size={11} />}
                                label={`${selectedImage + 1} / ${gallery.length}`}
                                size="small"
                                sx={{
                                    position: "absolute",
                                    bottom: 12,
                                    right: 12,
                                    height: 25,
                                    bgcolor: C.text,
                                    color: C.background,
                                    fontSize: 10.5,
                                    fontWeight: 700,
                                    borderRadius: 1,
                                    "& .MuiChip-icon": {
                                        color: C.background,
                                    },
                                }}
                            />
                        </Box>

                        {/* THUMBNAILS */}

                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "repeat(4, 1fr)",
                                    md: "repeat(2, 1fr)",
                                },
                                gridTemplateRows: {
                                    md: "repeat(2, 1fr)",
                                },
                                gap: 1,
                                minHeight: { xs: 75, md: 0 },
                            }}
                        >
                            {gallery.slice(1).map((img, index) => {
                                const imageIndex = index + 1;
                                const isSelected = selectedImage === imageIndex;

                                return (
                                    <Box
                                        key={img}
                                        onClick={() => {
                                            setSelectedImage(imageIndex);
                                            setShowAllPhotos(false);
                                        }}
                                        sx={{
                                            position: "relative",
                                            height: { xs: 75, md: "100%" },
                                            overflow: "hidden",
                                            borderRadius: 1.8,
                                            cursor: "pointer",
                                            outline: isSelected
                                                ? `2px solid ${C.primary}`
                                                : "none",
                                            outlineOffset: isSelected ? -2 : 0,
                                            "&:hover img": {
                                                transform: "scale(1.06)",
                                            },
                                        }}
                                    >
                                        <Box
                                            component="img"
                                            src={img}
                                            alt={`Property photo ${imageIndex + 1}`}
                                            sx={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "cover",
                                                display: "block",
                                                transition: "transform 0.3s ease",
                                            }}
                                        />

                                        {index === 3 && (
                                            <Box
                                                onClick={(event) => {
                                                    event.stopPropagation();
                                                    setShowAllPhotos(true);
                                                }}
                                                sx={{
                                                    position: "absolute",
                                                    inset: 0,
                                                    bgcolor: C.text,
                                                    opacity: 0.88,
                                                    color: C.background,
                                                    display: "grid",
                                                    placeItems: "center",
                                                    fontSize: 12,
                                                    fontWeight: 700,
                                                    cursor: "pointer",
                                                }}
                                            >
                                                View all photos
                                            </Box>
                                        )}
                                    </Box>
                                );
                            })}
                        </Box>
                    </Box>

                    {/* PHOTO PREVIEW STRIP */}

                    {showAllPhotos && (
                        <Paper
                            sx={{
                                mb: 2,
                                p: 1.5,
                                border: `1px solid ${C.border}`,
                                borderRadius: 2,
                                bgcolor: C.surface,
                            }}
                        >
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                mb={1.2}
                            >
                                <Typography
                                    sx={{
                                        fontSize: 13,
                                        fontWeight: 700,
                                        color: C.text,
                                    }}
                                >
                                    All Property Photos
                                </Typography>

                                <Button
                                    size="small"
                                    onClick={() => setShowAllPhotos(false)}
                                    sx={{
                                        color: C.primary,
                                        fontSize: 11,
                                        textTransform: "none",
                                    }}
                                >
                                    Close
                                </Button>
                            </Stack>

                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: {
                                        xs: "repeat(3, 1fr)",
                                        sm: "repeat(5, 1fr)",
                                    },
                                    gap: 1,
                                }}
                            >
                                {gallery.map((img, index) => (
                                    <Box
                                        key={img}
                                        component="img"
                                        src={img}
                                        alt={`Property photo ${index + 1}`}
                                        onClick={() => {
                                            setSelectedImage(index);
                                            setShowAllPhotos(false);
                                        }}
                                        sx={{
                                            width: "100%",
                                            height: 95,
                                            objectFit: "cover",
                                            borderRadius: 1.5,
                                            cursor: "pointer",
                                            outline:
                                                selectedImage === index
                                                    ? `2px solid ${C.primary}`
                                                    : "none",
                                            outlineOffset: -2,
                                        }}
                                    />
                                ))}
                            </Box>
                        </Paper>
                    )}
                    {/* PROPERTY SECTION NAVIGATION */}

                    <Box
                        sx={{
                            position: "sticky",
                            top: 0,
                            zIndex: 50,
                            bgcolor: C.surface,
                            border: `1px solid ${C.border}`,
                            borderRadius: 2,
                            mb: 2,
                            boxShadow: "0 3px 14px rgba(0,0,0,0.04)",
                            overflow: "hidden",
                        }}
                    >
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                overflowX: "auto",
                                scrollbarWidth: "none",
                                "&::-webkit-scrollbar": {
                                    display: "none",
                                },
                                px: { xs: 0.8, md: 1.5 },
                            }}
                        >
                            {sectionLinks.map((item) => {
                                const active = activeSection === item.id;

                                return (
                                    <Box
                                        key={item.id}
                                        onClick={() => scrollToSection(item.id)}
                                        sx={{
                                            position: "relative",
                                            flexShrink: 0,
                                            px: { xs: 1.5, md: 2 },
                                            py: 1.6,
                                            cursor: "pointer",
                                            whiteSpace: "nowrap",
                                            color: active ? C.primary : C.muted,
                                            fontSize: 12,
                                            fontWeight: active ? 750 : 600,
                                            transition: "all 0.2s ease",
                                            "&:hover": {
                                                color: C.primary,
                                                bgcolor: C.accentSoft,
                                            },
                                            "&::after": {
                                                content: '""',
                                                position: "absolute",
                                                bottom: 0,
                                                left: 12,
                                                right: 12,
                                                height: 2.5,
                                                borderRadius: "5px 5px 0 0",
                                                bgcolor: active ? C.primary : "transparent",
                                            },
                                        }}
                                    >
                                        {item.label}
                                    </Box>
                                );
                            })}
                        </Box>
                    </Box>
                    {/* MAIN CONTENT */}

                    <Grid container spacing={2}>
                        {/* LEFT COLUMN */}

                        <Grid size={{ xs: 12, md: 8 }}>
                            <Stack spacing={1.8}>
                                {/* QUICK HIGHLIGHTS */}

                                <Card
                                    sx={{
                                        p: { xs: 1.8, md: 2.2 },
                                        border: `1px solid ${C.border}`,
                                        borderRadius: 2.5,
                                        bgcolor: C.surface,
                                        boxShadow: "0 2px 12px color-mix(in srgb, var(--text-h) 4%, transparent)",
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        justifyContent="space-between"
                                        mb={1.8}
                                    >
                                        <Typography
                                            sx={{
                                                fontSize: 15,
                                                fontWeight: 750,
                                                color: C.text,
                                            }}
                                        >
                                            Property Overview
                                        </Typography>

                                        <Chip
                                            label={property.possession}
                                            size="small"
                                            sx={{
                                                height: 23,
                                                bgcolor: C.accentSoft,
                                                color: C.primary,
                                                fontSize: 10,
                                                fontWeight: 700,
                                                borderRadius: 1,
                                            }}
                                        />
                                    </Stack>

                                    <Grid container spacing={{ xs: 2, sm: 2.5 }}>
                                        <Grid size={{ xs: 6, sm: 4 }}>
                                            <Highlight
                                                icon={FaRulerCombined}
                                                label="Built-up Area"
                                                value={property.area}
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 6, sm: 4 }}>
                                            <Highlight
                                                icon={FaBed}
                                                label="Bedrooms"
                                                value={`${property.bedrooms} BHK`}
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 6, sm: 4 }}>
                                            <Highlight
                                                icon={FaBath}
                                                label="Bathrooms"
                                                value={property.bathrooms}
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 6, sm: 4 }}>
                                            <Highlight
                                                icon={MdOutlineBalcony}
                                                label="Balconies"
                                                value={property.balconies}
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 6, sm: 4 }}>
                                            <Highlight
                                                icon={FaCar}
                                                label="Parking"
                                                value={`${property.parking} Covered`}
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 6, sm: 4 }}>
                                            <Highlight
                                                icon={FaCouch}
                                                label="Furnishing"
                                                value={property.furnishing}
                                            />
                                        </Grid>
                                    </Grid>
                                </Card>

                                {/* ABOUT PROPERTY */}

                                <Section
                                    title="About This Property"
                                    subtitle="Property description and key information"
                                >
                                    <Typography
                                        sx={{
                                            fontSize: 13,
                                            color: C.muted,
                                            lineHeight: 1.8,
                                        }}
                                    >
                                        {property.description}
                                    </Typography>

                                    <Button
                                        endIcon={<FaArrowRight size={10} />}
                                        sx={{
                                            mt: 1,
                                            px: 0,
                                            minWidth: 0,
                                            color: C.primary,
                                            fontSize: 11.5,
                                            fontWeight: 700,
                                            textTransform: "none",
                                        }}
                                    >
                                        Read more
                                    </Button>
                                </Section>

                                {/* PROPERTY DETAILS */}

                                <Section
                                    title="Property Details"
                                    subtitle="Detailed specifications of this property"
                                >
                                    <Grid container spacing={{ xs: 1.8, sm: 2.5 }}>
                                        {specifications.map(([label, value]) => (
                                            <Grid size={{ xs: 6, sm: 4 }} key={label}>
                                                <Specification label={label} value={value} />
                                            </Grid>
                                        ))}
                                    </Grid>
                                </Section>

                                {/* AMENITIES */}


                                <Section
                                    title="Amenities & Facilities"
                                    subtitle="Thoughtfully designed facilities for a comfortable lifestyle"
                                >
                                    <Grid container spacing={1.5}>
                                        {amenities.map(({ name, icon: Icon }, index) => (
                                            <Grid size={{ xs: 6, sm: 4 }} key={name}>
                                                <Stack
                                                    direction="row"
                                                    alignItems="center"
                                                    spacing={1.2}
                                                    sx={{
                                                        p: 1.5,
                                                        minHeight: 62,
                                                        borderRadius: 2,
                                                        border: `1px solid ${C.border || "#EAECEF"}`,
                                                        bgcolor: "#FFFFFF",
                                                        transition: "all 0.25s ease",
                                                        cursor: "default",

                                                        "&:hover": {
                                                            borderColor: C.primary,
                                                            bgcolor: C.secondary,
                                                            transform: "translateY(-3px)",
                                                            boxShadow: "0 5px 16px rgba(0,0,0,0.05)",

                                                            "& .amenity-icon": {
                                                                bgcolor: C.primary,
                                                                color: "#fff",
                                                            },
                                                        },
                                                    }}
                                                >
                                                    <Box
                                                        className="amenity-icon"
                                                        sx={{
                                                            width: 36,
                                                            height: 36,
                                                            minWidth: 36,
                                                            borderRadius: 1.5,
                                                            display: "flex",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            bgcolor: C.secondary,
                                                            color: C.primary,
                                                            transition: "all 0.25s ease",
                                                        }}
                                                    >
                                                        <Icon size={18} />
                                                    </Box>

                                                    <Typography
                                                        sx={{
                                                            fontSize: 12,
                                                            fontWeight: 650,
                                                            lineHeight: 1.4,
                                                            color: C.text,
                                                            letterSpacing: "-0.15px",
                                                        }}
                                                    >
                                                        {name}
                                                    </Typography>
                                                </Stack>
                                            </Grid>
                                        ))}
                                    </Grid>
                                </Section>


                                {/* FLOOR PLAN */}

                                <Section
                                    title="Floor Plan"
                                    subtitle="Layout and configuration"
                                >
                                    <Box
                                        sx={{
                                            p: 3,
                                            borderRadius: 2,
                                            bgcolor: C.secondary,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            gap: 2,
                                            flexWrap: "wrap",
                                        }}
                                    >
                                        <Stack direction="row" alignItems="center" spacing={1.5}>
                                            <Box
                                                sx={{
                                                    width: 46,
                                                    height: 46,
                                                    borderRadius: 1.8,
                                                    bgcolor: C.accentSoft,
                                                    color: C.primary,
                                                    display: "grid",
                                                    placeItems: "center",
                                                }}
                                            >
                                                <FaBuilding size={19} />
                                            </Box>

                                            <Box>
                                                <Typography
                                                    sx={{
                                                        fontSize: 13,
                                                        fontWeight: 750,
                                                        color: C.text,
                                                    }}
                                                >
                                                    {property.bedrooms} BHK Apartment
                                                </Typography>

                                                <Typography
                                                    sx={{
                                                        fontSize: 11.5,
                                                        color: C.muted,
                                                        mt: 0.3,
                                                    }}
                                                >
                                                    {property.area} · Floor plan
                                                </Typography>
                                            </Box>
                                        </Stack>

                                        <Button
                                            variant="outlined"
                                            onClick={handleContact}
                                            sx={{
                                                height: 34,
                                                borderRadius: 1.5,
                                                borderColor: C.primary,
                                                color: C.primary,
                                                fontSize: 11.5,
                                                fontWeight: 700,
                                                textTransform: "none",
                                                "&:hover": {
                                                    bgcolor: C.accentSoft,
                                                    borderColor: C.primaryHover,
                                                },
                                            }}
                                        >
                                            Request Floor Plan
                                        </Button>
                                    </Box>
                                </Section>

                                {/* LOCATION */}

                                <Section
                                    title="Location & Neighbourhood"
                                    subtitle={property.location}
                                >
                                    <Box
                                        sx={{
                                            height: 210,
                                            borderRadius: 2,
                                            bgcolor: C.secondary,
                                            display: "grid",
                                            placeItems: "center",
                                            mb: 2,
                                        }}
                                    >
                                        <Stack alignItems="center" spacing={1}>
                                            <FaMapMarkerAlt size={25} color={C.primary} />

                                            <Typography
                                                sx={{
                                                    fontSize: 13,
                                                    fontWeight: 700,
                                                    color: C.text,
                                                }}
                                            >
                                                Property Location
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    fontSize: 11,
                                                    color: C.muted,
                                                }}
                                            >
                                                Add Google Maps or Mapbox here
                                            </Typography>
                                        </Stack>
                                    </Box>

                                    <Typography
                                        sx={{
                                            fontSize: 13,
                                            fontWeight: 750,
                                            color: C.text,
                                            mb: 1.2,
                                        }}
                                    >
                                        Nearby Places
                                    </Typography>

                                    <Stack spacing={0.8}>
                                        {nearbyPlaces.map(
                                            ({ name, distance, type, icon: Icon }) => (
                                                <Stack
                                                    key={name}
                                                    direction="row"
                                                    justifyContent="space-between"
                                                    alignItems="center"
                                                    sx={{
                                                        p: 1.2,
                                                        borderRadius: 1.5,
                                                        border: `1px solid ${C.border}`,
                                                    }}
                                                >
                                                    <Stack
                                                        direction="row"
                                                        alignItems="center"
                                                        spacing={1.2}
                                                    >
                                                        <Box
                                                            sx={{
                                                                width: 34,
                                                                height: 34,
                                                                borderRadius: 1.3,
                                                                bgcolor: C.accentSoft,
                                                                color: C.primary,
                                                                display: "grid",
                                                                placeItems: "center",
                                                            }}
                                                        >
                                                            <Icon size={16} />
                                                        </Box>

                                                        <Box>
                                                            <Typography
                                                                sx={{
                                                                    fontSize: 12,
                                                                    fontWeight: 650,
                                                                    color: C.text,
                                                                }}
                                                            >
                                                                {name}
                                                            </Typography>

                                                            <Typography
                                                                sx={{
                                                                    fontSize: 10.5,
                                                                    color: C.muted,
                                                                }}
                                                            >
                                                                {type}
                                                            </Typography>
                                                        </Box>
                                                    </Stack>

                                                    <Typography
                                                        sx={{
                                                            fontSize: 11.5,
                                                            fontWeight: 700,
                                                            color: C.text,
                                                        }}
                                                    >
                                                        {distance}
                                                    </Typography>
                                                </Stack>
                                            )
                                        )}
                                    </Stack>
                                </Section>

                                {/* PRICE DETAILS */}

                                <Section
                                    title="Price Details"
                                    subtitle="Estimated property cost breakdown"
                                >
                                    <Stack spacing={1.4}>
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                        >
                                            <Typography sx={{ fontSize: 12, color: C.muted }}>
                                                Property Price
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    fontSize: 13,
                                                    fontWeight: 750,
                                                    color: C.text,
                                                }}
                                            >
                                                {property.price}
                                            </Typography>
                                        </Stack>

                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                        >
                                            <Typography sx={{ fontSize: 12, color: C.muted }}>
                                                Price per sq.ft.
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    fontSize: 13,
                                                    fontWeight: 650,
                                                    color: C.text,
                                                }}
                                            >
                                                {property.pricePerSqft}
                                            </Typography>
                                        </Stack>

                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                        >
                                            <Typography sx={{ fontSize: 12, color: C.muted }}>
                                                Registration & Other Charges
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    fontSize: 12,
                                                    fontWeight: 650,
                                                    color: C.text,
                                                }}
                                            >
                                                As applicable
                                            </Typography>
                                        </Stack>

                                        <Divider sx={{ borderColor: C.border }} />

                                        <Typography
                                            sx={{
                                                fontSize: 10.5,
                                                color: C.muted,
                                                lineHeight: 1.6,
                                            }}
                                        >
                                            Final payable amount may vary based on applicable taxes,
                                            registration fees and additional charges.
                                        </Typography>
                                    </Stack>
                                </Section>

                                {/* POSTED BY */}

                                <Section
                                    title="Posted By"
                                    subtitle="Property owner / agent information"
                                >
                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        spacing={1.5}
                                    >
                                        <Avatar
                                            sx={{
                                                width: 45,
                                                height: 45,
                                                bgcolor: C.accentSoft,
                                                color: C.primary,
                                                fontWeight: 800,
                                                fontSize: 16,
                                            }}
                                        >
                                            A
                                        </Avatar>

                                        <Box flex={1}>
                                            <Typography
                                                sx={{
                                                    fontSize: 13,
                                                    fontWeight: 750,
                                                    color: C.text,
                                                }}
                                            >
                                                Amit Sharma
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    fontSize: 11,
                                                    color: C.muted,
                                                    mt: 0.3,
                                                }}
                                            >
                                                Verified Property Agent · Member since 2022
                                            </Typography>
                                        </Box>

                                        <Chip
                                            icon={<FaCheckCircle size={10} />}
                                            label="Verified"
                                            size="small"
                                            sx={{
                                                height: 23,
                                                bgcolor: C.accentSoft,
                                                color: C.primary,
                                                fontSize: 10,
                                                fontWeight: 700,
                                                "& .MuiChip-icon": {
                                                    color: C.primary,
                                                },
                                            }}
                                        />
                                    </Stack>
                                </Section>
                            </Stack>
                        </Grid>

                        {/* RIGHT ENQUIRY COLUMN */}

                        <Grid size={{ xs: 12, md: 4 }}>
                            <Box
                                sx={{
                                    position: { md: "sticky" },
                                    top: 20,
                                }}
                            >
                                <Card
                                    id="contact-owner"
                                    sx={{
                                        p: 2.5,
                                        borderRadius: 2.5,
                                        border: `1px solid ${C.border}`,
                                        bgcolor: C.surface,
                                        boxShadow: "0 5px 24px color-mix(in srgb, var(--text-h) 6%, transparent)",
                                    }}
                                >
                                    {/* PRICE */}

                                    <Typography
                                        sx={{
                                            fontSize: 11.5,
                                            color: C.muted,
                                            fontWeight: 600,
                                        }}
                                    >
                                        Expected Property Price
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 27,
                                            fontWeight: 850,
                                            color: C.primary,
                                            letterSpacing: "-0.8px",
                                            lineHeight: 1.3,
                                            mt: 0.5,
                                        }}
                                    >
                                        {property.price}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 11.5,
                                            color: C.muted,
                                            mt: 0.4,
                                        }}
                                    >
                                        {property.pricePerSqft}
                                    </Typography>

                                    <Divider sx={{ my: 2, borderColor: C.border }} />

                                    {/* CONTACT DETAILS */}

                                    <Typography
                                        sx={{
                                            fontSize: 15,
                                            fontWeight: 800,
                                            color: C.text,
                                        }}
                                    >
                                        Interested in this property?
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 11.5,
                                            color: C.muted,
                                            lineHeight: 1.65,
                                            mt: 0.7,
                                            mb: 2,
                                        }}
                                    >
                                        Connect with the property owner or agent to get more details
                                        and schedule a site visit.
                                    </Typography>

                                    <Stack spacing={1}>
                                        <Button
                                            fullWidth
                                            variant="contained"
                                            onClick={handleContact}
                                            startIcon={<FaPhone size={12} />}
                                            sx={{
                                                height: 42,
                                                borderRadius: 1.5,
                                                bgcolor: C.primary,
                                                color: C.background,
                                                fontSize: 12.5,
                                                fontWeight: 750,
                                                textTransform: "none",
                                                boxShadow: "none",
                                                "&:hover": {
                                                    bgcolor: C.primaryHover,
                                                    boxShadow: "none",
                                                },
                                            }}
                                        >
                                            Get Phone Number
                                        </Button>

                                        <Button
                                            fullWidth
                                            variant="outlined"
                                            startIcon={<FaWhatsapp size={15} />}
                                            onClick={handleContact}
                                            sx={{
                                                height: 40,
                                                borderRadius: 1.5,
                                                borderColor: C.border,
                                                color: C.text,
                                                fontSize: 12.5,
                                                fontWeight: 700,
                                                textTransform: "none",
                                                "&:hover": {
                                                    borderColor: C.primary,
                                                    bgcolor: C.accentSoft,
                                                },
                                            }}
                                        >
                                            WhatsApp
                                        </Button>

                                        <Button
                                            fullWidth
                                            variant="outlined"
                                            startIcon={<FaCalendarAlt size={12} />}
                                            onClick={handleContact}
                                            sx={{
                                                height: 40,
                                                borderRadius: 1.5,
                                                borderColor: C.border,
                                                color: C.text,
                                                fontSize: 12.5,
                                                fontWeight: 700,
                                                textTransform: "none",
                                                "&:hover": {
                                                    borderColor: C.primary,
                                                    bgcolor: C.accentSoft,
                                                },
                                            }}
                                        >
                                            Schedule a Visit
                                        </Button>
                                    </Stack>

                                    <Divider sx={{ my: 2, borderColor: C.border }} />

                                    {/* TRUST POINTS */}

                                    <Stack spacing={1.3}>
                                        {[
                                            "Connect with verified property agents",
                                            "Get genuine property information",
                                            "Schedule your property visit",
                                        ].map((item) => (
                                            <Stack
                                                key={item}
                                                direction="row"
                                                alignItems="center"
                                                spacing={1}
                                            >
                                                <FaCheckCircle size={12} color={C.primary} />

                                                <Typography
                                                    sx={{
                                                        fontSize: 11,
                                                        color: C.muted,
                                                    }}
                                                >
                                                    {item}
                                                </Typography>
                                            </Stack>
                                        ))}
                                    </Stack>
                                </Card>

                                {/* QUICK PROPERTY SUMMARY */}

                                <Card
                                    sx={{
                                        mt: 1.5,
                                        p: 2,
                                        borderRadius: 2.5,
                                        border: `1px solid ${C.border}`,
                                        bgcolor: C.secondary,
                                        boxShadow: "none",
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            fontSize: 12.5,
                                            fontWeight: 750,
                                            color: C.text,
                                            mb: 1.3,
                                        }}
                                    >
                                        Property Highlights
                                    </Typography>

                                    <Stack spacing={1}>
                                        {[
                                            ["Property Type", property.propertyType],
                                            ["Bedrooms", `${property.bedrooms} BHK`],
                                            ["Furnishing", property.furnishing],
                                            ["Possession", property.possession],
                                        ].map(([label, value]) => (
                                            <Stack
                                                key={label}
                                                direction="row"
                                                justifyContent="space-between"
                                                alignItems="center"
                                            >
                                                <Typography
                                                    sx={{
                                                        fontSize: 11,
                                                        color: C.muted,
                                                    }}
                                                >
                                                    {label}
                                                </Typography>

                                                <Typography
                                                    sx={{
                                                        fontSize: 11,
                                                        fontWeight: 700,
                                                        color: C.text,
                                                        textAlign: "right",
                                                    }}
                                                >
                                                    {value}
                                                </Typography>
                                            </Stack>
                                        ))}
                                    </Stack>
                                </Card>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>

                {/* MOBILE CONTACT BAR */}

                <Paper
                    elevation={0}
                    sx={{
                        display: { xs: "flex", md: "none" },
                        position: "fixed",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        zIndex: 100,
                        px: 2,
                        py: 1.2,
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 1.5,
                        bgcolor: C.surface,
                        borderTop: `1px solid ${C.border}`,
                        borderRadius: "14px 14px 0 0",
                        boxShadow: "0 -4px 20px color-mix(in srgb, var(--text-h) 7%, transparent)",
                    }}
                >
                    <Box>
                        <Typography
                            sx={{
                                fontSize: 17,
                                fontWeight: 850,
                                color: C.primary,
                                lineHeight: 1.2,
                            }}
                        >
                            {property.price}
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: 10.5,
                                color: C.muted,
                                mt: 0.3,
                            }}
                        >
                            {property.area} · {property.bedrooms} BHK
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        onClick={handleContact}
                        startIcon={<FaPhone size={11} />}
                        sx={{
                            height: 39,
                            px: 2.5,
                            borderRadius: 1.5,
                            bgcolor: C.primary,
                            color: C.background,
                            fontSize: 12,
                            fontWeight: 750,
                            textTransform: "none",
                            whiteSpace: "nowrap",
                            boxShadow: "none",
                            "&:hover": {
                                bgcolor: C.primaryHover,
                                boxShadow: "none",
                            },
                        }}
                    >
                        Contact Now
                    </Button>
                </Paper>
            </Box>
        </Box>
    );
}