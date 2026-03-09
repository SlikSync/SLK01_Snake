import React, { useState } from "react";
import "./App.css";
import Board from "./containers/Board";
import Controls from "./components/Controls";

function App() {
  return (
    <main style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <h1>Snake</h1>
      <Board />
      <Controls />
      <div>Score: 0</div>
    </main>
  );
}

export default App;
