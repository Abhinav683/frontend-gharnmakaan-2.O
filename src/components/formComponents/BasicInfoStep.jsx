import { useMemo } from "react";
import { Controller, useFormContext } from "react-hook-form";
import {
  Box,
  Button,
  Chip,
  FormHelperText,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import {
  MdApartment,
  MdArrowForward,
  MdBusiness,
  MdHome,
  MdKey,
  MdLandscape,
  MdLocationOn,
  MdPersonOutline,
  MdPhone,
  MdSingleBed,
} from "react-icons/md";
import { FormSelectField, FormTextField } from "./FormField";
import { labelSx, listingIntents, postedByOptions, propertyTypesByIntent, theme } from "../../constants.js";

const intentIcons = {
  sell: <MdHome size={16} />,
  rent: <MdKey size={16} />,
  pg: <MdSingleBed size={16} />,
  commercial: <MdBusiness size={16} />,
  plots: <MdLandscape size={16} />,
};

export default function BasicInfoStep({ onNext }) {
  const {
    control,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const intent = watch("intent");

  const currentPropertyTypes = useMemo(
    () => propertyTypesByIntent[intent] || propertyTypesByIntent.sell,
    [intent]
  );

  return (
    <Stack spacing={2.5}>
      {/* Listing Intent */}
      <Box>
        <Typography sx={labelSx}>I want to *</Typography>
        <Controller
          name="intent"
          control={control}
          render={({ field }) => (
            <Stack direction="row" flexWrap="wrap" gap={1}>
              {listingIntents.map((item) => {
                const active = field.value === item.value;
                return (
                  <Chip
                    key={item.value}
                    icon={intentIcons[item.value]}
                    label={item.label}
                    onClick={() => {
                      field.onChange(item.value);
                      setValue("propertyType", "", { shouldValidate: false });
                    }}
                    sx={{
                      height: 36,
                      px: 0.75,
                      borderRadius: "10px",
                      fontSize: "12.5px",
                      fontWeight: active ? 650 : 500,
                      bgcolor: active ? theme.accent : "#FAF6F0",
                      color: active ? theme.white : theme.textHeading,
                      border: "1px solid",
                      borderColor: active ? theme.accent : theme.border,
                      "& .MuiChip-icon": {
                        color: active ? theme.white : theme.accent,
                      },
                      "&:hover": {
                        bgcolor: active ? theme.accentHover : theme.bgSecondary,
                      },
                    }}
                  />
                );
              })}
            </Stack>
          )}
        />
        {errors.intent && <FormHelperText error>{errors.intent.message}</FormHelperText>}
      </Box>

      {/* Property Type & Posted By */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
        <FormSelectField
          name="propertyType"
          label="Property Type *"
          placeholder="Select property type"
          options={currentPropertyTypes}
          icon={<MdApartment size={17} color="#D71931" />}
        />

        <Box>
          <Typography sx={labelSx}>You are a *</Typography>
          <Controller
            name="postedBy"
            control={control}
            render={({ field }) => (
              <ToggleButtonGroup
                exclusive
                fullWidth
                value={field.value}
                onChange={(_, val) => val && field.onChange(val)}
                sx={{
                  height: 41,
                  "& .MuiToggleButton-root": {
                    textTransform: "none",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: theme.text,
                    borderColor: theme.border,
                    borderRadius: "10px",
                    "&.Mui-selected": {
                      bgcolor: theme.accentBg,
                      color: theme.accent,
                      borderColor: theme.accentBorder,
                      "&:hover": { bgcolor: theme.accentBgHover },
                    },
                  },
                }}
              >
                {postedByOptions.map((opt) => (
                  <ToggleButton key={opt} value={opt}>
                    {opt}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            )}
          />
        </Box>
      </Box>

      {/* City & Locality */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1.35fr" }, gap: 2 }}>
        <FormTextField
          name="city"
          label="City *"
          placeholder="e.g. Noida, Mumbai, Bengaluru"
          icon={<MdLocationOn size={17} color="#D71931" />}
        />
        <FormTextField
          name="locality"
          label="Locality / Society / Project *"
          placeholder="e.g. Sector 62, Indiranagar..."
        />
      </Box>

      {/* Contact Info */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
        <FormTextField
          name="ownerName"
          label="Your Name *"
          placeholder="Full name"
          icon={<MdPersonOutline size={17} />}
        />
        <FormTextField
          name="phone"
          label="Mobile Number *"
          placeholder="10-digit mobile number"
          inputMode="numeric"
          icon={<MdPhone size={16} />}
          prefixText="+91"
        />
      </Box>

      {/* Footer */}
      <Stack direction="row" justifyContent="flex-end" pt={1}>
        <Button
          type="button"
          onClick={onNext}
          variant="contained"
          endIcon={<MdArrowForward size={18} />}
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
          Continue to Details
        </Button>
      </Stack>
    </Stack>
  );
}