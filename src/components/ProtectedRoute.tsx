import { Navigate, useLocation } from "react-router-dom";

interface ProtectedRouteProps {
  children: JSX.Element;
  allowedRoles: string[]; // Liste des rôles autorisés (ex: ["Admin", "Bibliothécaire"])
}

export const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
  const location = useLocation();
  
  // 1. On récupère l'utilisateur stocké dans le localStorage lors du login
  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : null;

  // 2. Si l'utilisateur n'est pas connecté du tout -> Retour à la page de connexion
  if (!user) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  // 3. Si le rôle de l'utilisateur n'est pas dans la liste autorisée
  // Exemple: Un "Utilisateur" qui essaie d'aller sur "/utilisateurs" (réservé Admin)
  if (!allowedRoles.includes(user.role)) {
    // On le redirige vers son catalogue par défaut
    return <Navigate to="/catalogue" replace />;
  }

  // 4. Si tout est OK, on affiche la page demandée
  return children;
};
