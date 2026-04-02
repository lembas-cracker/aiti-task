import { Button, type ButtonProps } from "@mui/material";
import CircularAdd from "../assets/circular-add.svg";

type AddButtonProps = ButtonProps;

export const AddButton = (props: AddButtonProps) => {
  return (
    <Button
      {...props}
      variant="contained"
      startIcon={<img src={CircularAdd} alt="Add" />}
      sx={{
        color: "white",
        textTransform: "none",
        borderRadius: 2,
        fontWeight: 500,
        fontSize: "14px",
        px: "22px",
        gap: 1,
        justifyContent: "center",
      }}
    >
      Добавить
    </Button>
  );
};
