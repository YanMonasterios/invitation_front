import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import userApi from "../../api/userApi";
import Swal from "sweetalert2";
import { Box, Button, Typography } from "@mui/material";

export const AcceptInvitationView = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleResponse = async (status) => {
    setLoading(true);
    try {
      await userApi.post(`/invitations/respond/${token}`, { status });
      Swal.fire("Éxito", `Invitación ${status.toLowerCase()}`, "success");
      navigate("/home/invitations");
    } catch (error) {
      Swal.fire(
        "Error",
        error.response?.data?.message || "Error al procesar invitación",
        "error"
      );
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{ padding: 4, textAlign: "center", maxWidth: 400, margin: "auto", mt: 8 }}
    >
      <Typography variant="h6" gutterBottom>
        ¿Deseas aceptar o rechazar la invitación?
      </Typography>
      <Button
        variant="contained"
        color="success"
        onClick={() => handleResponse("ACCEPTED")}
        disabled={loading}
        sx={{ mr: 2 }}
      >
        Aceptar
      </Button>
      <Button
        variant="outlined"
        color="error"
        onClick={() => handleResponse("REJECTED")}
        disabled={loading}
      >
        Rechazar
      </Button>
    </Box>
  );
};
