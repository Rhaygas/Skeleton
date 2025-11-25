import React from "react";
import { Outlet, NavLink } from "react-router-dom";

const MainLayout = () => {
  return (
    <div style={styles.appContainer}>
      {/* HEADER */}
      <header style={styles.header}>
        <h1>Skeleton Com Rotas</h1>
      </header>

      <div style={styles.main}>
        {/* SIDEBAR */}
        <aside style={styles.sidebar}>
          <nav style={styles.nav}>
            <NavLink
              to="/"
              end
              style={({ isActive }) => ({
                ...styles.navItem,
                ...(isActive ? styles.navItemActive : {})
              })}
            >
              Início
            </NavLink>

            <NavLink
              to="/sobre"
              style={({ isActive }) => ({
                ...styles.navItem,
                ...(isActive ? styles.navItemActive : {})
              })}
            >
              Sobre
            </NavLink>

            <NavLink
              to="/contato"
              style={({ isActive }) => ({
                ...styles.navItem,
                ...(isActive ? styles.navItemActive : {})
              })}
            >
              Contato
            </NavLink>
          </nav>
        </aside>

        {/* CONTEÚDO PRINCIPAL */}
        <main style={styles.content}>
          <Outlet />
        </main>
      </div>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <span>© {new Date().getFullYear()} - Ruan Gabriel Gomes Ferreira</span>
      </footer>
    </div>
  );
};

const styles = {
  appContainer: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    fontFamily: "sans-serif",
    backgroundColor: "#ffffffff"
  },
  header: {
    height: "60px",
    backgroundColor: "#1b253aff",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    padding: "0 20px",
    fontWeight: "bold",
    fontSize: "0.8rem"
  },
  main: {
    flex: 1,
    display: "flex"
  },
  sidebar: {
    width: "220px",
    backgroundColor: "#1f2933",
    color: "#ffffffff",
    padding: "20px 10px",
    boxSizing: "border-box"
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "8px"
  },
  navItem: {
    padding: "10px 12px",
    borderRadius: "8px",
    textDecoration: "none",
    color: "#ffffffff",
    fontSize: "0.95rem"
  },
  navItemActive: {
    backgroundColor: "#374151",
    color: "#ffffffff"
  },
  content: {
    flex: 1,
    padding: "20px",
    color: "#000000ff",
    boxSizing: "border-box"
  },
  footer: {
    height: "40px",
    backgroundColor: "#111827",
    color: "#ffffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "0.77rem"
  }
};

export default MainLayout;
