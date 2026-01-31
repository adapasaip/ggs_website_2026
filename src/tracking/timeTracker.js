let sessionStart = Date.now();

export const getSessionTime = () => {
  return Math.floor((Date.now() - sessionStart) / 1000);
};
