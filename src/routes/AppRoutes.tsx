import { useRoutes } from "react-router-dom";
import { ProductsApp } from "../ProductsApp";
import { ProductComponent } from "../pages/productComponents";
import { NosotrosPage } from "../pages/NosotrosPage";
import { RegistroPage } from "../pages/RegistroPage"; 
import { LoginPage } from "../pages/LoginPage";
import { Carrito } from "../pages/Carrito";
import { AdminPage } from "../pages/AdminPage";
import { MisPedidos } from "../pages/MisPedidos";

export const AppRoutes = () => {
  const routes = useRoutes([
    { path: "/", element: <ProductsApp /> },
    { path: "/product/:id", element: <ProductComponent /> },
    { path: "/sobrenosotros", element: <NosotrosPage /> }, 
    { path: "/registro", element: <RegistroPage /> },
    { path: "/login", element: <LoginPage /> }, 
    { path: "/carrito", element: <Carrito /> },
    { path: "/mis-pedidos", element: <MisPedidos /> },
    { path: "/admin", element: <AdminPage /> },
    {
      path: "*",
      element: (
        <div className="container-fluid bg-dark text-white min-vh-100 d-flex align-items-center justify-content-center">
          <div className="text-center">
            <h1 className="display-1">404</h1>
            <p className="fs-3">Página no encontrada</p>
          </div>
        </div>
      ),
    },
  ]);

  return routes;
};













