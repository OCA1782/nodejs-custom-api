function validateProductPayload(body) {
  const { name, price, stock } = body;

  if (!name || typeof name !== 'string' || !name.trim()) {
    return 'name alanı zorunludur ve boş olamaz.';
  }

  if (price === undefined || Number.isNaN(Number(price)) || Number(price) < 0) {
    return 'price alanı zorunludur ve 0 veya daha büyük bir sayı olmalıdır.';
  }

  if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
    return 'stock alanı zorunludur ve 0 veya daha büyük bir tam sayı olmalıdır.';
  }

  return null;
}

function validateRegisterPayload(body) {
  const { fullName, email, password } = body;

  if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
    return 'fullName alanı zorunludur.';
  }

  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return 'Geçerli bir email gönderilmelidir.';
  }

  if (!password || typeof password !== 'string' || password.length < 6) {
    return 'password en az 6 karakter olmalıdır.';
  }

  return null;
}

function validateLoginPayload(body) {
  const { email, password } = body;

  if (!email || typeof email !== 'string') {
    return 'email alanı zorunludur.';
  }

  if (!password || typeof password !== 'string') {
    return 'password alanı zorunludur.';
  }

  return null;
}

module.exports = {
  validateProductPayload,
  validateRegisterPayload,
  validateLoginPayload
};
