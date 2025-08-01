import { useDispatch, useSelector } from "react-redux";
import userApi from "../api/userApi";
import {
  onLoadInvitations,
  onAddInvitation,
  onSetError,
  onClearError,
} from "../store/invitation/invitationSlice";
import Swal from 'sweetalert2';
import { useCallback } from "react";

export const useInvitationStore = () => {
  const dispatch = useDispatch();
  const { invitations, errorMessage } = useSelector(state => state.invitation);
  const token = localStorage.getItem("token");

  // Cargar invitaciones
  const startLoadingInvitations = useCallback(async () => {
    try {
      const { data } = await userApi.get("/invitations", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      dispatch(onLoadInvitations(data));
    } catch (error) {
      console.error("Error cargando invitaciones", error);
      dispatch(onSetError("Error al cargar invitaciones"));
    }
  }, [dispatch, token]);

  // Crear invitación
  const startCreatingInvitation = async (invitationData) => {
    try {
      const { data } = await userApi.post("/invitations", invitationData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      dispatch(onAddInvitation(data));

      // Mostrar alerta de éxito
      Swal.fire({
        icon: 'success',
        title: 'Invitación creada',
        text: 'La invitación se ha enviado correctamente.',
        timer: 2000,
        showConfirmButton: false,
      });

    } catch (error) {
      console.error("Error creando invitación", error);
      dispatch(onSetError("Error al crear invitación"));

      // Mostrar alerta de error
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error.response?.data?.message || 'Error al crear invitación',
      });
    }
  };

  const clearError = () => dispatch(onClearError());

  return {
    invitations,
    errorMessage,

    // Métodos
    startLoadingInvitations,
    startCreatingInvitation,
    clearError,
  };
};
