export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: number;
  stock: number;
}

export const products: Product[] = [
  {
    id: 1,
    title: "Wireless Bluetooth Headphones",
    price: 99.99,
    description:
      "Premium noise-cancelling wireless headphones with 30-hour battery life and superior sound quality.",
    category: "electronics",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    rating: 4.5,
    stock: 25,
  },
  {
    id: 2,
    title: "Smart Watch Pro",
    price: 299.99,
    description:
      "Advanced fitness tracking, heart rate monitoring, and smartphone notifications in a sleek design.",
    category: "electronics",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
    rating: 4.8,
    stock: 15,
  },
  {
    id: 3,
    title: "Laptop Stand Aluminum",
    price: 49.99,
    description:
      "Ergonomic laptop stand with adjustable height and angle for better posture and cooling.",
    category: "accessories",
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
    rating: 4.3,
    stock: 40,
  },
  {
    id: 4,
    title: "Mechanical Keyboard RGB",
    price: 129.99,
    description:
      "Professional gaming keyboard with customizable RGB lighting and tactile mechanical switches.",
    category: "electronics",
    image:
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&h=500&fit=crop",
    rating: 4.6,
    stock: 30,
  },
  {
    id: 5,
    title: "Wireless Mouse",
    price: 39.99,
    description:
      "Precision wireless mouse with ergonomic design and long battery life.",
    category: "accessories",
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop",
    rating: 4.4,
    stock: 50,
  },
  {
    id: 6,
    title: "USB-C Hub 7-in-1",
    price: 59.99,
    description:
      "Multi-port USB-C hub with HDMI, USB 3.0, SD card reader, and ethernet port.",
    category: "accessories",
    image:
      "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop",
    rating: 4.2,
    stock: 35,
  },
  {
    id: 7,
    title: "Portable SSD 1TB",
    price: 149.99,
    description:
      "Ultra-fast portable solid-state drive with USB-C connectivity and rugged design.",
    category: "storage",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500&h=500&fit=crop",
    rating: 4.7,
    stock: 20,
  },
  {
    id: 8,
    title: "Webcam 4K Ultra HD",
    price: 89.99,
    description:
      "Professional 4K webcam with auto-focus, noise reduction, and adjustable field of view.",
    category: "electronics",
    image:
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=500&fit=crop",
    rating: 4.5,
    stock: 18,
  },
  {
    id: 9,
    title: "Phone Case Premium",
    price: 24.99,
    description:
      "Slim protective case with military-grade drop protection and wireless charging support.",
    category: "accessories",
    image:
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&h=500&fit=crop",
    rating: 4.1,
    stock: 100,
  },
  {
    id: 10,
    title: "Desk Lamp LED",
    price: 44.99,
    description:
      "Adjustable LED desk lamp with multiple brightness levels and color temperatures.",
    category: "home",
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500&h=500&fit=crop",
    rating: 4.4,
    stock: 45,
  },
  {
    id: 11,
    title: "Bluetooth Speaker Portable",
    price: 79.99,
    description:
      "Waterproof portable speaker with 360° sound and 24-hour battery life.",
    category: "electronics",
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop",
    rating: 4.6,
    stock: 28,
  },
  {
    id: 12,
    title: "Cable Organizer Set",
    price: 19.99,
    description:
      "Complete cable management solution with clips, sleeves, and velcro straps.",
    category: "accessories",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop",
    rating: 4.0,
    stock: 75,
  },
];

export const getProducts = (): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 500);
  });
};

export const getProductById = (id: number): Promise<Product | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find((p) => p.id === id));
    }, 300);
  });
};

export const getProductsByCategory = (category: string): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (category === "all") {
        resolve(products);
      } else {
        resolve(products.filter((p) => p.category === category));
      }
    }, 500);
  });
};

export const categories = [
  { value: "all", label: "All Products" },
  { value: "electronics", label: "Electronics" },
  { value: "accessories", label: "Accessories" },
  { value: "storage", label: "Storage" },
  { value: "home", label: "Home" },
];
