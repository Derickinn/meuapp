import { useState } from 'react';
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import app from '../../firebase';

function Cadastro() {
  const auth = getAuth(app);

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [data, setData] = useState('');

  // 🔧 formata data para BR
  function formatarData(data) {
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
  }

  function validar() {
    // campos vazios
    if (!nome || !sobrenome || !email || !senha || !data) {
      alert("Preencha todos os campos");
      return false;
    }

    // email válido
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValido.test(email)) {
      alert("Email inválido (ex: nome@gmail.com)");
      return false;
    }

    // senha
    if (senha.length < 6) {
      alert("A senha deve ter no mínimo 6 caracteres");
      return false;
    }

    // data (não pode ser futura)
    const hoje = new Date().toISOString().split('T')[0];
    if (data > hoje) {
      alert("Data não pode ser no futuro");
      return false;
    }

    return true;
  }

  async function cadastrar() {
    if (!validar()) return;

    try {
      await createUserWithEmailAndPassword(auth, email, senha);

      alert("Cadastro realizado!");
      console.log("Data formatada:", formatarData(data));

    } catch (error) {
      if (error.code === 'auth/invalid-email') {
        alert("Email inválido");
      } else if (error.code === 'auth/weak-password') {
        alert("Senha fraca");
      } else {
        alert("Erro ao cadastrar");
      }
    }
  }

  return (
    <div>
      <h1>Cadastro</h1>

      <input placeholder="Nome" onChange={(e) => setNome(e.target.value)} />
      <br /><br />

      <input placeholder="Sobrenome" onChange={(e) => setSobrenome(e.target.value)} />
      <br /><br />

      <input
        type="date"
        max={new Date().toISOString().split('T')[0]} // bloqueia futuro
        onChange={(e) => setData(e.target.value)}
      />
      <br /><br />

      {/* mostra data formatada */}
      {data && <p>Data: {formatarData(data)}</p>}

      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <br /><br />

      <input
        type="password"
        placeholder="Senha"
        onChange={(e) => setSenha(e.target.value)}
      />
      <br /><br />

      <button onClick={cadastrar}>Cadastrar</button>
    </div>
  );
}

export default Cadastro;