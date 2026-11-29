// admin/src/components/combos/mockCatalogProducts.ts
import { ComboPackageItem } from "./types";

export interface CatalogProduct {
  id: string;
  title: string;
  sku: string;
  category: string;
  regularPrice: number;
  standalonePrice: number;
  stock: number;
  imageUrl?: string;
}

export const MOCK_CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: "prod-1",
    title: "Arduino UNO R3 DIP (Original ATMega328P)",
    sku: "cpbd-uno-r3-dip",
    category: "Microcontrollers",
    regularPrice: 100,
    standalonePrice: 80, // Standalone discount is 80, but MUST enter combo at 100
    stock: 55,
    imageUrl: "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=200&auto=format&fit=crop&q=60",
  },
  {
    id: "prod-2",
    title: "USB 2.0 A-to-B High Speed Cable (1.5M)",
    sku: "cpbd-usb-ab-15m",
    category: "Cables",
    regularPrice: 100,
    standalonePrice: 100,
    stock: 120,
    imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=200&auto=format&fit=crop&q=60",
  },
  {
    id: "prod-3",
    title: "16x2 I2C Blue Backlight LCD Module",
    sku: "cpbd-lcd-1602-i2c",
    category: "Displays",
    regularPrice: 280,
    standalonePrice: 250,
    stock: 45,
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&auto=format&fit=crop&q=60",
  },
  {
    id: "prod-4",
    title: "SG90 9g Micro Servo Motor 180°",
    sku: "cpbd-servo-sg90",
    category: "Motors",
    regularPrice: 160,
    standalonePrice: 140,
    stock: 80,
    imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=200&auto=format&fit=crop&q=60",
  },
  {
    id: "prod-5",
    title: "HC-SR04 Ultrasonic Distance Sensor",
    sku: "cpbd-hc-sr04",
    category: "Sensors",
    regularPrice: 120,
    standalonePrice: 110,
    stock: 65,
    imageUrl: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=200&auto=format&fit=crop&q=60",
  },
  {
    id: "prod-6",
    title: "NodeMCU ESP8266 CP2102 Wireless Board",
    sku: "cpbd-nodemcu-cp2102",
    category: "Wireless",
    regularPrice: 380,
    standalonePrice: 340,
    stock: 42,
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&auto=format&fit=crop&q=60",
  },
  {
    id: "prod-7",
    title: "DHT22 High-Precision Digital Temp & Humidity Sensor",
    sku: "cpbd-dht22-module",
    category: "Sensors",
    regularPrice: 380,
    standalonePrice: 350,
    stock: 28,
    imageUrl: "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=200&auto=format&fit=crop&q=60",
  },
  {
    id: "prod-8",
    title: "0.96 inch I2C OLED Display (128x64 White)",
    sku: "cpbd-oled-096-white",
    category: "Displays",
    regularPrice: 280,
    standalonePrice: 260,
    stock: 50,
    imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=200&auto=format&fit=crop&q=60",
  },
  {
    id: "prod-9",
    title: "400 Tie-Point Solderless Breadboard",
    sku: "cpbd-breadboard-400",
    category: "Prototyping",
    regularPrice: 90,
    standalonePrice: 85,
    stock: 90,
    imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=200&auto=format&fit=crop&q=60",
  },
  {
    id: "prod-10",
    title: "ESP32-WROOM-32D Development Board (Type-C)",
    sku: "cpbd-esp32-wroom-32d",
    category: "Wireless",
    regularPrice: 580,
    standalonePrice: 520,
    stock: 35,
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&auto=format&fit=crop&q=60",
  },
  {
    id: "prod-11",
    title: "Raspberry Pi 5 Model B (8GB RAM UK)",
    sku: "cpbd-rpi5-8gb",
    category: "Raspberry Pi",
    regularPrice: 11500,
    standalonePrice: 11000,
    stock: 18,
    imageUrl: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=200&auto=format&fit=crop&q=60",
  },
  {
    id: "prod-12",
    title: "Raspberry Pi 5 Active Cooler",
    sku: "cpbd-rpi5-active-cooler",
    category: "Cooling",
    regularPrice: 850,
    standalonePrice: 800,
    stock: 32,
    imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=200&auto=format&fit=crop&q=60",
  },
];

export function toComboItem(product: CatalogProduct, quantity = 1): ComboPackageItem {
  return {
    productId: product.id,
    title: product.title,
    sku: product.sku,
    category: product.category,
    regularPrice: product.regularPrice,
    standalonePrice: product.standalonePrice,
    quantity,
    stock: product.stock,
    imageUrl: product.imageUrl,
  };
}
