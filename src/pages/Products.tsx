import { useEffect, useState } from "react";
import { Alert, Box, Snackbar, Typography } from "@mui/material";
import { AddButton } from "../components/AddButton.tsx";
import { RefreshButtonOutlined } from "../components/RefreshButton.tsx";
import { useProductStore } from "../store/productsStore.ts";
import AddProduct from "../components/AddProduct.tsx";
import DataGridContainer from "../components/DataGridContainer.tsx";
import Header from "../components/Header.tsx";

function Products() {
  const hydrateSort = useProductStore((s) => s.hydrateSort);
  const [addOpen, setAddOpen] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);

  useEffect(() => {
    hydrateSort();
  }, [hydrateSort]);

  const handleAddSuccess = () => {
    setAddOpen(false);
    setToastOpen(true);
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          mt: "22px",
        }}
      >
        <Header />
        <section>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              backgroundColor: "white",
              px: "30px",
              pt: "30px",
              pb: "37px",
              gap: 5,

              "@media (max-width:600px)": {
                px: 2,
              },
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",

                "@media (max-width:600px)": {
                  px: 2,
                },
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                Все позиции
              </Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
                <RefreshButtonOutlined />
                <AddButton onClick={() => setAddOpen(true)} />
              </Box>
            </Box>
            <DataGridContainer />
          </Box>
        </section>
      </Box>
      {addOpen && <AddProduct open={addOpen} setOpen={setAddOpen} onSuccess={handleAddSuccess} />}

      <Snackbar
        open={toastOpen}
        autoHideDuration={3000}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          severity="success"
          onClose={() => setToastOpen(false)}
          sx={{
            border: `1px solid #ECECEB`,
            borderRadius: "10px",
            boxShadow: "-2px 2px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          Продукт успешно добавлен!
        </Alert>
      </Snackbar>
    </>
  );
}

export default Products;
