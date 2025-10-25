const cuentas = [
  { id: 1, name: "Ana Martínez", gender: "female", email: "ana@example.com", balance: 2500, isActive: true },
  { id: 2, name: "Carlos López", gender: "male", email: "carlos@example.com", balance: 3100, isActive: false },
  { id: 3, name: "Lucia Gómez", gender: "female", email: "lucia@example.com", balance: 4200, isActive: true },
  { id: 4, name: "Pedro Ramírez", gender: "male", email: "pedro@example.com", balance: 1800, isActive: true },
  { id: 5, name: "Maria Herrera", gender: "female", email: "maria@example.com", balance: 5600, isActive: true },
  { id: 6, name: "José Torres", gender: "male", email: "jose@example.com", balance: 2700, isActive: false },
  { id: 7, name: "Claudia Pérez", gender: "female", email: "claudia@example.com", balance: 3300, isActive: true }
];

//Obtener todas las cuentas
const getAllCuentas = (req, res) => {
  res.json({
    count: cuentas.length,
    data: cuentas
  });
};

//Obtener cuenta por ID
const getCuentaById = (req, res) => {
  const id = parseInt(req.params.id);
  const cuenta = cuentas.find(c => c.id === id);

  if (cuenta) {
    res.json({ finded: true, account: cuenta });
  } else {
    res.json({ finded: false, account: null });
  }
};

//Obtener cuentas por queryParam (id, nombre o género)
const getCuentasByQuery = (req, res) => {
  const query = req.query.queryParam;
  if (!query) {
    return res.json({ finded: false, message: "Debe proporcionar un parametro de busqueda" });
  }

  const id = parseInt(query);
  let resultados = [];

  if (!isNaN(id)) {
    const cuenta = cuentas.find(c => c.id === id);
    if (cuenta) return res.json({ finded: true, account: cuenta });
  }

//Buscar por nombre o género
  resultados = cuentas.filter(
    c =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.gender.toLowerCase() === query.toLowerCase()
  );

  if (resultados.length === 1) {
    res.json({ finded: true, account: resultados[0] });
  } else if (resultados.length > 1) {
    res.json({ finded: true, data: resultados });
  } else {
    res.json({ finded: false, data: [] });
  }
};

//Calcular balance total de cuentas activas
const getCuentasBalance = (req, res) => {
  const cuentasActivas = cuentas.filter(c => c.isActive === true);

  if (cuentasActivas.length === 0) {
    return res.json({ status: false, accountBalance: 0 });
  }

  const total = cuentasActivas.reduce((sum, c) => sum + c.balance, 0);

  res.json({
    status: true,
    accountBalance: total
  });
};

module.exports = {
  getAllCuentas,
  getCuentaById,
  getCuentasByQuery,
  getCuentasBalance
};