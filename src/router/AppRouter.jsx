import { Route, Routes, Navigate } from 'react-router';
import { AuthRoutes } from '../auth/routes/AuthRoutes';
import { HomeRoutes } from '../sites/routes/HomeRoutes';

export const AppRouter = () => {
  return (
    <Routes>


      <Route path="/auth/*" element={<AuthRoutes />} />

      
      <Route path="/*" element={<HomeRoutes />} />
    </Routes>
  );
};
