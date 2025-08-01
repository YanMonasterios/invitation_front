import { useDispatch, useSelector } from "react-redux";
import userApi from "../api/userApi";
import {
  onLoadSites,
  onAddSite,
  onDeleteSite,
  onSetError,
  onClearError,
} from "../store/sites/siteSlice";

import { useCallback } from "react";

export const useSiteStore = () => {
  const dispatch = useDispatch();
  const { sites, errorMessage } = useSelector((state) => state.sites);
  const token = localStorage.getItem("token");

  // Cargar todos los sitios
  const startLoadingSites = useCallback(async () => {
    try {
      const { data } = await userApi.get("/allsites/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      dispatch(onLoadSites(data));
    } catch (error) {
      console.error("Error cargando sitios", error);
      dispatch(onSetError("Error al cargar sitios"));
    }
  }, [dispatch, token]);

  // Crear un nuevo sitio
  const startCreatingSite = async ({ name, address, description, ownerId }) => {
    try {
      const { data } = await userApi.post("/allsites/", {
        name,
        address,
        description,
        ownerId,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      dispatch(onAddSite(data));
    } catch (error) {
      console.error("Error creando sitio", error);
      dispatch(onSetError("Error al crear sitio"));
    }
  };

  // Eliminar un sitio
  const startDeletingSite = async (id) => {
    try {
      await userApi.delete(`/allsites/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      dispatch(onDeleteSite(id));
    } catch (error) {
      console.error("Error eliminando sitio", error);
      dispatch(onSetError("Error al eliminar sitio"));
    }
  };

  // Limpia errores
  const clearError = () => dispatch(onClearError());

  return {
    sites,
    errorMessage,

    // Métodos
    startLoadingSites,
    startCreatingSite,
    startDeletingSite,
    clearError,
  };
};
