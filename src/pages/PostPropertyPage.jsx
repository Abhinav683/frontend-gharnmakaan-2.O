import { Box, Container, Typography, Stack, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { MdArrowBack, MdVerified, MdBolt, MdSupportAgent } from "react-icons/md";
import PostPropertyForm from "../components/formComponents/PostPropertyForm";

const theme = {
  text: "var(--text, #756B63)",
  textHeading: "var(--text-h, #292524)",
  bg: "var(--bg, #FFFFFF)",
  bgSecondary: "var(--bg-secondary, #F7F0E6)",
  border: "var(--border, #E9DFD2)",
  accent: "var(--accent, #D71931)",
  accentBg: "rgba(215, 25, 49, 0.08)",
};

const highlights = [
  { icon: <MdBolt size={16} />, label: "Takes under 2 minutes" },
  { icon: <MdVerified size={16} />, label: "Free listing & verification" },
  { icon: <MdSupportAgent size={16} />, label: "Direct buyer & tenant leads" },
];

export default function PostPropertyPage() {
  const handlePostProperty = async (formData) => {
    // Replace with your real API endpoint
    const response = await fetch("/api/properties", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.message || "Failed to publish property. Please try again.");
    }

    return response.json();
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#FAF6F0",
        py: { xs: 3, sm: 5 },
        fontFamily: "var(--sans, system-ui, 'Segoe UI', Roboto, sans-serif)",
      }}
    >
      <Container maxWidth="md">
        {/* Back Link */}
        <Button
          component={Link}
          to="/"
          startIcon={<MdArrowBack size={18} />}
          sx={{
            mb: 2,
            color: theme.text,
            fontSize: "13px",
            fontWeight: 600,
            textTransform: "none",
            px: 1,
            "&:hover": {
              color: theme.textHeading,
              bgcolor: "transparent",
            },
          }}
        >
          Back to Home
        </Button>

        {/* Page Intro */}
        <Box sx={{ textAlign: "center", mb: 3.5 }}>
          <Typography
            component="h1"
            sx={{
              fontSize: { xs: 24, sm: 30 },
              fontWeight: 800,
              color: theme.textHeading,
              letterSpacing: "-0.02em",
              mb: 1,
            }}
          >
            Sell or Rent Your Property for{" "}
            <Box component="span" sx={{ color: theme.accent }}>
              Free
            </Box>
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 13.5, sm: 14.5 },
              color: theme.text,
              maxWidth: 540,
              mx: "auto",
              mb: 2.25,
            }}
          >
            Reach thousands of verified buyers, tenants, and investors with a quick two-step listing.
          </Typography>

          {/* Trust Pills */}
          <Stack
            direction="row"
            flexWrap="wrap"
            justifyContent="center"
            gap={1}
          >
            {highlights.map((item) => (
              <Stack
                key={item.label}
                direction="row"
                alignItems="center"
                spacing={0.6}
                sx={{
                  px: 1.5,
                  py: 0.6,
                  borderRadius: "999px",
                  bgcolor: theme.bg,
                  border: `1px solid ${theme.border}`,
                  color: theme.textHeading,
                  fontSize: "12px",
                  fontWeight: 500,
                }}
              >
                <Box sx={{ display: "flex", color: theme.accent }}>
                  {item.icon}
                </Box>
                <span>{item.label}</span>
              </Stack>
            ))}
          </Stack>
        </Box>

        {/* 2-Step Post Property Form */}
        <PostPropertyForm onSubmitProperty={handlePostProperty} />
      </Container>
    </Box>
  );
}