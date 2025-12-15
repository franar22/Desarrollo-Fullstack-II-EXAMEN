import type { ProductProps } from '../interfaces/products.interfaces';
import { productsData } from './products.data';

const STORAGE_KEY = "nm_products_v1";

// Cargar productos desde localStorage o usar los datos iniciales
function loadProducts(): ProductProps[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data) as ProductProps[];
    }
    // Si no hay datos, inicializar con los productos por defecto
    saveProducts(productsData);
    return productsData;
  } catch {
    return productsData;
  }
}

// Guardar productos en localStorage
function saveProducts(products: ProductProps[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

// Obtener todos los productos
export function getAllProducts(): ProductProps[] {
  return loadProducts();
}

// Obtener un producto por ID
export function getProductById(id: number): ProductProps | null {
  const products = loadProducts();
  return products.find(p => p.id === id) || null;
}

// Crear un nuevo producto
export function createProduct(product: Omit<ProductProps, 'id'>): ProductProps {
  const products = loadProducts();
  
  // Generar un nuevo ID (el máximo ID + 1)
  const maxId = products.length > 0 
    ? Math.max(...products.map(p => p.id)) 
    : 0;
  const newId = maxId + 1;

  const newProduct: ProductProps = {
    ...product,
    id: newId,
  };

  products.push(newProduct);
  saveProducts(products);
  return newProduct;
}

// Actualizar un producto existente
export function updateProduct(id: number, updates: Partial<Omit<ProductProps, 'id'>>): ProductProps | null {
  const products = loadProducts();
  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return null;
  }

  products[index] = {
    ...products[index],
    ...updates,
    id, // Asegurar que el ID no cambie
  };

  saveProducts(products);
  return products[index];
}

// Eliminar un producto
export function deleteProduct(id: number): boolean {
  const products = loadProducts();
  const filtered = products.filter(p => p.id !== id);

  if (filtered.length === products.length) {
    return false; // No se encontró el producto
  }

  saveProducts(filtered);
  return true;
}

