import { Typography, TextField, Box, Button } from "@mui/material";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom"; 
import { AuthLayout } from "../layout/AuthLayout";
import { useForm } from "../../hooks/useForm";
import { useAuthStore } from "../../hooks/useAuthStore";
import { useEffect } from "react";
import Swal from "sweetalert2";

const loginFormFields = {
  loginEmail: '',
  loginPassword: ''
}

export const LoginPage = () => {
  const location = useLocation(); // obtener parámetros de la URL
  const navigate = useNavigate(); // <-- Importante para redirigir
  const { startLogin, errorMessage, status } = useAuthStore(); // <-- Traemos status
  const { loginEmail, loginPassword, onInputChange: onLoginInputChange } = useForm(loginFormFields);

  // Detectar ?validated=true o ?validated=false
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const validated = params.get('validated');

    if (validated === 'true') {
      Swal.fire('Correo validado', 'Tu correo fue verificado exitosamente. Ya puedes iniciar sesión.', 'success');
    } else if (validated === 'false') {
      Swal.fire('Error al validar', 'Hubo un problema validando tu correo. Intenta nuevamente.', 'error');
    }
  }, [location.search]);

  // Mostrar errores de login
  useEffect(() => {
    if (errorMessage !== undefined) {
      Swal.fire('Error en la autenticación', errorMessage, 'error');
    }
  }, [errorMessage]);

  // <-- Este efecto redirige cuando el usuario ya está autenticado
  useEffect(() => {
    if (status === 'authenticated') {
     navigate('/home/sites', { replace: true }); // Redirige a home
    }
  }, [status, navigate]);

  const loginSubmit = (event) => {
    event.preventDefault();
    startLogin({ email: loginEmail, password: loginPassword });
  }

  return (
    <AuthLayout title="Login">
      <Box 
        component="form"
        onSubmit={loginSubmit}  
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          mb: 2,
        }}
      >
        <TextField
          id="email"
          label="Email"
          type="email"
          placeholder="email@google.com"
          name="loginEmail"
          value={loginEmail}
          onChange={onLoginInputChange}
          size="small"
          fullWidth
        />
        <TextField
          id="password"
          label="Password"
          type="password"
          placeholder="password"
          name="loginPassword"
          value={loginPassword}
          onChange={onLoginInputChange}
          size="small"
          fullWidth
        />

        <Button type="submit" variant="contained" color="primary" fullWidth>
          Login
        </Button>
      </Box>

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
          to="/auth/register"
        >
          Registro
        </Button>
      </Box>
    </AuthLayout>
  );
};
