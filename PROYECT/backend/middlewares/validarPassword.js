export const evaluarFuerzaPassword = (password) => {
  let fuerza = 0;
  
  if (password.length >= 8) fuerza++;
  if (password.length >= 12) fuerza++;
  if (/[A-Z]/.test(password)) fuerza++;
  if (/[a-z]/.test(password)) fuerza++;
  if (/[0-9]/.test(password)) fuerza++;
  if (/[^A-Za-z0-9]/.test(password)) fuerza++;
  
  if (fuerza <= 2) return 'débil';
  if (fuerza <= 4) return 'intermedio';
  return 'fuerte';
};

export const validarFuerzaPassword = (password) => {
  const fuerza = evaluarFuerzaPassword(password);
  if (fuerza === 'débil') {
    throw new Error('La contraseña es débil. Debe tener al menos 8 caracteres, mayúsculas y números.');
  }
  return fuerza;
};