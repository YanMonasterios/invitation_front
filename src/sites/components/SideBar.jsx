import { TurnedInNot } from "@mui/icons-material"
import { Box, Divider, Drawer, Grid, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from "@mui/material"
import { useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../hooks/useAuthStore"

export const SideBar = ({ draweWidth }) => {
  const location = useLocation();
  const navigate = useNavigate();

const menuItems = [
  { text: 'Sitios', path: '/home/sites' },
  { text: 'Invitaciones', path: '/home/invitations' },
];

  const {user} = useAuthStore();


  return (
    <Box
      component='nav'
      sx={{ width: { sm: draweWidth }, flexShrink: { sm: 0 } }}
    >
      <Drawer
        variant="permanent"
        open
        sx={{
          display: { xs: 'block' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: draweWidth }
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component='div'>
            {user.name}
          </Typography>
        </Toolbar>
        <Divider />

        <List>
          {menuItems.map(({ text, path }) => (
            <ListItem key={text} disablePadding>
              <ListItemButton
                selected={location.pathname === path}
                onClick={() => navigate(path)}
              >
                <ListItemIcon>
                  <TurnedInNot />
                </ListItemIcon>
                <Grid container>
                  <ListItemText primary={text} />
                </Grid>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </Box>
  );
};
