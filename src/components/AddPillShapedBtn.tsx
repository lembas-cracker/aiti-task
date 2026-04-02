import { Button } from "@mui/material";

export const AddPillShapedBtn = () => {
  return (
    <Button
      variant="contained"
      sx={{
        color: "white",
        textTransform: "none",
        borderRadius: "20px",
        py: "1.5px",
        px: "14px",
        minWidth: 0,
        justifyContent: "center",
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 5V19" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M5 12H19" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </Button>
  );
};
