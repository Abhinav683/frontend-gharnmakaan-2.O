import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Alert,
  Box,
  LinearProgress,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Typography,
} from "@mui/material";

import BasicInfoStep from "./BasicInfoStep";
import PropertyDetailsStep from "./PropertyDetailsStep";
import SuccessState from "./SuccessState";
import { theme } from "../../constants.js";
import { defaultPropertyValues, propertySchema, STEP_1_FIELDS } from "../../schema/schema.js";

export default function PostPropertyForm({ onSubmitProperty }) {
  const [step, setStep] = useState(0);
  const [submittedData, setSubmittedData] = useState(null);
  const [submitError, setSubmitError] = useState("");

  const methods = useForm({
    resolver: zodResolver(propertySchema),
    mode: "onTouched",
    defaultValues: defaultPropertyValues,
  });

  const {
    handleSubmit,
    trigger,
    reset,
    formState: { isSubmitting },
  } = methods;

  const handleNext = async () => {
    setSubmitError("");
    const valid = await trigger(STEP_1_FIELDS, { shouldFocus: true });
    if (valid) setStep(1);
  };

  const onSubmit = async (data) => {
    setSubmitError("");
    try {
      await onSubmitProperty?.(data);
      setSubmittedData(data);
    } catch (err) {
      setSubmitError(err?.message || "Failed to post property. Please try again.");
    }
  };

  const handleReset = () => {
    reset(defaultPropertyValues);
    setSubmittedData(null);
    setSubmitError("");
    setStep(0);
  };

  if (submittedData) {
    return <SuccessState summary={submittedData} onReset={handleReset} />;
  }

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 820,
        mx: "auto",
        bgcolor: theme.white,
        border: `1px solid ${theme.border}`,
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: theme.shadow,
        fontFamily: "var(--sans, system-ui, 'Segoe UI', Roboto, sans-serif)",
      }}
    >
      <LinearProgress
        variant="determinate"
        value={step === 0 ? 50 : 100}
        sx={{
          height: 4,
          bgcolor: theme.bgSecondary,
          "& .MuiLinearProgress-bar": { bgcolor: theme.accent },
        }}
      />

      <Box
        sx={{
          px: { xs: 2, sm: 3 },
          pt: 2.25,
          pb: 2,
          bgcolor: "#FAF6F0",
          borderBottom: `1px solid ${theme.border}`,
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          gap={1.5}
        >
          <Box>
            <Typography sx={{ fontSize: 18, fontWeight: 700, color: theme.textHeading }}>
              Post Your Property
            </Typography>
            <Typography sx={{ fontSize: 12.5, color: theme.text }}>
              {step === 0
                ? "Step 1 of 2 — Start with basic details"
                : "Step 2 of 2 — Add property specs, pricing & amenities"}
            </Typography>
          </Box>

          <Stepper
            activeStep={step}
            sx={{
              "& .MuiStepLabel-label": { fontSize: "12px", fontWeight: 600 },
              "& .MuiStepIcon-root.Mui-active, & .MuiStepIcon-root.Mui-completed": {
                color: theme.accent,
              },
            }}
          >
            <Step>
              <StepLabel>Basic Info</StepLabel>
            </Step>
            <Step>
              <StepLabel>Property Details</StepLabel>
            </Step>
          </Stepper>
        </Stack>
      </Box>

      <FormProvider {...methods}>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ p: { xs: 2, sm: 3 } }}>
          {submitError && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: "10px", fontSize: 12.5 }}>
              {submitError}
            </Alert>
          )}

          {step === 0 ? (
            <BasicInfoStep onNext={handleNext} />
          ) : (
            <PropertyDetailsStep onBack={() => setStep(0)} isSubmitting={isSubmitting} />
          )}
        </Box>
      </FormProvider>
    </Box>
  );
}