export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  image: string;
  price: number;
  rating: number;
  description: string;
  specs: Record<string, string>;
  inStock: boolean;
  featured: boolean;
}

export const products: Product[] = [
  // PROCESSORS
  {
    id: "proc-001",
    name: "AMD Ryzen 7 5800X Processor",
    category: "Processors",
    subcategory: "AMD",
    image: "https://www.gamestreet.lk/images/products/2850.jpg",
    price: 75000,
    rating: 4.8,
    description: "8 cores and 16 processing threads, bundled with the AMD Wraith Prism cooler.",
    specs: {
      "Cores": "8",
      "Threads": "16",
      "Base Clock": "3.8GHz",
      "Max Boost": "4.7GHz",
      "TDP": "105W",
      "Socket": "AM4"
    },
    inStock: true,
    featured: true
  },
  {
    id: "proc-002",
    name: "Intel Core i9-12900K Processor",
    category: "Processors",
    subcategory: "Intel",
    image: "https://www.tulipcom.lk/public/dbimages/product/1675833841_pdt_1.jpg",
    price: 120000,
    rating: 4.9,
    description: "Intel's flagship desktop processor with 16 cores (8 Performance, 8 Efficient) and 24 threads.",
    specs: {
      "Cores": "16 (8P+8E)",
      "Threads": "24",
      "Base Clock": "3.2GHz (P-cores), 2.4GHz (E-cores)",
      "Turbo Boost": "5.2GHz",
      "TDP": "125W",
      "Socket": "LGA 1700"
    },
    inStock: true,
    featured: true
  },
  {
    id: "proc-003",
    name: "AMD Ryzen 9 5900X Processor",
    category: "Processors",
    subcategory: "AMD",
    image: "https://www.tulipcom.lk/public/dbimages/product/1636027793_pdt_1.jpg",
    price: 95000,
    rating: 4.9,
    description: "12 cores and 24 processing threads for demanding workloads and high-end gaming.",
    specs: {
      "Cores": "12",
      "Threads": "24",
      "Base Clock": "3.7GHz",
      "Max Boost": "4.8GHz",
      "TDP": "105W",
      "Socket": "AM4"
    },
    inStock: true,
    featured: false
  },
  {
    id: "proc-004",
    name: "Intel Core i5-12600K Processor",
    category: "Processors",
    subcategory: "Intel",
    image: "https://computermania.com.bd/wp-content/uploads/2025/02/5-1-600x600.webp",
    price: 65000,
    rating: 4.7,
    description: "Mid-range Intel processor with 10 cores (6P+4E) and 16 threads, perfect for gaming and productivity.",
    specs: {
      "Cores": "10 (6P+4E)",
      "Threads": "16",
      "Base Clock": "3.7GHz (P-cores), 2.8GHz (E-cores)",
      "Turbo Boost": "4.9GHz",
      "TDP": "125W",
      "Socket": "LGA 1700"
    },
    inStock: true,
    featured: false
  },
  {
    id: "proc-005",
    name: "AMD Ryzen 5 5600X Processor",
    category: "Processors",
    subcategory: "AMD",
    image: "https://www.tulipcom.lk/public/dbimages/product/1636024852_pdt_1.jpg",
    price: 48000,
    rating: 4.8,
    description: "6-core, 12-thread processor with excellent gaming performance and efficiency.",
    specs: {
      "Cores": "6",
      "Threads": "12",
      "Base Clock": "3.7GHz",
      "Max Boost": "4.6GHz",
      "TDP": "65W",
      "Socket": "AM4"
    },
    inStock: true,
    featured: false
  },
  {
    id: "proc-006",
    name: "Intel Core i7-13700K Processor",
    category: "Processors",
    subcategory: "Intel",
    image: "https://www.tulipcom.lk/public/dbimages/product/1732602318_pdt_1.jpg",
    price: 89000,
    rating: 4.8,
    description: "Advanced desktop processor with 16 cores (8P+8E) and 24 threads for exceptional multitasking.",
    specs: {
      "Cores": "16 (8P+8E)",
      "Threads": "24",
      "Base Clock": "3.4GHz (P-cores), 2.5GHz (E-cores)",
      "Turbo Boost": "5.4GHz",
      "TDP": "125W",
      "Socket": "LGA 1700"
    },
    inStock: true,
    featured: false
  },
  
  // MOTHERBOARDS
  {
    id: "mobo-001",
    name: "ASUS ROG Strix B550-F Gaming Motherboard",
    category: "Motherboards",
    subcategory: "AMD",
    image: "https://dlcdnwebimgs.asus.com/files/media/A9730D0E-D1A6-40C1-9282-F1BA1B13BFB4/v2/img/spec/connectivity_m.jpg",
    price: 45000,
    rating: 4.7,
    description: "AMD B550 ATX gaming motherboard with PCIe 4.0, robust power delivery, WiFi 6, 2.5 Gb Ethernet, and Aura Sync RGB.",
    specs: {
      "Socket": "AM4",
      "Chipset": "AMD B550",
      "Memory": "4x DIMM, Max. 128GB, DDR4",
      "Expansion Slots": "2x PCIe 4.0/3.0 x16, 3x PCIe 3.0 x1",
      "Storage": "2x M.2 Socket 3, 6x SATA 6Gb/s",
      "WiFi": "WiFi 6 (802.11ax)"
    },
    inStock: true,
    featured: true
  },
  {
    id: "mobo-002",
    name: "MSI MPG Z690 EDGE WiFi Motherboard",
    category: "Motherboards",
    subcategory: "Intel",
    image: "https://m.media-amazon.com/images/I/91P4WhdjpnL._AC_SL1500_.jpg",
    price: 65000,
    rating: 4.8,
    description: "Intel Z690 ATX gaming motherboard supporting 12th Gen processors with DDR5 memory and PCIe 5.0.",
    specs: {
      "Socket": "LGA 1700",
      "Chipset": "Intel Z690",
      "Memory": "4x DIMM, Max. 128GB, DDR5",
      "Expansion Slots": "1x PCIe 5.0 x16, 1x PCIe 3.0 x16, 2x PCIe 3.0 x1",
      "Storage": "4x M.2 slots, 6x SATA 6Gb/s",
      "WiFi": "WiFi 6E (802.11ax)"
    },
    inStock: true,
    featured: false
  },
  {
    id: "mobo-003",
    name: "Gigabyte X570 AORUS Elite Motherboard",
    category: "Motherboards",
    subcategory: "AMD",
    image: "https://static.gigabyte.com/StaticFile/Image/Global/d80d67727be49e1907ff93e35971ddb5/Product/22422",
    price: 55000,
    rating: 4.6,
    description: "AMD X570 ATX gaming motherboard with advanced thermal design and RGB Fusion 2.0.",
    specs: {
      "Socket": "AM4",
      "Chipset": "AMD X570",
      "Memory": "4x DIMM, Max. 128GB, DDR4",
      "Expansion Slots": "1x PCIe 4.0 x16, 1x PCIe 4.0 x4, 2x PCIe 4.0 x1",
      "Storage": "2x M.2 Socket 3, 6x SATA 6Gb/s",
      "Audio": "Realtek ALC1200 codec"
    },
    inStock: true,
    featured: false
  },
  {
    id: "mobo-004",
    name: "ASRock B660M Pro RS Motherboard",
    category: "Motherboards",
    subcategory: "Intel",
    image: "https://www.asrock.com/mb/features/POLYRGBLED-B660M%20Pro%20RS_mobile.png",
    price: 28000,
    rating: 4.3,
    description: "Affordable Intel B660 Micro-ATX motherboard with solid features for mainstream builds.",
    specs: {
      "Socket": "LGA 1700",
      "Chipset": "Intel B660",
      "Memory": "2x DIMM, Max. 64GB, DDR4",
      "Expansion Slots": "1x PCIe 4.0 x16, 1x PCIe 3.0 x1",
      "Storage": "1x M.2 slot, 4x SATA 6Gb/s",
      "Form Factor": "Micro-ATX"
    },
    inStock: true,
    featured: false
  },
  {
    id: "mobo-005",
    name: "MSI MAG B550 TOMAHAWK Motherboard",
    category: "Motherboards",
    subcategory: "AMD",
    image: "https://m.media-amazon.com/images/I/910jyKG9QlL._AC_SL1500_.jpg",
    price: 42000,
    rating: 4.7,
    description: "Military-style B550 ATX motherboard with extended heatsink design and premium power delivery.",
    specs: {
      "Socket": "AM4",
      "Chipset": "AMD B550",
      "Memory": "4x DIMM, Max. 128GB, DDR4",
      "Expansion Slots": "2x PCIe 4.0/3.0 x16, 3x PCIe 3.0 x1",
      "Storage": "2x M.2 slots, 6x SATA 6Gb/s",
      "LAN": "2.5G + Gigabit LAN"
    },
    inStock: true,
    featured: false
  },
  {
    id: "mobo-006",
    name: "ASUS PRIME Z790-P Motherboard",
    category: "Motherboards",
    subcategory: "Intel",
    image: "https://dlcdnwebimgs.asus.com/files/media/45089cfb-95c6-4cde-b5c7-1814b583ccad/img/new_product_imgs/02_Cooling/Cooler_by_design/fan_1.png",
    price: 58000,
    rating: 4.5,
    description: "ASUS PRIME series motherboard with comprehensive cooling and next-gen connectivity for 13th Gen Intel CPUs.",
    specs: {
      "Socket": "LGA 1700",
      "Chipset": "Intel Z790",
      "Memory": "4x DIMM, Max. 128GB, DDR5",
      "Expansion Slots": "1x PCIe 5.0 x16, 2x PCIe 3.0 x1",
      "Storage": "4x M.2 slots, 4x SATA 6Gb/s",
      "USB": "USB 3.2 Gen 2x2 Type-C"
    },
    inStock: true,
    featured: false
  },
  
  // GRAPHICS CARDS
  {
    id: "gpu-001",
    name: "NVIDIA GeForce RTX 3080 Graphics Card",
    category: "Graphics Cards",
    subcategory: "NVIDIA",
    image: "https://www.gamestreet.lk/images/products/2586.jpg",
    price: 180000,
    rating: 4.9,
    description: "NVIDIA's flagship gaming GPU powered by Ampere architecture, with 10GB GDDR6X memory for ultimate gaming performance.",
    specs: {
      "CUDA Cores": "8704",
      "Memory": "10GB GDDR6X",
      "Memory Interface": "320-bit",
      "Boost Clock": "1.71 GHz",
      "Power Connectors": "2x 8-pin",
      "Outputs": "HDMI 2.1, 3x DisplayPort 1.4a"
    },
    inStock: false,
    featured: true
  },
  {
    id: "gpu-002",
    name: "AMD Radeon RX 6800 XT Graphics Card",
    category: "Graphics Cards",
    subcategory: "AMD",
    image: "https://imageio.forbes.com/specials-images/imageserve/5fb539cd4098afce13d4dfde/0x0.jpg?format=jpg&height=900&width=1600&fit=bounds",
    price: 150000,
    rating: 4.7,
    description: "Powerful AMD RDNA 2 architecture GPU with 16GB GDDR6 memory and hardware-accelerated ray tracing.",
    specs: {
      "Stream Processors": "4608",
      "Memory": "16GB GDDR6",
      "Memory Interface": "256-bit",
      "Game Clock": "2015 MHz",
      "Power Connectors": "2x 8-pin",
      "Outputs": "HDMI 2.1, 2x DisplayPort 1.4"
    },
    inStock: true,
    featured: false
  },
  {
    id: "gpu-003",
    name: "NVIDIA GeForce RTX 4070 Ti Graphics Card",
    category: "Graphics Cards",
    subcategory: "NVIDIA",
    image: "https://www.gamestreet.lk/images/products/6204.jpg",
    price: 220000,
    rating: 4.9,
    description: "Next-gen RTX graphics card with Ada Lovelace architecture and advanced ray tracing capabilities.",
    specs: {
      "CUDA Cores": "7680",
      "Memory": "12GB GDDR6X",
      "Memory Interface": "192-bit",
      "Boost Clock": "2.61 GHz",
      "Power Connectors": "16-pin",
      "Outputs": "HDMI 2.1a, 3x DisplayPort 1.4a"
    },
    inStock: true,
    featured: true
  },
  {
    id: "gpu-004",
    name: "AMD Radeon RX 7800 XT Graphics Card",
    category: "Graphics Cards",
    subcategory: "AMD",
    image: "https://images.unsplash.com/photo-1587302912306-cf1ed9c33146?auto=format&fit=crop&q=80&w=500",
    price: 160000,
    rating: 4.8,
    description: "High-performance RDNA 3 architecture graphics card with exceptional 1440p and 4K gaming performance.",
    specs: {
      "Stream Processors": "3840",
      "Memory": "16GB GDDR6",
      "Memory Interface": "256-bit",
      "Game Clock": "2124 MHz",
      "Power Connectors": "2x 8-pin",
      "Outputs": "HDMI 2.1, 2x DisplayPort 2.0"
    },
    inStock: true,
    featured: false
  },
  {
    id: "gpu-005",
    name: "NVIDIA GeForce RTX 3060 Ti Graphics Card",
    category: "Graphics Cards",
    subcategory: "NVIDIA",
    image: "https://www.gamestreet.lk/images/products/2910.jpg",
    price: 90000,
    rating: 4.7,
    description: "Perfect 1440p gaming graphics card with ray tracing capabilities at a mid-range price point.",
    specs: {
      "CUDA Cores": "4864",
      "Memory": "8GB GDDR6",
      "Memory Interface": "256-bit",
      "Boost Clock": "1.67 GHz",
      "Power Connectors": "1x 8-pin",
      "Outputs": "HDMI 2.1, 3x DisplayPort 1.4a"
    },
    inStock: true,
    featured: false
  },
  {
    id: "gpu-006",
    name: "AMD Radeon RX 6600 XT Graphics Card",
    category: "Graphics Cards",
    subcategory: "AMD",
    image: "https://m.media-amazon.com/images/I/811J2PwncGL._AC_SL1500_.jpg",
    price: 75000,
    rating: 4.6,
    description: "Efficient mid-range graphics card ideal for 1080p high-refresh-rate gaming.",
    specs: {
      "Stream Processors": "2048",
      "Memory": "8GB GDDR6",
      "Memory Interface": "128-bit",
      "Game Clock": "2359 MHz",
      "Power Connectors": "1x 8-pin",
      "Outputs": "HDMI 2.1, 3x DisplayPort 1.4"
    },
    inStock: true,
    featured: false
  },
  
  // MEMORY
  {
    id: "ram-001",
    name: "Corsair Vengeance RGB Pro 32GB (2x16GB) DDR4-3600",
    category: "Memory",
    subcategory: "Desktop Memory",
    image: "https://assets.corsair.com/image/upload/f_auto,q_auto/v1/akamai/pdp/vengeance-rgb-pro/Content/Vengeance_RGB_Pro_PDP_Black_04.png",
    price: 30000,
    rating: 4.8,
    description: "High-performance DDR4 memory illuminated with RGB, optimized for Intel & AMD motherboards.",
    specs: {
      "Capacity": "32GB (2x16GB)",
      "Speed": "DDR4-3600MHz",
      "Timing": "18-22-22-42",
      "Voltage": "1.35V",
      "RGB": "Yes",
      "XMP": "2.0 Support"
    },
    inStock: true,
    featured: false
  },
  {
    id: "ram-002",
    name: "G.Skill Trident Z RGB 16GB (2x8GB) DDR4-3200",
    category: "Memory",
    subcategory: "Desktop Memory",
    image: "https://images-na.ssl-images-amazon.com/images/I/61DL3omDCUL._SS400_.jpg",
    price: 18000,
    rating: 4.7,
    description: "Stylish RGB RAM with aluminum heat spreaders and customizable lighting effects.",
    specs: {
      "Capacity": "16GB (2x8GB)",
      "Speed": "DDR4-3200MHz",
      "Timing": "16-18-18-38",
      "Voltage": "1.35V",
      "RGB": "Yes",
      "XMP": "2.0 Support"
    },
    inStock: true,
    featured: false
  },
  {
    id: "ram-003",
    name: "Kingston FURY Beast 32GB (2x16GB) DDR5-5200",
    category: "Memory",
    subcategory: "Desktop Memory",
    image: "https://media.kingston.com/kingston/product/FURY_Beast_Black_RGB_DDR5_4_angle-zm-lg.jpg",
    price: 42000,
    rating: 4.9,
    description: "Next-generation DDR5 memory for latest Intel and AMD platforms with impressive speeds.",
    specs: {
      "Capacity": "32GB (2x16GB)",
      "Speed": "DDR5-5200MHz",
      "Timing": "40-40-40-76",
      "Voltage": "1.25V",
      "RGB": "No",
      "Intel XMP": "3.0 Support"
    },
    inStock: true,
    featured: true
  },
  {
    id: "ram-004",
    name: "Crucial Ballistix 16GB (2x8GB) DDR4-3600",
    category: "Memory",
    subcategory: "Desktop Memory",
    image: "https://media.kingston.com/kingston/product/FURY_Beast_White_RGB_DDR5_2_angle-zm-lg.jpg",
    price: 16000,
    rating: 4.6,
    description: "Performance gaming memory with sleek aluminum heat spreaders and precision timing.",
    specs: {
      "Capacity": "16GB (2x8GB)",
      "Speed": "DDR4-3600MHz",
      "Timing": "16-18-18-38",
      "Voltage": "1.35V",
      "RGB": "No",
      "XMP": "2.0 Support"
    },
    inStock: true,
    featured: false
  },
  {
    id: "ram-005",
    name: "Corsair Dominator Platinum RGB 32GB (2x16GB) DDR5-6000",
    category: "Memory",
    subcategory: "Desktop Memory",
    image: "https://www.gamestreet.lk/images/products/5985.jpg",
    price: 48000,
    rating: 4.9,
    description: "Premium DDR5 memory with Corsair's patented DHX cooling technology and Capellix RGB LEDs.",
    specs: {
      "Capacity": "32GB (2x16GB)",
      "Speed": "DDR5-6000MHz",
      "Timing": "36-38-38-76",
      "Voltage": "1.35V",
      "RGB": "Yes (Capellix)",
      "Intel XMP": "3.0 Support"
    },
    inStock: true,
    featured: false
  },
  {
    id: "ram-006",
    name: "TeamGroup T-Force Delta RGB 32GB (2x16GB) DDR4-3600",
    category: "Memory",
    subcategory: "Desktop Memory",
    image: "https://m.media-amazon.com/images/I/71KvpD-WuNL._AC_UF894,1000_QL80_.jpg",
    price: 29000,
    rating: 4.7,
    description: "Full-frame RGB memory modules with excellent overclocking potential for gamers.",
    specs: {
      "Capacity": "32GB (2x16GB)",
      "Speed": "DDR4-3600MHz",
      "Timing": "18-22-22-42",
      "Voltage": "1.35V",
      "RGB": "Yes",
      "XMP": "2.0 Support"
    },
    inStock: true,
    featured: false
  },
  
  // STORAGE
  {
    id: "storage-001",
    name: "Samsung 980 Pro 1TB NVMe SSD",
    category: "Storage",
    subcategory: "SSDs",
    image: "https://www.laptop.lk/wp-content/uploads/2022/01/new-011-9.jpg",
    price: 35000,
    rating: 4.9,
    description: "PCIe 4.0 NVMe M.2 SSD with V-NAND offering ultra-fast performance for gaming and intensive workloads.",
    specs: {
      "Capacity": "1TB",
      "Interface": "PCIe 4.0 x4, NVMe 1.3c",
      "Sequential Read": "Up to 7,000 MB/s",
      "Sequential Write": "Up to 5,000 MB/s",
      "Form Factor": "M.2 2280",
      "Warranty": "5 years"
    },
    inStock: true,
    featured: false
  },
  {
    id: "storage-002",
    name: "WD Black SN850X 2TB NVMe SSD",
    category: "Storage",
    subcategory: "SSDs",
    image: "https://i5.walmartimages.com/seo/WD-BLACK-SN850X-NVMe-Internal-SSD-2TB-WDBB9G0020BNC-WRSN_5592d348-4886-4dc0-9cb8-a8f4bdf9ca84.6999c8aaeb7d736cf982b1409cce13ae.jpeg",
    price: 43000,
    rating: 4.8,
    description: "High-performance PCIe Gen4 SSD designed for gaming with read speeds up to 7,300 MB/s.",
    specs: {
      "Capacity": "2TB",
      "Interface": "PCIe 4.0 x4, NVMe 1.4",
      "Sequential Read": "Up to 7,300 MB/s",
      "Sequential Write": "Up to 6,600 MB/s",
      "Form Factor": "M.2 2280",
      "Warranty": "5 years"
    },
    inStock: true,
    featured: true
  },
  {
    id: "storage-003",
    name: "Crucial MX500 1TB SATA SSD",
    category: "Storage",
    subcategory: "SSDs",
    image: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6254/6254400cv13d.jpg;maxHeight=828;maxWidth=400?format=webp",
    price: 15000,
    rating: 4.7,
    description: "Reliable SATA SSD with 3D NAND technology, ideal for upgrading older systems.",
    specs: {
      "Capacity": "1TB",
      "Interface": "SATA III 6Gb/s",
      "Sequential Read": "Up to 560 MB/s",
      "Sequential Write": "Up to 510 MB/s",
      "Form Factor": "2.5-inch",
      "Warranty": "5 years"
    },
    inStock: true,
    featured: false
  },
  {
    id: "storage-004",
    name: "Seagate BarraCuda 4TB Hard Drive",
    category: "Storage",
    subcategory: "Hard Drives",
    image: "https://www.gamestreet.lk/images/products/389.jpg",
    price: 20000,
    rating: 4.5,
    description: "Large capacity hard drive for mass storage needs with reliable performance.",
    specs: {
      "Capacity": "4TB",
      "Interface": "SATA III 6Gb/s",
      "Cache": "256MB",
      "Rotation Speed": "5,400 RPM",
      "Form Factor": "3.5-inch",
      "Warranty": "2 years"
    },
    inStock: true,
    featured: false
  },
  {
    id: "storage-005",
    name: "Kingston KC3000 1TB NVMe SSD",
    category: "Storage",
    subcategory: "SSDs",
    image: "https://mmsrilanka.com/image/cache/catalog/data/Products/Storage/SSD/Kingston/KC3000-512GB-2-550x550.jpg",
    price: 30000,
    rating: 4.7,
    description: "High-performance PCIe 4.0 NVMe SSD designed for power users and content creators.",
    specs: {
      "Capacity": "1TB",
      "Interface": "PCIe 4.0 x4, NVMe",
      "Sequential Read": "Up to 7,000 MB/s",
      "Sequential Write": "Up to 6,000 MB/s",
      "Form Factor": "M.2 2280",
      "Warranty": "5 years"
    },
    inStock: true,
    featured: false
  },
  {
    id: "storage-006",
    name: "WD Red Plus 6TB NAS Hard Drive",
    category: "Storage",
    subcategory: "Hard Drives",
    image: "https://www.nexxcom.lk/wp-content/uploads/2023/10/Hard-Disk-Wd-6tb-Sata-Red-Plus-copy.png",
    price: 32000,
    rating: 4.8,
    description: "NAS-optimized hard drive with CMR technology for reliable 24/7 operation.",
    specs: {
      "Capacity": "6TB",
      "Interface": "SATA III 6Gb/s",
      "Cache": "256MB",
      "Rotation Speed": "5,640 RPM",
      "Form Factor": "3.5-inch",
      "Warranty": "3 years"
    },
    inStock: true,
    featured: false
  },
  
  // CASES
  {
    id: "case-001",
    name: "NZXT H510 Elite ATX Mid Tower",
    category: "Cases",
    subcategory: "Mid Tower",
    image: "https://www.tulipcom.lk/public/dbimages/product/1675619229_pdt_1.jpg",
    price: 25000,
    rating: 4.7,
    description: "Premium compact mid-tower ATX case with tempered glass front and side panels.",
    specs: {
      "Type": "ATX Mid Tower",
      "Color": "Matte Black",
      "Side Panel": "Tempered Glass",
      "Front Panel": "Tempered Glass",
      "Dimensions": "W: 210mm H: 460mm D: 428mm",
      "GPU Clearance": "Up to 368mm"
    },
    inStock: true,
    featured: false
  },
  {
    id: "case-002",
    name: "Corsair 4000D Airflow ATX Mid Tower",
    category: "Cases",
    subcategory: "Mid Tower",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRy_CnAlaC_WVYp9wkZbgisl503Gwd0PicumA&s",
    price: 22000,
    rating: 4.8,
    description: "High-airflow oriented mid-tower case with easy cable management and clean aesthetics.",
    specs: {
      "Type": "ATX Mid Tower",
      "Color": "Black",
      "Side Panel": "Tempered Glass",
      "Front Panel": "High-Airflow Mesh",
      "Dimensions": "W: 230mm H: 466mm D: 453mm",
      "GPU Clearance": "Up to 360mm"
    },
    inStock: true,
    featured: true
  },
  {
    id: "case-003",
    name: "Lian Li O11 Dynamic ATX Full Tower",
    category: "Cases",
    subcategory: "Full Tower",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLjL01oM0ygZmHdT-e-gR3l2TmJaCnWUT3Fg&s",
    price: 35000,
    rating: 4.9,
    description: "Dual-chamber case with tempered glass design, perfect for showcase builds with custom water cooling.",
    specs: {
      "Type": "ATX Full Tower",
      "Color": "White/Black",
      "Side Panel": "Tempered Glass",
      "Front Panel": "Tempered Glass",
      "Dimensions": "W: 285mm H: 446mm D: 446mm",
      "GPU Clearance": "Up to 420mm"
    },
    inStock: true,
    featured: false
  },
  {
    id: "case-004",
    name: "Phanteks Eclipse P400A Digital ATX Mid Tower",
    category: "Cases",
    subcategory: "Mid Tower",
    image: "https://images.unsplash.com/photo-1587202372616-b43abea06c2a?auto=format&fit=crop&q=80&w=500",
    price: 19000,
    rating: 4.7,
    description: "Mesh front panel case with excellent airflow and included RGB fans.",
    specs: {
      "Type": "ATX Mid Tower",
      "Color": "Black",
      "Side Panel": "Tempered Glass",
      "Front Panel": "Ultra-fine Performance Mesh",
      "Dimensions": "W: 210mm H: 465mm D: 470mm",
      "GPU Clearance": "Up to 420mm"
    },
    inStock: true,
    featured: false
  },
  {
    id: "case-005",
    name: "Fractal Design Meshify 2 Compact ATX Mid Tower",
    category: "Cases",
    subcategory: "Mid Tower",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLQM5rfAY-IrUNdaJ05qJwoVJq3BzNFb1_kQ&s",
    price: 26000,
    rating: 4.8,
    description: "Compact case with high airflow mesh design and flexible interior layout options.",
    specs: {
      "Type": "ATX Mid Tower",
      "Color": "Black",
      "Side Panel": "Tempered Glass",
      "Front Panel": "High-airflow nylon mesh",
      "Dimensions": "W: 217mm H: 475mm D: 430mm",
      "GPU Clearance": "Up to 341mm"
    },
    inStock: true,
    featured: false
  },
  
  // POWER SUPPLIES
  {
    id: "psu-001",
    name: "Corsair RM850x 850W 80+ Gold Power Supply",
    category: "Power Supplies",
    subcategory: "ATX",
    image: "https://www.gamestreet.lk/images/products/7562.gif",
    price: 28000,
    rating: 4.8,
    description: "Fully modular ATX power supply with 80 PLUS Gold certification for high efficiency.",
    specs: {
      "Wattage": "850W",
      "Efficiency": "80+ Gold",
      "Modularity": "Fully Modular",
      "Fan Size": "135mm",
      "ATX Connector": "24-pin",
      "PCIe Connectors": "6x 6+2-pin"
    },
    inStock: true,
    featured: false
  },
  {
    id: "psu-002",
    name: "EVGA SuperNOVA 1000 G6 1000W 80+ Gold Power Supply",
    category: "Power Supplies",
    subcategory: "ATX",
    image: "https://m.media-amazon.com/images/I/61+BMX3teeL._AC_SL1215_.jpg",
    price: 38000,
    rating: 4.9,
    description: "High-wattage fully modular power supply with excellent component quality and Japanese capacitors.",
    specs: {
      "Wattage": "1000W",
      "Efficiency": "80+ Gold",
      "Modularity": "Fully Modular",
      "Fan Size": "135mm Fluid Dynamic Bearing",
      "ATX Connector": "24-pin",
      "PCIe Connectors": "8x 6+2-pin"
    },
    inStock: true,
    featured: true
  },
  {
    id: "psu-003",
    name: "Seasonic FOCUS GX-650 650W 80+ Gold Power Supply",
    category: "Power Supplies",
    subcategory: "ATX",
    image: "https://m.media-amazon.com/images/I/81JR4qhqzLL.jpg",
    price: 18000,
    rating: 4.7,
    description: "Compact and efficient power supply with semi-passive fan mode for quiet operation.",
    specs: {
      "Wattage": "650W",
      "Efficiency": "80+ Gold",
      "Modularity": "Fully Modular",
      "Fan Size": "120mm",
      "ATX Connector": "24-pin",
      "PCIe Connectors": "4x 6+2-pin"
    },
    inStock: true,
    featured: false
  },
  {
    id: "psu-004",
    name: "be quiet! Straight Power 11 750W 80+ Platinum Power Supply",
    category: "Power Supplies",
    subcategory: "ATX",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD2BDx1jlw5blZQzfEYEvS7v89AdX5cztwIg&s",
    price: 32000,
    rating: 4.8,
    description: "Silent operation power supply with high efficiency and noise-reducing features.",
    specs: {
      "Wattage": "750W",
      "Efficiency": "80+ Platinum",
      "Modularity": "Fully Modular",
      "Fan Size": "135mm Silent Wings",
      "ATX Connector": "24-pin",
      "PCIe Connectors": "4x 6+2-pin"
    },
    inStock: true,
    featured: false
  },
  {
    id: "psu-005",
    name: "Cooler Master V850 SFX Gold 850W 80+ Gold Power Supply",
    category: "Power Supplies",
    subcategory: "SFX",
    image: "https://www.jumbo-computer.com/cdn/shop/files/588111_62cl29_0.jpg?v=1692691387",
    price: 30000,
    rating: 4.7,
    description: "Compact SFX power supply with high wattage for small form factor high-performance builds.",
    specs: {
      "Wattage": "850W",
      "Efficiency": "80+ Gold",
      "Modularity": "Fully Modular",
      "Fan Size": "92mm FDB Fan",
      "ATX Connector": "24-pin",
      "PCIe Connectors": "4x 6+2-pin"
    },
    inStock: true,
    featured: false
  },
  {
    id: "psu-006",
    name: "Thermaltake Toughpower GF3 1200W 80+ Gold Power Supply",
    category: "Power Supplies",
    subcategory: "ATX",
    image: "https://i.ebayimg.com/images/g/KR8AAOSwaQZmXm0l/s-l400.jpg",
    price: 45000,
    rating: 4.8,
    description: "Ultra-high wattage power supply with PCIe 5.0 support and 16-pin connector for RTX 40 series GPUs.",
    specs: {
      "Wattage": "1200W",
      "Efficiency": "80+ Gold",
      "Modularity": "Fully Modular",
      "Fan Size": "140mm Hydraulic Bearing",
      "ATX Connector": "24-pin",
      "PCIe Connectors": "6x 6+2-pin, 1x 16-pin (12VHPWR)"
    },
    inStock: true,
    featured: false
  }
];

export const getProductsByCategory = (category: string) => {
  return products.filter(product => product.category === category);
};

export const getFeaturedProducts = () => {
  return products.filter(product => product.featured);
};

export const getProductById = (id: string) => {
  return products.find(product => product.id === id);
};
