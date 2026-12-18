import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Game } from "./Game";
import { Layout } from "./Layout";
import { Notfound } from "./NotFound";
import { Home } from "./Home";
import { GameOver } from "./GameOver";

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="*" element={<Notfound />} />
          <Route index element={<Home />} />
          <Route path="game" element={<Game />} />
          <Route path="gameover" element={<GameOver />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}