
import Box from "@mui/material/Box";
import SearchBar from "./SearchBar";

export default function HeroSection() {
    const handlePropertySearch = (values) => {
    console.log("Search filters:", values);

    // Connect your property search API here.
  };
  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        position: "relative",
        overflow: "hidden",
        bgcolor: "var(--bg)",
        mt: { xs: 0, md: 0 },
      }}
    >
      {/* Desktop Hero */}
      <Box
        sx={{
          display: { xs: "none", md: "block" },
          width: "100%",
          height: "70vh",
         }}
      >
        <Box
          component="img"
          src="/images/hero-banner22.webp"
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
          src="/images/hero-banner2.webp"
          alt="Discover your next home"
          sx={{
            display: "block",
            width: "100%",
            height: "auto",
          }}
        />

        <Box sx={{ px: 2, py: 2.5 }}>
              <SearchBar onSearch={handlePropertySearch} />

        </Box>
      </Box>
    </Box>
  );
}
