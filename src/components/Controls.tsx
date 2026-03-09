import React from "react";

const Controls = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div>
        <button>&#8593;</button>
      </div>
      <div>
        <button>&#8592;</button>
        <button>&#8595;</button>
        <button>&#8594;</button>
      </div>
    </div>
  );
};

export default Controls;
