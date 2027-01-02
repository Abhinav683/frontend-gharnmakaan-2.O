import { useState, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";

import {
  Box,
  Button,
  TextField,
  MenuItem,
  InputAdornment,
  Typography,
  Collapse,
  Stack,
  Chip,
  IconButton,
  Tooltip,
  Switch,
  FormControlLabel,
} from "@mui/material";

import {
  MdHome,
  MdKey,
  MdBusiness,
  MdStar,
  MdLocationOn,
  MdSearch,
  MdApartment,
  MdCurrencyRupee,
  MdTune,
  MdKeyboardArrowDown,
  MdOutlineBed,
  MdOutlineChair,
  MdOutlineRealEstateAgent,
  MdAspectRatio,
  MdMyLocation,
  MdVerified,
  MdLandscape,
  MdSingleBed,
  MdDirectionsCar,
  MdExplore,
  MdPersonOutline,
  MdClose,
} from "react-icons/md";

const theme = {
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

const categories = [
  { label: "Buy", value: "buy", icon: <MdHome size={16} /> },
  { label: "Rent", value: "rent", icon: <MdKey size={16} /> },
  { label: "PG / Co-living", value: "pg", icon: <MdSingleBed size={16} /> },
  { label: "Commercial", value: "commercial", icon: <MdBusiness size={16} /> },
  { label: "Plots / Land", value: "plots", icon: <MdLandscape size={16} /> },
  { label: "New Projects", value: "new-projects", icon: <MdStar size={16} /> },
];

const propertyTypesByCategory = {
  buy: ["Apartment / Flat", "Independent House", "Villa", "Builder Floor", "Penthouse", "Studio"],
  rent: ["Apartment / Flat", "Independent House", "Villa", "Builder Floor", "Studio"],
  pg: ["Private Room", "Double Sharing", "Triple Sharing", "Co-living Suite"],
  commercial: ["Office Space", "Retail Shop", "Showroom", "Warehouse / Godown", "Co-working Space"],
  plots: ["Residential Plot", "Commercial Land", "Agricultural Land", "Farmhouse Land"],
  "new-projects": ["Residential Project", "Township", "Plotted Development", "Commercial Project"],
};

const budgetsByCategory = {
  buy: [
    "Under ₹25 Lac",
    "₹25 Lac - ₹50 Lac",
    "₹50 Lac - ₹75 Lac",
    "₹75 Lac - ₹1 Cr",
    "₹1 Cr - ₹2 Cr",
    "₹2 Cr - ₹5 Cr",
    "Above ₹5 Cr",
  ],
  "new-projects": [
    "Under ₹30 Lac",
    "₹30 Lac - ₹60 Lac",
    "₹60 Lac - ₹1 Cr",
    "₹1 Cr - ₹2.5 Cr",
    "Above ₹2.5 Cr",
  ],
  plots: [
    "Under ₹20 Lac",
    "₹20 Lac - ₹50 Lac",
    "₹50 Lac - ₹1 Cr",
    "₹1 Cr - ₹3 Cr",
    "Above ₹3 Cr",
  ],
  rent: [
    "Under ₹10,000 /mo",
    "₹10k - ₹20k /mo",
    "₹20k - ₹35k /mo",
    "₹35k - ₹50k /mo",
    "₹50k - ₹1 Lac /mo",
    "Above ₹1 Lac /mo",
  ],
  pg: [
    "Under ₹6,000 /mo",
    "₹6k - ₹10k /mo",
    "₹10k - ₹15k /mo",
    "₹15k - ₹25k /mo",
    "Above ₹25k /mo",
  ],
  commercial: [
    "Under ₹25 Lac / ₹25k",
    "₹25 Lac - ₹1 Cr",
    "₹1 Cr - ₹5 Cr",
    "Above ₹5 Cr",
  ],
};

const bhkOptions = ["1 RK", "1 BHK", "2 BHK", "3 BHK", "4 BHK", "4+ BHK"];
const furnishingOptions = ["Fully Furnished", "Semi-Furnished", "Unfurnished"];
const possessionOptions = ["Ready to Move", "Within 3 Months", "Within 6 Months", "Under Construction", "New Launch"];
const postedByOptions = ["Owner Only", "Verified Agent", "Builder / Developer"];
const tenantOptions = ["Family", "Bachelors (Male)", "Bachelors (Female)", "Anyone"];
const facingOptions = ["East", "North", "North-East", "West", "South"];
const parkingOptions = ["Bike Parking", "1 Car Parking", "2+ Car Parking"];
const areaOptions = [
  "Under 500 sq.ft",
  "500 - 1000 sq.ft",
  "1000 - 1500 sq.ft",
  "1500 - 2000 sq.ft",
  "2000 - 3000 sq.ft",
  "Above 3000 sq.ft",
];

const pillSx = (active) => ({
  height: 30,
  px: 0.5,
  borderRadius: "999px",
  fontSize: "11.5px",
  fontWeight: active ? 600 : 500,
  cursor: "pointer",
  transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
  bgcolor: active ? theme.accentBg : theme.white,
  color: active ? theme.accent : theme.text,
  border: "1px solid",
  borderColor: active ? theme.accent : theme.border,
  boxShadow: active ? `0 2px 6px ${theme.accentGlow}` : "0 1px 2px rgba(41, 37, 36, 0.04)",
  "&:hover": {
    bgcolor: active ? theme.accentBgHover : theme.bgSecondary,
    borderColor: active ? theme.accentHover : theme.accentBorder,
    transform: "translateY(-1px)",
  },
});

const getFilterFieldSx = (hasValue) => ({
  width: "100%",
  minWidth: 0,
  "& .MuiOutlinedInput-root": {
    height: 38,
    borderRadius: "10px",
    bgcolor: hasValue ? theme.accentBg : "#FAF6F0",
    fontSize: "12px",
    transition: "all 0.2s ease",
    "& fieldset": {
      borderColor: hasValue ? theme.accentBorder : theme.border,
      transition: "border-color 0.2s ease",
    },
    "&:hover": {
      bgcolor: theme.white,
    },
    "&:hover fieldset": {
      borderColor: theme.accent,
    },
    "&.Mui-focused": {
      bgcolor: theme.white,
      boxShadow: `0 0 0 3px ${theme.accentGlow}`,
    },
    "&.Mui-focused fieldset": {
      borderColor: theme.accent,
      borderWidth: "1px",
    },
  },
  "& .MuiSelect-select": {
    display: "flex",
    alignItems: "center",
    py: "6px",
    fontSize: "12px",
  },
  "& .MuiSelect-icon": {
    color: hasValue ? theme.accent : theme.text,
  },
});

export default function SearchBar({ onSearch }) {
  const [activeCategory, setActiveCategory] = useState("buy");
  const [showFilters, setShowFilters] = useState(false);

  const { register, control, handleSubmit, reset, watch, setValue } = useForm({
    defaultValues: {
      location: "",
      propertyType: "",
      budget: "",
      bhk: "",
      furnishing: "",
      possession: "",
      postedBy: "",
      tenantType: "",
      area: "",
      facing: "",
      parking: "",
      verifiedOnly: false,
      zeroBrokerage: false,
    },
  });

  const verifiedOnly = watch("verifiedOnly");
  const zeroBrokerage = watch("zeroBrokerage");

  const currentPropertyTypes = useMemo(
    () => propertyTypesByCategory[activeCategory] || propertyTypesByCategory.buy,
    [activeCategory]
  );

  const currentBudgets = useMemo(
    () => budgetsByCategory[activeCategory] || budgetsByCategory.buy,
    [activeCategory]
  );

  const selectedCategoryObj = useMemo(
    () => categories.find((c) => c.value === activeCategory) || categories[0],
    [activeCategory]
  );

  const isResidential = ["buy", "rent", "new-projects"].includes(activeCategory);
  const isRentOrPg = ["rent", "pg"].includes(activeCategory);

  const handleCategoryChange = (value) => {
    setActiveCategory(value);
    setValue("propertyType", "");
    setValue("budget", "");
    setValue("bhk", "");
  };

  const handleNearMe = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(() => {
      setValue("location", "Near Me");
    });
  };

  const renderSelect = (name, placeholder, options, icon) => (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const hasValue = Boolean(field.value);
        return (
          <TextField
            select
            fullWidth
            value={field.value || ""}
            onChange={field.onChange}
            onBlur={field.onBlur}
            inputRef={field.ref}
            sx={getFilterFieldSx(hasValue)}
            slotProps={{
              select: {
                displayEmpty: true,
                IconComponent: MdKeyboardArrowDown,
                renderValue: (selected) =>
                  selected ? (
                    <Box
                      component="span"
                      sx={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        fontSize: 12,
                        fontWeight: 600,
                        color: theme.textHeading,
                      }}
                    >
                      {selected}
                    </Box>
                  ) : (
                    <Typography
                      component="span"
                      sx={{
                        fontSize: 12,
                        color: theme.text,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {placeholder}
                    </Typography>
                  ),
              },
              input: {
                startAdornment: icon ? (
                  <InputAdornment
                    position="start"
                    sx={{ color: hasValue ? theme.accent : theme.text, mr: 0.5 }}
                  >
                    {icon}
                  </InputAdornment>
                ) : undefined,
              },
            }}
          >
            <MenuItem value="" sx={{ fontSize: 12, color: theme.text }}>
              {placeholder}
            </MenuItem>
            {options.map((option) => (
              <MenuItem
                key={option}
                value={option}
                sx={{
                  fontSize: 12,
                  borderRadius: "6px",
                  mx: 0.5,
                  color: theme.textHeading,
                  "&:hover": {
                    bgcolor: theme.bgSecondary,
                  },
                  "&.Mui-selected": {
                    bgcolor: theme.accentBg,
                    color: theme.accent,
                    fontWeight: 600,
                  },
                  "&.Mui-selected:hover": {
                    bgcolor: theme.accentBgHover,
                  },
                }}
              >
                {option}
              </MenuItem>
            ))}
          </TextField>
        );
      }}
    />
  );

  const onSubmit = (data) => {
    onSearch?.({
      category: activeCategory,
      ...data,
    });
  };

  const clearAll = () => {
    reset({
      location: "",
      propertyType: "",
      budget: "",
      bhk: "",
      furnishing: "",
      possession: "",
      postedBy: "",
      tenantType: "",
      area: "",
      facing: "",
      parking: "",
      verifiedOnly: false,
      zeroBrokerage: false,
    });
  };

  const activeFilterCount = [
    watch("propertyType"),
    watch("budget"),
    watch("bhk"),
    watch("furnishing"),
    watch("possession"),
    watch("postedBy"),
    watch("tenantType"),
    watch("area"),
    watch("facing"),
    watch("parking"),
    verifiedOnly ? "verified" : "",
    zeroBrokerage ? "zeroBrokerage" : "",
  ].filter(Boolean).length;

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 1080,
        minWidth: 0,
        boxSizing: "border-box",
        bgcolor: "rgba(255, 255, 255, 0.96)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: `1px solid ${theme.border}`,
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: theme.shadow,
        fontFamily: "var(--sans, system-ui, 'Segoe UI', Roboto, sans-serif)",
      }}
    >
      <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ p: { xs: 1.5, sm: 2 } }}>
        {/* Main Unified Search Bar */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "stretch", md: "center" },
            p: { xs: 0, md: 0.6 },
            border: `1px solid ${theme.border}`,
            borderRadius: { xs: "14px", md: "16px" },
            bgcolor: theme.white,
            boxShadow: "0 4px 14px rgba(41, 37, 36, 0.04)",
            transition: "border-color 0.2s ease, box-shadow 0.2s ease",
            "&:focus-within": {
              borderColor: theme.accent,
              boxShadow: `0 0 0 4px ${theme.accentGlow}, 0 6px 20px rgba(41, 37, 36, 0.06)`,
            },
          }}
        >
          {/* Category Dropdown on the Left */}
          <TextField
            select
            variant="standard"
            value={activeCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}
            sx={{
              width: { xs: "100%", md: 168 },
              flexShrink: 0,
              px: 1.5,
              py: { xs: 0.75, md: 0 },
              borderRight: { xs: "none", md: `1px solid ${theme.border}` },
              borderBottom: { xs: `1px solid ${theme.border}`, md: "none" },
              "& .MuiInput-underline:before, & .MuiInput-underline:after": {
                display: "none",
              },
              "& .MuiSelect-select": {
                display: "flex",
                alignItems: "center",
                fontWeight: 650,
                fontSize: "12.5px",
                color: theme.textHeading,
                py: 1.1,
              },
              "& .MuiSelect-icon": {
                color: theme.text,
              },
            }}
            slotProps={{
              select: {
                IconComponent: MdKeyboardArrowDown,
                renderValue: () => (
                  <Stack direction="row" alignItems="center" spacing={0.85}>
                    <Box
                      sx={{
                        display: "flex",
                        p: 0.5,
                        borderRadius: "8px",
                        bgcolor: theme.accentBg,
                        color: theme.accent,
                      }}
                    >
                      {selectedCategoryObj.icon}
                    </Box>
                    <Box component="span" sx={{ color: theme.textHeading }}>
                      {selectedCategoryObj.label}
                    </Box>
                  </Stack>
                ),
              },
            }}
          >
            {categories.map((cat) => (
              <MenuItem
                key={cat.value}
                value={cat.value}
                sx={{
                  fontSize: 12.5,
                  borderRadius: "6px",
                  mx: 0.5,
                  color: theme.textHeading,
                  "&:hover": { bgcolor: theme.bgSecondary },
                  "&.Mui-selected": { bgcolor: theme.accentBg, color: theme.accent, fontWeight: 600 },
                }}
              >
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Box sx={{ display: "flex", color: theme.accent }}>{cat.icon}</Box>
                  <Box component="span">{cat.label}</Box>
                </Stack>
              </MenuItem>
            ))}
          </TextField>

          {/* Single Location Input */}
          <TextField
            fullWidth
            placeholder="Search city, locality, landmark or project..."
            {...register("location")}
            sx={{
              flex: 1,
              minWidth: 0,
              "& .MuiOutlinedInput-root": {
                height: 44,
                fontSize: "13px",
                color: theme.textHeading,
                "& fieldset": { border: "none" },
                "& input::placeholder": {
                  color: theme.text,
                  opacity: 0.85,
                },
              },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <MdLocationOn size={19} color="#D71931" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <Tooltip title="Use current location">
                      <IconButton
                        type="button"
                        size="small"
                        onClick={handleNearMe}
                        sx={{
                          color: theme.accent,
                          bgcolor: theme.accentBg,
                          p: 0.75,
                          "&:hover": {
                            bgcolor: theme.accentBgHover,
                          },
                        }}
                      >
                        <MdMyLocation size={15} />
                      </IconButton>
                    </Tooltip>
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Primary Search Button */}
          <Button
            type="submit"
            variant="contained"
            startIcon={<MdSearch size={19} />}
            sx={{
              flexShrink: 0,
              height: 44,
              px: 3.25,
              m: { xs: 0.75, md: 0 },
              borderRadius: "11px",
              bgcolor: theme.accent,
              color: theme.white,
              fontSize: "13px",
              fontWeight: 650,
              letterSpacing: "0.01em",
              textTransform: "none",
              boxShadow: "0 4px 12px rgba(215, 25, 49, 0.28)",
              transition: "all 0.2s ease",
              "&:hover": {
                bgcolor: theme.accentHover,
                boxShadow: "0 6px 18px rgba(215, 25, 49, 0.35)",
                transform: "translateY(-1px)",
              },
              "&:active": {
                transform: "translateY(0)",
              },
            }}
          >
            Search
          </Button>
        </Box>

        {/* Primary Filters Row Below Search Bar */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: isResidential ? "repeat(3, 1fr)" : "repeat(2, 1fr)",
              md: isResidential
                ? "repeat(3, minmax(0, 1fr)) auto"
                : "repeat(2, minmax(0, 1fr)) auto",
            },
            gap: 1.1,
            alignItems: "center",
            mt: 1.5,
          }}
        >
          {renderSelect(
            "propertyType",
            "Property Type",
            currentPropertyTypes,
            <MdApartment size={15} />
          )}

          {renderSelect(
            "budget",
            "Budget",
            currentBudgets,
            <MdCurrencyRupee size={15} />
          )}

          {isResidential &&
            renderSelect(
              "bhk",
              "BHK / Bedrooms",
              bhkOptions,
              <MdOutlineBed size={15} />
            )}

          <Stack
            direction="row"
            alignItems="center"
            justifyContent={{ xs: "space-between", md: "flex-end" }}
            spacing={0.75}
            sx={{ flexShrink: 0 }}
          >
            <Button
              type="button"
              onClick={() => setShowFilters((prev) => !prev)}
              startIcon={<MdTune size={15} />}
              endIcon={
                <MdKeyboardArrowDown
                  size={16}
                  style={{
                    transform: showFilters ? "rotate(180deg)" : "none",
                    transition: "transform 0.2s ease",
                  }}
                />
              }
              sx={{
                height: 38,
                color: showFilters ? theme.white : theme.accent,
                bgcolor: showFilters ? theme.accent : theme.accentBg,
                fontSize: "12px",
                fontWeight: 650,
                textTransform: "none",
                px: 1.5,
                borderRadius: "10px",
                whiteSpace: "nowrap",
                transition: "all 0.2s ease",
                "&:hover": {
                  bgcolor: showFilters ? theme.accentHover : theme.accentBgHover,
                },
              }}
            >
              {showFilters ? "Less" : "Filters"}
              {activeFilterCount > 0 && (
                <Box
                  component="span"
                  sx={{
                    ml: 0.75,
                    px: 0.7,
                    py: 0.1,
                    borderRadius: "999px",
                    fontSize: "10.5px",
                    fontWeight: 700,
                    bgcolor: showFilters ? "rgba(255,255,255,0.22)" : theme.accent,
                    color: theme.white,
                  }}
                >
                  {activeFilterCount}
                </Box>
              )}
            </Button>

            {activeFilterCount > 0 && (
              <Tooltip title="Clear all filters">
                <IconButton
                  type="button"
                  size="small"
                  onClick={clearAll}
                  sx={{
                    width: 34,
                    height: 34,
                    color: theme.text,
                    border: `1px solid ${theme.border}`,
                    bgcolor: theme.white,
                    "&:hover": {
                      color: theme.accent,
                      borderColor: theme.accentBorder,
                      bgcolor: theme.accentBg,
                    },
                  }}
                >
                  <MdClose size={15} />
                </IconButton>
              </Tooltip>
            )}
          </Stack>
        </Box>

        {/* Compact Quick Toggles */}
        <Stack direction="row" flexWrap="wrap" alignItems="center" gap={0.85} sx={{ mt: 1.25 }}>
          <Chip
            icon={<MdVerified size={14} color={verifiedOnly ? "#D71931" : "#756B63"} />}
            label="Verified"
            onClick={() => setValue("verifiedOnly", !verifiedOnly)}
            sx={pillSx(verifiedOnly)}
          />
          <Chip
            label="Zero Brokerage"
            onClick={() => setValue("zeroBrokerage", !zeroBrokerage)}
            sx={pillSx(zeroBrokerage)}
          />
        </Stack>

        {/* Expandable Advanced Filters */}
        <Collapse in={showFilters} unmountOnExit>
          <Box
            sx={{
              mt: 1.75,
              p: { xs: 1.5, sm: 2 },
              borderRadius: "14px",
              bgcolor: theme.bgSecondary,
              border: `1px solid ${theme.border}`,
            }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(4, 1fr)",
                },
                gap: 1.5,
              }}
            >
              <Box>
                <Typography
                  sx={{
                    color: theme.textHeading,
                    fontWeight: 600,
                    fontSize: "11px",
                    letterSpacing: "0.02em",
                    textTransform: "uppercase",
                    mb: 0.6,
                  }}
                >
                  {isRentOrPg ? "Availability" : "Possession Status"}
                </Typography>
                {renderSelect(
                  "possession",
                  "Any Status",
                  possessionOptions,
                  <MdOutlineRealEstateAgent size={15} />
                )}
              </Box>

              <Box>
                <Typography
                  sx={{
                    color: theme.textHeading,
                    fontWeight: 600,
                    fontSize: "11px",
                    letterSpacing: "0.02em",
                    textTransform: "uppercase",
                    mb: 0.6,
                  }}
                >
                  Posted By
                </Typography>
                {renderSelect(
                  "postedBy",
                  "Anyone",
                  postedByOptions,
                  <MdPersonOutline size={15} />
                )}
              </Box>

              {activeCategory !== "plots" && (
                <Box>
                  <Typography
                    sx={{
                      color: theme.textHeading,
                      fontWeight: 600,
                      fontSize: "11px",
                      letterSpacing: "0.02em",
                      textTransform: "uppercase",
                      mb: 0.6,
                    }}
                  >
                    Furnishing
                  </Typography>
                  {renderSelect(
                    "furnishing",
                    "Any Furnishing",
                    furnishingOptions,
                    <MdOutlineChair size={15} />
                  )}
                </Box>
              )}

              {isRentOrPg && (
                <Box>
                  <Typography
                    sx={{
                      color: theme.textHeading,
                      fontWeight: 600,
                      fontSize: "11px",
                      letterSpacing: "0.02em",
                      textTransform: "uppercase",
                      mb: 0.6,
                    }}
                  >
                    Preferred Tenants
                  </Typography>
                  {renderSelect(
                    "tenantType",
                    "Any Tenant",
                    tenantOptions,
                    <MdOutlineBed size={15} />
                  )}
                </Box>
              )}

              <Box>
                <Typography
                  sx={{
                    color: theme.textHeading,
                    fontWeight: 600,
                    fontSize: "11px",
                    letterSpacing: "0.02em",
                    textTransform: "uppercase",
                    mb: 0.6,
                  }}
                >
                  Built-up Area
                </Typography>
                {renderSelect(
                  "area",
                  "Any Area",
                  areaOptions,
                  <MdAspectRatio size={15} />
                )}
              </Box>

              <Box>
                <Typography
                  sx={{
                    color: theme.textHeading,
                    fontWeight: 600,
                    fontSize: "11px",
                    letterSpacing: "0.02em",
                    textTransform: "uppercase",
                    mb: 0.6,
                  }}
                >
                  Facing
                </Typography>
                {renderSelect(
                  "facing",
                  "Any Facing",
                  facingOptions,
                  <MdExplore size={15} />
                )}
              </Box>

              <Box>
                <Typography
                  sx={{
                    color: theme.textHeading,
                    fontWeight: 600,
                    fontSize: "11px",
                    letterSpacing: "0.02em",
                    textTransform: "uppercase",
                    mb: 0.6,
                  }}
                >
                  Parking
                </Typography>
                {renderSelect(
                  "parking",
                  "Any Parking",
                  parkingOptions,
                  <MdDirectionsCar size={15} />
                )}
              </Box>
            </Box>

            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              flexWrap="wrap"
              gap={1}
              sx={{ mt: 1.75, pt: 1.25, borderTop: `1px solid ${theme.border}` }}
            >
              <FormControlLabel
                control={
                  <Switch
                    checked={verifiedOnly}
                    onChange={(e) => setValue("verifiedOnly", e.target.checked)}
                    size="small"
                    sx={{
                      "& .MuiSwitch-switchBase.Mui-checked": { color: theme.accent },
                      "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                        bgcolor: theme.accent,
                      },
                    }}
                  />
                }
                label={
                  <Typography sx={{ fontSize: "12px", fontWeight: 500, color: theme.textHeading }}>
                    Show only RERA / Verified properties
                  </Typography>
                }
              />

              {activeFilterCount > 0 && (
                <Button
                  type="button"
                  onClick={clearAll}
                  size="small"
                  sx={{
                    color: theme.text,
                    fontSize: "12px",
                    fontWeight: 500,
                    textTransform: "none",
                    "&:hover": { color: theme.accent, bgcolor: "transparent" },
                  }}
                >
                  Reset all filters
                </Button>
              )}
            </Stack>
          </Box>
        </Collapse>
      </Box>
    </Box>
  );
}