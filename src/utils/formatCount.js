const formatCount = (count) =>
  count >= 1000 ? `${Math.round(count / 100) / 10}k` : String(count);

export default formatCount;
