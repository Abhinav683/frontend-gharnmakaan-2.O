import { Controller, useFormContext } from "react-hook-form";
import { Box, Typography, TextField, MenuItem, InputAdornment } from "@mui/material";
import { fieldSx, labelSx, theme } from "../../constants.js";

export function FormTextField({
  name,
  label,
  placeholder,
  icon,
  prefixText,
  multiline = false,
  rows,
  inputMode,
}) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const error = errors[name];

  return (
    <Box>
      <Typography sx={labelSx}>{label}</Typography>
      <TextField
        fullWidth
        multiline={multiline}
        rows={rows}
        placeholder={placeholder}
        {...register(name)}
        error={Boolean(error)}
        helperText={error?.message}
        sx={fieldSx}
        slotProps={{
          htmlInput: inputMode ? { inputMode } : undefined,
          input:
            icon || prefixText
              ? {
                  startAdornment: (
                    <InputAdornment
                      position="start"
                      sx={{
                        color: theme.text,
                        ...(multiline && { alignSelf: "flex-start", mt: 1.25 }),
                      }}
                    >
                      {icon}
                      {prefixText && (
                        <Typography sx={{ fontSize: 12.5, ml: 0.5, fontWeight: 600 }}>
                          {prefixText}
                        </Typography>
                      )}
                    </InputAdornment>
                  ),
                }
              : undefined,
        }}
      />
    </Box>
  );
}

export function FormSelectField({ name, label, options, placeholder, icon }) {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  const error = errors[name];

  return (
    <Box>
      <Typography sx={labelSx}>{label}</Typography>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <TextField
            select
            fullWidth
            value={field.value ?? ""}
            onChange={field.onChange}
            onBlur={field.onBlur}
            inputRef={field.ref}
            error={Boolean(error)}
            helperText={error?.message}
            sx={fieldSx}
            slotProps={{
              select: {
                displayEmpty: true,
                renderValue: (val) =>
                  val || <span style={{ color: "#756B63" }}>{placeholder || "Select"}</span>,
              },
              input: icon
                ? {
                    startAdornment: (
                      <InputAdornment position="start" sx={{ color: theme.text }}>
                        {icon}
                      </InputAdornment>
                    ),
                  }
                : undefined,
            }}
          >
            {placeholder && (
              <MenuItem value="" sx={{ fontSize: 12.5, color: theme.text }}>
                {placeholder}
              </MenuItem>
            )}
            {options.map((opt) => (
              <MenuItem key={opt} value={opt} sx={{ fontSize: 12.5 }}>
                {opt}
              </MenuItem>
            ))}
          </TextField>
        )}
      />
    </Box>
  );
}