
import { Box, Stack, Typography, Divider } from "@mui/material";

import PropertyCard from "../../components/searchComponents/SearchCard";

const properties = [
  {
    id: 1,
    title: "Sky High Luxury Homes",
    location: "Sector 8, Dwarka, Delhi",
    image: "/images/property-1.jpg",
    images: [
      "/images/property-1.jpg",
      "/images/property-2.jpg",
      "/images/property-3.jpg",
    ],
    price: "₹1.95 - 3.6 Cr",
    pricePerSqft: "₹8,500",
    area: "1,850 sqft",
    bedrooms: 3,
    bathrooms: 3,
    status: "Ready to Move",
    floor: "3 out of 5",
    owner: "Sky High Developers",
    propertyType: "Builder Floor",
    verified: true,
    amenities: [
      { name: "Swimming Pool", icon: "pool" },
      { name: "Lift", icon: "lift" },
      { name: "Power Backup", icon: "power" },
      { name: "Jogging Track", icon: "jogging" },
    ],
  },
  {
    id: 2,
    title: "Sunteck Sky Park",
    location: "Beverly Park, Mira Bhayandar",
    image: "/images/property-2.jpg",
    images: [
      "/images/property-2.jpg",
      "/images/property-3.jpg",
    ],
    price: "₹1.44 - 2.03 Cr",
    pricePerSqft: "₹21,650",
    area: "1,200 sqft",
    bedrooms: 2,
    bathrooms: 2,
    status: "Under Construction",
    floor: "12 out of 35",
    owner: "Sunteck Realty Limited",
    propertyType: "Apartment",
    verified: true,
  },
  {
    id: 3,
    title: "Premium 3 BHK Apartment",
    location: "Pedakakani, Guntur",
    image: "/images/property-3.jpg",
    images: [
      "/images/property-3.jpg",
    ],
    price: "₹95 Lac",
    pricePerSqft: "₹5,491",
    area: "1,196 sqft",
    bedrooms: 3,
    bathrooms: 2,
    status: "Ready to Move",
    floor: "5 out of 9",
    owner: "Hemanth",
    propertyType: "Apartment",
    verified: true,
  },
  ...Array.from({ length: 6 }, (_, index) => ({
    id: index + 4,
    title: "Modern Luxury Residential Apartment",
    location: "New Delhi, India",
    image: "/images/property-1.jpg",
    price: "₹85 Lac",
    pricePerSqft: "₹6,200",
    area: "1,350 sqft",
    bedrooms: 3,
    bathrooms: 2,
    status: "Ready to Move",
    floor: "4 out of 8",
    owner: "Property Owner",
    propertyType: "Apartment",
    verified: false,
  })),
];

export default function SearchPage() {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        bgcolor: "#fffaf6",
        py: { xs: 2, md: 3 },
      }}
    >
      <Box
        sx={{
          width: { xs: "94%", lg: "92%" },
          maxWidth: "1600px",
          mx: "auto",
        }}
      >
        {/* PAGE HEADER */}
        <Box mb={3}>
          <Typography
            variant="h5"
            fontWeight={800}
            color="#352a26"
          >
            Properties for Sale
          </Typography>

          <Typography fontSize={13} color="#877c74" mt={0.5}>
            Explore properties and find your perfect home.
          </Typography>
        </Box>

        {/* MAIN LAYOUT */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "minmax(220px, 25%) minmax(0, 75%)",
            },
            gap: { xs: 2, md: 2.5 },
            alignItems: "start",
          }}
        >
          {/* FILTER SIDEBAR */}
          <Box
            sx={{
              position: { md: "sticky" },
              top: 20,
              border: "1px solid #eadfd7",
              borderRadius: "10px",
              bgcolor: "#fff",
              p: 2,
            }}
          >
            <Typography fontWeight={700} fontSize={16} color="#352a26">
              Search Filters
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Typography fontSize={13} color="#877c74">
              Property filters will go here.
            </Typography>
          </Box>

          {/* PROPERTY LIST */}
          <Stack spacing={2} sx={{ minWidth: 0 }}>
            {/* LIST HEADER */}
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              sx={{
                bgcolor: "#fff",
                border: "1px solid #eadfd7",
                borderRadius: "9px",
                px: 2,
                py: 1.5,
              }}
            >
              <Box>
                <Typography
                  fontWeight={700}
                  fontSize={15}
                  color="#352a26"
                >
                  Properties Found ({properties.length})
                </Typography>

                <Typography fontSize={11} color="#999">
                  Showing available properties
                </Typography>
              </Box>

              <Typography
                fontSize={12}
                color="#877c74"
                sx={{ cursor: "pointer" }}
              >
                Sort: Recommended
              </Typography>
            </Stack>

            {/* PROPERTY CARDS */}
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onContact={() => {
                  console.log("Contact:", property.id);
                }}
                onViewPhone={() => {
                  console.log("View phone:", property.id);
                }}
                onClick={() => {
                  console.log("Open property:", property.id);
                }}
              />
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
