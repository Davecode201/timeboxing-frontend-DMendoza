import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); 
    navigate("/dashboard"); 
  };

  return (
    <div className="page flex items-center justify-center">
      <div className="w-full max-w-md px-4">
        <div className="card">
          <h1 className="title">Inicio de sesión</h1>
          <p className="subtitle">Bienvenido. Inicia sesión para continuar.</p>

          <form className="form" onSubmit={handleSubmit}>
            <input type="email" placeholder="Correo" className="input" />
            <input type="password" placeholder="Contraseña" className="input" />

            <button type="submit" className="btnPrimary">
              Entrar
            </button>
          </form>

          <p className="helperText">Timeboxing</p>
        </div>
      </div>
    </div>
  );
}