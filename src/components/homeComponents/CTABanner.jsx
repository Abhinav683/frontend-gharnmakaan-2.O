
import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import {
  MdAddHomeWork,
  MdArrowForward,
  MdCheckCircle,
} from "react-icons/md";

export default function PostPropertyBanner() {
  return (
    <Box
      sx={{
        width: "100%",
        px: { xs: 2, md: 0 },
        py: { xs: 2, md: 2.5 },
      }}
    >
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          px: { xs: 2, sm: 3, md: 4 },
          py: { xs: 2.2, md: 2.5 },
          borderRadius: { xs: 2.5, md: 3 },
          bgcolor: "var(--bg-secondary)",
          border: "1px solid var(--border)",
        }}
      >
        {/* Decorative circle */}
        <Box
          sx={{
            position: "absolute",
            width: 190,
            height: 190,
            borderRadius: "50%",
            border: "1px solid color-mix(in srgb, var(--accent) 12%, transparent)",
            right: { xs: -85, md: 180 },
            top: -100,
            pointerEvents: "none",
          }}
        />

        {/* Left Content */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1.5, md: 2 },
            minWidth: 0,
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Icon */}
          <Box
            sx={{
              flexShrink: 0,
              width: { xs: 43, md: 54 },
              height: { xs: 43, md: 54 },
              borderRadius: 2,
              display: "grid",
              placeItems: "center",
              bgcolor: "var(--accent)",
              color: "#fff",
            }}
          >
            <MdAddHomeWork size={25} />
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: { xs: 15, sm: 17, md: 19 },
                fontWeight: 750,
                lineHeight: 1.3,
                color: "var(--text-h)",
              }}
            >
              Have a Property to Sell or Rent?
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                fontSize: { xs: 11.5, sm: 12.5, md: 13 },
                color: "var(--text)",
                lineHeight: 1.5,
              }}
            >
              List your property and connect with potential buyers.
            </Typography>

            {/* Benefits - Desktop */}
            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
                alignItems: "center",
                flexWrap: "wrap",
                gap: 2,
                mt: 1,
              }}
            >
              {["Free Listing", "Easy to Post", "Quick Reach"].map(
                (item) => (
                  <Box
                    key={item}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                      color: "var(--text)",
                      fontSize: 11.5,
                    }}
                  >
                    <MdCheckCircle
                      size={14}
                      color="var(--accent)"
                    />
                    {item}
                  </Box>
                )
              )}
            </Box>
          </Box>
        </Box>

        {/* CTA Button */}
        <Button
          component={Link}
          to="/post-property"
          endIcon={<MdArrowForward size={17} />}
          sx={{
            flexShrink: 0,
            position: "relative",
            zIndex: 1,
            bgcolor: "var(--accent)",
            color: "#fff",
            borderRadius: 1.8,
            px: { xs: 1.5, sm: 2.5 },
            py: { xs: 1, md: 1.25 },
            fontSize: { xs: 11.5, sm: 13 },
            fontWeight: 700,
            whiteSpace: "nowrap",
            textTransform: "none",
            boxShadow: "none",
            "&:hover": {
              bgcolor: "var(--accent-hover)",
              boxShadow: "0 4px 12px rgba(215,25,49,0.18)",
            },
          }}
        >
          <Box
            component="span"
            sx={{ display: { xs: "none", sm: "inline" } }}
          >
            Post Property
          </Box>
          <Box
            component="span"
            sx={{ display: { xs: "inline", sm: "none" } }}
          >
            Post Free
          </Box>
          <Box
            component="span"
            sx={{
              ml: 0.6,
              px: 0.65,
              py: 0.15,
              borderRadius: 0.7,
              bgcolor: "rgba(255,255,255,0.2)",
              fontSize: 9,
              fontWeight: 800,
            }}
          >
            FREE
          </Box>
        </Button>
      </Box>
    </Box>
  );
}
