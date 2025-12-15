import { useEffect, useState, type KeyboardEvent } from "react";
import { Navbar, Nav, Container, Form, Button, NavDropdown } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth"; 

interface Props {
  onQuery?: (query: string) => void; 
}

export const NavBar = ({ onQuery }: Props) => {
  const [query, setQuery] = useState("");
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  
  const isAdmin = user?.role === 'ADMIN';

  const handleSearch = () => {
    if (onQuery) onQuery(query);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSearch();
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/"); 
  };

  useEffect(() => {
    if (!onQuery) return;
    const timeOutId = setTimeout(() => {
      onQuery(query);
    }, 1000);
    return () => clearTimeout(timeOutId);
  }, [query, onQuery]);

  return (
    <Navbar expand="lg" bg="dark" variant="dark" className="border-bottom border-secondary">
      <Container fluid>
        <Navbar.Brand as={Link} to="/" className="text-white fw-bold">
          <i className="fa-solid fa-store me-2"></i>
          NextMove
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarSupportedContent" />
        <Navbar.Collapse id="navbarSupportedContent">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" className="text-white">
              <i className="fa-solid fa-house me-1"></i>
              Inicio
            </Nav.Link>

            <Nav.Link as={Link} to="/sobrenosotros" className="text-white">
              <i className="fa-solid fa-users me-1"></i>
              Sobre Nosotros
            </Nav.Link>

            {/* CARRIO SIEMPRE VISIBLE PARA TODOS */}
            <Nav.Link as={Link} to="/carrito" className="text-white">
              <i className="fa-solid fa-shopping-cart me-1"></i>
              Carrito
            </Nav.Link>

            {!user ? ( 
              <>
                <Nav.Link as={Link} to="/registro" className="text-white">
                  <i className="fa-solid fa-user-plus me-1"></i>
                  Registro
                </Nav.Link>

                <Nav.Link as={Link} to="/login" className="text-white">
                  <i className="fa-solid fa-sign-in me-1"></i>
                  Iniciar sesión
                </Nav.Link>
              </>
            ) : (
              <>
                {/* MIS PEDIDOS - Solo para usuarios autenticados */}
                <Nav.Link as={Link} to="/mis-pedidos" className="text-white">
                  <i className="fa-solid fa-receipt me-1"></i>
                  Mis Pedidos
                </Nav.Link>
                
                {isAdmin && (
                  <Nav.Link as={Link} to="/admin" className="text-white">
                    <i className="fa-solid fa-cog me-1"></i>
                    Administración
                  </Nav.Link>
                )}
              </>
            )}
          </Nav>

          {/* SECCIÓN DEL USUARIO AUTENTICADO */}
          {user && (
            <Nav className="ms-auto">
              <NavDropdown 
                title={
                  <span className="text-white">
                    <i className="fa-solid fa-user me-1"></i>
                    {user.firstname} {user.lastname}
                  </span>
                } 
                id="user-dropdown"
                align="end"
              >
                <NavDropdown.Item as={Link} to="/mis-pedidos">
                  <i className="fa-solid fa-receipt me-2"></i>
                  Mis Pedidos
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout}>
                  <i className="fa-solid fa-right-from-bracket me-2"></i>
                  Cerrar Sesión
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          )}

          {onQuery && (
            <Form className="d-flex ms-2">
              <Form.Control
                type="search"
                placeholder="Buscar producto..."
                className="me-2 bg-dark text-white border-secondary"
                aria-label="Search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleKeyDown}
              />
              <Button
                onClick={handleSearch}
                variant="outline-light"
                className="border-secondary text-white"
              >
                <i className="fa-solid fa-magnifying-glass me-1"></i>
                Buscar
              </Button>
            </Form>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};