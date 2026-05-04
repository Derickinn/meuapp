import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import app from '../../firebase';

function Principal() {
  const navigate = useNavigate();

  const auth = getAuth(app);
  const db = getFirestore(app);

  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        navigate('/login');
        return;
      }

      // 🔎 busca dados no Firestore
      const docRef = doc(db, "usuarios", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setUsuario(docSnap.data());
      }
    });

    return () => unsubscribe();
  }, []);

  async function sair() {
    await signOut(auth);
    navigate('/login');
  }

  return (
    <div>
      <h1>Área Logada</h1>

      {usuario ? (
        <>
          <p>Nome: {usuario.nome}</p>
          <p>Sobrenome: {usuario.sobrenome}</p>
          <p>Data: {usuario.dataNascimento}</p>
          <p>Email: {usuario.email}</p>
        </>
      ) : (
        <p>Carregando...</p>
      )}

      <br />
      <button onClick={sair}>Sair</button>
    </div>
  );
}

export default Principal;