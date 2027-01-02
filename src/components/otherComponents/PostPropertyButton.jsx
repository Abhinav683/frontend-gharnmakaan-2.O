import { Box, Button } from "@mui/material";
import { FaHouseCircleCheck } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function PostPropertyButton({
    onClick,
    to = "/post-property",
    href,
    fullWidth = false,
    compact = false,
}) {
    const linkProps = href
        ? { component: "a", href }
        : { component: Link, to };

    return (
        <Box
            sx={{
                position: "relative",
                display: fullWidth ? "flex" : "inline-flex",
                width: fullWidth ? "100%" : "auto",
                alignItems: "center",
            }}
        >
            <Button
                fullWidth={fullWidth}
                variant="outlined"
                disableElevation
                {...linkProps}
                onClick={onClick}
                startIcon={
                    !compact ? <FaHouseCircleCheck size={14} /> : null
                }
                sx={{
                    bgcolor: "transparent",
                    color: "var(--accent)",
                    border: "1px solid var(--accent)",
                    borderRadius: "8px",
                    px: compact ? 1.25 : 2,
                    py: compact ? 0.55 : 0.75,
                    fontSize: compact ? 11.5 : 12.5,
                    fontWeight: 700,
                    lineHeight: 1.4,
                    textTransform: "none",
                    whiteSpace: "nowrap",
                    minWidth: "auto",
                    transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                    "& .MuiButton-startIcon": {
                        mr: compact ? 0.5 : 0.75,
                    },
                    "&:hover": {
                        bgcolor: "var(--accent-bg, transparent)",
                        borderColor: "var(--accent-hover, var(--accent))",
                        color: "var(--accent-hover, var(--accent))",
                        boxShadow:
                            "0 4px 12px -4px color-mix(in srgb, var(--accent) 25%, transparent)",
                    },
                    "&:active": {
                        transform: "translateY(0)",
                    },
                }}
            >
                Post Property
            </Button>

            <Box
                component="span"
                sx={{
                    position: "absolute",
                    top: compact ? -6 : -7,
                    right: compact ? -5 : -6,
                    pointerEvents: "none",
                    bgcolor: "#16A34A",
                    color: "#FFFFFF",
                    fontSize: compact ? 8 : 9,
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: "0.05em",
                    px: compact ? 0.55 : 0.75,
                    py: compact ? 0.25 : 0.35,
                    borderRadius: "999px",
                    border: "2px solid var(--bg, #fff)",
                    boxShadow: "0 2px 5px rgba(22, 163, 74, 0.25)",
                    zIndex: 1,
                }}
            >
                FREE
            </Box>
        </Box>
    );
}