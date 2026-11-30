import { tool } from "langchain";
import { z } from "zod";

// Fictional store product catalogue.
export const products = [
  {
    id: 1,
    name: "Lenovo IdeaPad",
    category: "laptop",
    price: 45000,
    stock: 8,
    ram: "8GB",
  },
  {
    id: 2,
    name: "ASUS Vivobook",
    category: "laptop",
    price: 55000,
    stock: 5,
    ram: "16GB",
  },
  {
    id: 3,
    name: "MacBook Air",
    category: "laptop",
    price: 90000,
    stock: 3,
    ram: "16GB",
  },
  {
    id: 4,
    name: "Dell Inspiron",
    category: "laptop",
    price: 60000,
    stock: 0,
    ram: "16GB",
  },
  {
    id: 5,
    name: "Logitech Mouse",
    category: "accessories",
    price: 1500,
    stock: 20,
  },
  {
    id: 6,
    name: "Mechanical Keyboard",
    category: "accessories",
    price: 3500,
    stock: 12,
  },
];

// 1. Search for a product by name.
export function searchProduct(productName) {
  const normalizedName = productName.toLowerCase().trim();

  const product = products.find(
    (item) =>
      item.name.toLowerCase() === normalizedName
  );

  if (!product) {
    return {
      found: false,
      message: `Product "${productName}" was not found in the store catalogue.`,
    };
  }

  return {
    found: true,
    ...product,
  };
}

// 2. Filter products by category, price and RAM.
export function filterProducts(
  category,
  maxPrice,
  minRamGB
) {
  const normalizedCategory = category.toLowerCase().trim();

  return products.filter((product) => {
    const categoryMatch =
      product.category === normalizedCategory;

    const priceMatch = product.price <= maxPrice;

    const ramMatch =
      minRamGB === undefined ||
      (
        product.ram !== undefined &&
        parseInt(product.ram, 10) >= minRamGB
      );

    return categoryMatch && priceMatch && ramMatch;
  });
}

// 3. Check stock for a product.
export function checkStock(productName) {
  const product = searchProduct(productName);

  if (!product.found) {
    return product;
  }

  return {
    name: product.name,
    stock: product.stock,
    available: product.stock > 0,
    message:
      product.stock > 0
        ? `${product.name} is available. ${product.stock} units are in stock.`
        : `${product.name} is currently out of stock.`,
  };
}

// Custom LangChain Tool 1: Product lookup.
export const searchProductTool = tool(
  async ({ productName }) => {
    console.log(
      `[TOOL EXECUTED] search_product | product: ${productName}`
    );

    return searchProduct(productName);
  },
  {
    name: "search_product",
    description:
      "Searches the internal store catalogue for an exact product name and returns its price, specifications and stock information. Use this when a user asks about a specific product or its price.",
    schema: z.object({
      productName: z
        .string()
        .min(1)
        .describe(
          "The exact product name to search for, such as Lenovo IdeaPad, ASUS Vivobook, MacBook Air, Dell Inspiron, Logitech Mouse or Mechanical Keyboard."
        ),
    }),
  }
);

// Custom LangChain Tool 2: Product filtering.
export const filterProductsTool = tool(
  async ({ category, maxPrice, minRamGB }) => {
    console.log(
      `[TOOL EXECUTED] filter_products | category: ${category} | maxPrice: ${maxPrice} | minRamGB: ${minRamGB ?? "not specified"}`
    );

    return filterProducts(
      category,
      maxPrice,
      minRamGB
    );
  },
  {
    name: "filter_products",
    description:
      "Filters internal store products by category, maximum price and optional minimum RAM. The maximum price is inclusive. Use this when the user provides product-category, budget or RAM requirements. Returns matching products including stock information, so you must not recommend out-of-stock products as immediately purchasable.",
    schema: z.object({
      category: z
        .string()
        .min(1)
        .describe(
          "The product category, such as laptop or accessories."
        ),
      maxPrice: z
        .number()
        .finite()
        .nonnegative()
        .describe(
          "The maximum acceptable product price in INR. Products priced exactly at this amount are included."
        ),
      minRamGB: z
        .number()
        .int()
        .positive()
        .optional()
        .describe(
          "The minimum RAM capacity in GB. Optional. Products without RAM information do not qualify when this requirement is specified."
        ),
    }),
  }
);

// Custom LangChain Tool 3: Stock check.
export const checkStockTool = tool(
  async ({ productName }) => {
    console.log(
      `[TOOL EXECUTED] check_stock | product: ${productName}`
    );

    return checkStock(productName);
  },
  {
    name: "check_stock",
    description:
      "Checks the internal store inventory for a named product and returns its stock quantity and availability. Use this when a user asks whether a product is available or in stock.",
    schema: z.object({
      productName: z
        .string()
        .min(1)
        .describe(
          "The product name to check for availability."
        ),
    }),
  }
);