import { Box, Container, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import {
  MdApartment,
  MdHouse,
  MdVilla,
  MdLandscape,
  MdBusiness,
  MdStorefront,
  MdArrowOutward,
} from "react-icons/md";

const categories = [
  {
    title: "Flats & Apartments",
    subtitle: "Modern urban living",
    tag: "Apartments",
    icon: MdApartment,
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    type: "apartment",
  },
  {
    title: "Independent Houses",
    subtitle: "Your own private space",
    tag: "Houses",
    icon: MdHouse,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    type: "house",
  },
  {
    title: "Luxury Villas",
    subtitle: "Premium gated estates",
    tag: "Villas",
    icon: MdVilla,
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    type: "villa",
  },
  {
    title: "Residential Plots",
    subtitle: "Build it your way",
    tag: "Plots",
    icon: MdLandscape,
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    type: "plot",
  },
  {
    title: "Commercial Spaces",
    subtitle: "Offices & workspaces",
    tag: "Commercial",
    icon: MdBusiness,
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80",
    type: "commercial",
  },
  {
    title: "Shops & Showrooms",
    subtitle: "Prime retail frontage",
    tag: "Retail",
    icon: MdStorefront,
    image:
      "https://images.unsplash.com/photo-1604754742629-3e5728249d73?w=800&q=80",
    type: "shop",
  },
];

export default function ExplorePropertyTypes() {
  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        py: { xs: 4, md: 6 },
        bgcolor: "var(--bg)",
      }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Box
          sx={{
            mb: { xs: 3, md: 4 },
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "flex-end" },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: { xs: 22, md: 28 },
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "var(--text-h)",
                lineHeight: 1.2,
              }}
            >
              Explore Properties by Type
            </Typography>

            <Typography
              sx={{
                mt: 0.75,
                color: "var(--text)",
                fontSize: { xs: 13.5, md: 15 },
                opacity: 0.85,
              }}
            >
              Discover residential and commercial spaces tailored to your goals.
            </Typography>
          </Box>

          <Box
            component={Link}
            to="/properties"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.6,
              px: 2,
              py: 1,
              borderRadius: "999px",
              border: "1px solid",
              borderColor: "rgba(148, 163, 184, 0.35)",
              textDecoration: "none",
              color: "var(--text-h)",
              fontSize: 13,
              fontWeight: 600,
              whiteSpace: "nowrap",
              transition: "all 0.25s ease",
              "&:hover": {
                borderColor: "var(--accent)",
                color: "var(--accent)",
                transform: "translateY(-1px)",
              },
            }}
          >
            View all properties
            <MdArrowOutward size={16} />
          </Box>
        </Box>

        {/* Category Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, minmax(0, 1fr))",
              sm: "repeat(3, minmax(0, 1fr))",
              lg: "repeat(6, minmax(0, 1fr))",
            },
            gap: { xs: 1.75, md: 2.25 },
          }}
        >
          {categories.map((item) => {
            const Icon = item.icon;

            return (
              <Box
                key={item.type}
                component={Link}
                to={`/properties?type=${item.type}`}
                sx={{
                  position: "relative",
                  minWidth: 0,
                  height: { xs: 210, sm: 235, md: 265 },
                  overflow: "hidden",
                  borderRadius: 4,
                  textDecoration: "none",
                  bgcolor: "var(--bg-secondary)",
                  isolation: "isolate",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  boxShadow: "0 10px 30px -12px rgba(15, 23, 42, 0.25)",
                  transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",

                  "&::before": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    zIndex: -2,
                    backgroundImage: `url("${item.image}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                  },

                  "&::after": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    zIndex: -1,
                    background:
                      "linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(15,23,42,0.08) 38%, rgba(15,23,42,0.88) 100%)",
                    transition: "opacity 0.35s ease",
                  },

                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 20px 40px -15px rgba(15, 23, 42, 0.45)",
                   },

                  "&:hover::before": {
                    transform: "scale(1.1)",
                  },

                  "&:hover .action-circle": {
                    bgcolor: "var(--accent)",
                    borderColor: "var(--accent)",
                    transform: "rotate(12deg) scale(1.08)",
                  },

                  "&:hover .subtitle-text": {
                    opacity: 1,
                    transform: "translateY(0)",
                  },
                }}
              >
                <Box
                  sx={{
                    height: "100%",
                    p: { xs: 1.75, md: 2.25 },
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    color: "#fff",
                  }}
                >
                  {/* Top Bar: Glass Icon & Arrow */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: 2.5,
                        bgcolor: "rgba(255, 255, 255, 0.16)",
                        backdropFilter: "blur(10px)",
                        WebkitBackdropFilter: "blur(10px)",
                        border: "1px solid rgba(255, 255, 255, 0.25)",
                        color: "#fff",
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      <Icon size={21} />
                    </Box>

                    <Box
                      className="action-circle"
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        bgcolor: "rgba(15, 23, 42, 0.35)",
                        backdropFilter: "blur(8px)",
                        WebkitBackdropFilter: "blur(8px)",
                        border: "1px solid rgba(255, 255, 255, 0.2)",
                        display: "grid",
                        placeItems: "center",
                        color: "#fff",
                        transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    >
                      <MdArrowOutward size={16} />
                    </Box>
                  </Box>

                  {/* Bottom Content */}
                  <Box>
                    <Typography
                      sx={{
                        fontSize: { xs: 14.5, md: 16 },
                        fontWeight: 750,
                        letterSpacing: "-0.01em",
                        lineHeight: 1.25,
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      className="subtitle-text"
                      sx={{
                        fontSize: 12,
                        mt: 0.6,
                        color: "rgba(241, 245, 249, 0.85)",
                        lineHeight: 1.35,
                        opacity: 0.82,
                        transform: "translateY(2px)",
                        transition: "all 0.3s ease",
                      }}
                    >
                      {item.subtitle}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}