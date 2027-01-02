import { useState } from "react";
import {
    Box,
    Container,
    Drawer,
    IconButton,
    Link,
    Stack,
    Typography,
    Button,
    Divider,
} from "@mui/material";

import {
    FaHouse,
    FaBars,
    FaXmark,
    FaUser,
    FaChevronRight,
} from "react-icons/fa6";

import PostPropertyButton from "../otherComponents/PostPropertyButton";

const navLinks = [
    { label: "Home", href: "/", active: true },
    { label: "Buy", href: "/buy" },
    { label: "Rent", href: "/rent" },
    { label: "Commercial", href: "/commercial" },
    { label: "Projects", href: "/projects" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    const closeMenu = () => setOpen(false);

    return (
        <>
            <Box
                sx={{
                    position: "sticky",
                    top: 0,
                    zIndex: 1100,
                    pt: { xs: 0, md: 1 },
                    px: { xs: 0, md: 2 },
                 }}
            >
                <Container maxWidth="xl" disableGutters sx={{display:"flex",justifyContent:"center",alignItems:"Center"}} >
                    <Box
                        sx={{
                            minHeight: { xs: 56, md: 62 },
                            px: { xs: 2, sm: 2.5, lg: 3 },
                            width:{ xs: "100%",  md:"93%" ,lg: "86%" },
                            py: 0.5,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 2,
                            bgcolor: "var(--bg)",
                            border: {
                                xs: "none",
                                md: "1px solid var(--border)",
                            },
                            borderRadius: { xs: 0, md: 8 },
                            boxShadow: {
                                xs: "0 2px 10px rgba(41,37,36,0.04)",
                                md: "0 4px 16px -10px rgba(41,37,36,0.2)",
                            },
                        }}
                    >
                        {/* Brand */}
                        <Link
                            href="/"
                            underline="none"
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                                flexShrink: 0,
                            }}
                        >
                            <Box
                                sx={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: "10px",
                                    display: "grid",
                                    placeItems: "center",
                                    bgcolor: "var(--accent)",
                                    color: "#fff",
                                    boxShadow:
                                        "0 4px 12px -4px color-mix(in srgb, var(--accent) 25%, transparent)",
                                }}
                            >
                                <FaHouse size={17} />
                            </Box>

                            <Box sx={{ display: { xs: "none", sm: "block" } }}>
                                <Typography
                                    sx={{
                                        color: "var(--text-h)",
                                        fontWeight: 800,
                                        fontSize: 19,
                                        lineHeight: 1.05,
                                        letterSpacing: "-0.7px",
                                    }}
                                >
                                    New
                                    <Box component="span" sx={{ color: "var(--accent)" }}>
                                        Website
                                    </Box>
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: 8.5,
                                        color: "var(--text)",
                                        letterSpacing: "1.2px",
                                        fontWeight: 700,
                                        mt: 0.15,
                                    }}
                                >
                                    FIND YOUR SPACE
                                </Typography>
                            </Box>
                        </Link>

                        {/* Desktop Navigation */}
                        <Stack
                            direction="row"
                            alignItems="center"
                            spacing={{ md: 2, lg: 3 }}
                            sx={{
                                display: { xs: "none", md: "flex" },
                            }}
                        >
                            {navLinks.map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    underline="none"
                                    sx={{
                                        position: "relative",
                                        py: 0.6,
                                        color: item.active
                                            ? "var(--accent)"
                                            : "var(--text)",
                                        fontSize: 13.5,
                                        fontWeight: item.active ? 700 : 600,
                                        transition: "0.2s ease",
                                        "&:after": {
                                            content: '""',
                                            position: "absolute",
                                            bottom: 0,
                                            left: 0,
                                            width: item.active ? "100%" : "0%",
                                            height: "2px",
                                            borderRadius: "5px",
                                            bgcolor: "var(--accent)",
                                            transition: "width 0.2s ease",
                                        },
                                        "&:hover": {
                                            color: "var(--accent)",
                                            "&:after": {
                                                width: "100%",
                                            },
                                        },
                                    }}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </Stack>

                        {/* Desktop Actions */}
                        <Stack
                            direction="row"
                            alignItems="center"
                            spacing={2}
                            sx={{
                                display: { xs: "none", md: "flex" },
                            }}
                        >
                            <PostPropertyButton href="/post-property" />

                            <Button
                                href="/login"
                                startIcon={<FaUser size={12} />}
                                sx={{
                                    border: "1px solid var(--border)",
                                    borderRadius: "8px",
                                    color: "var(--text-h)",
                                    px: 1.75,
                                    py: 0.75,
                                    fontSize: 12.5,
                                    fontWeight: 700,
                                    textTransform: "none",
                                    "&:hover": {
                                        borderColor: "var(--accent)",
                                        bgcolor: "var(--accent-bg)",
                                        color: "var(--accent)",
                                    },
                                }}
                            >
                                Login
                            </Button>
                        </Stack>

                        {/* Mobile Actions */}
                        <Stack
                            direction="row"
                            alignItems="center"
                            spacing={2}
                            sx={{
                                display: { xs: "flex", md: "none" },
                            }}
                        >
                            <PostPropertyButton
                                href="/post-property"
                                compact
                            />

                            <IconButton
                                onClick={() => setOpen(true)}
                                aria-label="Open menu"
                                sx={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: "8px",
                                    color: "var(--text-h)",
                                    bgcolor: "transparent",
                                    border: "1px solid var(--border)",
                                    transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                                    "&:hover": {
                                        bgcolor: "var(--accent-bg)",
                                        color: "var(--accent)",
                                        borderColor: "var(--accent)",
                                    },
                                    "&:active": {
                                        transform: "scale(0.92)",
                                    },
                                    "&:focus-visible": {
                                        outline: "2px solid var(--accent)",
                                        outlineOffset: 2,
                                    },
                                }}
                            >
                                <FaBars size={15} />
                            </IconButton>
                        </Stack>
                    </Box>
                </Container>
            </Box>

            {/* Mobile Drawer */}
            <Drawer
                anchor="right"
                open={open}
                onClose={closeMenu}
                slotProps={{
                    paper: {
                        sx: {
                            width: { xs: "85%", sm: 340 },
                            maxWidth: "100%",
                            bgcolor: "var(--bg)",
                            p: 2,
                            boxSizing: "border-box",
                        },
                    },
                }}
            >
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={1.5}
                >
                    <Typography
                        fontSize={20}
                        fontWeight={800}
                        color="var(--text-h)"
                    >
                        New
                        <Box
                            component="span"
                            sx={{ color: "var(--accent)" }}
                        >
                            Website
                        </Box>
                    </Typography>

                    <IconButton
                        size="small"
                        onClick={closeMenu}
                        aria-label="Close menu"
                    >
                        <FaXmark />
                    </IconButton>
                </Stack>

                <Divider sx={{ borderColor: "var(--border)" }} />

                {/* Drawer Navigation */}
                <Typography
                    sx={{
                        mt: 2,
                        mb: 1,
                        fontSize: 10,
                        fontWeight: 800,
                        letterSpacing: "1.4px",
                        color: "var(--text)",
                    }}
                >
                    EXPLORE PROPERTIES
                </Typography>

                <Stack spacing={0.4}>
                    {navLinks.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            onClick={closeMenu}
                            underline="none"
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                px: 1.5,
                                py: 1.2,
                                borderRadius: "10px",
                                bgcolor: item.active
                                    ? "var(--accent-bg)"
                                    : "transparent",
                                color: item.active
                                    ? "var(--accent)"
                                    : "var(--text-h)",
                                fontSize: 13.5,
                                fontWeight: 700,
                                "&:hover": {
                                    bgcolor: "var(--accent-bg)",
                                    color: "var(--accent)",
                                },
                            }}
                        >
                            {item.label}
                            <FaChevronRight size={11} />
                        </Link>
                    ))}
                </Stack>

                <Box sx={{ flexGrow: 1 }} />

                {/* Property Posting Information */}
                <Box
                    sx={{
                        p: 1.5,
                        borderRadius: "12px",
                        bgcolor: "var(--bg-secondary)",
                        mb: 1.5,
                    }}
                >
                    <Typography
                        fontSize={13}
                        fontWeight={700}
                        color="var(--text-h)"
                    >
                        Have a property to sell or rent?
                    </Typography>

                    <Typography
                        fontSize={11.5}
                        color="var(--text)"
                        mt={0.25}
                    >
                        Reach potential buyers and tenants.
                    </Typography>
                </Box>

                <Box onClick={closeMenu}>
                    <PostPropertyButton href="/post-property" fullWidth />
                </Box>

                {/* Login */}
                <Button
                    fullWidth
                    href="/login"
                    onClick={closeMenu}
                    startIcon={<FaUser size={13} />}
                    sx={{
                        mt: 1,
                        py: 1,
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                        color: "var(--text-h)",
                        fontSize: 13,
                        fontWeight: 700,
                        textTransform: "none",
                    }}
                >
                    Login / Register
                </Button>
            </Drawer>
        </>
    );
}
