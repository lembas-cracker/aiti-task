import type { Theme } from "@mui/material/styles";
import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#242EDB",
      contrastText: "#797FEA",
    },
    secondary: {
      main: "#3C538E",
    },
    text: {
      secondary: "#B2B3B9",
    },
    background: {
      default: "#f9f9f9",
      paper: "#ffffff",
    },
  },

  typography: {
    fontFamily: '"Inter", sans-serif',
  },
  spacing: 8,

  components: {
    MuiDataGrid: {
      styleOverrides: {
        root: ({ theme }: { theme: Theme }) => ({
          border: "none",

          "& .MuiDataGrid-columnSeparator": {
            display: "none",
          },

          "& .MuiDataGrid-column": {
            gap: 5,
          },

          "& .MuiDataGrid-footerContainer": {
            borderTop: "none",
          },

          "& .MuiDataGrid-columnHeaderTitle": {
            fontWeight: 600,
            color: theme.palette.text.secondary,
          },

          "& .MuiDataGrid-cell": {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            py: 1,
          },

          "& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within": {
            outline: "none",
          },

          "& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within": {
            outline: "none",
          },
          "& .MuiTablePagination-root": {
            display: "flex",
            justifyContent: "space-between",
          },

          "& .MuiTablePagination-toolbar": {
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
          },
          "& .MuiTablePagination-toolbar.MuiToolbar-gutters": {
            paddingLeft: 0,
            paddingRight: 0,
          },

          // this is the "1–20 of 194"
          "& .MuiTablePagination-displayedRows": {
            order: -1,
          },
          "& .MuiCheckbox-root": {
            "&.Mui-checked": {
              color: theme.palette.secondary.main,
            },
            "&.MuiCheckbox-indeterminate": {
              color: theme.palette.secondary.main,
            },
          },

          "& .MuiDataGrid-row.Mui-selected": {
            backgroundColor: "transparent !important",
            borderLeft: `4px solid ${theme.palette.secondary.main}`,
          },
          "& .MuiDataGrid-row.Mui-selected:hover": {
            backgroundColor: "transparent !important",
          },
        }),
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }: { theme: Theme }) => ({
          borderRadius: 8,
          "& fieldset": {
            borderColor: "#ECECEB",
          },
          "&:hover fieldset": {
            borderColor: theme.palette.primary.main,
          },
          "&.Mui-focused fieldset": {
            borderColor: theme.palette.primary.main,
            borderWidth: 1,
          },
        }),
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
    },

    MuiPaginationItem: {
      styleOverrides: {
        page: ({ theme }: { theme: Theme }) => ({
          borderRadius: "6px",
          border: "1px solid #ECECEB",
          color: theme.palette.text.secondary,

          "&:hover": {
            backgroundColor: theme.palette.primary.contrastText,
            color: "white",
          },
          "&.Mui-selected": {
            backgroundColor: theme.palette.primary.contrastText,
            color: "white",
          },
          "&.Mui-selected:hover": {
            backgroundColor: theme.palette.primary.contrastText,
          },
        }),
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: "8px",
        },
        contained: {
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
      },
    },
  } as any,
});
