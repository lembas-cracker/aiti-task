import { Box, Pagination, PaginationItem, Typography } from "@mui/material";
import { AddPillShapedBtn } from "./AddPillShapedBtn";
import { DataGrid, GridFilterListIcon, type GridColDef } from "@mui/x-data-grid";
import type { Product } from "../types/product";
import MoreIcon from "../assets/more-icon.svg";
import { useProductsQuery } from "../hooks/useProductsQuery";
import { useProductStore } from "../store/productsStore";
import { theme } from "../theme.ts";
import LeftArrow from "../assets/arrow-left.svg";

const columns: GridColDef<Product>[] = [
  {
    field: "title",
    headerName: "Наименование",
    width: 400,
    headerAlign: "left",
    renderCell: (params) => (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          overflow: "hidden",
          textOverflow: "ellipsis",
          gap: 2.25,
          py: 1,
          width: "100%",
        }}
      >
        <img
          src={params.row.thumbnail}
          alt={params.row.title}
          style={{
            width: 48,
            height: 48,
            objectFit: "cover",
            borderRadius: "4px",
          }}
        />

        {/* title and category */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography
            variant="body1"
            sx={{ fontWeight: "bold", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
          >
            {params.row.title}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {params.row.category}
          </Typography>
        </Box>
      </Box>
    ),
  },
  {
    field: "brand",
    headerName: "Вендор",
    width: 270,
    headerAlign: "center",
    renderCell: (params) => {
      const hasBrand = Boolean(params.row.brand);
      return (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: "100%",
            textAlign: "center",
          }}
        >
          <Typography
            variant="body1"
            sx={{
              fontWeight: hasBrand ? "bold" : "normal",
              color: hasBrand ? "text.primary" : "text.secondary",
            }}
          >
            {hasBrand ? params.row.brand : "Вендор недоступен"}
          </Typography>
        </Box>
      );
    },
  },
  {
    field: "sku",
    type: "string",
    headerName: "Артикул",
    headerAlign: "center",
    width: 250,
  },
  {
    field: "rating",
    headerName: "Оценка",
    headerAlign: "center",
    width: 300,
    renderCell: (params) => {
      const rating = params.value as number;
      const isLow = rating < 3.5;

      return (
        <Typography sx={{ fontWeight: 500 }}>
          <Box component="span" sx={{ color: isLow ? "#F11010" : "black" }}>
            {rating.toFixed(1)}
          </Box>
          /5
        </Typography>
      );
    },
  },
  {
    field: "price",
    headerName: "Цена, ₽",
    headerAlign: "center",
    type: "number",
    width: 250,
    renderCell: (params) => {
      const usdToRub = 82;
      const priceRub = Math.round(params.row.price * usdToRub);

      const formattedPrice = new Intl.NumberFormat("ru-RU", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(priceRub);

      const decimalPart = "00";

      return (
        <Box>
          <Typography variant="body1" sx={{ fontFamily: "Roboto Mono, monospace" }}>
            {formattedPrice},{" "}
            <Box component="span" sx={{ color: "text.secondary" }}>
              {decimalPart}
            </Box>{" "}
          </Typography>
        </Box>
      );
    },
  },
  {
    field: "editColumn",
    width: 300,
    headerName: "",
    renderCell: () => (
      <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
        <AddPillShapedBtn />
        <img src={MoreIcon} alt="More" />
      </Box>
    ),
  },
];

export default function DataGridContent({
  page,
  pageSize,
  onPageChange,
}: {
  page: number;
  pageSize: number;
  onPageChange: (newPage: number) => void;
}) {
  const { data } = useProductsQuery(page, pageSize);

  const sortModel = useProductStore((s) => s.sort);
  const setSort = useProductStore((s) => s.setSort);

  const totalPages = Math.ceil(data.total / pageSize);
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, data.total);

  return (
    <Box>
      <Box
        sx={{
          height: 385,
          width: "100%",
          overflow: "auto",
        }}
      >
        <DataGrid
          rows={data?.products}
          columns={columns}
          columnHeaderHeight={73}
          getRowId={(row) => row.id}
          checkboxSelection
          disableRowSelectionOnClick
          disableColumnMenu
          disableVirtualization
          hideFooterPagination
          hideFooter
          getRowHeight={() => "auto"}
          sortModel={sortModel}
          onSortModelChange={setSort}
          slots={{
            columnSortedDescendingIcon: GridFilterListIcon,
            columnSortedAscendingIcon: (props) => (
              <GridFilterListIcon {...props} style={{ transform: "rotate(180deg)" }} />
            ),
            columnUnsortedIcon: GridFilterListIcon,
          }}
          sx={{
            "& .MuiDataGrid-iconButtonContainer": {
              position: "relative",
            },
            "& .MuiDataGrid-iconButtonContainer > span": {
              position: "absolute",
              transform: "translateY(-50%)",
            },
          }}
        />
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          pt: 5,

          "@media (max-width:600px)": {
            flexDirection: "column",
            gap: 2,
          },
        }}
      >
        <Box sx={{ color: theme.palette.text.secondary }}>
          Показано{" "}
          <Box component="span" sx={{ color: "black" }}>
            {from}
          </Box>
          –
          <Box component="span" sx={{ color: "black" }}>
            {to}
          </Box>{" "}
          из{" "}
          <Box component="span" sx={{ color: "black" }}>
            {data.total}
          </Box>
        </Box>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(_, value) => onPageChange(value)}
          renderItem={(item) => (
            <PaginationItem
              {...item}
              slots={{
                previous: () => <img src={LeftArrow} alt="Previous" />,
                next: () => <img src={LeftArrow} alt="Next" style={{ transform: "rotate(180deg)" }} />,
              }}
            />
          )}
        />
      </Box>
    </Box>
  );
}
