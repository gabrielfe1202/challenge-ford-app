const API_BASE_URL =
  'https://cars-mock-api-manus.free.beeceptor.com/api';


export async function getCars() {
  try {
    const response = await fetch(
      `${API_BASE_URL}/cars`
    );

    if (!response.ok) {
      throw new Error("Erro ao buscar veículos");
    }

    return await response.json();
  } catch (error) {
    console.error(
      'Erro ao buscar carros:',
      error
    );

    return [];
  }
}

export async function getCarByName(nome) {
  try {
    const response = await fetch(`${API_BASE_URL}/cars`);

    if (!response.ok) {
      throw new Error("Erro ao buscar veículos");
    }

    const cars = await response.json();
    return cars.find((carro) =>
      carro.nome.toLowerCase().includes(nome.toLowerCase())
    );
  } catch (error) {
    console.error("Erro ao buscar carro:", error);
    return null;
  }
}

export async function getSimilarCars(
  categoria,
  id
) {
  try {
    const response = await fetch(`${API_BASE_URL}/cars`);

    if (!response.ok) {
      throw new Error("Erro ao buscar veículos");
    }

    const cars = await response.json();
    return cars.filter(
      (carro) => carro.categoria === categoria && carro.id !== id
    );
  } catch (error) {
    console.error("Erro ao buscar similares:", error);
    return [];
  }
}

export async function getBrands() {
  try {
    const response = await fetch(`${API_BASE_URL}/cars`);

    if (!response.ok) {
      throw new Error("Erro ao buscar veículos");
    }

    const cars = await response.json();
    const brands = [...new Set(cars.map((carro) => carro.marca))];
    return brands;
  } catch (error) {
    console.error("Erro ao buscar marcas:", error);
    return [];
  }
}

export async function checkApiHealth() {
  return {
    status: 'UP',
  };
}
