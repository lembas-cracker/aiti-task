import { useState } from "react";
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from "@mui/material";

interface AddProductModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  onSuccess: () => void;
}

export default function AddProduct({ open, setOpen, onSuccess }: AddProductModalProps) {
  const [form, setForm] = useState({
    title: "",
    brand: "",
    sku: "",
    price: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    console.log("Form data:", form);
    setOpen(false);
    setForm({ title: "", brand: "", sku: "", price: "" });
    onSuccess();
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: 2, p: 2 } }}
      >
        <DialogTitle sx={{ fontWeight: "bold", pb: 0 }}>Добавить продукт</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: "16px !important" }}>
          <TextField label="Наименование" name="title" value={form.title} onChange={handleChange} fullWidth />
          <TextField label="Вендор" name="brand" value={form.brand} onChange={handleChange} fullWidth />
          <TextField label="Артикул" name="sku" value={form.sku} onChange={handleChange} fullWidth />
          <TextField label="Цена" name="price" value={form.price} onChange={handleChange} type="number" fullWidth />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} sx={{ px: 3 }}>
            Отмена
          </Button>
          <Button variant="contained" onClick={handleSubmit} sx={{ color: "white", px: 3 }}>
            Добавить
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
