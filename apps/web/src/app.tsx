import { useState } from "react";
import { pickColor } from "@monorepo/shared/functions";
import type { TColor } from "@monorepo/shared/types"

export function App() {
  const [color, setColor] = useState<TColor>();

  return (
    <main>
      <button type="button" onClick={() => setColor(pickColor())}>
        Tirer une couleur
      </button>
      {color && <p style={{ color }}> {color}</p>}
    </main>
  );
}