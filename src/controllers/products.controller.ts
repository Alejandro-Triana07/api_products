import { Request, Response } from "express";
import { products } from "../data/products";
import { Product } from "../interfaces/Product";

// GET /products
export const getProducts = (req: Request, res: Response) => {
  let filtered = [...products];

  const { category, minPrice, maxPrice } = req.query;

  // Filtro por categoría
  if (category) {
    filtered = filtered.filter(p => p.category === String(category));
  }

  // Validaciones numéricas
  if (minPrice !== undefined) {
    if (isNaN(Number(minPrice))) {
      return res.status(400).json({ error: "minPrice must be a number" });
    }
    filtered = filtered.filter(p => p.price >= Number(minPrice));
  }

  if (maxPrice !== undefined) {
    if (isNaN(Number(maxPrice))) {
      return res.status(400).json({ error: "maxPrice must be a number" });
    }
    filtered = filtered.filter(p => p.price <= Number(maxPrice));
  }

  return res.json(filtered);
};

// GET /products/:id
export const getProductById = (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: "ID must be a number" });
  }

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  return res.json(product);
};

// POST /products
export const createProduct = (req: Request, res: Response) => {
  const { name, price, category } = req.body;

  if (!name || !price || !category) {
    return res.status(400).json({ error: "name, price and category are required" });
  }

  const newProduct: Product = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    name,
    price,
    category
  };

  products.push(newProduct);

  return res.status(201).json(newProduct);
};

// PUT /products/:id
export const updateProduct = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  const { name, price, category } = req.body;

  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (category !== undefined) product.category = category;

  return res.json(product);
};

// DELETE /products/:id
export const deleteProduct = (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const exists = products.some(p => p.id === id);

  if (!exists) {
    return res.status(404).json({ error: "Product not found" });
  }

  // Reescribimos el array excluyendo el id
  const index = products.findIndex(p => p.id === id);
  products.splice(index, 1);

  return res.json({ message: "Product deleted successfully" });
};
