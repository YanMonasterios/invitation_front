import { Navigate, Route, Routes } from "react-router";
import { SiteLayout } from "../layout/SiteLayout";
import { NoteView } from "../views/NoteView";
import { InvitationView } from "../views/InvitationView";
import { AcceptInvitationView } from "../views/AcceptInvitationView";


export const HomeRoutes = () => {
  return (
    <Routes>
      <Route path="/home" element={<SiteLayout />}>
        {/* Redirige /home a /home/sites */}
        <Route index element={<Navigate to="sites" replace />} />
        <Route path="sites" element={<NoteView />} />
        {/* Más rutas */}
        {/* <Route path="users" element={<UsersView />} /> */}
        <Route path="invitations" element={<InvitationView />} />
      </Route>

     <Route path="/invitation/respond/:token" element={<AcceptInvitationView />} />

      <Route path="/*" element={<Navigate to="/home/sites" replace />} />
    </Routes>
  );
};