import { useDispatch, useSelector } from "react-redux"
import userApi from "../api/userApi";
import { clearErrorMessage, onChecking, onLogin, onLogout } from "../store/auth/authSlice";

//  lee el estado de auth desde el store authSlice (por ejemplo, logueado o no, info del usuario, mensajes de error, etc.)
export const useAuthStore = () => {

    const {
        status,
        user,
        errorMessage
    } = useSelector(state => state.auth);

    const dispatch = useDispatch();

    const startLogin = async({ email, password }) => {

        // valido las credenciales
        dispatch(onChecking());

        try {
            //si todo sale bien 
            // data que viene de mi url
            const { data } = await userApi.post('/auth/login', { email, password });
            console.log('Login success:', data);

            // Guarda token
            localStorage.setItem('token', data.token)
            localStorage.setItem('token-init-date', new Date().getTime()); 
            const { id, name } = data.user;
            // Actualiza el estado en el store
            dispatch(onLogin({ name, id }));
            


        } catch (error) {
            // console.error('Login failed:', error);
            dispatch(onLogout('credenciales incorrectas', error));
            setTimeout(() => {
                dispatch(clearErrorMessage())
            },10);
        }
    };

    // registroUser

const startRegister = async({name, email, password }) => {
    dispatch(onChecking());
    try {
        const { data } = await userApi.post('/auth/register', { name, email, password });
        console.log('register success:', data);

        // guardar token
        localStorage.setItem('token', data.token);
        localStorage.setItem('token-init-date', new Date().getTime());

       
        const { id, name: userName } = data.user;
        dispatch(onLogin({ name: userName, id }));

    } catch (error) {
        console.error('Error en registro:', error.response?.data || error.message);
    const errorMsg = error.response?.data?.error || error.message || 'Error desconocido en registro';
        dispatch(onLogout(errorMsg));
        setTimeout(() => {
            dispatch(clearErrorMessage());
        }, 3000);
    }


};

// es necesario renewtoken
// const checkAuthToken = async () => {
//   const token = localStorage.getItem('token');
//   if (!token) return dispatch(onLogout());

//   try {
//     const { data } = await userApi.get('/auth/renew'); // asegúrate de tener esta ruta en tu backend
//     localStorage.setItem('token', data.token);
//     localStorage.setItem('token-init-date', new Date().getTime());
//     const { id, name } = data.user;
//     dispatch(onLogin({ name, id }));
//   } catch (error) {
//     localStorage.clear();
//     dispatch(onLogout());
//   }
// };

    const startLogout = () => {
        localStorage.clear();
        dispatch(onLogout());
    }

    return { 
        // propiedades
        status, user, errorMessage,

        // métodos: acciones 
        startLogin,
        startLogout,
        startRegister,
        // checkAuthToken,
    }
}
