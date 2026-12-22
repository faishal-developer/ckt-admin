import {
  DivisionOrderStat,
  LatestSearchItem,
  LatestReviewItem,
  LatestQuestionItem,
} from "@/types/dashboard";

/**
 * Metro-level mock rollup for Dhaka City (DNCC & DSCC).
 * Displayed BEFORE "Dhaka Division" in CustomersDemographicCard without
 * double-counting inside MOCK_DIVISION_ORDERS or the 8-division map.
 *
 * TODO (Backend Direction): See docs/DHAKA_CITY_BACKEND_DIRECTION.md.
 * When backend/DB is implemented, auto-identify `is_dhaka_city` and
 * `city_corporation` ("DNCC" | "DSCC" | null) from the user's selected
 * district/upazila/thana/ward/postal code:
 *  - Inside DNCC/DSCC metro thanas -> is_dhaka_city: true
 *  - Outside upazilas (Savar, Keraniganj, Dhamrai, Nawabganj, Dohar) -> false
 */
export const MOCK_DHAKA_CITY_ORDERS: DivisionOrderStat = {
  id: "city-dhaka",
  name: "Dhaka City",
  orderCount: 44,
  percentage: 22,
  pinCoordinates: { x: 250, y: 285 },
  districts: [
    { id: "cc-dncc", name: "Dhaka North (DNCC)", orderCount: 25, percentage: 12.5 },
    { id: "cc-dscc", name: "Dhaka South (DSCC)", orderCount: 19, percentage: 9.5 },
  ],
};

