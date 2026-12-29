
import Box from "@mui/material/Box";
import SearchBar from "./SearchBar";

export default function HeroSection() {
  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        position: "relative",
        overflow: "hidden",
        bgcolor: "var(--bg)",
        mt: { xs: 0, md: -10 },
      }}
    >
      {/* Desktop Hero */}
      <Box
        sx={{
          display: { xs: "none", md: "block" },
          width: "100%",
          height: "70vh",
          position: "relative",
        }}
      >
        <Box
          component="img"
          src="/images/hero-banner.webp"
          alt="Discover your next home"
          sx={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "fill",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            left: { md: "5%", lg: "7%" },
            top: "50%",
            transform: "translateY(-50%)",
            width: { md: "48%", lg: "45%" },
            maxWidth: 620,
          }}
        >
          <SearchBar />
        </Box>
      </Box>

      {/* Mobile Hero */}
      <Box
        sx={{
          display: { xs: "block", md: "none" },
          width: "100%",
        }}
      >
        <Box
          component="img"
          src="/images/hero-image.webp"
          alt="Discover your next home"
          sx={{
            display: "block",
            width: "100%",
            height: "auto",
          }}
        />

        <Box sx={{ px: 2, py: 2.5 }}>
          <SearchBar />
        </Box>
      </Box>
    </Box>
  );
}
