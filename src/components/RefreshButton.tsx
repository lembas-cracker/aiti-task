import { Button } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import RefreshButton from "../assets/refresh.svg";

export const RefreshButtonOutlined = () => {
  const queryClient = useQueryClient();

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ["products"] });
  };

  return (
    <Button
      onClick={handleRefresh}
      variant="outlined"
      sx={{
        minWidth: "auto",
        padding: "13px",
        border: "1px solid #ECECEB",
        lineHeight: 0,
      }}
    >
      {<img src={RefreshButton} alt="Refresh" />}
    </Button>
  );
};
