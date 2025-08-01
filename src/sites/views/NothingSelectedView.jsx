import { StartOutlined } from "@mui/icons-material";
import { Box, Grid, Typography } from "@mui/material";

export const NothingSelectedView = () => {
  return (
    <Box
      component="main"
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        // bgcolor: "primary.main",
      }}
    >
    
    <Grid item xs={12}>

      {/* <StartOutlined /> */}

    </Grid>

     <Grid item xs={12}>

        <Typography variant="h6">Selecciona o crea una entrada</Typography> 

     </Grid>


    </Box>
  );
};
