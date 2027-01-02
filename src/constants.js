export const theme = {
  text: "var(--text, #756B63)",
  textHeading: "var(--text-h, #292524)",
  bg: "var(--bg, #FFFFFF)",
  bgSecondary: "var(--bg-secondary, #F7F0E6)",
  border: "var(--border, #E9DFD2)",
  accent: "var(--accent, #D71931)",
  accentHover: "var(--accent-hover, #B91529)",
  accentBg: "rgba(215, 25, 49, 0.08)",
  accentBgHover: "rgba(215, 25, 49, 0.14)",
  accentBorder: "var(--accent-border, rgba(215, 25, 49, 0.35))",
  accentGlow: "rgba(215, 25, 49, 0.12)",
  white: "var(--white, #FFFFFF)",
  shadow:
    "rgba(41, 37, 36, 0.10) 0 18px 40px -12px, rgba(41, 37, 36, 0.05) 0 4px 10px -2px",
};

export const fieldSx = {
  width: "100%",
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    bgcolor: "#FAF6F0",
    fontSize: "13px",
    color: theme.textHeading,
    transition: "all 0.2s ease",
    "& fieldset": { borderColor: theme.border },
    "&:hover": { bgcolor: theme.white },
    "&:hover fieldset": { borderColor: theme.accent },
    "&.Mui-focused": {
      bgcolor: theme.white,
      boxShadow: `0 0 0 3px ${theme.accentGlow}`,
    },
    "&.Mui-focused fieldset": {
      borderColor: theme.accent,
      borderWidth: "1px",
    },
  },
  "& .MuiInputBase-input": {
    py: "10px",
    fontSize: "13px",
  },
  "& .MuiFormHelperText-root": {
    mx: 0.5,
    fontSize: "11px",
  },
};

export const labelSx = {
  fontSize: "11.5px",
  fontWeight: 600,
  color: theme.textHeading,
  letterSpacing: "0.02em",
  textTransform: "uppercase",
  mb: 0.6,
};

export const listingIntents = [
  { label: "Sell", value: "sell" },
  { label: "Rent", value: "rent" },
  { label: "PG / Co-living", value: "pg" },
  { label: "Commercial", value: "commercial" },
  { label: "Plot / Land", value: "plots" },
];

export const propertyTypesByIntent = {
  sell: ["Apartment / Flat", "Independent House", "Villa", "Builder Floor", "Penthouse", "Studio"],
  rent: ["Apartment / Flat", "Independent House", "Villa", "Builder Floor", "Studio"],
  pg: ["Private Room", "Double Sharing", "Triple Sharing", "Co-living Suite"],
  commercial: ["Office Space", "Retail Shop", "Showroom", "Warehouse / Godown", "Co-working Space"],
  plots: ["Residential Plot", "Commercial Land", "Agricultural Land", "Farmhouse Land"],
};

export const bhkOptions = ["1 RK", "1 BHK", "2 BHK", "3 BHK", "4 BHK", "4+ BHK"];
export const bathroomOptions = ["1", "2", "3", "4+"];
export const balconyOptions = ["0", "1", "2", "3+"];
export const furnishingOptions = ["Fully Furnished", "Semi-Furnished", "Unfurnished"];
export const possessionOptions = ["Ready to Move", "Within 3 Months", "Within 6 Months", "Under Construction", "New Launch"];
export const facingOptions = ["East", "North", "North-East", "West", "South", "North-West", "South-East"];
export const parkingOptions = ["None", "Bike Parking", "1 Car Parking", "2+ Car Parking"];
export const postedByOptions = ["Owner", "Agent / Broker", "Builder"];
export const tenantOptions = ["Family", "Bachelors (Male)", "Bachelors (Female)", "Anyone"];
export const amenitiesList = [
  "Lift",
  "Power Backup",
  "24x7 Security",
  "CCTV",
  "Gym",
  "Swimming Pool",
  "Park / Garden",
  "Club House",
  "Wi-Fi",
  "AC",
  "Gas Pipeline",
  "Water Storage",
  "Visitor Parking",
  "Intercom",
];