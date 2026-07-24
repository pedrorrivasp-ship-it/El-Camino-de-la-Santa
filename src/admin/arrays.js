export const replaceAt = (list, index, value) =>
  list.map((item, i) => (i === index ? value : item));

export const removeAt = (list, index) => list.filter((_, i) => i !== index);

export const moveItem = (list, from, to) => {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
};
