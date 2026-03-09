const createBoard = (size: number) => {
  return Array.from({
    length: size * size,
  }).map((_, index) => ({
    x: index % size,
    y: Math.trunc(index / size),
  }));
};

export const commonUtils = {
  createBoard,
};
