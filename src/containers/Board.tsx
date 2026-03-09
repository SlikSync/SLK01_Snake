import React from "react";
import { commonConstants } from "../constants/common.constant";
import { commonUtils } from "../utils/common.util";

const GRID = commonUtils.createBoard(commonConstants.BOARD_SIZE);

const Board = () => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${commonConstants.BOARD_SIZE}, ${commonConstants.CELL_SIZE}px)`,
        gridTemplateRows: `repeat(${commonConstants.BOARD_SIZE}, ${commonConstants.CELL_SIZE}px)`,
        gap: "1px",
        justifyContent: "center",
        marginTop: "40px",
      }}
    >
      {GRID.map((_, index) => (
        <div
          key={index}
          style={{
            width: commonConstants.CELL_SIZE,
            height: commonConstants.CELL_SIZE,
            backgroundColor: "#111",
            border: "1px solid #333",
          }}
        ></div>
      ))}
    </div>
  );
};

export default Board;
