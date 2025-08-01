
import { Typography, TextField, Box, Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { AuthLayout } from "../layout/AuthLayout";

import {useForm} from "../../hooks/useForm"
import { useAuthStore } from "../../hooks/useAuthStore";
import Swal from "sweetalert2";
import { useEffect } from "react";

const registerFormFields = {
  registerName: '',
  registerEmail: '',
  registerPassword: ''
}

export const RegisterPage = () => {

    // llamo useAuthStore
     const {startRegister, errorMessage} = useAuthStore();

    const {registerName, registerEmail, registerPassword, onInputChange: onRegisterInputChange} = useForm(registerFormFields);

    useEffect(()=> {
        if(errorMessage !== undefined) {
          Swal.fire('Error en la autenticacion', errorMessage, 'error');
        }
    
      }, [errorMessage])
    

    const registerSubmit = (event) => {
    event.preventDefault();
    // console.log({registerName, registerEmail,registerPassword });
    startRegister({name: registerName, email: registerEmail, password: registerPassword });

  }


  return (
  <AuthLayout title="Crear Usuario">
  <Box
    onSubmit={registerSubmit}  
    component="form"
    sx={{
      display: "flex",
      flexDirection: "column", // Puedes ajustar esto según tu diseño
      gap: 2,
      mb: 2,
    }}
  >
    <TextField
      id="name"
      label="Nombre"
      type="text"
      placeholder="Nombre"
      name="registerName"
      value={registerName}
      onChange={onRegisterInputChange}
      size="small"
      fullWidth
    />
    <TextField
      id="email"
      label="Email"
      type="email"
      placeholder="email@google.com"
      name="registerEmail"
      value={registerEmail}
      onChange={onRegisterInputChange}
      size="small"
      fullWidth
    />
    <TextField
      id="password"
      label="Password"
      type="password"
      placeholder="password"
      name="registerPassword"
      value={registerPassword}
      onChange={onRegisterInputChange}
      size="small"
      fullWidth
    />

    {/* ✅ Botón de submit dentro del form */}
    <Button type="submit" variant="contained" color="primary" fullWidth>
      Crear Usuario
    </Button>
  </Box>

  {/* Este botón puede quedar fuera del formulario */}
  <Box
    sx={{
      display: "flex",
      flexDirection: { xs: "column", sm: "row" },
      gap: 2,
    }}
  >
    <Button
      variant="outlined"
      color="secondary"
      fullWidth
      component={RouterLink}
      to="/auth/login"
    >
      Ya tienes cuenta?
    </Button>
  </Box>
</AuthLayout>
  );
};
