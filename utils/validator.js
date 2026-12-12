export const validator = async function (data, callback) {
  const { selected, limit, param } = data;
  const numCode = Number(selected);
  if (!Number.isInteger(numCode)) {
    await callback(false, param);
    return false;
  } else if (numCode < 1 || numCode > limit) {
    await callback(false, param);
    return false;
  } else {
    return true;
  }
};
