import { BrowserRouter, Routes, Route } from "react-router-dom";
import Cadastro from './Cadastro';
import Login from './Login';
import Principal from './Principal';

const Rotas = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Cadastro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/principal" element={<Principal />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Rotas;