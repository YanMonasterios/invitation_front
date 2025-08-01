import { LogoutOutlined, MenuOpenOutlined } from "@mui/icons-material";
import { AppBar, Grid, IconButton, Toolbar, Typography, Box } from "@mui/material";
import { useAuthStore } from "../../hooks/useAuthStore";
import { useNavigate } from "react-router-dom";

export const NavBar = ({ drawerWidth = 240 }) => {
  const { startLogout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    startLogout();
    navigate("/auth/login");
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        width: { sm: `calc(100% - ${drawerWidth}px)` },
        ml: { sm: `${drawerWidth}px` },
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          edge="start"
          sx={{ mr: 2, display: { sm: "none" } }}
        >
          <MenuOpenOutlined />
        </IconButton>

        <Grid container justifyContent="space-between" alignItems="center">
          <Typography variant="h5" noWrap>
            Sistema de Invitaciones
          </Typography>

          <Box>
            <IconButton onClick={handleLogout} color="error">
              <LogoutOutlined sx={{ fontSize: 28 }} />
            </IconButton>
          </Box>
        </Grid>
      </Toolbar>
    </AppBar>
  );
};