export const MOCK_DIVISION_ORDERS: DivisionOrderStat[] = [
  {
    id: "div-dhaka",
    name: "Dhaka Division",
    orderCount: 96,
    percentage: 48,
    pinCoordinates: { x: 250, y: 285 },
    districts: [
      { id: "dist-dhaka", name: "Dhaka", orderCount: 52, percentage: 26 },
      { id: "dist-gazipur", name: "Gazipur", orderCount: 16, percentage: 8 },
      { id: "dist-narayanganj", name: "Narayanganj", orderCount: 12, percentage: 6 },
      { id: "dist-tangail", name: "Tangail", orderCount: 6, percentage: 3 },
      { id: "dist-narsingdi", name: "Narsingdi", orderCount: 4, percentage: 2 },
      { id: "dist-manikganj", name: "Manikganj", orderCount: 3, percentage: 1.5 },
      { id: "dist-munshiganj", name: "Munshiganj", orderCount: 3, percentage: 1.5 },
    ],
  },
  {
    id: "div-chattogram",
    name: "Chattogram Division",
    orderCount: 41,
    percentage: 21,
    pinCoordinates: { x: 355, y: 385 },
    districts: [
      { id: "dist-chattogram", name: "Chattogram", orderCount: 24, percentage: 12 },
      { id: "dist-coxsbazar", name: "Cox's Bazar", orderCount: 6, percentage: 3 },
      { id: "dist-cumilla", name: "Cumilla", orderCount: 5, percentage: 2.5 },
      { id: "dist-noakhali", name: "Noakhali", orderCount: 3, percentage: 1.5 },
      { id: "dist-feni", name: "Feni", orderCount: 2, percentage: 1 },
      { id: "dist-brahmanbaria", name: "Brahmanbaria", orderCount: 1, percentage: 0.5 },
    ],
  },
  {
    id: "div-rajshahi",
    name: "Rajshahi Division",
    orderCount: 22,
    percentage: 12,
    pinCoordinates: { x: 135, y: 220 },
    districts: [
      { id: "dist-rajshahi", name: "Rajshahi", orderCount: 10, percentage: 5.5 },
      { id: "dist-bogura", name: "Bogura", orderCount: 6, percentage: 3.5 },
      { id: "dist-pabna", name: "Pabna", orderCount: 3, percentage: 1.5 },
      { id: "dist-naogaon", name: "Naogaon", orderCount: 2, percentage: 1 },
      { id: "dist-sirajganj", name: "Sirajganj", orderCount: 1, percentage: 0.5 },
    ],
  },
  {
    id: "div-khulna",
    name: "Khulna Division",
    orderCount: 15,
    percentage: 9,
    pinCoordinates: { x: 160, y: 375 },
    districts: [
      { id: "dist-khulna", name: "Khulna", orderCount: 7, percentage: 4 },
      { id: "dist-jashore", name: "Jashore", orderCount: 4, percentage: 2.5 },
      { id: "dist-kushtia", name: "Kushtia", orderCount: 2, percentage: 1.5 },
      { id: "dist-satkhira", name: "Satkhira", orderCount: 2, percentage: 1 },
    ],
  },
  {
    id: "div-barishal",
    name: "Barishal Division",
    orderCount: 27,
    percentage: 16,
    pinCoordinates: { x: 255, y: 415 },
    districts: [
      { id: "dist-barishal", name: "Barishal", orderCount: 14, percentage: 8 },
      { id: "dist-patuakhali", name: "Patuakhali", orderCount: 5, percentage: 3 },
      { id: "dist-bhola", name: "Bhola", orderCount: 4, percentage: 2.5 },
      { id: "dist-pirojpur", name: "Pirojpur", orderCount: 2, percentage: 1.5 },
      { id: "dist-barguna", name: "Barguna", orderCount: 2, percentage: 1 },
    ],
  },
  {
    id: "div-sylhet",
    name: "Sylhet Division",
    orderCount: 13,
    percentage: 6,
    pinCoordinates: { x: 385, y: 185 },
    districts: [
      { id: "dist-sylhet", name: "Sylhet", orderCount: 8, percentage: 3.5 },
      { id: "dist-moulvibazar", name: "Moulvibazar", orderCount: 3, percentage: 1.5 },
      { id: "dist-habiganj", name: "Habiganj", orderCount: 1, percentage: 0.5 },
      { id: "dist-sunamganj", name: "Sunamganj", orderCount: 1, percentage: 0.5 },
    ],
  },
  {
    id: "div-rangpur",
    name: "Rangpur Division",
    orderCount: 6,
    percentage: 3,
    pinCoordinates: { x: 145, y: 105 },
    districts: [
      { id: "dist-rangpur", name: "Rangpur", orderCount: 3, percentage: 1.5 },
      { id: "dist-dinajpur", name: "Dinajpur", orderCount: 2, percentage: 1 },
      { id: "dist-gaibandha", name: "Gaibandha", orderCount: 1, percentage: 0.5 },
    ],
  },
  {
    id: "div-mymensingh",
    name: "Mymensingh Division",
    orderCount: 5,
    percentage: 2,
    pinCoordinates: { x: 265, y: 175 },
    districts: [
      { id: "dist-mymensingh", name: "Mymensingh", orderCount: 3, percentage: 1.2 },
      { id: "dist-jamalpur", name: "Jamalpur", orderCount: 1, percentage: 0.4 },
      { id: "dist-netrokona", name: "Netrokona", orderCount: 1, percentage: 0.4 },
    ],
  },
];

export const MOCK_LATEST_SEARCHES: LatestSearchItem[] = [
  { id: "search-1", keyword: "arduino uno r3", resultCount: 24, hits: 1420 },
  { id: "search-2", keyword: "esp32 cam wifi", resultCount: 18, hits: 1250 },
  { id: "search-3", keyword: "sg90 servo motor", resultCount: 32, hits: 980 },
  { id: "search-4", keyword: "li-po battery 3s", resultCount: 14, hits: 875 },
  { id: "search-5", keyword: "l298n motor driver", resultCount: 28, hits: 760 },
  { id: "search-6", keyword: "drone frame 250", resultCount: 12, hits: 640 },
  { id: "search-7", keyword: "hc-sr04 ultrasonic", resultCount: 16, hits: 590 },
  { id: "search-8", keyword: "soldering iron 60w", resultCount: 22, hits: 510 },
  { id: "search-9", keyword: "raspberry pi 4", resultCount: 9, hits: 480 },
  { id: "search-10", keyword: "step-down converter", resultCount: 19, hits: 430 },
];

