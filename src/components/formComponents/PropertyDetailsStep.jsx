import { useFormContext } from "react-hook-form";
import {
  Box,
  Button,
  Chip,
  Divider,
  FormControlLabel,
  Stack,
  Switch,
  Typography,
} from "@mui/material";
import {
  MdArrowBack,
  MdAspectRatio,
  MdCheckCircle,
  MdCurrencyRupee,
  MdDescription,
  MdDirectionsCar,
  MdExplore,
  MdLayers,
  MdOutlineBathtub,
  MdOutlineBed,
  MdOutlineChair,
  MdOutlineRealEstateAgent,
  MdVerified,
} from "react-icons/md";
import { FormSelectField, FormTextField } from "./FormField";
import {
  amenitiesList,
  balconyOptions,
  bathroomOptions,
  bhkOptions,
  facingOptions,
  furnishingOptions,
  labelSx,
  parkingOptions,
  possessionOptions,
  tenantOptions,
  theme,
} from"../../constants.js";

const switchSx = {
  "& .MuiSwitch-switchBase.Mui-checked": { color: theme.accent },
  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: theme.accent },
};

export default function PropertyDetailsStep({ onBack, isSubmitting }) {
  const { watch, setValue } = useFormContext();

  const intent = watch("intent");
  const selectedAmenities = watch("amenities") || [];
  const negotiable = watch("negotiable");
  const reraVerified = watch("reraVerified");

  const isResidential = ["sell", "rent"].includes(intent);
  const isRentOrPg = ["rent", "pg"].includes(intent);
  const isPlot = intent === "plots";

  const toggleAmenity = (item) => {
    const exists = selectedAmenities.includes(item);
    setValue(
      "amenities",
      exists ? selectedAmenities.filter((a) => a !== item) : [...selectedAmenities, item]
    );
  };

  return (
    <Stack spacing={2.25}>
      {/* Configuration (Residential only) */}
      {isResidential && (
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1.4fr 1fr 1fr" }, gap: 2 }}>
          <FormSelectField name="bhk" label="BHK Configuration" options={bhkOptions} icon={<MdOutlineBed size={17} />} />
          <FormSelectField name="bathrooms" label="Bathrooms" options={bathroomOptions} icon={<MdOutlineBathtub size={16} />} />
          <FormSelectField name="balconies" label="Balconies" options={balconyOptions} />
        </Box>
      )}

      {/* Area & Pricing */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: isRentOrPg ? "repeat(4, 1fr)" : "repeat(3, 1fr)",
          },
          gap: 2,
        }}
      >
        <FormTextField
          name="area"
          label={isPlot ? "Plot Area (sq.ft) *" : "Built-up Area (sq.ft) *"}
          placeholder="e.g. 1250"
          inputMode="decimal"
          icon={<MdAspectRatio size={17} />}
        />
        <FormTextField
          name="price"
          label={isRentOrPg ? "Monthly Rent (₹) *" : "Expected Price (₹) *"}
          placeholder={isRentOrPg ? "e.g. 25000" : "e.g. 7500000"}
          inputMode="decimal"
          icon={<MdCurrencyRupee size={17} color="#D71931" />}
        />
        {isRentOrPg && (
          <FormTextField
            name="securityDeposit"
            label="Security Deposit (₹)"
            placeholder="e.g. 50000"
            inputMode="decimal"
          />
        )}
        <FormTextField
          name="maintenance"
          label="Maintenance / mo (₹)"
          placeholder="e.g. 2500"
          inputMode="decimal"
        />
      </Box>

      {/* Furnishing, Possession, Facing, Parking */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
          gap: 2,
        }}
      >
        {!isPlot && (
          <FormSelectField
            name="furnishing"
            label="Furnishing"
            options={furnishingOptions}
            icon={<MdOutlineChair size={16} />}
          />
        )}
        <FormSelectField
          name="possession"
          label={isRentOrPg ? "Availability *" : "Possession *"}
          options={possessionOptions}
          icon={<MdOutlineRealEstateAgent size={16} />}
        />
        <FormSelectField name="facing" label="Facing" options={facingOptions} icon={<MdExplore size={16} />} />
        <FormSelectField name="parking" label="Parking" options={parkingOptions} icon={<MdDirectionsCar size={16} />} />
      </Box>

      {/* Floor Info & Preferred Tenant */}
      {!isPlot && (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr 1fr", sm: isRentOrPg ? "repeat(3, 1fr)" : "1fr 1fr" },
            gap: 2,
          }}
        >
          <FormTextField name="floorNo" label="Floor No." placeholder="e.g. 4" inputMode="numeric" icon={<MdLayers size={16} />} />
          <FormTextField name="totalFloors" label="Total Floors" placeholder="e.g. 12" inputMode="numeric" />
          {isRentOrPg && (
            <Box sx={{ gridColumn: { xs: "span 2", sm: "auto" } }}>
              <FormSelectField name="preferredTenant" label="Preferred Tenant" options={tenantOptions} />
            </Box>
          )}
        </Box>
      )}

      {/* Amenities */}
      <Box>
        <Typography sx={labelSx}>Amenities</Typography>
        <Stack direction="row" flexWrap="wrap" gap={0.85}>
          {amenitiesList.map((amenity) => {
            const active = selectedAmenities.includes(amenity);
            return (
              <Chip
                key={amenity}
                label={amenity}
                size="small"
                onClick={() => toggleAmenity(amenity)}
                sx={{
                  height: 30,
                  fontSize: "11.5px",
                  fontWeight: active ? 600 : 500,
                  borderRadius: "999px",
                  bgcolor: active ? theme.accentBg : theme.white,
                  color: active ? theme.accent : theme.text,
                  border: "1px solid",
                  borderColor: active ? theme.accent : theme.border,
                  "&:hover": { bgcolor: active ? theme.accentBgHover : theme.bgSecondary },
                }}
              />
            );
          })}
        </Stack>
      </Box>

      {/* Description */}
      <FormTextField
        name="description"
        label="Property Description *"
        multiline
        rows={3}
        placeholder="Highlight key features, nearby metro/schools, sunlight, society rules..."
        icon={<MdDescription size={17} />}
      />

      {/* Quick Switches */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 0.5, sm: 3 }}
        sx={{
          px: 2,
          py: 1,
          borderRadius: "12px",
          bgcolor: theme.bgSecondary,
          border: `1px solid ${theme.border}`,
        }}
      >
        <FormControlLabel
          control={<Switch checked={negotiable} onChange={(e) => setValue("negotiable", e.target.checked)} size="small" sx={switchSx} />}
          label={<Typography sx={{ fontSize: 12.5, fontWeight: 500, color: theme.textHeading }}>Price is negotiable</Typography>}
        />
        <FormControlLabel
          control={<Switch checked={reraVerified} onChange={(e) => setValue("reraVerified", e.target.checked)} size="small" sx={switchSx} />}
          label={
            <Stack direction="row" alignItems="center" spacing={0.5}>
              <MdVerified size={15} color="#D71931" />
              <Typography sx={{ fontSize: 12.5, fontWeight: 500, color: theme.textHeading }}>
                RERA registered property
              </Typography>
            </Stack>
          }
        />
      </Stack>

      <Divider sx={{ borderColor: theme.border }} />

      {/* Footer */}
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Button
          type="button"
          onClick={onBack}
          startIcon={<MdArrowBack size={18} />}
          sx={{
            color: theme.text,
            fontSize: "13px",
            fontWeight: 600,
            textTransform: "none",
            px: 2,
            borderRadius: "10px",
            "&:hover": { bgcolor: theme.bgSecondary, color: theme.textHeading },
          }}
        >
          Back
        </Button>

        <Button
          type="submit"
          disabled={isSubmitting}
          variant="contained"
          startIcon={<MdCheckCircle size={18} />}
          sx={{
            bgcolor: theme.accent,
            color: theme.white,
            fontSize: "13px",
            fontWeight: 650,
            textTransform: "none",
            px: 3.5,
            py: 1.1,
            borderRadius: "10px",
            boxShadow: "0 4px 12px rgba(215, 25, 49, 0.28)",
            "&:hover": {
              bgcolor: theme.accentHover,
              boxShadow: "0 6px 16px rgba(215, 25, 49, 0.35)",
            },
          }}
        >
          {isSubmitting ? "Submitting..." : "Post Property"}
        </Button>
      </Stack>
    </Stack>
  );
}