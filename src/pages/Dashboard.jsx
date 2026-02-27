import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="page shell">
      <header className="header">
        <div className="headerInner headerInnerCompact">
          <div>
            <p className="brand">Timeboxing</p>
            <h1 className="h1">Dashboard</h1>
          </div>

          <div className="actions">
            <Link className="btnPrimary" to="/login">
              Cerrar sesión
            </Link>
          </div>
        </div>
      </header>

      <main className="main">
        <section className="grid3">
          <div className="card">
            <p className="cardTitle">Plan de hoy</p>
            <p className="cardText">Organiza tu día en bloques de tiempo.</p>
            <Link className="cardLink" to="/planner">
              Abrir planificador →
            </Link>
          </div>

          <div className="card">
            <p className="cardTitle">Top prioridades</p>
            <p className="cardText">
              Define tus 3 prioridades principales para hoy.
            </p>
          </div>

          <div className="card">
            <p className="cardTitle">Progreso</p>
            <p className="cardText">Visualiza tu avance del día.</p>
          </div>
        </section>
      </main>
    </div>
  );
}