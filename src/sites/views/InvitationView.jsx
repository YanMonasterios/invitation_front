import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Modal,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from "@mui/material";

import { useSelector } from "react-redux";
import { useInvitationStore } from "../../hooks/useInvitationStore";
import { useSiteStore } from "../../hooks/useSite"; // asegúrate de tener este hook funcionando

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
};

export const InvitationView = () => {
  const { invitations, startLoadingInvitations, startCreatingInvitation } = useInvitationStore();
  const { sites, startLoadingSites } = useSiteStore();
  const { user } = useSelector((state) => state.auth);

  const [openModal, setOpenModal] = useState(false);
  const [formData, setFormData] = useState({
    siteId: "",
    inviteeEmail: "",
    startDate: "",
    endDate: "",
  });

  useEffect(() => {
    startLoadingInvitations();
    startLoadingSites(); // Cargar los sitios al montar
  }, [startLoadingInvitations, startLoadingSites]);

  const handleOpenModal = () => setOpenModal(true);
  const handleCloseModal = () => setOpenModal(false);

  const handleChange = ({ target }) => {
    setFormData({
      ...formData,
      [target.name]: target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
    console.log("Formulario a enviar:", {
    ...formData,
    inviterId: user.id,
  });

  await startCreatingInvitation({
    ...formData,
    inviterId: user.id,
  });
  await startLoadingInvitations();  // <-- Aquí refrescas la lista
  handleCloseModal();
  setFormData({
    siteId: "",
    inviteeEmail: "",
    startDate: "",
    endDate: "",
  });
};

  return (
    <Box sx={{ p: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h5">Invitaciones</Typography>
        <Button variant="contained" onClick={handleOpenModal}>
          Crear invitación
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Invitado</TableCell>
              <TableCell>Sitio</TableCell>
              <TableCell>Desde</TableCell>
              <TableCell>Hasta</TableCell>
              <TableCell>Estado</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {invitations.map((inv) => (
              <TableRow key={inv.id}>
                <TableCell>{inv.invitee?.email || "N/A"}</TableCell>
                <TableCell>{inv.site?.name || "N/A"}</TableCell>
                <TableCell>{new Date(inv.startDate).toLocaleString()}</TableCell>
                <TableCell>{new Date(inv.endDate).toLocaleString()}</TableCell>
                <TableCell>{inv.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Modal open={openModal} onClose={handleCloseModal}>
        <Box sx={modalStyle} component="form" onSubmit={handleSubmit}>
          <Typography variant="h6" mb={2}>Nueva Invitación</Typography>

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel id="site-select-label">Sitio</InputLabel>
            <Select
              labelId="site-select-label"
              name="siteId"
              value={formData.siteId}
              label="Sitio"
              onChange={handleChange}
            >
              {sites.map((site) => (
                <MenuItem key={site.id} value={site.id}>
                  {site.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            label="Email del invitado"
            fullWidth
            name="inviteeEmail"
            value={formData.inviteeEmail}
            onChange={handleChange}
            sx={{ mb: 2 }}
          />
          <TextField
            label="Fecha de inicio"
            fullWidth
            name="startDate"
            type="datetime-local"
            value={formData.startDate}
            onChange={handleChange}
            sx={{ mb: 2 }}
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            label="Fecha de fin"
            fullWidth
            name="endDate"
            type="datetime-local"
            value={formData.endDate}
            onChange={handleChange}
            sx={{ mb: 2 }}
            InputLabelProps={{ shrink: true }}
          />
          <Button type="submit" variant="contained" fullWidth>
            Enviar invitación
          </Button>
        </Box>
      </Modal>
    </Box>
  );
};
