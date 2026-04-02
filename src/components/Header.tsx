import { Typography } from "@mui/material";
import SearchInput from "./SearchInput.tsx";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="title">
        <Typography variant="h5" sx={{ fontWeight: "bold" }}>
          Товары
        </Typography>
      </div>

      <div className="search">
        <SearchInput />
      </div>
    </header>
  );
};

export default Header;
