import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";

import app from '../../firebase';

function Cadastro() {
  const navigate = useNavigate();

  const auth = getAuth(app);
  const db = getFirestore(app);

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [data, setData] = useState('');

  // 🔧 validação
  function validar() {
    if (!nome || !sobrenome || !email || !senha || !data) {
      alert("Preencha todos os campos");
      return false;
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValido.test(email)) {
      alert("Email inválido");
      return false;
    }

    if (senha.length < 6) {
      alert("Senha deve ter no mínimo 6 caracteres");
      return false;
    }

    const hoje = new Date().toISOString().split('T')[0];
    if (data > hoje) {
      alert("Data não pode ser no futuro");
      return false;
    }

    return true;
  }

  // 🚀 cadastro
  async function cadastrar() {
    if (!validar()) return;

    try {
      // cria usuário no auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, senha);

      // salva no firestore
      await setDoc(doc(db, "usuarios", userCredential.user.uid), {
        nome: nome,
        sobrenome: sobrenome,
        dataNascimento: data,
        email: email
      });

      alert("Cadastro realizado com sucesso!");

      navigate('/login'); // 🔥 redireciona

    } catch (error) {
      console.log(error);

      if (error.code === 'auth/email-already-in-use') {
        alert("Email já cadastrado");
      } else if (error.code === 'auth/invalid-email') {
        alert("Email inválido");
      } else if (error.code === 'auth/weak-password') {
        alert("Senha muito fraca");
      } else {
        alert("Erro ao cadastrar");
      }
    }
  }

  return (
    <div>
      <h1>Cadastro</h1>

      <input
        placeholder="Nome"
        onChange={(e) => setNome(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Sobrenome"
        onChange={(e) => setSobrenome(e.target.value)}
      />
      <br /><br />

      <input
        type="date"
        max={new Date().toISOString().split('T')[0]}
        onChange={(e) => setData(e.target.value)}
      />
      <br /><br />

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

      <button onClick={cadastrar}>Cadastrar</button>
    </div>
  );
}

export default Cadastro;