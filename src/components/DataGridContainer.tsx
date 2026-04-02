import Box from "@mui/material/Box";
import { CircularProgress } from "@mui/material";
import { Suspense, useCallback, useState } from "react";
import DataGridContent from "./DataGridContent";
import { useIsFetching } from "@tanstack/react-query";

export default function DataGridContainer() {
  const [page, setPage] = useState(1);
  const isFetching = useIsFetching({ queryKey: ["products"] }) > 0;
  const pageSize = 20;

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  const progressBox = (
    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: 400 }}>
      <CircularProgress />
    </Box>
  );

  return (
    <Box sx={{ height: "auto", width: "100%" }}>
      <Suspense fallback={progressBox}>
        {isFetching ? progressBox : <DataGridContent page={page} pageSize={pageSize} onPageChange={handlePageChange} />}
      </Suspense>
    </Box>
  );
}
