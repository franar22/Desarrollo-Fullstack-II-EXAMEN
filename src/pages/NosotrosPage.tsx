import { NavBar } from "./sharedComponents/NavBar";

export const NosotrosPage = () => {
    return (
        <div className="nosotros-page">
            <NavBar onQuery={() => {}} />

            <main>
                <section className="historia">
                    <h1>Nuestra Historia</h1>
                    <p>
                        NextMove nació en 2020, en medio de la pandemia, con una visión clara: 
                        <strong> conectar el deporte con la innovación digital</strong>.  
                        Lo que comenzó como un pequeño proyecto para vender artículos deportivos en línea 
                        se transformó en una comunidad apasionada por el movimiento y la vida activa.
                    </p>
                    <p>
                        Desde nuestros primeros pasos hemos enfrentado desafíos, aprendido de los errores 
                        y evolucionado constantemente para ofrecer a nuestros clientes productos de 
                        <strong> calidad, accesibles y confiables</strong>.  
                        Hoy somos una tienda deportiva con un propósito: inspirar a más personas a llevar 
                        un estilo de vida saludable.
                    </p>
                </section>

                <section className="mision-vision">
                    <div className="card">
                        <i className="fas fa-bullseye fa-3x" style={{ color: '#090a0aff' }}></i>
                        <h2>Misión</h2>
                        <p>
                            Brindar productos deportivos accesibles y de alta calidad, potenciando el rendimiento 
                            y bienestar de nuestros clientes a través de la innovación y el servicio cercano.
                        </p>
                    </div>

                    <div className="card">
                        <i className="fas fa-lightbulb fa-3x" style={{ color: '#ffc107' }}></i>
                        <h2>Visión</h2>
                        <p>
                            Ser líderes en el mercado digital deportivo en Chile, reconocidos por nuestro compromiso 
                            con la excelencia, la sostenibilidad y la pasión por el deporte.
                        </p>
                    </div>
                </section>

                <section className="equipo">
                    <h2>Nuestro Equipo</h2>
                    <div className="equipo-grid">
                        <div className="miembro">
                            <h3>Francisco Argandoña</h3>
                            <p>Co-fundador & Front-end Developer</p>
                        </div>
                        
                        <div className="miembro">
                            <h3>Mauricio Mateluna</h3>
                            <p>Co-fundador & Gestión de Operaciones</p>
                        </div>
                    </div>
                    <p>
                        Creemos en el trabajo colaborativo, compartiendo responsabilidades de forma equitativa, 
                        combinando el desarrollo web con la gestión de la tienda y la atención al cliente.
                    </p>
                </section>

                <section className="valores">
                    <h2>Nuestros Valores</h2>
                    <div className="valores-grid">
                        <div className="valor">
                            <i className="fas fa-users fa-2x" style={{ color: '#4caf50' }}></i>
                            <h3>Compañerismo</h3>
                            <p>
                                Creemos en la fuerza del trabajo en equipo y en crecer junto a nuestra comunidad.
                            </p>
                        </div>

                        <div className="valor">
                            <i className="fas fa-handshake fa-2x" style={{ color: '#ff5722' }}></i>
                            <h3>Atención al Cliente</h3>
                            <p>
                                Ofrecemos una experiencia cercana, transparente y dedicada a cada cliente.
                            </p>
                        </div>

                        <div className="valor">
                            <i className="fas fa-scale-balanced fa-2x" style={{ color: '#9c27b0' }}></i>
                            <h3>Prudencia</h3>
                            <p>
                                Actuamos con responsabilidad, pensando siempre en el impacto de nuestras decisiones.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};