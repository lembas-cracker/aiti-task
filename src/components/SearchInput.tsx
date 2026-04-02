import { Box, InputBase } from "@mui/material";
import SearchIcon from "../assets/search.svg";
import { useProductStore } from "../store/productsStore";
import { useEffect, useState } from "react";

export const SearchInput = () => {
  const setSearch = useProductStore((s) => s.setSearch);
  const [value, setValue] = useState("");

  // debounce
  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(value);
    }, 400);

    return () => clearTimeout(t);
  }, [value]);

  return (
    <>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          backgroundColor: "#f3f3f3",
          borderRadius: "8px",
          px: 2,
          py: 1,
          gap: 1,
          mx: "auto",
          width: "clamp(300px, 60%, 1023px)",
        }}
      >
        <img src={SearchIcon} alt="" />
        <InputBase
          placeholder="Найти"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          fullWidth
          sx={{
            fontSize: "0.95rem",
          }}
        />
      </Box>
    </>
  );
};

export default SearchInput;
