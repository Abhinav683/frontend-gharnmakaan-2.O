import { Box, Button, Typography } from "@mui/material";
import { MdCheckCircle } from "react-icons/md";
import { theme } from "../../constants.js";

export default function SuccessState({ summary, onReset }) {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 680,
        mx: "auto",
        p: { xs: 3, sm: 4 },
        textAlign: "center",
        bgcolor: theme.white,
        border: `1px solid ${theme.border}`,
        borderRadius: "20px",
        boxShadow: theme.shadow,
      }}
    >
      <Box
        sx={{
          width: 56,
          height: 56,
          mx: "auto",
          mb: 2,
          borderRadius: "50%",
          bgcolor: theme.accentBg,
          color: theme.accent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <MdCheckCircle size={32} />
      </Box>
      <Typography sx={{ fontSize: 20, fontWeight: 700, color: theme.textHeading, mb: 0.75 }}>
        Property Listed Successfully!
      </Typography>
      <Typography sx={{ fontSize: 13, color: theme.text, mb: 3 }}>
        {summary
          ? `${summary.propertyType} in ${summary.locality}, ${summary.city} has been submitted for verification.`
          : "Your listing has been submitted for verification and will go live shortly."}
      </Typography>
      <Button
        onClick={onReset}
        variant="contained"
        sx={{
          bgcolor: theme.accent,
          color: theme.white,
          textTransform: "none",
          fontWeight: 650,
          fontSize: 13,
          px: 3,
          py: 1,
          borderRadius: "10px",
          boxShadow: "none",
          "&:hover": { bgcolor: theme.accentHover },
        }}
      >
        Post Another Property
      </Button>
    </Box>
  );
}