export const MOCK_LATEST_REVIEWS: LatestReviewItem[] = [
  {
    id: "rev-1",
    sku: "#P2026",
    productTitle: "Arduino UNO R3 (DIP) Made in China",
    rating: 5,
    comment:
      "Best development board for beginner electronics hobbyists. High durability and works right out of the box!",
    customerName: "Abdul Kuddus",
    createdAt: "20/12/2024, 10:24 PM",
    status: "Approved",
  },
  {
    id: "rev-2",
    sku: "#P2027",
    productTitle: "ESP32-CAM WiFi + Bluetooth Camera Module",
    rating: 4,
    comment:
      "Works like a charm with Arduino IDE. Video streaming latency over local Wi-Fi is surprisingly low.",
    customerName: "Tanvir Hasan",
    createdAt: "20/12/2024, 09:12 PM",
    status: "Approved",
  },
  {
    id: "rev-3",
    sku: "#P2028",
    productTitle: "SG90 Micro Servo 9g with Plastic Gears",
    rating: 5,
    comment:
      "Very smooth angular movement for robot arm joint. Remarkable torque for such a lightweight unit.",
    customerName: "Nazmul Hossain",
    createdAt: "20/12/2024, 08:35 PM",
    status: "Approved",
  },
  {
    id: "rev-4",
    sku: "#P2029",
    productTitle: "11.1V 2200mAh 3S 30C LiPo Battery Pack",
    rating: 5,
    comment:
      "Provides steady 15-minute flight time on my 450 quadcopter. Stable discharge without overheating.",
    customerName: "Rakibul Islam",
    createdAt: "20/12/2024, 07:45 PM",
    status: "Pending",
  },
  {
    id: "rev-5",
    sku: "#P2030",
    productTitle: "L298N Dual H-Bridge DC Stepper Driver",
    rating: 4,
    comment:
      "Heatsink keeps temperature well under control at 2A current. Solid screw terminal quality.",
    customerName: "Shahidul Alam",
    createdAt: "20/12/2024, 06:15 PM",
    status: "Pending",
  },
];

export const MOCK_LATEST_QUESTIONS: LatestQuestionItem[] = [
  {
    id: "qst-1",
    sku: "#P2026",
    productTitle: "Arduino UNO R3 (DIP) Made in China",
    question:
      "Does this board come with the standard USB Type-B programming cable included in the box?",
    customerName: "Mahmudul Haque",
    createdAt: "20/12/2024, 10:48 PM",
    status: "Pending",
  },
  {
    id: "qst-2",
    sku: "#P2027",
    productTitle: "ESP32-CAM WiFi + Bluetooth Camera Module",
    question:
      "Can I upload firmware directly using FTDI basic programmer on 3.3V logic level without external regulator?",
    customerName: "Shorif Ahmed",
    createdAt: "20/12/2024, 09:55 PM",
    status: "Approved",
  },
  {
    id: "qst-3",
    sku: "#P2028",
    productTitle: "SG90 Micro Servo 9g with Plastic Gears",
    question:
      "What is the maximum stall torque at 5V input for continuous angular load?",
    customerName: "Farhan Kabir",
    createdAt: "20/12/2024, 08:40 PM",
    status: "Approved",
  },
  {
    id: "qst-4",
    sku: "#P2029",
    productTitle: "11.1V 2200mAh 3S 30C LiPo Battery Pack",
    question:
      "What connector comes pre-soldered on this battery pack (XT60 or Deans T-Plug)?",
    customerName: "Jashim Uddin",
    createdAt: "20/12/2024, 07:50 PM",
    status: "Pending",
  },
  {
    id: "qst-5",
    sku: "#P2030",
    productTitle: "L298N Dual H-Bridge DC Stepper Driver",
    question:
      "Can this module drive two 12V NEMA 17 stepper motors simultaneously in full-step mode?",
    customerName: "Mehedi Hasan",
    createdAt: "20/12/2024, 06:30 PM",
    status: "Approved",
  },
];
