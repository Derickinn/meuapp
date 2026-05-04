import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import app from '../../firebase';

function Login() {
  const navigate = useNavigate();
  const auth = getAuth(app);

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  async function logar() {
    try {
      await signInWithEmailAndPassword(auth, email, senha);

      localStorage.setItem('logado', 'true');

      alert("Login realizado!");
      navigate('/principal');

    } catch (error) {
      alert("Usuário ou senha inválidos");
    }
  }

  return (
    <div>
      <h1>Login</h1>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Senha"
        onChange={(e) => setSenha(e.target.value)}
      />

      <br /><br />

      <button onClick={logar}>Entrar</button>
    </div>
  );
}

export default Login;