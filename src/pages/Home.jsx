import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import PostPropertyBanner from "../components/homeComponents/CTABanner";
import HeroSection from "../components/homeComponents/HeroSection";
import NewlyPosted from "../components/homeComponents/NewlyPosted";
import ExplorePropertyTypes from "../components/homeComponents/ExplorePropertyTypes";

export default function Home() {
  return (
    <Box sx={{ width: "100%", overflow: "hidden" }}>
      <HeroSection />

      <Stack
        sx={{
          width: "100%",
          maxWidth: { xs: "100%", md: "85vw" },
          mx: "auto",
          px: { xs: 2, md: 0 },
        }}
      >
        <NewlyPosted />
        <PostPropertyBanner/>
        <ExplorePropertyTypes/>
      </Stack>
    </Box>
  );
}