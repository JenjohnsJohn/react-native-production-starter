module.exports = (items,label) => {
  const value=label.trim();
  return !value||items.includes(value) ? items : [...items,value];
};
