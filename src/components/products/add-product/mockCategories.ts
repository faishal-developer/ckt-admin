// admin/src/components/products/add-product/mockCategories.ts
import { CategoryNode, MediaAsset } from "./types";

export const MOCK_CATEGORY_TREE: CategoryNode[] = [
  {
    id: "cat-dev-boards",
    name: "Development Boards & Kits",
    level: 0,
    children: [
      {
        id: "cat-arduino",
        name: "Arduino Ecosystem",
        level: 1,
        parentId: "cat-dev-boards",
        children: [
          { id: "cat-arduino-uno", name: "Arduino Uno & Compatibles", level: 2, parentId: "cat-arduino" },
          { id: "cat-arduino-nano", name: "Arduino Nano & Mini", level: 2, parentId: "cat-arduino" },
          { id: "cat-arduino-mega", name: "Arduino Mega 2560", level: 2, parentId: "cat-arduino" },
          { id: "cat-arduino-shields", name: "Shields & Expansion Boards", level: 2, parentId: "cat-arduino" },
        ],
      },
      {
        id: "cat-esp",
        name: "ESP32 & NodeMCU",
        level: 1,
        parentId: "cat-dev-boards",
        children: [
          { id: "cat-esp32", name: "ESP32 Dev Boards", level: 2, parentId: "cat-esp" },
          { id: "cat-esp8266", name: "ESP8266 & NodeMCU V3", level: 2, parentId: "cat-esp" },
          { id: "cat-esp-cam", name: "ESP32-CAM AI Camera", level: 2, parentId: "cat-esp" },
        ],
      },
      {
        id: "cat-pi",
        name: "Raspberry Pi & SBC",
        level: 1,
        parentId: "cat-dev-boards",
        children: [
          { id: "cat-pi-5", name: "Raspberry Pi 5", level: 2, parentId: "cat-pi" },
          { id: "cat-pi-pico", name: "Raspberry Pi Pico / W", level: 2, parentId: "cat-pi" },
        ],
      },
    ],
  },
  {
    id: "cat-sensors",
    name: "Sensors & Detectors",
    level: 0,
    children: [
      {
        id: "cat-env-sensors",
        name: "Environmental Sensors",
        level: 1,
        parentId: "cat-sensors",
        children: [
          { id: "cat-dht11", name: "Temperature & Humidity (DHT11/22)", level: 2, parentId: "cat-env-sensors" },
          { id: "cat-gas", name: "Gas & Smoke (MQ-Series)", level: 2, parentId: "cat-env-sensors" },
          { id: "cat-baro", name: "Barometric Pressure (BMP280)", level: 2, parentId: "cat-env-sensors" },
        ],
      },
      {
        id: "cat-motion-sensors",
        name: "Motion & Distance",
        level: 1,
        parentId: "cat-sensors",
        children: [
          { id: "cat-ultrasonic", name: "Ultrasonic HC-SR04", level: 2, parentId: "cat-motion-sensors" },
          { id: "cat-pir", name: "PIR Motion HC-SR501", level: 2, parentId: "cat-motion-sensors" },
          { id: "cat-imu", name: "Gyro & Accelerometer (MPU6050)", level: 2, parentId: "cat-motion-sensors" },
        ],
      },
    ],
  },
  {
    id: "cat-robotics",
    name: "Robotics, Motors & Drivers",
    level: 0,
    children: [
      {
        id: "cat-motors",
        name: "Motors & Actuators",
        level: 1,
        parentId: "cat-robotics",
        children: [
          { id: "cat-servo", name: "Servo Motors (SG90, MG996R)", level: 2, parentId: "cat-motors" },
          { id: "cat-stepper", name: "Stepper Motors (NEMA 17/23)", level: 2, parentId: "cat-motors" },
          { id: "cat-gear", name: "TT Gear Motors & Wheels", level: 2, parentId: "cat-motors" },
        ],
      },
      {
        id: "cat-drivers",
        name: "Motor Drivers & Controllers",
        level: 1,
        parentId: "cat-robotics",
        children: [
          { id: "cat-l298n", name: "L298N Dual H-Bridge Driver", level: 2, parentId: "cat-drivers" },
          { id: "cat-a4988", name: "A4988 / DRV8825 Stepper Drivers", level: 2, parentId: "cat-drivers" },
        ],
      },
    ],
  },
  {
    id: "cat-power",
    name: "Power Supply, Batteries & Solar",
    level: 0,
    children: [
      {
        id: "cat-lithium",
        name: "Lithium Batteries & Chargers",
        level: 1,
        parentId: "cat-power",
        children: [
          { id: "cat-18650", name: "18650 Li-ion Cells & Holders", level: 2, parentId: "cat-lithium" },
          { id: "cat-bms", name: "BMS Protection Boards (1S-4S)", level: 2, parentId: "cat-lithium" },
          { id: "cat-tp4056", name: "TP4056 1A Charging Modules", level: 2, parentId: "cat-lithium" },
        ],
      },
      {
        id: "cat-converters",
        name: "Voltage Regulators & Buck/Boost",
        level: 1,
        parentId: "cat-power",
        children: [
          { id: "cat-lm2596", name: "LM2596 Step-Down Buck Converter", level: 2, parentId: "cat-converters" },
          { id: "cat-mt3608", name: "MT3608 Step-Up Boost Converter", level: 2, parentId: "cat-converters" },
        ],
      },
    ],
  },
];

