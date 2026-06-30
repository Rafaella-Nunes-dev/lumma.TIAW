import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import DetalheProduto from "./pages/DetalheProduto";
import Carrinho from "./pages/Carrinho";
import Sobre from "./pages/Sobre";
import Contato from "./pages/Contato";
import Privacidade from "./pages/Privacidade";

function App() {
  return (
    <CartProvider>
      <BrowserRouter basename="/lumma.TIAW/">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/produto/:id" element={<DetalheProduto />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/privacidade" element={<Privacidade />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