export const MOCK_BRANDS: string[] = [
  "Arduino",
  "Espressif",
  "Raspberry Pi",
  "Circuit Point BD",
  "Waveshare",
  "Seeed Studio",
  "SparkFun",
  "Adafruit",
  "STMicroelectronics",
  "Texas Instruments",
  "Pololu",
  "Elecrow",
];

export const MOCK_MEDIA_GALLERY: MediaAsset[] = [
  {
    id: "med-1",
    url: "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=400&auto=format&fit=crop&q=60",
    name: "Arduino UNO R3 Board",
    type: "image",
    size: "185 KB",
  },
  {
    id: "med-2",
    url: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&auto=format&fit=crop&q=60",
    name: "ESP32 NodeMCU Module",
    type: "image",
    size: "210 KB",
  },
  {
    id: "med-3",
    url: "https://images.unsplash.com/photo-1563770660941-20978e870e26?w=400&auto=format&fit=crop&q=60",
    name: "Electronic Components Kit",
    type: "image",
    size: "340 KB",
  },
  {
    id: "med-4",
    url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&auto=format&fit=crop&q=60",
    name: "Robotics Breadboard Wiring",
    type: "image",
    size: "412 KB",
  },
  {
    id: "med-5",
    url: "https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?w=400&auto=format&fit=crop&q=60",
    name: "Circuit PCB Close-up",
    type: "image",
    size: "298 KB",
  },
  {
    id: "med-6",
    url: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=400&auto=format&fit=crop&q=60",
    name: "Servo Motor Testing",
    type: "image",
    size: "305 KB",
  },
];

// Contextual English to Bangla dictionary & transliterator for instant seamless translations
export function mockTranslateEnToBn(text: string): string {
  if (!text) return "";
  const dictionary: Record<string, string> = {
    "arduino": "আরডুইনো",
    "uno": "ইউনো",
    "r3": "আর৩",
    "dip": "ডিআইপি",
    "cable": "ক্যাবল",
    "board": "বোর্ড",
    "development": "ডেভেলপমেন্ট",
    "module": "মডিউল",
    "sensor": "সেন্সর",
    "motor": "মোটর",
    "driver": "ড্রাইভার",
    "robotics": "রোবোটিক্স",
    "automation": "অটোমেশন",
    "project": "প্রজেক্ট",
    "kit": "কিট",
    "electronic": "ইলেকট্রনিক",
    "components": "কম্পোনেন্টস",
    "power": "পাওয়ার",
    "supply": "সাপ্লাই",
    "battery": "ব্যাটারি",
    "charger": "চার্জার",
    "controller": "কন্ট্রোলার",
    "wireless": "ওয়্যারলেস",
    "bluetooth": "ব্লুটুথ",
    "wifi": "ওয়াই-ফাই",
    "high": "উচ্চ",
    "quality": "মানের",
    "original": "অরিজিনাল",
    "made": "নির্মিত",
    "italy": "ইতালি",
    "warranty": "ওয়ারেন্টি",
    "features": "বৈশিষ্ট্য",
    "specifications": "স্পেসিফিকেশন",
  };

  const words = text.split(/\s+/);
  const translated = words.map((w) => {
    const clean = w.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (dictionary[clean]) {
      return dictionary[clean];
    }
    // Return original if no translation dictionary hit
    return w;
  });

  return translated.join(" ");
}
