// Auto-migrated from https://www.thermocoolshowroomabuja.com/wp-json/wc/store/v1
// Backup saved at backups/woocommerce-source-backup.json
export interface MigratedCategory {
  id: number;
  name: string;
  slug: string;
  count: number;
  description: string;
}

export interface MigratedProduct {
  id: string;
  wcId: number;
  name: string;
  slug: string;
  sku: string;
  price: number;
  regularPrice: number;
  salePrice: number | null;
  onSale: boolean;
  category: string;
  categorySlug: string;
  categories: string[];
  shortDescription: string;
  description: string;
  specifications: string[];
  images: string[];
  inStock: boolean;
  stockQuantity: number;
  featured: boolean;
  bestSeller: boolean;
  latestArrival: boolean;
  sourcePermalink: string;
}

export const MIGRATED_CATEGORIES: MigratedCategory[] = [
  {
    "id": 215,
    "name": "Accessories",
    "slug": "accessories",
    "count": 3,
    "description": ""
  },
  {
    "id": 144,
    "name": "Air Conditioner",
    "slug": "air-conditioner",
    "count": 11,
    "description": "At thermcool we have different horse power of ar condition ac, we have 1hp, 1.5hp, and 2hp. they come as inverter ac and non inverter ac."
  },
  {
    "id": 203,
    "name": "Blender",
    "slug": "blender",
    "count": 1,
    "description": ""
  },
  {
    "id": 103,
    "name": "Deals",
    "slug": "deals",
    "count": 7,
    "description": ""
  },
  {
    "id": 136,
    "name": "Gas Cooker",
    "slug": "gas-cooker",
    "count": 12,
    "description": ""
  },
  {
    "id": 133,
    "name": "Generators",
    "slug": "generators",
    "count": 12,
    "description": ""
  },
  {
    "id": 143,
    "name": "Inverter Deep Freezer",
    "slug": "inverter-deep-freezer",
    "count": 24,
    "description": ""
  },
  {
    "id": 202,
    "name": "Kettle",
    "slug": "kettle",
    "count": 1,
    "description": ""
  },
  {
    "id": 130,
    "name": "Microwave",
    "slug": "microwave",
    "count": 4,
    "description": ""
  },
  {
    "id": 140,
    "name": "Refrigerator",
    "slug": "refrigerator",
    "count": 29,
    "description": ""
  },
  {
    "id": 138,
    "name": "Stabilizer",
    "slug": "stabilizer",
    "count": 6,
    "description": ""
  },
  {
    "id": 135,
    "name": "TV & Video",
    "slug": "tv-video",
    "count": 1,
    "description": ""
  },
  {
    "id": 141,
    "name": "Washing Machine",
    "slug": "washing-machine",
    "count": 10,
    "description": ""
  }
];

export const MIGRATED_PRODUCTS: MigratedProduct[] = [
  {
    "id": "wc_23744",
    "wcId": 23744,
    "name": "HTF-202VS",
    "slug": "htf-202vs",
    "sku": "HTC-23744",
    "price": 461664,
    "regularPrice": 461664,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "50% Energy Saving 120 Hours Frost Retention High Freezing Speed Ultrawide Voltage Operation Anti-Rust PCM (Pre-Coated Metal) Cabinet 3 Years Warranty",
    "description": "50% Energy Saving 120 Hours Frost Retention High Freezing Speed Ultrawide Voltage Operation Anti-Rust PCM (Pre-Coated Metal) Cabinet 3 Years Warranty",
    "specifications": [
      "50% Energy Saving",
      "120 Hours Frost Retention",
      "High Freezing Speed",
      "Ultrawide Voltage Operation",
      "Anti-Rust PCM (Pre-Coated Metal) Cabinet",
      "3 Years Warranty"
    ],
    "images": [
      "/migrated/products/23742_152A.jpg",
      "/migrated/products/23737_152F.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": true,
    "bestSeller": true,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/htf-202vs/"
  },
  {
    "id": "wc_23743",
    "wcId": 23743,
    "name": "HTF-202VW",
    "slug": "htf-202vw-2",
    "sku": "HTC-23743",
    "price": 435792,
    "regularPrice": 435792,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "50% Energy Saving 120 Hours Frost Retention High Freezing Speed Ultrawide Voltage Operation Anti-Rust PCM (Pre-Coated Metal) Cabinet 3 Years Warranty",
    "description": "50% Energy Saving 120 Hours Frost Retention High Freezing Speed Ultrawide Voltage Operation Anti-Rust PCM (Pre-Coated Metal) Cabinet 3 Years Warranty",
    "specifications": [
      "50% Energy Saving",
      "120 Hours Frost Retention",
      "High Freezing Speed",
      "Ultrawide Voltage Operation",
      "Anti-Rust PCM (Pre-Coated Metal) Cabinet",
      "3 Years Warranty"
    ],
    "images": [
      "/migrated/products/23742_152A.jpg",
      "/migrated/products/23741_152B.jpg",
      "/migrated/products/23740_152C.jpg",
      "/migrated/products/23739_152D.jpg",
      "/migrated/products/23738_152E.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": true,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/htf-202vw-2/"
  },
  {
    "id": "wc_18019",
    "wcId": 18019,
    "name": "THERMOCOOL FRIDGE HRF 355 BLUX R6 SLV",
    "slug": "thermocool-fridge-hrf-355-blux-r6-slv-3",
    "sku": "HTC-18019",
    "price": 725088,
    "regularPrice": 725088,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compr",
    "description": "3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compressor. Anti- rust cabinet.",
    "specifications": [
      "3yrs Warranty",
      "Up to 50% energy savings with eco-friendly refrigerant.",
      "Keeps food frozen up to 100hrs after power outage.",
      "Super freezing function.",
      "Low voltage and tropicalized compressor.",
      "Anti- rust cabinet."
    ],
    "images": [
      "/migrated/products/16689_HRF-355BLUX-263x300-1.jpg",
      "/migrated/products/16690_HRF-355BLUX-263x300-2.jpg",
      "/migrated/products/16691_HRF-355BLUX-OPEN-263x300-1.jpg",
      "/migrated/products/16692_HRF-355BLUX-side-263x300-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": true,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-fridge-hrf-355-blux-r6-slv-3/"
  },
  {
    "id": "wc_17996",
    "wcId": 17996,
    "name": "Haier Thermocool Genpal Inverter Air Conditioner Hsu-09LNEB-01 – 1.0 HP",
    "slug": "haier-thermocool-genpal-inverter-air-conditioner-hsu-09lneb-01-1-0-hp-2",
    "sku": "HTC-17996",
    "price": 488096,
    "regularPrice": 488096,
    "salePrice": null,
    "onSale": false,
    "category": "Air Conditioner",
    "categorySlug": "air-conditioner",
    "categories": [
      "Air Conditioner"
    ],
    "shortDescription": "The Haier Thermocool GenPAL Inverter Air Conditioner HSU-09LNEB (1.0HP) is perfect for every home.With GenPAL Inverter Air Conditioner, you get to save up to 70% power consumption ",
    "description": "The Haier Thermocool GenPAL Inverter Air Conditioner HSU-09LNEB (1.0HP) is perfect for every home.With GenPAL Inverter Air Conditioner, you get to save up to 70% power consumption and still use on your small generator. No need to wait for normal power supply to use your Air Conditioner.GenPAL Inverter Air Conditioner can be used on any size of generator. ANY SIZE! SAVE ENERGY SAVE MONEY GenPal Inverter AC DC Inverter GenPAL Inverter AC is a smart AC. It is able to control at which the compressor operates to delivery optimum performance – Energy saving and cooling experience. You save up to 70% power consumption and money while using it. Long distance cooling This AC offers up to 15meters air supply, meaning your room cools faster than other AC. Superfast Cooling Just by turning on this AC, you instantly start feeling the cooling effect. This AC cools 47% faster than other AC. While on generator mode, GenPAL delivers up to 100% cooling performance with its 3 level of cooling. 100%! Works on Small Generator You get to save up to 70% power consumption and still use on your small generator. No need to wait for normal power supply to use your Air Conditioner. GenPAL Inverter Air Conditioner can be used on any size of generator. ANY SIZE!",
    "specifications": [
      "The Haier Thermocool GenPAL Inverter Air Conditioner HSU-09LNEB (1.0HP) is perfect for every home.With GenPAL Inverter Air Conditioner, you get to save up to 70% power consumption and still use on your small generator. No need to wait for normal power supply to use your Air Conditioner.GenPAL Inverter Air Conditioner can be used on any size of generator. ANY SIZE! SAVE ENERGY SAVE MONEY GenPal Inverter AC DC Inverter GenPAL Inverter AC is a smart AC. It is able to control at which the compressor operates to delivery optimum performance – Energy saving and cooling experience. You save up to 70% power consumption and money while using it. Long distance cooling This AC offers up to 15meters air supply, meaning your room cools faster than other AC. Superfast Cooling Just by turning on this AC, you instantly start feeling the cooling effect. This AC cools 47% faster than other AC. While on generator mode, GenPAL delivers up to 100% cooling performance with its 3 level of cooling. 100%! Works on Small Generator You get to save up to 70% power consumption and still use on your small generator. No need to wait for normal power supply to use your Air Conditioner. GenPAL Inverter Air Conditioner can be used on any size of generator. ANY SIZE!"
    ],
    "images": [
      "/migrated/products/16513_1.5-hp-inverter-_E2_82_A6197025.00.jpeg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": true,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-genpal-inverter-air-conditioner-hsu-09lneb-01-1-0-hp-2/"
  },
  {
    "id": "wc_23727",
    "wcId": 23727,
    "name": "Haier Thermocool 420L Double Door Refrigerator HRF-420IBGA R6 – Black",
    "slug": "haier-thermocool-420l-double-door-refrigerator-hrf-420ibga-r6-black",
    "sku": "HTC-23727",
    "price": 1001168,
    "regularPrice": 1001168,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "Key Features: Capacity: 420 Litres Super Cooling Mechanical Control System Quiet Operation Adjustable Front/Rear Feet Jumbo Freezer compartment Double Door Direct Cool Cooling Technology: No Frost Vegetable Crispers 2 Glass Shelves Ice Cube Tray Direct Cooling Technology Fully Tropicalized Compressor",
    "description": "Key Features: Capacity: 420 Litres Super Cooling Mechanical Control System Quiet Operation Adjustable Front/Rear Feet Jumbo Freezer compartment Double Door Direct Cool Cooling Technology: No Frost Vegetable Crispers 2 Glass Shelves Ice Cube Tray Direct Cooling Technology Fully Tropicalized Compressor",
    "specifications": [
      "Capacity: 420 Litres",
      "Super Cooling",
      "Mechanical Control System",
      "Quiet Operation",
      "Adjustable Front/Rear Feet",
      "Jumbo Freezer compartment",
      "Double Door",
      "Direct Cool",
      "Cooling Technology: No Frost",
      "Vegetable Crispers",
      "2 Glass Shelves",
      "Ice Cube Tray"
    ],
    "images": [
      "/migrated/products/23733_Thermocool_Refrigerator_420_Liters.png",
      "/migrated/products/23734_420ii.webp",
      "/migrated/products/23732_download_-_2023-03-10T145855.606_31db1dad-da8d-42a5-977a-4666e2394c30.webp"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": true,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-420l-double-door-refrigerator-hrf-420ibga-r6-black/"
  },
  {
    "id": "wc_23712",
    "wcId": 23712,
    "name": "Haier Thermocool Luxury Inverter 2HP (HSU-18CIFP-SB01)",
    "slug": "haier-thermocool-luxury-inverter-2hp-hsu-18cifp-sb01",
    "sku": "HTC-23712",
    "price": 1064000,
    "regularPrice": 1064000,
    "salePrice": null,
    "onSale": false,
    "category": "Air Conditioner",
    "categorySlug": "air-conditioner",
    "categories": [
      "Air Conditioner"
    ],
    "shortDescription": "Cooling Capacity : 2HP (approximately 18,000 BTU/h), perfect for medium-sized living rooms or large master bedrooms. Refrigerant Type : Eco-friendly R32 Gas , which offers higher cooling efficiency and a much lower global warming impact. Voltage Compatibility : Wide Voltage Operation ( 130V – 264V ), enabling the unit to start up and stabilize without a separate stabilizer. Power Phase : Single Phase (220V / 50Hz). Airflow Reach : 15-Meter Long Air Throw paired with 3D Turbo Cooling for uniform temperature distribution. Warranty : 5-year compressor warranty .",
    "description": "Cooling Capacity : 2HP (approximately 18,000 BTU/h), perfect for medium-sized living rooms or large master bedrooms. Refrigerant Type : Eco-friendly R32 Gas , which offers higher cooling efficiency and a much lower global warming impact. Voltage Compatibility : Wide Voltage Operation ( 130V – 264V ), enabling the unit to start up and stabilize without a separate stabilizer. Power Phase : Single Phase (220V / 50Hz). Airflow Reach : 15-Meter Long Air Throw paired with 3D Turbo Cooling for uniform temperature distribution. Warranty : 5-year compressor warranty .",
    "specifications": [
      "Cooling Capacity : 2HP (approximately 18,000 BTU/h), perfect for medium-sized living rooms or large master bedrooms.",
      "Refrigerant Type : Eco-friendly R32 Gas , which offers higher cooling efficiency and a much lower global warming impact.",
      "Voltage Compatibility : Wide Voltage Operation ( 130V – 264V ), enabling the unit to start up and stabilize without a separate stabilizer.",
      "Power Phase : Single Phase (220V / 50Hz).",
      "Airflow Reach : 15-Meter Long Air Throw paired with 3D Turbo Cooling for uniform temperature distribution.",
      "Warranty : 5-year compressor warranty ."
    ],
    "images": [
      "/migrated/products/23711_Genpal-lux-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": true,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-luxury-inverter-2hp-hsu-18cifp-sb01/"
  },
  {
    "id": "wc_23709",
    "wcId": 23709,
    "name": "Haier Thermocool Luxury Inverter 1.5HP (HSU-12CIFP-SB01)",
    "slug": "haier-thermocool-luxury-inverter-1-5hp-hsu-12cifp-sb01",
    "sku": "HTC-23709",
    "price": 851200,
    "regularPrice": 851200,
    "salePrice": null,
    "onSale": false,
    "category": "Air Conditioner",
    "categorySlug": "air-conditioner",
    "categories": [
      "Air Conditioner"
    ],
    "shortDescription": "Cooling Capacity : 1.5 HP (approximately 12,000 BTU/h), perfect for medium-sized living rooms or large master bedrooms. Refrigerant Type : Eco-friendly R32 Gas , which offers higher cooling efficiency and a much lower global warming impact. Voltage Compatibility : Wide Voltage Operation ( 130V – 264V ), enabling the unit to start up and stabilize without a separate stabilizer. Power Phase : Single Phase (220V / 50Hz). Airflow Reach : 15-Meter Long Air Throw paired with 3D Turbo Cooling for uniform temperature distribution. Warranty : 5-year compressor warranty .",
    "description": "Cooling Capacity : 1.5 HP (approximately 12,000 BTU/h), perfect for medium-sized living rooms or large master bedrooms. Refrigerant Type : Eco-friendly R32 Gas , which offers higher cooling efficiency and a much lower global warming impact. Voltage Compatibility : Wide Voltage Operation ( 130V – 264V ), enabling the unit to start up and stabilize without a separate stabilizer. Power Phase : Single Phase (220V / 50Hz). Airflow Reach : 15-Meter Long Air Throw paired with 3D Turbo Cooling for uniform temperature distribution. Warranty : 5-year compressor warranty .",
    "specifications": [
      "Cooling Capacity : 1.5 HP (approximately 12,000 BTU/h), perfect for medium-sized living rooms or large master bedrooms.",
      "Refrigerant Type : Eco-friendly R32 Gas , which offers higher cooling efficiency and a much lower global warming impact.",
      "Voltage Compatibility : Wide Voltage Operation ( 130V – 264V ), enabling the unit to start up and stabilize without a separate stabilizer.",
      "Power Phase : Single Phase (220V / 50Hz).",
      "Airflow Reach : 15-Meter Long Air Throw paired with 3D Turbo Cooling for uniform temperature distribution.",
      "Warranty : 5-year compressor warranty ."
    ],
    "images": [
      "/migrated/products/23711_Genpal-lux-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": true,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-luxury-inverter-1-5hp-hsu-12cifp-sb01/"
  },
  {
    "id": "wc_23707",
    "wcId": 23707,
    "name": "Haier Thermocool Ice Cream Freezer 517L",
    "slug": "haier-thermocool-ice-cream-freezer-517l",
    "sku": "HTC-23707",
    "price": 1077440,
    "regularPrice": 1077440,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer",
      "Refrigerator"
    ],
    "shortDescription": "Save up to 40% energy 100 hours chilled without power supply for longer freshness Faster cooling performance and durable compressor Anti-Rust protected 3 Year Authentic Warranty on compressor and cabinet",
    "description": "Save up to 40% energy 100 hours chilled without power supply for longer freshness Faster cooling performance and durable compressor Anti-Rust protected 3 Year Authentic Warranty on compressor and cabinet",
    "specifications": [
      "Save up to 40% energy",
      "100 hours chilled without power supply for longer freshness",
      "Faster cooling performance and durable compressor",
      "Anti-Rust protected",
      "3 Year Authentic Warranty on compressor and cabinet"
    ],
    "images": [
      "/migrated/products/23708_curved-glass-door-deep-freezer-1000x1000-1-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": true,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-ice-cream-freezer-517l/"
  },
  {
    "id": "wc_23705",
    "wcId": 23705,
    "name": "Haier Thermocool Ice Cream Freezer 377L",
    "slug": "haier-thermocool-ice-cream-freezer-377l",
    "sku": "HTC-23705",
    "price": 829920,
    "regularPrice": 829920,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "Save up to 40% energy 100 hours chilled without power supply for longer freshness Faster cooling performance and durable compressor Anti-Rust protected 3 Year Authentic Warranty on compressor and cabinet",
    "description": "Save up to 40% energy 100 hours chilled without power supply for longer freshness Faster cooling performance and durable compressor Anti-Rust protected 3 Year Authentic Warranty on compressor and cabinet",
    "specifications": [
      "Save up to 40% energy",
      "100 hours chilled without power supply for longer freshness",
      "Faster cooling performance and durable compressor",
      "Anti-Rust protected",
      "3 Year Authentic Warranty on compressor and cabinet"
    ],
    "images": [
      "/migrated/products/23706_curved-glass-door-deep-freezer-1000x1000-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": true,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-ice-cream-freezer-377l/"
  },
  {
    "id": "wc_23700",
    "wcId": 23700,
    "name": "HTF-825 TDBGU3 Side-by-Side",
    "slug": "htf-825-tdbgu3-side-by-side",
    "sku": "HTC-23700",
    "price": 3479616,
    "regularPrice": 3479616,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer",
      "Refrigerator"
    ],
    "shortDescription": "Triple Cooling System Twin Inverter Multi Airflow Smart Sense AI Lock Oxygen Control Food Preservation (MSA) 8X Longer Human Sensor Lighting Panel + Blue Lighting Line + Colorful Display Automatic Icemaker Sorted Storage Warranty",
    "description": "Triple Cooling System Twin Inverter Multi Airflow Smart Sense AI Lock Oxygen Control Food Preservation (MSA) 8X Longer Human Sensor Lighting Panel + Blue Lighting Line + Colorful Display Automatic Icemaker Sorted Storage Warranty",
    "specifications": [
      "Triple Cooling System",
      "Twin Inverter",
      "Multi Airflow",
      "Smart Sense AI Lock",
      "Oxygen Control Food Preservation (MSA) 8X Longer",
      "Human Sensor",
      "Lighting Panel + Blue Lighting Line + Colorful Display",
      "Automatic Icemaker",
      "Sorted Storage",
      "Warranty"
    ],
    "images": [
      "/migrated/products/23704_HRF-825TDBGUK3-front-view-150x150-1.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": true,
    "bestSeller": true,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/htf-825-tdbgu3-side-by-side/"
  },
  {
    "id": "wc_23695",
    "wcId": 23695,
    "name": "HRF-580VNFN BLACK",
    "slug": "hrf-580vnfn-black",
    "sku": "HTC-23695",
    "price": 1779680,
    "regularPrice": 1779680,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "Automatic Water Dispenser Triple Cooling System that maintains separate airflow and prevents odor mixing Switch Zone for flexible storage Multi Airflow for even cooling across all compartments Smart Sense AI For Temperature Control Dual Humidity Zone to preserve fruits and vegetables for longer freshness Lighting Panel + Blue Lighting Line + Colorful Display Sorted storage with well-defined compartments for better organization Warranty",
    "description": "Automatic Water Dispenser Triple Cooling System that maintains separate airflow and prevents odor mixing Switch Zone for flexible storage Multi Airflow for even cooling across all compartments Smart Sense AI For Temperature Control Dual Humidity Zone to preserve fruits and vegetables for longer freshness Lighting Panel + Blue Lighting Line + Colorful Display Sorted storage with well-defined compartments for better organization Warranty",
    "specifications": [
      "Automatic Water Dispenser",
      "Triple Cooling System that maintains separate airflow and prevents odor mixing",
      "Switch Zone for flexible storage",
      "Multi Airflow for even cooling across all compartments",
      "Smart Sense AI For Temperature Control",
      "Dual Humidity Zone to preserve fruits and vegetables for longer freshness",
      "Lighting Panel + Blue Lighting Line + Colorful Display",
      "Sorted storage with well-defined compartments for better organization",
      "Warranty"
    ],
    "images": [
      "/migrated/products/23699_HRF-580-150x171-1.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": true,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/hrf-580vnfn-black/"
  },
  {
    "id": "wc_23691",
    "wcId": 23691,
    "name": "HRF-525 Side by Side",
    "slug": "hrf-525-side-by-side",
    "sku": "HTC-23691",
    "price": 1531648,
    "regularPrice": 1531648,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "Sorted Storage Triple System Twin Inverter Gem Stone Multi Airflow Daylight Warranty",
    "description": "Sorted Storage Triple System Twin Inverter Gem Stone Multi Airflow Daylight Warranty",
    "specifications": [
      "Sorted Storage",
      "Triple System",
      "Twin Inverter",
      "Gem Stone",
      "Multi Airflow",
      "Daylight",
      "Warranty"
    ],
    "images": [
      "/migrated/products/23694_525.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": true,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/hrf-525-side-by-side/"
  },
  {
    "id": "wc_23687",
    "wcId": 23687,
    "name": "HRF-150CEX R6 Silver",
    "slug": "hrf-150cex-r6-silver",
    "sku": "HTC-23687",
    "price": 345520,
    "regularPrice": 345520,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "Deo Filter(Anti Bacterial) 100hrs Cooling Retention After Power Cut Low noise 2L bottle rack Adjustable shelves Adjustable legs Hidden door handle and Mega Fruit drawer",
    "description": "Deo Filter(Anti Bacterial) 100hrs Cooling Retention After Power Cut Low noise 2L bottle rack Adjustable shelves Adjustable legs Hidden door handle and Mega Fruit drawer",
    "specifications": [
      "Deo Filter(Anti Bacterial)",
      "100hrs Cooling Retention After Power Cut",
      "Low noise",
      "2L bottle rack",
      "Adjustable shelves",
      "Adjustable legs",
      "Hidden door handle and Mega Fruit drawer"
    ],
    "images": [
      "/migrated/products/23690_HRF-150CEX-150x171-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": true,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/hrf-150cex-r6-silver/"
  },
  {
    "id": "wc_23684",
    "wcId": 23684,
    "name": "HR-217BA R6 Silver",
    "slug": "hr-217ba-r6-silver",
    "sku": "HTC-23684",
    "price": 397712,
    "regularPrice": 397712,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "Larger Storage Capacity (Extra large Freezer Capacity, Extra Large Vegetable Box, Larger Bottle Rack) Convertible Freezer Zone & Adjustable Chiller Box Faster Cooling with 4-sided cooling Energy Saving and Wide Voltage 160V-260V",
    "description": "Larger Storage Capacity (Extra large Freezer Capacity, Extra Large Vegetable Box, Larger Bottle Rack) Convertible Freezer Zone & Adjustable Chiller Box Faster Cooling with 4-sided cooling Energy Saving and Wide Voltage 160V-260V",
    "specifications": [
      "Larger Storage Capacity (Extra large Freezer Capacity, Extra Large Vegetable Box, Larger Bottle Rack)",
      "Convertible Freezer Zone & Adjustable Chiller Box",
      "Faster Cooling with 4-sided cooling",
      "Energy Saving and Wide Voltage 160V-260V"
    ],
    "images": [
      "/migrated/products/23686_217.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/hr-217ba-r6-silver/"
  },
  {
    "id": "wc_23678",
    "wcId": 23678,
    "name": "179BA SINGLE DOOR REFRIGERATORS",
    "slug": "179ba-single-door-refrigerators",
    "sku": "HTC-23678",
    "price": 356272,
    "regularPrice": 356272,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "Larger Storage Capacity (Extra large Freezer Capacity, Extra Large Vegetable Box, Larger Bottle Rack) Convertible Freezer Zone & Adjustable Chiller Box Faster Cooling with 4-sided cooling Energy Saving And Wide Voltage 160V-260V",
    "description": "Larger Storage Capacity (Extra large Freezer Capacity, Extra Large Vegetable Box, Larger Bottle Rack) Convertible Freezer Zone & Adjustable Chiller Box Faster Cooling with 4-sided cooling Energy Saving And Wide Voltage 160V-260V",
    "specifications": [
      "Larger Storage Capacity (Extra large Freezer Capacity, Extra Large Vegetable Box, Larger Bottle Rack)",
      "Convertible Freezer Zone & Adjustable Chiller Box",
      "Faster Cooling with 4-sided cooling",
      "Energy Saving And Wide Voltage 160V-260V"
    ],
    "images": [
      "/migrated/products/23683_HR-179BA.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/179ba-single-door-refrigerators/"
  },
  {
    "id": "wc_20230",
    "wcId": 20230,
    "name": "Digital Inverter Refrigerator HRF-385IBGA R6 BLK",
    "slug": "digital-inverter-refrigerator-hrf-385ibga-r6-blk-copy",
    "sku": "HTC-20230",
    "price": 953344,
    "regularPrice": 953344,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "3yrs Warrant Up to 70% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compre",
    "description": "3yrs Warrant Up to 70% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compressor. Anti- rust cabinet.",
    "specifications": [
      "3yrs Warrant",
      "Up to 70% energy savings with eco-friendly refrigerant.",
      "Keeps food frozen up to 100hrs after power outage.",
      "Super freezing function.",
      "Low voltage and tropicalized compressor.",
      "Anti- rust cabinet."
    ],
    "images": [
      "/migrated/products/20227_WhatsApp-Image-2023-08-28-at-5.35.09-PM-2.jpeg",
      "/migrated/products/20228_WhatsApp-Image-2023-08-28-at-5.35.09-PM.jpeg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": true,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/digital-inverter-refrigerator-hrf-385ibga-r6-blk-copy/"
  },
  {
    "id": "wc_20218",
    "wcId": 20218,
    "name": "Digital Inverter Refrigerator HRF-350IBGA R6 BLK",
    "slug": "digital-inverter-refrigerator-hrf-350ibga-r6-blk",
    "sku": "HTC-20218",
    "price": 957824,
    "regularPrice": 957824,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "3yrs Warrant Up to 70% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compre",
    "description": "3yrs Warrant Up to 70% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compressor. Anti- rust cabinet.",
    "specifications": [
      "3yrs Warrant",
      "Up to 70% energy savings with eco-friendly refrigerant.",
      "Keeps food frozen up to 100hrs after power outage.",
      "Super freezing function.",
      "Low voltage and tropicalized compressor.",
      "Anti- rust cabinet."
    ],
    "images": [
      "/migrated/products/20227_WhatsApp-Image-2023-08-28-at-5.35.09-PM-2.jpeg",
      "/migrated/products/20228_WhatsApp-Image-2023-08-28-at-5.35.09-PM.jpeg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/digital-inverter-refrigerator-hrf-350ibga-r6-blk/"
  },
  {
    "id": "wc_18660",
    "wcId": 18660,
    "name": "Haier Thermocool Front Load Washing / Drying Machine HWD100 BP149795 10/6KG",
    "slug": "haier-thermocool-front-load-washing-drying-machine-hwd100-bp149795-10-6kg",
    "sku": "HTC-18660",
    "price": 929712,
    "regularPrice": 929712,
    "salePrice": null,
    "onSale": false,
    "category": "Washing Machine",
    "categorySlug": "washing-machine",
    "categories": [
      "Washing Machine"
    ],
    "shortDescription": "Wave Drum Technology Intense Wash Cycle Option Delicate Garment Protection Extra Rinse Cycle Option Quick Wash Programme",
    "description": "Wave Drum Technology Intense Wash Cycle Option Delicate Garment Protection Extra Rinse Cycle Option Quick Wash Programme",
    "specifications": [
      "Wave Drum Technology",
      "Intense Wash Cycle Option",
      "Delicate Garment Protection",
      "Extra Rinse Cycle Option",
      "Quick Wash Programme"
    ],
    "images": [
      "/migrated/products/15791_14.1542025611.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-front-load-washing-drying-machine-hwd100-bp149795-10-6kg/"
  },
  {
    "id": "wc_18057",
    "wcId": 18057,
    "name": "Haier Thermocool Medium Inverter Chest Freezer HTF-319TS SLV",
    "slug": "haier-thermocool-medium-inverter-chest-freezer-htf-319ts-slv",
    "sku": "HTC-18057",
    "price": 678832,
    "regularPrice": 678832,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "319 Litres storage capacity Dimensions mm (W*D*H) 1055*740*835 Anti rust protected 75mm insulation thickness 100-hours (4 days) freezing capacity after power interruption",
    "description": "319 Litres storage capacity Dimensions mm (W*D*H) 1055*740*835 Anti rust protected 75mm insulation thickness 100-hours (4 days) freezing capacity after power interruption",
    "specifications": [
      "319 Litres storage capacity",
      "Dimensions mm (W*D*H) 1055*740*835",
      "Anti rust protected",
      "75mm insulation thickness",
      "100-hours (4 days) freezing capacity after power interruption"
    ],
    "images": [
      "/migrated/products/16302_WhatsApp-Image-2021-08-16-at-3.41.01-PM-3.jpeg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": true,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-medium-inverter-chest-freezer-htf-319ts-slv/"
  },
  {
    "id": "wc_18043",
    "wcId": 18043,
    "name": "Single Door Medium Inverter Refrigerator HR-177cs (Silver) R6",
    "slug": "single-door-medium-inverter-refrigerator-hr-177cs-silver-r6",
    "sku": "HTC-18043",
    "price": 362528,
    "regularPrice": 362528,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "Technical Details Customer Model HR 177 SILVER Technical details Warranty Coverage 3 Year Specifications Color Silver Other Fridge / Freezer Features Super Cooling Cooling Technolo",
    "description": "Technical Details Customer Model HR 177 SILVER Technical details Warranty Coverage 3 Year Specifications Color Silver Other Fridge / Freezer Features Super Cooling Cooling Technology (NF=No Frost; DC=Direct Cooling) DC Control System (E=Electronic; M=Mechanical) M Net Weight 25.0 Handle No Climate Class [SN=10~32degC N=16~32degC ST=18~38degC T=18~43degC] T Refrigerator Type Single Door Country of Origin INDONESIA Lighting System Yes Lock & Key No Inverter Compressor (Semi Conductor) No Number of Compressors (1 / 2 / 3) 1.0 Noise Level dB (A) 42.0 Adjustable Feet Front / Rear (cm) Yes Voltage / Frequency 220-240V/50HZ Vitamin-C Fresh No Chiller Compartment No Vegetable Crispers Yes Number of Shelves 2.0 Reversible Doors No Dimension (mm) Depth 522.0 Width 505.0 Height 1135.0 Capacity (Litres) Gross 170.0 Net 155.0 Freezer Ice Maker / Ice Cube Tray Ice Cube Tray Net Capacity (L) 22.0 Freezer Compartment No",
    "specifications": [
      "Official Haier Thermocool Nigeria Warranty",
      "Available at Wuse 2 Abuja Showroom",
      "Paystack, Bank Transfer, Credably BNPL & PaySmallSmall Eligible"
    ],
    "images": [
      "/migrated/products/16711_HR-177CS-left-263x300-1.jpg",
      "/migrated/products/16710_HR-177CS-front-1-1.jpg"
    ],
    "inStock": false,
    "stockQuantity": 0,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/single-door-medium-inverter-refrigerator-hr-177cs-silver-r6/"
  },
  {
    "id": "wc_18023",
    "wcId": 18023,
    "name": "Thermocool Fridge HRF 540SG6 R6 GRY",
    "slug": "thermocool-fridge-hrf-540sg6-r6-gry-2",
    "sku": "HTC-18023",
    "price": 1358336,
    "regularPrice": 1358336,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "HT REF SxS Ffree HRF-540SG6 R6 GRY (Inverter SBS) 540 Litres Capacity Energy Savings Triple cooling system ABT (Anti Bacteria Technology) Multi Airflow Dry & Wet storage Super large space (open door) Super Cool and Super Freeze",
    "description": "3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. 3 sec super cool/Super freezing function. Low voltage and tropicalized compressor. Anti- rust cabinet. 3 sec Lock Auto set",
    "specifications": [
      "HT REF SxS Ffree HRF-540SG6 R6 GRY (Inverter SBS)",
      "540 Litres Capacity",
      "Energy Savings",
      "Triple cooling system",
      "ABT (Anti Bacteria Technology)",
      "Multi Airflow",
      "Dry & Wet storage",
      "Super large space (open door)",
      "Super Cool and Super Freeze",
      "3yrs Warranty",
      "Up to 50% energy savings with eco-friendly refrigerant.",
      "Keeps food frozen up to 100hrs after power outage."
    ],
    "images": [
      "/migrated/products/16680_download-6.jpg",
      "/migrated/products/16681_download-4.jpg",
      "/migrated/products/16682_download-5.jpg",
      "/migrated/products/16683_download-6-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-fridge-hrf-540sg6-r6-gry-2/"
  },
  {
    "id": "wc_18022",
    "wcId": 18022,
    "name": "Thermocool Inverter Fridge HRF 540WBS R6 BLK",
    "slug": "thermocool-inverter-fridge-hrf-540wbs-r6-blk",
    "sku": "HTC-18022",
    "price": 1427776,
    "regularPrice": 1427776,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "540 Litres Capacity Triple cooling system ABT (Anti Bacteria Technology) Multi-Airflow Dry & Wet storage Super large space (open door) Super Cool and Super Freeze",
    "description": "3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compressor. Anti- rust cabinet.",
    "specifications": [
      "540 Litres Capacity",
      "Triple cooling system",
      "ABT (Anti Bacteria Technology)",
      "Multi-Airflow",
      "Dry & Wet storage",
      "Super large space (open door)",
      "Super Cool and Super Freeze",
      "3yrs Warranty",
      "Up to 50% energy savings with eco-friendly refrigerant.",
      "Keeps food frozen up to 100hrs after power outage.",
      "Super freezing function.",
      "Low voltage and tropicalized compressor."
    ],
    "images": [
      "/migrated/products/16675_HRF-540WBS_E5_B7_A6_E4_BE_A7-_E6_8B_B7_E8_B4_9D-263x300-1.jpg",
      "/migrated/products/16676_HRF-540WBS-R6-BLK-2.jpg",
      "/migrated/products/16677_HRF-540WBS-R6-BLK-3.jpg",
      "/migrated/products/16678_HRF-540WBS-R6-BLK.jpg",
      "/migrated/products/16679_HRF-540wbs.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": true,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-inverter-fridge-hrf-540wbs-r6-blk/"
  },
  {
    "id": "wc_18021",
    "wcId": 18021,
    "name": "HRF-619SI-Black-Glass-Door",
    "slug": "hrf-619si-black-glass-door-2",
    "sku": "HTC-18021",
    "price": 1853712,
    "regularPrice": 1853712,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "Outstanding Energy Efficiency Anti-Bacterial Treatment Switch Zone (Have It Your Way) Humidity Zone for Fruit and Vegetables Dry Zone for Dairy Dry Foods Wide Space for More Possibilities",
    "description": "?Haier Thermocool Fresh Tech features to ensure the food retains 100% nutrient and taste and ABT anti-bacterial technology to ensure the foods are 100% safe, ultra-modern and stylish touch screen digital display and super energy efficient energy and money saving.",
    "specifications": [
      "Outstanding Energy Efficiency",
      "Anti-Bacterial Treatment",
      "Switch Zone (Have It Your Way)",
      "Humidity Zone for Fruit and Vegetables",
      "Dry Zone for Dairy Dry Foods",
      "Wide Space for More Possibilities"
    ],
    "images": [
      "/migrated/products/17846_HRF-619SI-Black-Glass-Door.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/hrf-619si-black-glass-door-2/"
  },
  {
    "id": "wc_18020",
    "wcId": 18020,
    "name": "Haier HRF-520IBS Side by Side Refrigerator-Black",
    "slug": "haier-hrf-520ibs-side-by-side-refrigerator-black-2",
    "sku": "HTC-18020",
    "price": 1209488,
    "regularPrice": 1209488,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "Specifications: 1 Year Parts Warranty 10 Years Compressor Warranty TWIN-INVERTER TECHNOLOGY NO-FROST MULTI AIR FLOW NO-FROST MULTI AIRFLOW LARGE-CAPACITY LARGE-CAPACITY Colour: Black Metal Gross capacity Ltr:?480 Ref Capacity Ltr.:?283 Freezer Capacity Ltr.:?197 Net Capacity:?425 Dimension(H*W*D):?1775*833*647 Type:?SBS Gross Weight (Kg):?85 Voltage Range:?187V ? 252 V climat:?T refrigerant:?R600a Turbo Cooling:?Yes Compressor:?Inverter Freezer shelf:?3, Temper Glass LED LightFrz:?/ Freezer Door pocket:?3 Ice tray:?/ REF Shelf:?3, Temper Glass LED Light REf:?Yes Crisper Cover:?1 Crisper:?2 REF door pocket:?3 Egg tray:?1,PS Series: SBS",
    "description": "Haier HRF-522IBS is specially designed to organize your food accordingly. There is a multi-airflow which ensures cooling. Haier side by side refrigerator comes with a larger capacity with classy look",
    "specifications": [
      "1 Year Parts Warranty",
      "10 Years Compressor Warranty",
      "TWIN-INVERTER TECHNOLOGY",
      "NO-FROST MULTI AIR FLOW NO-FROST MULTI AIRFLOW",
      "LARGE-CAPACITY LARGE-CAPACITY",
      "Colour: Black Metal",
      "Gross capacity Ltr:?480",
      "Ref Capacity Ltr.:?283",
      "Freezer Capacity Ltr.:?197",
      "Net Capacity:?425",
      "Dimension(H*W*D):?1775*833*647",
      "Type:?SBS"
    ],
    "images": [
      "/migrated/products/17854_73.jpg",
      "/migrated/products/17852_download-1.jpg",
      "/migrated/products/17853_download-2.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-hrf-520ibs-side-by-side-refrigerator-black-2/"
  },
  {
    "id": "wc_18018",
    "wcId": 18018,
    "name": "Haier Thermocool Single Door Small Inverter Refrigerator HRF-130 AS -Silver",
    "slug": "haier-thermocool-single-door-small-inverter-refrigerator-hr-130-as-silver",
    "sku": "HTC-18018",
    "price": 222096,
    "regularPrice": 222096,
    "salePrice": null,
    "onSale": false,
    "category": "Deals",
    "categorySlug": "deals",
    "categories": [
      "Deals",
      "Refrigerator"
    ],
    "shortDescription": "130 Liters-storage capacity Dimensions mm (W*D*H) 480*454*664 Convenient lock and key 58000 Direct cooling technology 3 Years warranty on compressor and cabinet Fully tropicalized ",
    "description": "130 Liters-storage capacity Dimensions mm (W*D*H) 480*454*664 Convenient lock and key 58000 Direct cooling technology 3 Years warranty on compressor and cabinet Fully tropicalized compressor wide voltage design Back roller and adjustable height feet Detachable door seal, easy to clean",
    "specifications": [
      "130 Liters-storage capacity",
      "Dimensions mm (W*D*H) 480*454*664",
      "Convenient lock and key 58000",
      "Direct cooling technology",
      "3 Years warranty on compressor and cabinet",
      "Fully tropicalized compressor",
      "wide voltage design",
      "Back roller and adjustable height feet",
      "Detachable door seal, easy to clean"
    ],
    "images": [
      "/migrated/products/17962_WhatsApp-Image-2023-03-14-at-9.42.09-AM.jpeg",
      "/migrated/products/17963_WhatsApp-Image-2023-03-14-at-9.42.09-AM-1.jpeg"
    ],
    "inStock": false,
    "stockQuantity": 0,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-single-door-small-inverter-refrigerator-hr-130-as-silver/"
  },
  {
    "id": "wc_18017",
    "wcId": 18017,
    "name": "Haier Thermocool Double Door Inverter Fridge HRF 95BEX SLV",
    "slug": "haier-thermocool-double-door-inverter-fridge-hrf-95bex-slv",
    "sku": "HTC-18017",
    "price": 296576,
    "regularPrice": 296576,
    "salePrice": null,
    "onSale": false,
    "category": "Deals",
    "categorySlug": "deals",
    "categories": [
      "Deals",
      "Refrigerator"
    ],
    "shortDescription": "Model: HRF-95EX Bright LED Tower Super Cooling Mechanical Control System Low Noise Level; Quiet Operation Adjustable Front/Rear Feet Jumbo Freezer compartment Material: Steel Colou",
    "description": "Model: HRF-95EX Bright LED Tower Super Cooling Mechanical Control System Low Noise Level; Quiet Operation Adjustable Front/Rear Feet Jumbo Freezer compartment Material: Steel Colour: White Double Door Direct Cool Capacity: 95 Litres Cooling Technology: No Frost Voltage / Frequency: 220-240V/50HZ Vegetable Crispers 2 Glass Shelves Ice Cube Tray Direct Cooling Technology Fully Tropicalized Compressor",
    "specifications": [
      "Model: HRF-95EX",
      "Bright LED Tower",
      "Super Cooling",
      "Mechanical Control System",
      "Low Noise Level; Quiet Operation",
      "Adjustable Front/Rear Feet",
      "Jumbo Freezer compartment",
      "Material: Steel",
      "Colour: White",
      "Double Door",
      "Direct Cool",
      "Capacity: 95 Litres"
    ],
    "images": [
      "/migrated/products/16483_IMG20210921132723-1-scaled.jpg",
      "/migrated/products/16484_IMG20210921132818-1-scaled.jpg",
      "/migrated/products/16485_IMG-20210921-WA0001.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-double-door-inverter-fridge-hrf-95bex-slv/"
  },
  {
    "id": "wc_18016",
    "wcId": 18016,
    "name": "Haier Thermocool Inverter Refrigerator HRF 80BEX SLV",
    "slug": "haier-thermocool-inverter-refrigerator-hrf-80bex-slv",
    "sku": "HTC-18016",
    "price": 286048,
    "regularPrice": 286048,
    "salePrice": null,
    "onSale": false,
    "category": "Deals",
    "categorySlug": "deals",
    "categories": [
      "Deals",
      "Refrigerator"
    ],
    "shortDescription": "Energy Saving Super Fast cooling Full Range Temperature Control Tempered Glass Shelves Sturdy Slide-out Shelves Adjustable Front Feet Low Noise",
    "description": "Energy Saving Super Fast cooling Full Range Temperature Control Tempered Glass Shelves Sturdy Slide-out Shelves Adjustable Front Feet Low Noise",
    "specifications": [
      "Energy Saving Super Fast cooling Full Range Temperature Control Tempered Glass Shelves Sturdy Slide-out Shelves Adjustable Front Feet Low Noise"
    ],
    "images": [
      "/migrated/products/16315_85es-scaled.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-inverter-refrigerator-hrf-80bex-slv/"
  },
  {
    "id": "wc_18015",
    "wcId": 18015,
    "name": "Haier Thermocool Single Door Small Inverter Refrigerator HR-134MBS -Silver",
    "slug": "haier-thermocool-single-door-small-inverter-refrigerator-hr-134mbs-silver",
    "sku": "HTC-18015",
    "price": 286048,
    "regularPrice": 286048,
    "salePrice": null,
    "onSale": false,
    "category": "Deals",
    "categorySlug": "deals",
    "categories": [
      "Deals",
      "Refrigerator"
    ],
    "shortDescription": "110 Litres-storage capacity Dimensions mm (W*D*H) 480*454*664 Convenient lock and key58000 Direct cooling technology 3 Years warranty on compressor and cabinet Fully tropicalized c",
    "description": "110 Litres-storage capacity Dimensions mm (W*D*H) 480*454*664 Convenient lock and key58000 Direct cooling technology 3 Years warranty on compressor and cabinet Fully tropicalized compressor wide voltage design Back roller and adjustable height feet Detachable door seal, easy to clean",
    "specifications": [
      "110 Litres-storage capacity",
      "Dimensions mm (W*D*H) 480*454*664",
      "Convenient lock and key58000",
      "Direct cooling technology",
      "3 Years warranty on compressor and cabinet",
      "Fully tropicalized compressor",
      "wide voltage design",
      "Back roller and adjustable height feet",
      "Detachable door seal, easy to clean"
    ],
    "images": [
      "/migrated/products/16316_134-scaled.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-single-door-small-inverter-refrigerator-hr-134mbs-silver/"
  },
  {
    "id": "wc_18014",
    "wcId": 18014,
    "name": "Haier Thermocool Small Inverter Refrigerator HR-142MBS SLV",
    "slug": "haier-thermocool-small-inverter-refrigerator-hr-142mbs-slv-2",
    "sku": "HTC-18014",
    "price": 247244,
    "regularPrice": 247244,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "FittingsBelow are some of its priceless features: Sleek design 140l capacity Detachable rack design Advanced centralised cooling system 3 year warranty Door with Magnetic Seal Tamp",
    "description": "FittingsBelow are some of its priceless features: Sleek design 140l capacity Detachable rack design Advanced centralised cooling system 3 year warranty Door with Magnetic Seal Tampered Glass Mechanical Temperature control",
    "specifications": [
      "Sleek design",
      "140l capacity",
      "Detachable rack design",
      "Advanced centralised cooling system",
      "3 year warranty",
      "Door with Magnetic Seal",
      "Tampered Glass",
      "Mechanical Temperature control"
    ],
    "images": [
      "/migrated/products/16730_images-3-1.jpeg",
      "/migrated/products/16728_images-3.jpeg",
      "/migrated/products/16729_download.jpeg"
    ],
    "inStock": false,
    "stockQuantity": 0,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-small-inverter-refrigerator-hr-142mbs-slv-2/"
  },
  {
    "id": "wc_18013",
    "wcId": 18013,
    "name": "Thermocool Inverter Refrigerator HTF-195CS R6 SLV",
    "slug": "thermocool-inverter-refrigerator-htf-195cs-r6-slv",
    "sku": "HTC-18013",
    "price": 390544,
    "regularPrice": 390544,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "Thermocool Inverter Refrigerator HTF-195CS R6 SLV",
    "description": "3yrs Warranty ?Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compressor. Anti- rust cabinet.",
    "specifications": [
      "Thermocool Inverter Refrigerator HTF-195CS R6 SLV",
      "3yrs Warranty",
      "?Up to 50% energy savings with eco-friendly refrigerant.",
      "Keeps food frozen up to 100hrs after power outage.",
      "Super freezing function.",
      "Low voltage and tropicalized compressor.",
      "Anti- rust cabinet."
    ],
    "images": [
      "/migrated/products/16716_HR-177CS-front-1-2.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-inverter-refrigerator-htf-195cs-r6-slv/"
  },
  {
    "id": "wc_18012",
    "wcId": 18012,
    "name": "Thermocool Inverter Refrigerator HTF-195CBG R6 BLK",
    "slug": "thermocool-inverter-refrigerator-htf-195cbg-r6-blk-2",
    "sku": "HTC-18012",
    "price": 414624,
    "regularPrice": 414624,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "?3yrs Warrant Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compr",
    "description": "?3yrs Warrant Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compressor. Anti- rust cabinet.",
    "specifications": [
      "?3yrs Warrant",
      "Up to 50% energy savings with eco-friendly refrigerant.",
      "Keeps food frozen up to 100hrs after power outage.",
      "Super freezing function.",
      "Low voltage and tropicalized compressor.",
      "Anti- rust cabinet."
    ],
    "images": [
      "/migrated/products/16333_195-BLK.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": true,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-inverter-refrigerator-htf-195cbg-r6-blk-2/"
  },
  {
    "id": "wc_18011",
    "wcId": 18011,
    "name": "Thermocool Inverter Refrigerator (HRF-185CS R6 SLV)",
    "slug": "thermocool-inverter-refrigerator-hrf-185cs-r6-slv-2",
    "sku": "HTC-18011",
    "price": 394576,
    "regularPrice": 394576,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "No3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized com",
    "description": "No3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compressor. Anti- rust cabinet.",
    "specifications": [
      "No3yrs Warranty",
      "Up to 50% energy savings with eco-friendly refrigerant.",
      "Keeps food frozen up to 100hrs after power outage.",
      "Super freezing function.",
      "Low voltage and tropicalized compressor.",
      "Anti- rust cabinet."
    ],
    "images": [
      "/migrated/products/16716_HR-177CS-front-1-2.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-inverter-refrigerator-hrf-185cs-r6-slv-2/"
  },
  {
    "id": "wc_18009",
    "wcId": 18009,
    "name": "Haier Thermocool Inverter Refrigerator 160 BEX R6 SLV",
    "slug": "haier-thermocool-inverter-refrigerator-160-bex-r6-slv",
    "sku": "HTC-18009",
    "price": 393344,
    "regularPrice": 393344,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "Model: HRF-160EX Material: Steel Color: Silver Double Door Direct Cool Quiet Operation 3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to",
    "description": "Model: HRF-160EX Material: Steel Color: Silver Double Door Direct Cool Quiet Operation 3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compressor. Anti- rust cabinet. Haier Thermocool Double Door Fridge HRF 160 EX is every homes enjoyment, With a 150 Liters limit which is sufficiently enormous for you to store loads of different nourishment things 4 Days Cooling Retention. This unit can keep food items frozen for over 100 hours after power outage and the refrigerator content will still maintain their freshness for 4 days after power outage.",
    "specifications": [
      "Model: HRF-160EX",
      "Material: Steel",
      "Color: Silver",
      "Double Door",
      "Direct Cool",
      "Quiet Operation",
      "3yrs Warranty",
      "Up to 50% energy savings with eco-friendly refrigerant.",
      "Keeps food frozen up to 100hrs after power outage.",
      "Super freezing function.",
      "Low voltage and tropicalized compressor.",
      "Anti- rust cabinet."
    ],
    "images": [
      "/migrated/products/16533_IMG20211006152653-scaled.jpg",
      "/migrated/products/16534_IMG20211006152715-scaled.jpg",
      "/migrated/products/16535_IMG20211006152834-scaled.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-inverter-refrigerator-160-bex-r6-slv/"
  },
  {
    "id": "wc_18008",
    "wcId": 18008,
    "name": "Haier Thermocool Inverter Refrigerator 185BLUX R6 SLV",
    "slug": "haier-thermocool-inverter-refrigerator-185blux-r6-slv",
    "sku": "HTC-18008",
    "price": 458080,
    "regularPrice": 458080,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "180 Litres-storage capacity Large capacity for ice making Double wire layer evaporator Strong tray for loading 100-hours (4 days) freezing capacity after power interruption Glass s",
    "description": "180 Litres-storage capacity Large capacity for ice making Double wire layer evaporator Strong tray for loading 100-hours (4 days) freezing capacity after power interruption Glass shelving",
    "specifications": [
      "180 Litres-storage capacity",
      "Large capacity for ice making",
      "Double wire layer evaporator",
      "Strong tray for loading",
      "100-hours (4 days) freezing capacity after power interruption Glass shelving"
    ],
    "images": [
      "/migrated/products/17959_WhatsApp-Image-2023-03-13-at-6.06.03-PM.jpeg",
      "/migrated/products/17960_WhatsApp-Image-2023-03-13-at-6.06.03-PM-1.jpeg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": true,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-inverter-refrigerator-185blux-r6-slv/"
  },
  {
    "id": "wc_18007",
    "wcId": 18007,
    "name": "HAIER Thermocool HTF-456 DM6 Inverter Fridge -Stainless Steel",
    "slug": "haier-thermocool-htf-456-dm6-inverter-fridge-stainless-steel",
    "sku": "HTC-18007",
    "price": 1386700,
    "regularPrice": 1386700,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "180.4 x 83.3 x 66.6 cm (H x W x D) Fridge: 316 litres / Freezer: 140 litres Total frost free Fast chill rapidly lowers the temperature inside the fridge Fast freeze rapidly lowers ",
    "description": "180.4 x 83.3 x 66.6 cm (H x W x D) Fridge: 316 litres / Freezer: 140 litres Total frost free Fast chill rapidly lowers the temperature inside the fridge Fast freeze rapidly lowers the temperature inside the freezer",
    "specifications": [
      "180.4 x 83.3 x 66.6 cm (H x W x D)",
      "Fridge: 316 litres / Freezer: 140 litres",
      "Total frost free",
      "Fast chill rapidly lowers the temperature inside the fridge",
      "Fast freeze rapidly lowers the temperature inside the freezer"
    ],
    "images": [
      "/migrated/products/16141_HAIER-HTF-456DM6.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-htf-456-dm6-inverter-fridge-stainless-steel/"
  },
  {
    "id": "wc_18006",
    "wcId": 18006,
    "name": "THERMOCOOL FRIDGE HRF 210 BLUX R6 SLV",
    "slug": "thermocool-fridge-hrf-210-blux-r6-slv-2",
    "sku": "HTC-18006",
    "price": 513632,
    "regularPrice": 513632,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "THERMOCOOL FRIDGE HRF 210 BLUX R6 SLV",
    "description": "3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compressor. Anti- rust cabinet.",
    "specifications": [
      "THERMOCOOL FRIDGE HRF 210 BLUX R6 SLV",
      "3yrs Warranty",
      "Up to 50% energy savings with eco-friendly refrigerant.",
      "Keeps food frozen up to 100hrs after power outage.",
      "Super freezing function.",
      "Low voltage and tropicalized compressor.",
      "Anti- rust cabinet."
    ],
    "images": [
      "/migrated/products/16708_HRF-210BLUX_E5_B7_A6_E5_85_B3-263x300-3.jpg",
      "/migrated/products/16704_HRF-210BLUX_E5_8F_B3_E4_BE_A7_E5_85_B3-263x300-2.jpg",
      "/migrated/products/16705_HRF-210BLUX_E5_B7_A6_E5_85_B3-263x300-2.jpg",
      "/migrated/products/16706_HRF-355BLUX-OPEN-263x300-5.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-fridge-hrf-210-blux-r6-slv-2/"
  },
  {
    "id": "wc_18005",
    "wcId": 18005,
    "name": "THERMOCOOL FRIDGE HRF 250 BLUX R6 SLV",
    "slug": "thermocool-fridge-hrf-250-blux-r6-slv",
    "sku": "HTC-18005",
    "price": 555184,
    "regularPrice": 555184,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "252 Litre storage capacity Large capacity for ice making Double wire layer evaporator Strong tray for loading 100-hours (4 days) freezing capacity after power interruption",
    "description": "252 Litre storage capacity Large capacity for ice making Double wire layer evaporator Strong tray for loading 100-hours (4 days) freezing capacity after power interruption",
    "specifications": [
      "252 Litre storage capacity",
      "Large capacity for ice making",
      "Double wire layer evaporator",
      "Strong tray for loading",
      "100-hours (4 days) freezing capacity after power interruption"
    ],
    "images": [
      "/migrated/products/16523_WhatsApp-Image-2021-10-05-at-10.54.16-AM.jpeg",
      "/migrated/products/16524_WhatsApp-Image-2021-10-05-at-10.55.58-AM.jpeg",
      "/migrated/products/16525_WhatsApp-Image-2021-10-05-at-10.56.45-AM.jpeg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": true,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-fridge-hrf-250-blux-r6-slv/"
  },
  {
    "id": "wc_18004",
    "wcId": 18004,
    "name": "THERMOCOOL INVERTER FRIDGE HRF 320 BLUX Slv",
    "slug": "thermocool-inverter-fridge-hrf-320-blux-slv",
    "sku": "HTC-18004",
    "price": 645792,
    "regularPrice": 645792,
    "salePrice": null,
    "onSale": false,
    "category": "Refrigerator",
    "categorySlug": "refrigerator",
    "categories": [
      "Refrigerator"
    ],
    "shortDescription": "3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compr",
    "description": "3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compressor. Anti- rust cabinet.",
    "specifications": [
      "3yrs Warranty",
      "Up to 50% energy savings with eco-friendly refrigerant.",
      "Keeps food frozen up to 100hrs after power outage.",
      "Super freezing function.",
      "Low voltage and tropicalized compressor.",
      "Anti- rust cabinet."
    ],
    "images": [
      "/migrated/products/16700_HRF-355BLUX-side-263x300-3.jpg",
      "/migrated/products/16697_HRF-320BLUX_E6_AD_A3_E5_85_B3.jpg",
      "/migrated/products/16698_HRF-355BLUX-263x300-4.jpg",
      "/migrated/products/16699_HRF-355BLUX-OPEN-263x300-3.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": true,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-inverter-fridge-hrf-320-blux-slv/"
  },
  {
    "id": "wc_18000",
    "wcId": 18000,
    "name": "Haier Thermocool GenPAL Inverter Air Conditioner (2HP) – (HSU-18LNEB-03 WHT",
    "slug": "haier-thermocool-genpal-inverter-air-conditioner-2hp-hsu-18lneb-03-wht",
    "sku": "HTC-18000",
    "price": 785680,
    "regularPrice": 785680,
    "salePrice": null,
    "onSale": false,
    "category": "Air Conditioner",
    "categorySlug": "air-conditioner",
    "categories": [
      "Air Conditioner"
    ],
    "shortDescription": "The Haier Thermocool GenPAL Inverter Air Conditioner HSU-09LNEB-01 (1.0HP) is perfect for every home. With GenPAL Inverter Air Conditioner, you get to save up to 70% power consumpt",
    "description": "The Haier Thermocool GenPAL Inverter Air Conditioner HSU-09LNEB-01 (1.0HP) is perfect for every home. With GenPAL Inverter Air Conditioner, you get to save up to 70% power consumption and still use on your small generator. No need to wait for normal power supply to use your Air Conditioner. Features in detail The Haier Thermocool GenPAL Inverter Air Conditioner HSU-09LNEB (1.0HP) is perfect for every home. With GenPAL Inverter Air Conditioner, you get to save up to 70% power consumption and still use on your small generator. No need to wait for normal power supply to use your Air Conditioner. GenPAL Inverter Air Conditioner can be used on any size of generator. ANY SIZE! SAVE ENERGY SAVE MONEY GenPal Inverter AC DC Inverter GenPAL Inverter AC is a smart AC. It is able to control at which the compressor operates to delivery optimum performance – Energy saving and cooling experience. You save up to 70% power consumption and money while using it. Long distance cooling This AC offers up to 15meters air supply, meaning your room cools faster than other AC. Superfast Cooling Just by turning on this AC, you instantly start feeling the cooling effect. This AC cools 47% faster than other AC. While on generator mode, GenPAL delivers up to 100% cooling performance with its 3 level of cooling. 100%! Works on Small Generator You get to save up to 70% power consumption and still use on your small generator. No need to wait for normal power supply to use your Air Conditioner. GenPAL Inverter Air Conditioner can be used on any size of generator. ANY SIZE!",
    "specifications": [
      "The Haier Thermocool GenPAL Inverter Air Conditioner HSU-09LNEB-01 (1.0HP) is perfect for every home.",
      "The Haier Thermocool GenPAL Inverter Air Conditioner HSU-09LNEB (1.0HP) is perfect for every home.",
      "GenPAL Inverter Air Conditioner can be used on any size of generator.",
      "ANY SIZE! SAVE ENERGY SAVE MONEY",
      "Long distance cooling",
      "This AC offers up to 15meters air supply, meaning your room cools faster than other AC.",
      "Just by turning on this AC, you instantly start feeling the cooling effect. This AC cools 47% faster than other AC.",
      "While on generator mode, GenPAL delivers up to 100% cooling performance with its 3 level of cooling. 100%!"
    ],
    "images": [
      "/migrated/products/16515_2hp-inverter-_E2_82_A6290487.00-e1688997937711.jpeg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-genpal-inverter-air-conditioner-2hp-hsu-18lneb-03-wht/"
  },
  {
    "id": "wc_17998",
    "wcId": 17998,
    "name": "Haier Thermocool GenPAL 1.5HP Inverter Air Conditioner",
    "slug": "haier-thermocool-genpal-inverter-air-conditioner-1-5hp-hsu-12lneb-03-wht",
    "sku": "HTC-17998",
    "price": 544432,
    "regularPrice": 544432,
    "salePrice": null,
    "onSale": false,
    "category": "Air Conditioner",
    "categorySlug": "air-conditioner",
    "categories": [
      "Air Conditioner"
    ],
    "shortDescription": "The Haier Thermocool GenPAL Inverter Air Conditioner HSU-12LNEB-01 (1.5HP) is perfect for every home. With GenPAL Inverter Air Conditioner, you get to save up to 70% power consumpt",
    "description": "The Haier Thermocool GenPAL Inverter Air Conditioner HSU-12LNEB-01 (1.5HP) is perfect for every home. With GenPAL Inverter Air Conditioner, you get to save up to 70% power consumption and still use on your small generator. No need to wait for normal power supply to use your Air Conditioner. Features in detail The Haier Thermocool GenPAL Inverter Air Conditioner HSU-12LNEB (1.5HP) is perfect for every home. With GenPAL Inverter Air Conditioner, you get to save up to 70% power consumption and still use on your small generator. No need to wait for normal power supply to use your Air Conditioner. GenPAL Inverter Air Conditioner can be used on any size of generator. ANY SIZE! SAVE ENERGY SAVE MONEY GenPal Inverter AC DC Inverter GenPAL Inverter AC is a smart AC. It is able to control at which the compressor operates to delivery optimum performance – Energy saving and cooling experience. You save up to 70% power consumption and money while using it. Long distance cooling This AC offers up to 15meters air supply, meaning your room cools faster than other AC. Superfast Cooling Just by turning on this AC, you instantly start feeling the cooling effect. This AC cools 47% faster than other AC. While on generator mode, GenPAL delivers up to 100% cooling performance with its 3 level of cooling. 100%! Works on Small Generator You get to save up to 70% power consumption and still use on your small generator. No need to wait for normal power supply to use your Air Conditioner. GenPAL Inverter Air Conditioner can be used on any size of generator. ANY SIZE!",
    "specifications": [
      "The Haier Thermocool GenPAL Inverter Air Conditioner HSU-12LNEB-01 (1.5HP) is perfect for every home.",
      "The Haier Thermocool GenPAL Inverter Air Conditioner HSU-12LNEB (1.5HP) is perfect for every home.",
      "GenPAL Inverter Air Conditioner can be used on any size of generator.",
      "ANY SIZE! SAVE ENERGY SAVE MONEY",
      "Long distance cooling",
      "This AC offers up to 15meters air supply, meaning your room cools faster than other AC.",
      "Just by turning on this AC, you instantly start feeling the cooling effect. This AC cools 47% faster than other AC.",
      "While on generator mode, GenPAL delivers up to 100% cooling performance with its 3 level of cooling. 100%!"
    ],
    "images": [
      "/migrated/products/16514_1.5-hp-inverter-_E2_82_A6197025.00-1.jpeg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-genpal-inverter-air-conditioner-1-5hp-hsu-12lneb-03-wht/"
  },
  {
    "id": "wc_17994",
    "wcId": 17994,
    "name": "Haier Thermocool Split Air Conditioner 2HP TUNDRA HSU 18TESN-02 WHT",
    "slug": "haier-thermocool-split-air-conditioner-2hp-tundera-hsu-18tesn-02-wht",
    "sku": "HTC-17994",
    "price": 651504,
    "regularPrice": 651504,
    "salePrice": null,
    "onSale": false,
    "category": "Air Conditioner",
    "categorySlug": "air-conditioner",
    "categories": [
      "Air Conditioner"
    ],
    "shortDescription": "Super Fast Cooling Guaranteed Works without a stabilizer 100% Copper for Durability",
    "description": "Super Fast Cooling Guaranteed Works without a stabilizer 100% Copper for Durability",
    "specifications": [
      "Super Fast Cooling Guaranteed",
      "Works without a stabilizer",
      "100% Copper for Durability"
    ],
    "images": [
      "/migrated/products/16511_2hp-tundra-_E2_82_A6225441.00-1.jpeg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-split-air-conditioner-2hp-tundera-hsu-18tesn-02-wht/"
  },
  {
    "id": "wc_17992",
    "wcId": 17992,
    "name": "Haier Thermocool Split Air Conditioner 1.5HP TUNDRA 12TESN-02 WHT",
    "slug": "haier-thermocool-split-air-conditioner-1-5hp-tundra-12tesn-02-wht",
    "sku": "HTC-17992",
    "price": 442960,
    "regularPrice": 442960,
    "salePrice": null,
    "onSale": false,
    "category": "Air Conditioner",
    "categorySlug": "air-conditioner",
    "categories": [
      "Air Conditioner"
    ],
    "shortDescription": "Super Fast Cooling Guaranteed Works without a stabilizer 100% Copper for Durability",
    "description": "Super Fast Cooling Guaranteed Works without a stabilizer 100% Copper for Durability",
    "specifications": [
      "Super Fast Cooling Guaranteed",
      "Works without a stabilizer",
      "100% Copper for Durability"
    ],
    "images": [
      "/migrated/products/16510_1.5-tundra-_E2_82_A6161061.00.jpeg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-split-air-conditioner-1-5hp-tundra-12tesn-02-wht/"
  },
  {
    "id": "wc_17990",
    "wcId": 17990,
    "name": "Haier Thermocool Split Air Conditioner 1HP Tundra 09TESN 02 WHT",
    "slug": "haier-thermocool-split-air-conditioner-1hp-tunder-09tesn-02-wht",
    "sku": "HTC-17990",
    "price": 386848,
    "regularPrice": 386848,
    "salePrice": null,
    "onSale": false,
    "category": "Air Conditioner",
    "categorySlug": "air-conditioner",
    "categories": [
      "Air Conditioner"
    ],
    "shortDescription": "Super Fast Cooling Guaranteed Works without a stabilizer 100% Copper for Durability",
    "description": "Super Fast Cooling Guaranteed Works without a stabilizer 100% Copper for Durability",
    "specifications": [
      "Super Fast Cooling Guaranteed",
      "Works without a stabilizer",
      "100% Copper for Durability"
    ],
    "images": [
      "/migrated/products/16512_1hp-tundra-_E2_82_A6137751.00.jpeg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-split-air-conditioner-1hp-tunder-09tesn-02-wht/"
  },
  {
    "id": "wc_17972",
    "wcId": 17972,
    "name": "2HP Floor Standing Air conditioner",
    "slug": "2hp-floor-standing-air-conditioner",
    "sku": "HTC-17972",
    "price": 1367744,
    "regularPrice": 1367744,
    "salePrice": null,
    "onSale": false,
    "category": "Air Conditioner",
    "categorySlug": "air-conditioner",
    "categories": [
      "Air Conditioner"
    ],
    "shortDescription": "5HP Floor Standing Air conditioner (package unit) is a perfect unit for a large and spacious room, with 3D-Airflow and 20 meters Air throw Air Circulation (M?/H) 1200 Capacity (W) ",
    "description": "5HP Floor Standing Air conditioner (package unit) is a perfect unit for a large and spacious room, with 3D-Airflow and 20 meters Air throw Air Circulation (M?/H) 1200 Capacity (W) | Cooling 7100 Capacity (W) | Heating / COP (W/W) / EER (W/W) 3.05 Moisture Removal (10??M?/H) 4.25 Power Input (W) | Cooling 2400 Power Input (W) | Heating / Power Supply (Ph/V/Hz) 1/220/50 Rating Current (A) | Cooling 11 Rating Current (A) | Heating / Refrigerant Pipe (Mm) | Gas Side Diameter 15.88 Refrigerant R410A Refrigerant Pipe (Mm) | Liquid Side Diameter 6.35 Indoor Unit Net Dimension (Mm) (Indoor) 507/322/1765 Package Dimension (Mm) (Indoor) 633/468/1893 Net Weight (Kg) (Indoor) 41 Gross Weight (Kg) (Indoor) 51 Noise [DB(A)] (Hi/Mid/Lo/So) 46/43/38/34 Outdoor Unit Net Dimension (Mm) (Outdoor) 890/353/697 Package Dimension (Mm) (Outdoor) 1060?473?789 Net Weight (Kg) (Outdoor) 53 Gross Weight (Kg) (Outdoor) 69 Noise [DB(A)] (Outdoor) 56",
    "specifications": [
      "Official Haier Thermocool Nigeria Warranty",
      "Available at Wuse 2 Abuja Showroom",
      "Paystack, Bank Transfer, Credably BNPL & PaySmallSmall Eligible"
    ],
    "images": [
      "/migrated/products/17969_HPU-24CYW-01_1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/2hp-floor-standing-air-conditioner/"
  },
  {
    "id": "wc_17968",
    "wcId": 17968,
    "name": "3HP Floor Standing Air conditioner HPU-24CYW-01 WHT",
    "slug": "3hp-floor-standing-air-conditioner",
    "sku": "HTC-17968",
    "price": 1534272,
    "regularPrice": 1534272,
    "salePrice": null,
    "onSale": false,
    "category": "Air Conditioner",
    "categorySlug": "air-conditioner",
    "categories": [
      "Air Conditioner"
    ],
    "shortDescription": "3HP Floor Standing Air conditioner (package unit) is a perfect unit for a large and spacious room, with 3D-Airflow and 20 meters Air throw Air Circulation (M?/H) 1200 Capacity (W) ",
    "description": "3HP Floor Standing Air conditioner (package unit) is a perfect unit for a large and spacious room, with 3D-Airflow and 20 meters Air throw Air Circulation (M?/H) 1200 Capacity (W) | Cooling 7100 Capacity (W) | Heating / COP (W/W) / EER (W/W) 3.05 Moisture Removal (10??M?/H) 4.25 Power Input (W) | Cooling 2400 Power Input (W) | Heating / Power Supply (Ph/V/Hz) 1/220/50 Rating Current (A) | Cooling 11 Rating Current (A) | Heating / Refrigerant Pipe (Mm) | Gas Side Diameter 15.88 Refrigerant R410A Refrigerant Pipe (Mm) | Liquid Side Diameter 6.35 Indoor Unit Net Dimension (Mm) (Indoor) 507/322/1765 Package Dimension (Mm) (Indoor) 633/468/1893 Net Weight (Kg) (Indoor) 41 Gross Weight (Kg) (Indoor) 51 Noise [DB(A)] (Hi/Mid/Lo/So) 46/43/38/34 Outdoor Unit Net Dimension (Mm) (Outdoor) 890/353/697 Package Dimension (Mm) (Outdoor) 1060?473?789 Net Weight (Kg) (Outdoor) 53 Gross Weight (Kg) (Outdoor) 69 Noise [DB(A)] (Outdoor) 56",
    "specifications": [
      "Official Haier Thermocool Nigeria Warranty",
      "Available at Wuse 2 Abuja Showroom",
      "Paystack, Bank Transfer, Credably BNPL & PaySmallSmall Eligible"
    ],
    "images": [
      "/migrated/products/17969_HPU-24CYW-01_1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/3hp-floor-standing-air-conditioner/"
  },
  {
    "id": "wc_16631",
    "wcId": 16631,
    "name": "Haier Thermocool Generator MED HSTL 4000ES 3.75KVA",
    "slug": "haier-thermocool-generator-hstl-4000es-3-75kva",
    "sku": "HTC-16631",
    "price": 528080,
    "regularPrice": 528080,
    "salePrice": null,
    "onSale": false,
    "category": "Generators",
    "categorySlug": "generators",
    "categories": [
      "Generators"
    ],
    "shortDescription": "100% copper coil 100% power output guaranteed Easy start 4 stroke engine Oil alert lamp Fuel economy Reduced noise level Two receptacles Efficient & high powered engine 15litres fu",
    "description": "100% copper coil 100% power output guaranteed Easy start 4 stroke engine Oil alert lamp Fuel economy Reduced noise level Two receptacles Efficient & high powered engine 15litres fuel tank capacity Automatic voltage regulator (avr) Highly sensitive circuit breaker After sales services",
    "specifications": [
      "100% copper coil",
      "100% power output guaranteed",
      "Easy start",
      "4 stroke engine",
      "Oil alert lamp",
      "Fuel economy",
      "Reduced noise level",
      "Two receptacles",
      "Efficient & high powered engine",
      "15litres fuel tank capacity",
      "Automatic voltage regulator (avr)",
      "Highly sensitive circuit breaker"
    ],
    "images": [
      "/migrated/products/16399_4000MS-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": true,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-generator-hstl-4000es-3-75kva/"
  },
  {
    "id": "wc_16609",
    "wcId": 16609,
    "name": "HT Freezer Upright MED 250BS R6 SLV",
    "slug": "ht-freezer-upright-med-hf-250bs-r6-slv-copy",
    "sku": "HTC-16609",
    "price": 916608,
    "regularPrice": 916608,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "QUICK OVERVIEW Product features Large capacity for ice making Double wire layer evaporator Strong tray for loading 100-hours (4 days) freezing capacity after power interruption 252 Litre storage capacity Glass shelving Upright Freezer Key Benefits 100 hours Freeze Capacity The 100-hours freeze capacity makes freezer content stay frozen for 100 hours even after power outage, which makes life convenient and stress-free. Large Capacity for Ice Making Great for making ice within the shortest possible time ? perfect for parties and small get-togethers. Double Wire Layer Evaporator This feature helps to maintain optimal cooling efficiency which gives rapid and uniform cooling of stored items in the freezer. Strong Tray for Loading The tray is specially designed to bear extra load without collapsing. Super Fast Cooling Speed Makes compressor work efficiently and also increases its lifespan",
    "description": "Haier Thermocool? Upright Freezer HF -250S ? ?250 Litres-storage capacity L, R6 ,40% Energy Saving",
    "specifications": [
      "Product features",
      "Upright Freezer Key Benefits",
      "100 hours Freeze Capacity The 100-hours freeze capacity makes freezer content stay frozen for 100 hours even after power outage, which makes life convenient and stress-free.",
      "Large Capacity for Ice Making Great for making ice within the shortest possible time ? perfect for parties and small get-togethers.",
      "Double Wire Layer Evaporator This feature helps to maintain optimal cooling efficiency which gives rapid and uniform cooling of stored items in the freezer.",
      "Strong Tray for Loading The tray is specially designed to bear extra load without collapsing.",
      "Super Fast Cooling Speed Makes compressor work efficiently and also increases its lifespan",
      "Haier Thermocool? Upright Freezer HF -250S ? ?250 Litres-storage capacity L, R6 ,40% Energy Saving"
    ],
    "images": [
      "/migrated/products/16653_haier_thermocool_upright_freezer_ice_master_hf_250.jpg",
      "/migrated/products/16654_HF-250T_White_open-1-175x175-1.png",
      "/migrated/products/16655_haier_thermocool_upright_freezer_ice_master_hf_250-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/ht-freezer-upright-med-hf-250bs-r6-slv-copy/"
  },
  {
    "id": "wc_16607",
    "wcId": 16607,
    "name": "HT freezer upright SML HF 180BS R6 SLV",
    "slug": "ht-freezer-upright-sml-hf-180bs-r6-slv",
    "sku": "HTC-16607",
    "price": 589344,
    "regularPrice": 589344,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "Haier Thermocool? Upright Freezer HF -180S ? 108L, R6 ,40% Energy Saving",
    "description": "Haier Thermocool? Upright Freezer HF -180S ? 108L, R6 ,40% Energy Saving",
    "specifications": [
      "Haier Thermocool? Upright Freezer HF -180S ? 108L, R6 ,40% Energy Saving"
    ],
    "images": [
      "/migrated/products/16608_HF-180BS-SLV-Open-600x600-1-100x100-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/ht-freezer-upright-sml-hf-180bs-r6-slv/"
  },
  {
    "id": "wc_16606",
    "wcId": 16606,
    "name": "Haier Thermocool Medium Inverter Chest Freezer HTF-219TS Silver",
    "slug": "haier-thermocool-medium-inverter-chest-freezer-htf-219ts-silver",
    "sku": "HTC-16606",
    "price": 548352,
    "regularPrice": 548352,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "Haier Thermocool Medium Inverter Chest Freezer HTF-219TS Silver",
    "description": "219 Litres storage capacity Dimensions mm (W*D*H) 790*745*855 Low noise operation 75mm insulation thickness 3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compressor. Anti- rust cabinet.",
    "specifications": [
      "Haier Thermocool Medium Inverter Chest Freezer HTF-219TS Silver",
      "219 Litres storage capacity",
      "Dimensions mm (W*D*H) 790*745*855",
      "Low noise operation",
      "75mm insulation thickness",
      "3yrs Warranty",
      "Up to 50% energy savings with eco-friendly refrigerant.",
      "Keeps food frozen up to 100hrs after power outage.",
      "Super freezing function.",
      "Low voltage and tropicalized compressor.",
      "Anti- rust cabinet."
    ],
    "images": [
      "/migrated/products/16656_download-2.jpg",
      "/migrated/products/16657_download-3.jpg",
      "/migrated/products/16658_freezer_319T_-175x175-1.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": true,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-medium-inverter-chest-freezer-htf-219ts-silver/"
  },
  {
    "id": "wc_16605",
    "wcId": 16605,
    "name": "Haier Thermocool Large Inverter Chest Freezer HTF-379TS R6 SILVER",
    "slug": "haier-thermocool-large-inverter-chest-freezer-htf-379ts-r6-silver",
    "sku": "HTC-16605",
    "price": 978768,
    "regularPrice": 978768,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "QUICK OVERVIEW Product features 319 Litres storage capacity Dimensions mm (W*D*H) 1055*740*835 Amazing super fast cooling speed Cooling fans and extra condenser for longer compressor lifespan 7min start-up time for safe operation Super Freezing Function, 100Hrs Cooling, 2-1 Freezer Cooler, 3-Dimension Freezing, CFC free refrigerant (Environment Friendly), LED light, Safety door lock, Tropicalized system design, Electronic Control Panel, Mesh basket & partition, Cooling Fan, Fan on lid, 100Hrs Cooling",
    "description": "QUICK OVERVIEW Product features 319 Litres storage capacity Dimensions mm (W*D*H) 1055*740*835 Amazing super fast cooling speed Cooling fans and extra condenser for longer compressor lifespan 7min start-up time for safe operation Super Freezing Function, 100Hrs Cooling, 2-1 Freezer Cooler, 3-Dimension Freezing, CFC free refrigerant (Environment Friendly), LED light, Safety door lock, Tropicalized system design, Electronic Control Panel, Mesh basket & partition, Cooling Fan, Fan on lid, 100Hrs Cooling",
    "specifications": [
      "Product features"
    ],
    "images": [
      "/migrated/products/16660_download-1-1.jpg",
      "/migrated/products/16661_download-1-2.jpg",
      "/migrated/products/16662_download-2-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-large-inverter-chest-freezer-htf-379ts-r6-silver/"
  },
  {
    "id": "wc_16442",
    "wcId": 16442,
    "name": "HAIER THERMOCOOL BLENDER",
    "slug": "haier-thermocool-blender",
    "sku": "HTC-16442",
    "price": 30000,
    "regularPrice": 30000,
    "salePrice": null,
    "onSale": false,
    "category": "Blender",
    "categorySlug": "blender",
    "categories": [
      "Blender"
    ],
    "shortDescription": "SMOOTHIE MAKER; MODEL: HLB-6006A AC 220V-240V, 50-60HZ Power: 350W High efficient motor Stainless steel blade 1L Blending jar On/Off button for easy use Anti-slip feet design 600ml",
    "description": "SMOOTHIE MAKER; MODEL: HLB-6006A AC 220V-240V, 50-60HZ Power: 350W High efficient motor Stainless steel blade 1L Blending jar On/Off button for easy use Anti-slip feet design 600ml To go tritan cup Grinding cup",
    "specifications": [
      "SMOOTHIE MAKER; MODEL: HLB-6006A",
      "AC 220V-240V, 50-60HZ",
      "Power: 350W",
      "High efficient motor",
      "Stainless steel blade",
      "1L Blending jar",
      "On/Off button for easy use",
      "Anti-slip feet design",
      "600ml To go tritan cup",
      "Grinding cup"
    ],
    "images": [
      "/migrated/products/16443_blender.jpg",
      "/migrated/products/16444_blender-2-scaled.jpg"
    ],
    "inStock": false,
    "stockQuantity": 0,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-blender/"
  },
  {
    "id": "wc_16418",
    "wcId": 16418,
    "name": "THERMOCOOL MICROWAVE SOLO SLV SMH207ZSB-P",
    "slug": "thermocool-microwave-solo-slv-smh207zsb-p",
    "sku": "HTC-16418",
    "price": 125888,
    "regularPrice": 125888,
    "salePrice": null,
    "onSale": false,
    "category": "Microwave",
    "categorySlug": "microwave",
    "categories": [
      "Microwave"
    ],
    "shortDescription": "Attractive silver colour 5 power levels painted cavity 700w microwave power 20l capacity",
    "description": "Attractive silver colour 5 power levels painted cavity 700w microwave power 20l capacity",
    "specifications": [
      "Attractive silver colour",
      "5 power levels",
      "painted cavity",
      "700w microwave power",
      "20l capacity"
    ],
    "images": [
      "/migrated/products/16419_THERMOCOOL-MICROWAVE-SOLO-SLV-SMH207ZSB-P-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-microwave-solo-slv-smh207zsb-p/"
  },
  {
    "id": "wc_16406",
    "wcId": 16406,
    "name": "TEC ULTIMATE 12000RS 10kVA Gas Generator",
    "slug": "tec-ultimate-12000rs-10kva-gas-generator",
    "sku": "HTC-16406",
    "price": 1659840,
    "regularPrice": 1659840,
    "salePrice": null,
    "onSale": false,
    "category": "Generators",
    "categorySlug": "generators",
    "categories": [
      "Generators"
    ],
    "shortDescription": "FEATURES Remote control start option for convenient and easy start up. Fuel Cap gauge for effective fuel monitoring and management. 100% Copper coil for increased effectiveness and reliability of the generating set. 12000hours continuous running life span. Reduced noise levels, reduced engine vibrations, and excellent fuel efficiency that would give you maximum relaxation and benefit for your money.",
    "description": "Description Product features Powers 6 air conditioners and more Remote control for convenient start up Fuel cap gauge for effective fuel management Big durable 439CC Engine 100% Copper Coil Product Specification Required Product Description Gasoline Generator Set Warranty : month 1 Load required: 14 pcs 18w CFL bulbs, 4 pcs 100W fan, 4 pcs 200W TV, 2 pc 75W Home Theatre, 1 pc 100W DVD, 2 pc 50W DSTV Decoder, 2 pcs 1.0hp AC, 2 pcs 1.5hp AC, 1 pc 270W large size fridge. 1pc Freezer Performance Power Output (Max) : W 8500 Voltage : V 230 Current : A 34.0 Frequency : Hz 50 Voltage DC : V 12 Current DC : A 8.3 Fuel consumption : L/(Kw.h) 0.49 Power factor : cos? 1 Fuel consumption (rated output) : L/h 3.7 Noise level (7m from front side) : dB(A) 76.2 Design life : Hours 1000 Engine Cooling style Forced air cooling Cylinder Qty Single Stroke : mm 66 Displacement : cc 439 Max Power : kw/rpm 9.8 Smart throttle Yes Compression ratio 8.9.1 Oil capacity : L 1.1 Carburetor automatic fuel shut-off Yes Low oil shut down Yes Recoil starter handle direction 10 o?clock Fuel Recommended : # 90#/93# Gasket?Asbestos free Yes",
    "specifications": [
      "Remote control start option for convenient and easy start up.",
      "Fuel Cap gauge for effective fuel monitoring and management.",
      "100% Copper coil for increased effectiveness and reliability of the generating set.",
      "12000hours continuous running life span.",
      "Reduced noise levels, reduced engine vibrations, and excellent fuel efficiency that would give you maximum relaxation and benefit for your money.",
      "Product features",
      "Powers 6 air conditioners and more Remote control for convenient start up Fuel cap gauge for effective fuel management Big durable 439CC Engine 100% Copper Coil",
      "Product Specification",
      "Performance"
    ],
    "images": [
      "/migrated/products/16665_Altimate2-100x100-1.png",
      "/migrated/products/16666_Altimate2-175x175-1.png",
      "/migrated/products/16667_Ultimate1-150x150-1.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/tec-ultimate-12000rs-10kva-gas-generator/"
  },
  {
    "id": "wc_16402",
    "wcId": 16402,
    "name": "Haier Themocool Generator BOBO 2800MS 2.5KVA",
    "slug": "haier-themocool-generator-bobo-2800ms-2-5kva",
    "sku": "HTC-16402",
    "price": 402752,
    "regularPrice": 402752,
    "salePrice": null,
    "onSale": false,
    "category": "Generators",
    "categorySlug": "generators",
    "categories": [
      "Generators"
    ],
    "shortDescription": "2.5KVA 2KW Protected by oil alert Electronic ignition Electronic circuit breaker Manual start 12V DC auto changing BS battery Multiple front panel outlets for easy power connections Power various appliances in your home Powered by powerful 4 stroke OHV engine Antifade (tamper proofed branding applied) power with AVR technology 1 month for Recoil/Electric series, 3Mths or 500Hrs on Remote/ATS series 1 year warranty Nationwide pay on delivery",
    "description": "QUICK OVERVIEW Product features Optimized Alternator Design- Loads 1 Air Conditioner plus other Appliances. 500 hours Continuous Running Design Better Fuel Efficiency and Engine Vibration. Easy Start Up Bobomax 2500MS 2.0/2.2Kw Gas Generator BOBO Key Benefits 100% Copper Coil Copper coils increase motor electrical energy efficiencies in generators, which also increase the lifespan of the generator and gives you utmost value for your money. 100% Power Output Guaranteed Unlike the competition, Thermocool Engineering?s BOBO generators deliver stated powered output. Fuel economy Saves money spent on purchasing fuel and also emits less fumes Reduced Noise level Thermocool Engineering?s top of the line generators produce less noise and promote a quieter environment. 2.5KVA 2KW Protected by oil alert Electronic ignition Electronic circuit breaker Manual start 12V DC auto changing BS battery Multiple front panel outlets for easy power connections Power various appliances in your home Powered by powerful 4 stroke OHV engine Antifade (tamper proofed branding applied) power with AVR technology 1 month for Recoil/Electric series, 3Mths or 500Hrs on Remote/ATS series 1 year warranty Nationwide pay on delivery",
    "specifications": [
      "2.5KVA",
      "2KW",
      "Protected by oil alert",
      "Electronic ignition",
      "Electronic circuit breaker",
      "Manual start",
      "12V DC auto changing",
      "BS battery",
      "Multiple front panel outlets for easy power",
      "connections",
      "Power various appliances in your home",
      "Powered by powerful 4 stroke OHV engine"
    ],
    "images": [
      "/migrated/products/16403_bobo-ms.jpg",
      "/migrated/products/16668_BOBO2500MS-3.1477919525-100x100-1.png",
      "/migrated/products/16669_HUSTLER3800ES-2.1477921652-175x175-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-themocool-generator-bobo-2800ms-2-5kva/"
  },
  {
    "id": "wc_16400",
    "wcId": 16400,
    "name": "Haier Thermocool Generator BOBO 2800ES 2.5KVA",
    "slug": "haier-thermocool-generator-bobo-2800es-2-5kva",
    "sku": "HTC-16400",
    "price": 469952,
    "regularPrice": 469952,
    "salePrice": null,
    "onSale": false,
    "category": "Generators",
    "categorySlug": "generators",
    "categories": [
      "Generators"
    ],
    "shortDescription": "Optimized Alternator Design- Loads 1 Air Conditioner plus other Appliances. 500 hours Continuous Running Design Better Fuel Efficiency and Engine Vibration. Electric Start Option C",
    "description": "Optimized Alternator Design- Loads 1 Air Conditioner plus other Appliances. 500 hours Continuous Running Design Better Fuel Efficiency and Engine Vibration. Electric Start Option Comes with wheels and Handles",
    "specifications": [
      "Optimized Alternator Design- Loads 1 Air Conditioner plus other Appliances.",
      "500 hours Continuous Running Design",
      "Better Fuel Efficiency and Engine Vibration.",
      "Electric Start Option",
      "Comes with wheels and Handles"
    ],
    "images": [
      "/migrated/products/16401_Bobo2800ES.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": true,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-generator-bobo-2800es-2-5kva/"
  },
  {
    "id": "wc_16398",
    "wcId": 16398,
    "name": "Haier Thermocool Generator HSTL 4000ms 3.75KVA",
    "slug": "haier-thermocool-generator-hstl-4000ms-3-75kva",
    "sku": "HTC-16398",
    "price": 436688,
    "regularPrice": 436688,
    "salePrice": null,
    "onSale": false,
    "category": "Generators",
    "categorySlug": "generators",
    "categories": [
      "Generators"
    ],
    "shortDescription": "100% copper coil 100% power output guaranteed Easy start 4 stroke engine Oil alert lamp Fuel economy Reduced noise level Two receptacles Efficient & high powered engine 15litres fu",
    "description": "100% copper coil 100% power output guaranteed Easy start 4 stroke engine Oil alert lamp Fuel economy Reduced noise level Two receptacles Efficient & high powered engine 15litres fuel tank capacity Automatic voltage regulator (avr) Highly sensitive circuit breaker After sales services",
    "specifications": [
      "100% copper coil",
      "100% power output guaranteed",
      "Easy start",
      "4 stroke engine",
      "Oil alert lamp",
      "Fuel economy",
      "Reduced noise level",
      "Two receptacles",
      "Efficient & high powered engine",
      "15litres fuel tank capacity",
      "Automatic voltage regulator (avr)",
      "Highly sensitive circuit breaker"
    ],
    "images": [
      "/migrated/products/16399_4000MS-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-generator-hstl-4000ms-3-75kva/"
  },
  {
    "id": "wc_16388",
    "wcId": 16388,
    "name": "HAIER THERMOCOOL GENERATOR HSTL 4800ES 4.15KVA",
    "slug": "haier-thermocool-generator-hstl-4800es-4-15kva",
    "sku": "HTC-16388",
    "price": 597744,
    "regularPrice": 597744,
    "salePrice": null,
    "onSale": false,
    "category": "Generators",
    "categorySlug": "generators",
    "categories": [
      "Generators"
    ],
    "shortDescription": "500 hours Continuous Running Design Better Fuel Efficiency and Engine Vibration. Electric Start Option Comes with wheels and Handle",
    "description": "500 hours Continuous Running Design Better Fuel Efficiency and Engine Vibration. Electric Start Option Comes with wheels and Handle",
    "specifications": [
      "500 hours Continuous Running Design Better Fuel Efficiency and Engine Vibration. Electric Start Option Comes with wheels and Handle"
    ],
    "images": [
      "/migrated/products/16389_Thermocool4.5.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-generator-hstl-4800es-4-15kva/"
  },
  {
    "id": "wc_16386",
    "wcId": 16386,
    "name": "HAIER THERMOCOOL GENERATOR OPT 2800ES 2.5KVA",
    "slug": "haier-thermocool-generator-opt-2800es-2-5kva",
    "sku": "HTC-16386",
    "price": 487984,
    "regularPrice": 487984,
    "salePrice": null,
    "onSale": false,
    "category": "Generators",
    "categorySlug": "generators",
    "categories": [
      "Generators"
    ],
    "shortDescription": "TEC-OPT 2800ES. 2.5kVA/2.0kW. Single phase petrol generator. 4 stroke, OHV, forced air cooled, manual Start, 210cc single cylinder engine. Suitable for small loads. E.g. lightings,",
    "description": "TEC-OPT 2800ES. 2.5kVA/2.0kW. Single phase petrol generator. 4 stroke, OHV, forced air cooled, manual Start, 210cc single cylinder engine. Suitable for small loads. E.g. lightings, TV, Fans and small fridge capacity: 2.5kva start type: electric start fuel tank capacity: 13l",
    "specifications": [
      "TEC-OPT 2800ES. 2.5kVA/2.0kW. Single phase petrol generator. 4 stroke, OHV, forced air cooled, manual Start, 210cc single cylinder engine. Suitable for small loads. E.g. lightings, TV, Fans and small fridge",
      "capacity: 2.5kva",
      "start type: electric start",
      "fuel tank capacity: 13l"
    ],
    "images": [
      "/migrated/products/16673_OPT2800ES-2-1.jpg",
      "/migrated/products/16672_OPT2800ES-3-263x300-1.jpg",
      "/migrated/products/16671_OPT2800ES-2.jpg",
      "/migrated/products/16670_OPT2800ES-1-263x300-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": true,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-generator-opt-2800es-2-5kva/"
  },
  {
    "id": "wc_16382",
    "wcId": 16382,
    "name": "HAIER THERMOCOOL GENERATOR OPT 4800ES 3.75KVA",
    "slug": "haier-thermocool-generator-opt-4000es-3-75kva",
    "sku": "HTC-16382",
    "price": 527520,
    "regularPrice": 527520,
    "salePrice": null,
    "onSale": false,
    "category": "Generators",
    "categorySlug": "generators",
    "categories": [
      "Generators"
    ],
    "shortDescription": "Technical Details Customer Model TEC Gen PTR Hustler 4000ES 3.75Kva/2.8Kw Performance Power Output (Max) : W 3000 Voltage : V 230 Current : A 12.2 Frequency : Hz 50 Voltage DC : V ",
    "description": "Technical Details Customer Model TEC Gen PTR Hustler 4000ES 3.75Kva/2.8Kw Performance Power Output (Max) : W 3000 Voltage : V 230 Current : A 12.2 Frequency : Hz 50 Voltage DC : V No Current DC : A No Fuel consumption : L/(Kw.h) 0.58 Fuel consumption (rated output) : L/h 1.16 Oil consumption : g/(Kw.h) 1.20 Noise level (7m from front side) : dB(A) 72.00 Other Power Output (Rated) 2800 Electrical Start method Electric+Recoil Socket Locking, 2 Plug Locking plug Digit AVR Yes Battery type BS, 7 Ah Remote controller No Engine Crankcase Material Aluminum Cooling style Forced air cooling Cylinder Qty Single Max Power : kw/rpm 4.0 Smart throttle No Compression ratio 8.2:1 Oil capacity : L 0.6",
    "specifications": [
      "Model TEC Gen PTR Hustler 4000ES 3.75Kva/2.8Kw",
      "Performance Power Output (Max) : W 3000",
      "Voltage : V 230",
      "Current : A 12.2",
      "Frequency : Hz 50",
      "Voltage DC : V No",
      "Current DC : A",
      "No Fuel consumption : L/(Kw.h) 0.58",
      "Fuel consumption (rated output) : L/h 1.16",
      "Oil consumption : g/(Kw.h) 1.20",
      "Noise level (7m from front side) : dB(A) 72.00",
      "Other Power Output (Rated) 2800"
    ],
    "images": [
      "/migrated/products/16383_Mjor3500ES.jpg",
      "/migrated/products/16584_IMG20211125135743-scaled.jpg",
      "/migrated/products/16585_IMG20211125135750-scaled.jpg",
      "/migrated/products/16586_IMG20211125135805-scaled.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-generator-opt-4000es-3-75kva/"
  },
  {
    "id": "wc_16167",
    "wcId": 16167,
    "name": "Haier Thermocool 519Ltr Inverter Chest Freezer HTF 519 silver",
    "slug": "haier-thermocool-519ltr-inverter-chest-freezer-htf-519-silver",
    "sku": "HTC-16167",
    "price": 1223376,
    "regularPrice": 1223376,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "BKey Features 519-Litre storage capacity Dimensions mm (W*D*H) 1650*745*855 Super Freezing Function 100 Hours Frozen after Power failure Low noise operation",
    "description": "BKey Features 519-Litre storage capacity Dimensions mm (W*D*H) 1650*745*855 Super Freezing Function 100 Hours Frozen after Power failure Low noise operation",
    "specifications": [
      "519-Litre storage capacity",
      "Dimensions mm (W*D*H) 1650*745*855",
      "Super Freezing Function",
      "100 Hours Frozen after Power failure",
      "Low noise operation"
    ],
    "images": [
      "/migrated/products/16279_519-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-519ltr-inverter-chest-freezer-htf-519-silver/"
  },
  {
    "id": "wc_16163",
    "wcId": 16163,
    "name": "Haier Thermocool Top Load Automatic Washing Machine (7KG) TLA07 GREY",
    "slug": "haier-thermocool-top-load-automatic-washing-machine-7kg-tla07-grey",
    "sku": "HTC-16163",
    "price": 295680,
    "regularPrice": 295680,
    "salePrice": null,
    "onSale": false,
    "category": "Washing Machine",
    "categorySlug": "washing-machine",
    "categories": [
      "Washing Machine"
    ],
    "shortDescription": "Key Features : Quick Wash function Soaking Function Smart Memory Saves Wash Progress Fuzzy Logic ? Detects weight and correct water level and time needed",
    "description": "Specifications : Washing Capacity: 7.0 Kg Rated Power Input: 390W Power Supply: 230V/50Hz Color: Grey Net Weight: 26 kg Gross weight: 30 kg Gross Dimension: 582x582x970mm",
    "specifications": [
      "Quick Wash function",
      "Soaking Function",
      "Smart Memory Saves Wash Progress",
      "Fuzzy Logic ? Detects weight and correct water level and time needed",
      "Specifications :",
      "Washing Capacity: 7.0 Kg",
      "Rated Power Input: 390W",
      "Power Supply: 230V/50Hz",
      "Color: Grey",
      "Net Weight: 26 kg",
      "Gross weight: 30 kg",
      "Gross Dimension: 582x582x970mm"
    ],
    "images": [
      "/migrated/products/16553_7kg-auto.jpeg",
      "/migrated/products/16452_WM-2.jpg",
      "/migrated/products/16453_WM-3-scaled.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-top-load-automatic-washing-machine-7kg-tla07-grey/"
  },
  {
    "id": "wc_16162",
    "wcId": 16162,
    "name": "Haier Thermocool 10.2KG Top Load Semi-Automatic Washing Machine – TLSA10AD 10.2KG",
    "slug": "haier-thermocool-10-2kg-top-load-semi-automatic-washing-machine-tlsa10b",
    "sku": "HTC-16162",
    "price": 324688,
    "regularPrice": 324688,
    "salePrice": null,
    "onSale": false,
    "category": "Washing Machine",
    "categorySlug": "washing-machine",
    "categories": [
      "Washing Machine"
    ],
    "shortDescription": "The Thermocool TLSA10.5 Top Load Semi-Automatic 10.2kg Washing Machine is an appliance that is both powerful and discreet. fast spining and effective.",
    "description": "Product features Pre-Soak your clothes for up to 30 Minutes Child Safety Lock Anti-Rust Shell Pure Plastic Cabinet Removable Truckle Design",
    "specifications": [
      "The Thermocool TLSA10.5 Top Load Semi-Automatic 10.2kg Washing Machine is an appliance that is both powerful and discreet. fast spining and effective.",
      "Pre-Soak your clothes for up to 30 Minutes",
      "Child Safety Lock",
      "Anti-Rust Shell",
      "Pure Plastic Cabinet",
      "Removable Truckle Design"
    ],
    "images": [
      "/migrated/products/15768_ead.jpg"
    ],
    "inStock": true,
    "stockQuantity": 1,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-10-2kg-top-load-semi-automatic-washing-machine-tlsa10b/"
  },
  {
    "id": "wc_16160",
    "wcId": 16160,
    "name": "Haier Thermocool Electric Kettle Double Vacuum",
    "slug": "electric-kettle-double-vacuum",
    "sku": "HTC-16160",
    "price": 33824,
    "regularPrice": 33824,
    "salePrice": null,
    "onSale": false,
    "category": "Kettle",
    "categorySlug": "kettle",
    "categories": [
      "Kettle"
    ],
    "shortDescription": "Haier Electric Kettle Stainless Double Wall Vacuum Insulated Haier Thermocool electric kettle with a built in double vacuum insulator Able to preserve liquid temperature for a very",
    "description": "Haier Electric Kettle Stainless Double Wall Vacuum Insulated Haier Thermocool electric kettle with a built in double vacuum insulator Able to preserve liquid temperature for a very long period of time. Very portable.",
    "specifications": [
      "Haier Thermocool electric kettle with a built in double vacuum insulator",
      "Able to preserve liquid temperature for a very long period of time.",
      "Very portable."
    ],
    "images": [
      "/migrated/products/16161_Electric-kettle-stainless-double-wall-vacuum.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/electric-kettle-double-vacuum/"
  },
  {
    "id": "wc_16131",
    "wcId": 16131,
    "name": "Haier Thermocool Large Inverter Chest Freezer -LRG 719",
    "slug": "haier-thermocool-large-chest-freezer-lrg-719",
    "sku": "HTC-16131",
    "price": 1458688,
    "regularPrice": 1458688,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "Anti rust protected Low noise operation 719 Litre Storage capacity Dimensions mm (W*D*H)???1860*855*845 75mm insulation thickness 100-hours (4 days) freezing capacity after power i",
    "description": "Anti rust protected Low noise operation 719 Litre Storage capacity Dimensions mm (W*D*H)???1860*855*845 75mm insulation thickness 100-hours (4 days) freezing capacity after power interruption Glass shelving",
    "specifications": [
      "Anti rust protected",
      "Low noise operation",
      "719 Litre Storage capacity",
      "Dimensions mm (W*D*H)???1860*855*845",
      "75mm insulation thickness",
      "100-hours (4 days) freezing capacity after power interruption",
      "Glass shelving"
    ],
    "images": [
      "/migrated/products/16290_719.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": true,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-large-chest-freezer-lrg-719/"
  },
  {
    "id": "wc_16124",
    "wcId": 16124,
    "name": "Haier Thermocool 13KG Top Load Semi-Automatic Washing Machine – TLSA13AD 13KG",
    "slug": "haier-thermocool-13kg-top-load-semi-automatic-washing-machine-tlsa10-2",
    "sku": "HTC-16124",
    "price": 416080,
    "regularPrice": 416080,
    "salePrice": null,
    "onSale": false,
    "category": "Washing Machine",
    "categorySlug": "washing-machine",
    "categories": [
      "Washing Machine"
    ],
    "shortDescription": "Product features Pre-Soak your clothes for up to 30 Minutes Child Safety Lock Anti-Rust Shell Pure Plastic Cabinet Removable Truckle Design",
    "description": "Product features Pre-Soak your clothes for up to 30 Minutes Child Safety Lock Anti-Rust Shell Pure Plastic Cabinet Removable Truckle Design",
    "specifications": [
      "Pre-Soak your clothes for up to 30 Minutes",
      "Child Safety Lock",
      "Anti-Rust Shell",
      "Pure Plastic Cabinet",
      "Removable Truckle Design"
    ],
    "images": [
      "/migrated/products/15768_ead.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-13kg-top-load-semi-automatic-washing-machine-tlsa10-2/"
  },
  {
    "id": "wc_16123",
    "wcId": 16123,
    "name": "Haier Thermocool 8KG Top Load Semi-Automatic Washing Machine – TLSA08AD 8KG",
    "slug": "haier-thermocool-8kg-top-load-semi-automatic-washing-machine-tlsa08",
    "sku": "HTC-16123",
    "price": 288272,
    "regularPrice": 288272,
    "salePrice": null,
    "onSale": false,
    "category": "Washing Machine",
    "categorySlug": "washing-machine",
    "categories": [
      "Washing Machine"
    ],
    "shortDescription": "Product features Pre-Soak your clothes for up to 30 Minutes Child Safety Lock Anti-Rust Shell Pure Plastic Cabinet Removable Truckle Design",
    "description": "Product features Pre-Soak your clothes for up to 30 Minutes Child Safety Lock Anti-Rust Shell Pure Plastic Cabinet Removable Truckle Design",
    "specifications": [
      "Pre-Soak your clothes for up to 30 Minutes",
      "Child Safety Lock",
      "Anti-Rust Shell",
      "Pure Plastic Cabinet",
      "Removable Truckle Design"
    ],
    "images": [
      "/migrated/products/15768_ead.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-8kg-top-load-semi-automatic-washing-machine-tlsa08/"
  },
  {
    "id": "wc_16121",
    "wcId": 16121,
    "name": "Haier Thermocool Top Load Automatic Washing Machine TLA08GP 8KG GREY",
    "slug": "haier-thermocool-top-load-automatic-washing-machine-7kg-tla08",
    "sku": "HTC-16121",
    "price": 432096,
    "regularPrice": 432096,
    "salePrice": null,
    "onSale": false,
    "category": "Washing Machine",
    "categorySlug": "washing-machine",
    "categories": [
      "Washing Machine"
    ],
    "shortDescription": "Key Features: Quick Wash function Soaking Function Smart Memory Saves Wash Progress Fuzzy Logic ? Detects weight and correct water level and time needed",
    "description": "Key Features: Quick Wash function Soaking Function Smart Memory Saves Wash Progress Fuzzy Logic ? Detects weight and correct water level and time needed",
    "specifications": [
      "Quick Wash function",
      "Soaking Function",
      "Smart Memory Saves Wash Progress",
      "Fuzzy Logic ? Detects weight and correct water level and time needed"
    ],
    "images": [
      "/migrated/products/16554_8-kg-auto.jpeg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-top-load-automatic-washing-machine-7kg-tla08/"
  },
  {
    "id": "wc_16118",
    "wcId": 16118,
    "name": "Haier Thermocool Front Load Washing Machine FL HW100-B14636S 10.2KG",
    "slug": "haier-thermocool-haier-thermocool-front-load-washing-machine-10-2kg-silver-2",
    "sku": "HTC-16118",
    "price": 709072,
    "regularPrice": 709072,
    "salePrice": null,
    "onSale": false,
    "category": "Washing Machine",
    "categorySlug": "washing-machine",
    "categories": [
      "Washing Machine"
    ],
    "shortDescription": "Key Features 10.2kg capacity Wave Drum Technology Intense Wash Cycle Option Delicate Garment Protection Extra Rinse Cycle Option Quick Wash Programme",
    "description": "Key Features 10.2kg capacity Wave Drum Technology Intense Wash Cycle Option Delicate Garment Protection Extra Rinse Cycle Option Quick Wash Programme",
    "specifications": [
      "10.2kg capacity",
      "Wave Drum Technology",
      "Intense Wash Cycle Option",
      "Delicate Garment Protection",
      "Extra Rinse Cycle Option",
      "Quick Wash Programme"
    ],
    "images": [
      "/migrated/products/15781_rera.jpg",
      "/migrated/products/15770_DSC02160_1.1477927675.jpg",
      "/migrated/products/15782_WAD.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-haier-thermocool-front-load-washing-machine-10-2kg-silver-2/"
  },
  {
    "id": "wc_16083",
    "wcId": 16083,
    "name": "Haier Thermocool TEC VOLTAGE PROTECTOR DIGITAL 30A",
    "slug": "haier-thermocool-tec-voltage-protector-digital-30a",
    "sku": "HTC-16083",
    "price": 19845,
    "regularPrice": 19845,
    "salePrice": null,
    "onSale": false,
    "category": "Stabilizer",
    "categorySlug": "stabilizer",
    "categories": [
      "Stabilizer"
    ],
    "shortDescription": "Surge Protector 30A LCD Display 6 Seconds delay Suitable for ACs up to 3HP",
    "description": "Surge Protector 30A LCD Display 6 Seconds delay Suitable for ACs up to 3HP",
    "specifications": [
      "Surge Protector",
      "30A",
      "LCD Display",
      "6 Seconds delay",
      "Suitable for ACs up to 3HP"
    ],
    "images": [
      "/migrated/products/16084_30A-VOLTA.jpg"
    ],
    "inStock": false,
    "stockQuantity": 0,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-tec-voltage-protector-digital-30a/"
  },
  {
    "id": "wc_16081",
    "wcId": 16081,
    "name": "Haier Thermocool TEC VOLTAGE PROTECTOR DIGITAL 13A",
    "slug": "haier-thermocool-tec-voltage-protector-digital-13a",
    "sku": "HTC-16081",
    "price": 16170,
    "regularPrice": 16170,
    "salePrice": null,
    "onSale": false,
    "category": "Stabilizer",
    "categorySlug": "stabilizer",
    "categories": [
      "Stabilizer"
    ],
    "shortDescription": "Key Features Recommended for Fridges, Freezers, Televisions, Hi Fi System Etc. Protects your appliance against High Voltage, High Current, Low Voltage, Voltage Surge/Spike, Power f",
    "description": "Key Features Recommended for Fridges, Freezers, Televisions, Hi Fi System Etc. Protects your appliance against High Voltage, High Current, Low Voltage, Voltage Surge/Spike, Power fluctuations & Basic Lightening. What?s in the box Surge Protector",
    "specifications": [
      "Official Haier Thermocool Nigeria Warranty",
      "Available at Wuse 2 Abuja Showroom",
      "Paystack, Bank Transfer, Credably BNPL & PaySmallSmall Eligible"
    ],
    "images": [
      "/migrated/products/16082_13A-VOLTAGE.jpg"
    ],
    "inStock": false,
    "stockQuantity": 0,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-tec-voltage-protector-digital-13a/"
  },
  {
    "id": "wc_16079",
    "wcId": 16079,
    "name": "Haier Thermocool Digital Stabilizer tec-tr-5000VA",
    "slug": "haier-thermocool-digital-stabilizer-tec-tr-5000va",
    "sku": "HTC-16079",
    "price": 172368,
    "regularPrice": 172368,
    "salePrice": null,
    "onSale": false,
    "category": "Stabilizer",
    "categorySlug": "stabilizer",
    "categories": [
      "Stabilizer"
    ],
    "shortDescription": "High Output Voltage Protection High temperature Protection Circuit Breaker To Cut Down Input When Overloaded Carrying Handle for Convenience Power Indicator Maximum Power Efficienc",
    "description": "High Output Voltage Protection High temperature Protection Circuit Breaker To Cut Down Input When Overloaded Carrying Handle for Convenience Power Indicator Maximum Power Efficiency and Fast Reaction",
    "specifications": [
      "High Output Voltage Protection",
      "High temperature Protection",
      "Circuit Breaker To Cut Down Input When Overloaded",
      "Carrying Handle for Convenience",
      "Power Indicator",
      "Maximum Power Efficiency and Fast Reaction"
    ],
    "images": [
      "/migrated/products/16422_5000va.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-digital-stabilizer-tec-tr-5000va/"
  },
  {
    "id": "wc_16077",
    "wcId": 16077,
    "name": "Haier Thermocool Digital Stabilizer – TEC-WDR-5000VA",
    "slug": "haier-thermocool-digital-stabilizer-tec-wdr-5000va",
    "sku": "HTC-16077",
    "price": 100231,
    "regularPrice": 100231,
    "salePrice": null,
    "onSale": false,
    "category": "Stabilizer",
    "categorySlug": "stabilizer",
    "categories": [
      "Stabilizer"
    ],
    "shortDescription": "Load capacity of 5000VA in single phase 100% power output guaranteed Stailizes voltage of mains of the house or equivalent Stabilizes voltage of 2HP, 3HP and split Air Conditioners",
    "description": "Load capacity of 5000VA in single phase 100% power output guaranteed Stailizes voltage of mains of the house or equivalent Stabilizes voltage of 2HP, 3HP and split Air Conditioners",
    "specifications": [
      "Load capacity of 5000VA in single phase",
      "100% power output guaranteed",
      "Stailizes voltage of mains of the house or equivalent",
      "Stabilizes voltage of 2HP, 3HP and split Air Conditioners"
    ],
    "images": [
      "/migrated/products/16078_WDR-5000VA.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-digital-stabilizer-tec-wdr-5000va/"
  },
  {
    "id": "wc_16071",
    "wcId": 16071,
    "name": "Haier Thermocool 6KG Top Load Semi Automatic Washing Machine – TLSA06GRY",
    "slug": "haier-thermocool-6kg-top-load-semi-automatic-washing-machine-tlsa06-2",
    "sku": "HTC-16071",
    "price": 237664,
    "regularPrice": 237664,
    "salePrice": null,
    "onSale": false,
    "category": "Washing Machine",
    "categorySlug": "washing-machine",
    "categories": [
      "Washing Machine"
    ],
    "shortDescription": "Product features Pre-Soak your clothes for up to 30 Minutes Child Safety Lock Anti-Rust Shell Pure Plastic Cabinet Removable Truckle Design",
    "description": "Product features Pre-Soak your clothes for up to 30 Minutes Child Safety Lock Anti-Rust Shell Pure Plastic Cabinet Removable Truckle Design",
    "specifications": [
      "Pre-Soak your clothes for up to 30 Minutes",
      "Child Safety Lock",
      "Anti-Rust Shell",
      "Pure Plastic Cabinet",
      "Removable Truckle Design"
    ],
    "images": [
      "/migrated/products/15768_ead.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-6kg-top-load-semi-automatic-washing-machine-tlsa06-2/"
  },
  {
    "id": "wc_16055",
    "wcId": 16055,
    "name": "Haier Thermocool Inverter Chest Freezer HTF-100H R6- SILVER (Energy Saving)",
    "slug": "haier-thermocool-small-inverter-chest-freezer-htf-100h-silver-energy-saving",
    "sku": "HTC-16055",
    "price": 337792,
    "regularPrice": 337792,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "103 Litre Storage capacity. Dimensions mm (W*D*H) 570*550*845. Anti rust protected. 75mm insulation thickness. 100-hours (4 days) freezing capacity after power interruption.",
    "description": "103 Litre Storage capacity. Dimensions mm (W*D*H) 570*550*845. Anti rust protected. 75mm insulation thickness. 100-hours (4 days) freezing capacity after power interruption.",
    "specifications": [
      "103 Litre Storage capacity.",
      "Dimensions mm (W*D*H) 570*550*845.",
      "Anti rust protected. 75mm insulation thickness.",
      "100-hours (4 days) freezing capacity after power interruption."
    ],
    "images": [
      "/migrated/products/16292_1-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-small-inverter-chest-freezer-htf-100h-silver-energy-saving/"
  },
  {
    "id": "wc_16053",
    "wcId": 16053,
    "name": "Haier Thermocool Small Inverter Chest Freezer HTF-100H – WHITE (Energy Saving)",
    "slug": "haier-thermocool-small-inverter-chest-freezer-htf-100h-white-energy-saving",
    "sku": "HTC-16053",
    "price": 325360,
    "regularPrice": 325360,
    "salePrice": null,
    "onSale": false,
    "category": "Deals",
    "categorySlug": "deals",
    "categories": [
      "Deals",
      "Inverter Deep Freezer"
    ],
    "shortDescription": "103 Litre Storage capacity. Dimensions mm (W*D*H) 570*550*845. Anti rust protected. 75mm insulation thickness. 100-hours (4 days) freezing capacity after power interruption.",
    "description": "103 Litre Storage capacity. Dimensions mm (W*D*H) 570*550*845. Anti rust protected. 75mm insulation thickness. 100-hours (4 days) freezing capacity after power interruption.",
    "specifications": [
      "103 Litre Storage capacity.",
      "Dimensions mm (W*D*H) 570*550*845.",
      "Anti rust protected.",
      "75mm insulation thickness.",
      "100-hours (4 days) freezing capacity after power interruption."
    ],
    "images": [
      "/migrated/products/16293_100-W.jpg"
    ],
    "inStock": false,
    "stockQuantity": 0,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-small-inverter-chest-freezer-htf-100h-white-energy-saving/"
  },
  {
    "id": "wc_16051",
    "wcId": 16051,
    "name": "Haire Thermocool Inverter Deep Freezer | HTF 259IW WHT",
    "slug": "haier-thermocool-deep-freezer-htf-259hb-wht",
    "sku": "HTC-16051",
    "price": 628656,
    "regularPrice": 628656,
    "salePrice": null,
    "onSale": false,
    "category": "Deals",
    "categorySlug": "deals",
    "categories": [
      "Deals",
      "Inverter Deep Freezer"
    ],
    "shortDescription": "Specification 259 Litres storage capacity Dimensions mm (W*D*H) 920*745*845 75mm insulation thickness: The thick insulation will ensure better cooling retention during long hours o",
    "description": "Specification 259 Litres storage capacity Dimensions mm (W*D*H) 920*745*845 75mm insulation thickness: The thick insulation will ensure better cooling retention during long hours of power cuts. Low Noise Operation: The low noise operation helps maintain a quieter environment.   Key Features 3yrs Warranty Up to 40% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compressor. Anti- rust cabinet. Toughened glass shelves",
    "specifications": [
      "3yrs Warranty",
      "Up to 40% energy savings with eco-friendly refrigerant.",
      "Keeps food frozen up to 100hrs after power outage.",
      "Super freezing function.",
      "Low voltage and tropicalized compressor.",
      "Anti- rust cabinet.",
      "Toughened glass shelves"
    ],
    "images": [
      "/migrated/products/16294_259.jpg",
      "/migrated/products/16456_259-1-scaled.jpg",
      "/migrated/products/16457_259-2-scaled.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-deep-freezer-htf-259hb-wht/"
  },
  {
    "id": "wc_16048",
    "wcId": 16048,
    "name": "Haier Thermocool Inverter Chest Freezer HTF-150HAS R6 SILVER",
    "slug": "haier-thermocool-inverter-chest-freezer-htf-150has-r6-silver",
    "sku": "HTC-16048",
    "price": 381696,
    "regularPrice": 381696,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "Haier Thermocool Chest Freezer HTF-150H 100 hours Freeze Capacity: the 100-hours freezing capacity makes freezer content stay frozen for 100 hours even after a power outage, which ",
    "description": "Haier Thermocool Chest Freezer HTF-150H 100 hours Freeze Capacity: the 100-hours freezing capacity makes freezer content stay frozen for 100 hours even after a power outage, which makes life convenient and stress-free. Anti Rust Protected: The zinc coated body protects the freezer from rust. The Thermocool Chest Freezer HTF-150H has a low noise operation: The low noise operation helps maintain a quieter environment. Super Freezing Function Makes compressor work efficiently and increases its lifespan. Features of Haier Thermocool Chest Freezer HTF-150H: Brand Name: Haier Thermocool Model: HTF-150H Capacity: 146Litres Anti-rust protected Low noise operation 890*775*585mm 3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compressor. Anti- rust cabinet.",
    "specifications": [
      "Brand Name: Haier Thermocool",
      "Model: HTF-150H",
      "Capacity: 146Litres",
      "Anti-rust protected",
      "Low noise operation",
      "890*775*585mm",
      "3yrs Warranty",
      "Up to 50% energy savings with eco-friendly refrigerant.",
      "Keeps food frozen up to 100hrs after power outage.",
      "Super freezing function.",
      "Low voltage and tropicalized compressor.",
      "Anti- rust cabinet."
    ],
    "images": [
      "/migrated/products/16461_IMG20210911154258-scaled.jpg",
      "/migrated/products/16462_IMG20210911154252-scaled.jpg",
      "/migrated/products/16463_IMG20210911154211-scaled.jpg",
      "/migrated/products/16464_150-S--scaled.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-inverter-chest-freezer-htf-150has-r6-silver/"
  },
  {
    "id": "wc_16047",
    "wcId": 16047,
    "name": "Haier Thermocool Inverter Chest Freezer HTF-200HAS R6-SILVER",
    "slug": "haier-thermocool-inverter-chest-freezer-htf-200has-r6-silver",
    "sku": "HTC-16047",
    "price": 435008,
    "regularPrice": 435008,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "Key Features Dimensions mm (W*D*H) 940*560*845 Anti rust protected Low noise operation 75mm insulation thickness super freezing Extra density insulation",
    "description": "Key Features Dimensions mm (W*D*H) 940*560*845 Anti rust protected Low noise operation 75mm insulation thickness super freezing Extra density insulation",
    "specifications": [
      "Dimensions mm (W*D*H) 940*560*845",
      "Anti rust protected",
      "Low noise operation",
      "75mm insulation thickness",
      "super freezing",
      "Extra density insulation"
    ],
    "images": [
      "/migrated/products/16301_1.jpg",
      "/migrated/products/15836_fwe.jpg",
      "/migrated/products/15840_ewqQ.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-inverter-chest-freezer-htf-200has-r6-silver/"
  },
  {
    "id": "wc_16044",
    "wcId": 16044,
    "name": "Haier Thermocool Large Inverter Chest Freezer HTF-379IS R6SILVER",
    "slug": "haier-thermocool-large-inverter-chest-freezer-htf-379is-r6-silver",
    "sku": "HTC-16044",
    "price": 978768,
    "regularPrice": 978768,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "Energy Saving Up To 40% 379-Litre storage capacity Dimensions mm (W*D*H) 1240*745*855 Low noise operation 75mm insulation thickness",
    "description": "Energy Saving Up To 40% 379-Litre storage capacity Dimensions mm (W*D*H) 1240*745*855 Low noise operation 75mm insulation thickness",
    "specifications": [
      "Energy Saving Up To 40%",
      "379-Litre storage capacity",
      "Dimensions mm (W*D*H) 1240*745*855",
      "Low noise operation",
      "75mm insulation thickness"
    ],
    "images": [
      "/migrated/products/16299_WhatsApp-Image-2021-08-16-at-3.41.01-PM-2.jpeg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": true,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-large-inverter-chest-freezer-htf-379is-r6-silver/"
  },
  {
    "id": "wc_16042",
    "wcId": 16042,
    "name": "Thermocool 4 Gas Burner 2 Electric Cooker Madam 904G2E OG-9842 bur",
    "slug": "thermocool-4-gas-burner-2-electric-cooker-904g2e-og-9842-bur",
    "sku": "HTC-16042",
    "price": 851844,
    "regularPrice": 851844,
    "salePrice": null,
    "onSale": false,
    "category": "Gas Cooker",
    "categorySlug": "gas-cooker",
    "categories": [
      "Gas Cooker"
    ],
    "shortDescription": "Gas cooker’s details: 4 gas 2 elect burners flame failure safety device (ffd) 2 oven knobs high grade stainless steel top general 90×60 4 gas 2 hotplate general : top burner type p",
    "description": "Gas cooker’s details: 4 gas 2 elect burners flame failure safety device (ffd) 2 oven knobs high grade stainless steel top general 90×60 4 gas 2 hotplate general : top burner type pool type burners width (mm) 900 height (mm) 850 depth (mm) 600 cooktop surface stainless steel; 304 grade control panel red color dishwarmer closed dishwarmer door panel enameled oven tray enameled oven rack chrome coated steel oven door type double glass, tempered glass panel of drawer red color side panel red color",
    "specifications": [
      "Gas cooker’s details:",
      "4 gas 2 elect burners flame failure safety device (ffd) 2 oven knobs high grade stainless steel top",
      "general 90×60 4 gas 2 hotplate general : top burner type pool type burners width (mm) 900 height (mm) 850 depth (mm) 600"
    ],
    "images": [
      "/migrated/products/16537_IMG20211009114011-scaled.jpg",
      "/migrated/products/16538_IMG20211009114124-scaled.jpg",
      "/migrated/products/16539_IMG20211009114021-scaled.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-4-gas-burner-2-electric-cooker-904g2e-og-9842-bur/"
  },
  {
    "id": "wc_16039",
    "wcId": 16039,
    "name": "Thermocool 4 Gas Burner 1 Electric Cooker Madam 904G1E OG-9841 ink",
    "slug": "thermocool-4-gas-burner-1-electric-cooker-madam-904g1e-og-9850-ink",
    "sku": "HTC-16039",
    "price": 778400,
    "regularPrice": 778400,
    "salePrice": null,
    "onSale": false,
    "category": "Gas Cooker",
    "categorySlug": "gas-cooker",
    "categories": [
      "Gas Cooker"
    ],
    "shortDescription": "It has 4 gas burner and 1 electric cooker",
    "description": "It has 4 gas burner and 1 electric cooker",
    "specifications": [
      "It has 4 gas burner and 1 electric cooker"
    ],
    "images": [
      "/migrated/products/16041_MADAM-904G1E-STEP-1.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-4-gas-burner-1-electric-cooker-madam-904g1e-og-9850-ink/"
  },
  {
    "id": "wc_16037",
    "wcId": 16037,
    "name": "Thermocool 5 Gas Burner Coker Madam 905G OG-9850 inx",
    "slug": "thermocool-5-gas-burner-cooker-madam-905g-og-9850-inx",
    "sku": "HTC-16037",
    "price": 845824,
    "regularPrice": 845824,
    "salePrice": null,
    "onSale": false,
    "category": "Gas Cooker",
    "categorySlug": "gas-cooker",
    "categories": [
      "Gas Cooker"
    ],
    "shortDescription": "5 Burners ORIGINAL ITALIAN SABAF -3x Faster Cooking Wide Finger Pot Stand High Grade Stainless Steel Top & Panel Features in detail TEC Cookers D-Madam Series 3D Turbo Burner Speci",
    "description": "5 Burners ORIGINAL ITALIAN SABAF -3x Faster Cooking Wide Finger Pot Stand High Grade Stainless Steel Top & Panel Features in detail TEC Cookers D-Madam Series 3D Turbo Burner Special 3-Directional Flame Burner, suitable for cooking tough food faster. Flame Guard Oven is equipped with unique flame guard to shut off gas supply if flame goes out without user?s knowledge. Energy Saving Oven Oven is equipped with robust insulation to effectively refrain for faster cooking. Double Safety KnobsEnsures user?s safety always Anti Slip Wide Grid Superior pot grip during cooking, long lasting and more safety. Double Rotisseire Turnspit More grilling and saves time High Grade Stainless Steel Highly resistant to heat and corrosion. 12 Month Warranty Enjoy a 12 month warranty. Product Specification General Specification Model TEC CKR STD D MADAME 904G2E OG-9842 BUR Specification General 90?60 5 GAS BURNER General : Top burner type POOL TYPE BURNERS Width (mm) 900 Height (mm) 850 Depth (mm) 600 Energy Convertibility NA Electric Supply 220-240V Gas Supply LPG Mechanical MANUEL CONTROL Gas CookTop Configuration Cap Material MATT ENAMELED Cap color BLACK Front (left) zone MEDIUM BURNER Front (Right) zone BIG BURNERS ignition for top burners Yes Lid GLASS TOP LID, Tempered glass Medium (center) zone TRIPLE SABAF BURNERS 65mm x135mm Medium (center) zone Power 3.1 No.Of Burner Cooking Zones 5 GAS Pan Support color BLACK Pan Support Material 4 FINGERS MATT ENAMELED Rear (Left) zone MEDIUM BURNER Rear(right) zone SMALL BURNER",
    "specifications": [
      "5 Burners ORIGINAL ITALIAN SABAF -3x Faster Cooking Wide Finger Pot Stand High Grade Stainless Steel Top & Panel",
      "Features in detail",
      "TEC Cookers D-Madam Series",
      "3D Turbo Burner Special 3-Directional Flame Burner, suitable for cooking tough food faster.",
      "Flame Guard Oven is equipped with unique flame guard to shut off gas supply if flame goes out without user?s knowledge.",
      "Energy Saving Oven Oven is equipped with robust insulation to effectively refrain for faster cooking.",
      "Double Safety KnobsEnsures user?s safety always",
      "Anti Slip Wide Grid Superior pot grip during cooking, long lasting and more safety.",
      "Double Rotisseire Turnspit More grilling and saves time",
      "High Grade Stainless Steel Highly resistant to heat and corrosion.",
      "12 Month Warranty Enjoy a 12 month warranty.",
      "Energy Convertibility NA Electric Supply 220-240V Gas Supply LPG Mechanical MANUEL CONTROL"
    ],
    "images": [
      "/migrated/products/16038_STEP-905GINK.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-5-gas-burner-cooker-madam-905g-og-9850-inx/"
  },
  {
    "id": "wc_16032",
    "wcId": 16032,
    "name": "THERMOCOOL GAS COOKER MY DIVA 603G1E OG-6831 BLK",
    "slug": "thermocool-gas-cooker-my-diva-603g1e-og-6831-blk",
    "sku": "HTC-16032",
    "price": 348432,
    "regularPrice": 348432,
    "salePrice": null,
    "onSale": false,
    "category": "Gas Cooker",
    "categorySlug": "gas-cooker",
    "categories": [
      "Gas Cooker"
    ],
    "shortDescription": "Description Product features 3 Gas, 1 Elect Burners. Oven (Gas). High Grade S/Steel Top & Panel. Electric Ignite. General Specification Model TEC CKR STD-G MY DIVA 603G1E OG-6831 B",
    "description": "Description Product features 3 Gas, 1 Elect Burners. Oven (Gas). High Grade S/Steel Top & Panel. Electric Ignite. General Specification Model TEC CKR STD-G MY DIVA 603G1E OG-6831 BLK Specification General 60X60 3 GAS 1 HOTPLATE General : Top burner type POOL TYPE BURNERS Width (mm) 900 Height (mm) 850 Depth (mm) 600 Gas Oven Chicken Rottiserie YES CHROME COATED Double Flame Failure Safety Device Yes Ignition FOR OVEN Yes Ladder wire racks for the cavity YES Lamp YES 15Wx2 No.Of Oven wire Racks 1 Number of trays 1 ENAMELED TRAY Oven Baking Burner 2 BURNERS IN OVEN oven Control DOUBLE KNOB OVEN CONTROL oven cavity insulation WHITE INSULATION Oven Grill Burner Yes Temperature range ?C 0-280 Gas CookTop Configuration Cap Material MATT ENAMELED Cap color BLACK Front (left) zone MEDIUM BURNER Front (Right) zone BIG BURNERS ignition for top burners Yes Lid GLASS TOP LID, Tempered glass Medium (center) zone 2 HOTPLATES Medium (center) zone Power 1000W+1500W HOTPLATE No.Of Burner Cooking Zones 3 GAS 1 HOTPLATE Pan Support color BLACK Pan Support Material 4 FINGERS MATT ENAMELED Rear (Left) zone MEDIUM BURNER Rear(right) zone SMALL BURNER",
    "specifications": [
      "Product features",
      "3 Gas, 1 Elect Burners. Oven (Gas). High Grade S/Steel Top & Panel. Electric Ignite.",
      "Gas Oven",
      "Gas CookTop Configuration"
    ],
    "images": [
      "/migrated/products/16033_STEL-603G1E.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-gas-cooker-my-diva-603g1e-og-6831-blk/"
  },
  {
    "id": "wc_16029",
    "wcId": 16029,
    "name": "THERMOCOOL GAS COOKER MY DIVA 604G OG-6840 INX",
    "slug": "thermocool-gas-cooker-my-diva-604g-og-6840-inx",
    "sku": "HTC-16029",
    "price": 311024,
    "regularPrice": 311024,
    "salePrice": null,
    "onSale": false,
    "category": "Gas Cooker",
    "categorySlug": "gas-cooker",
    "categories": [
      "Gas Cooker"
    ],
    "shortDescription": "3 gas + 1 electric multiple sized burners durable pot support stylish grey design ? easy to clean detachable lid",
    "description": "3 gas + 1 electric multiple sized burners durable pot support stylish grey design ? easy to clean detachable lid",
    "specifications": [
      "3 gas + 1 electric multiple sized burners",
      "durable pot support",
      "stylish grey design ?",
      "easy to clean detachable lid"
    ],
    "images": [
      "/migrated/products/16031_MY-DIVA-604G-STEP.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-gas-cooker-my-diva-604g-og-6840-inx/"
  },
  {
    "id": "wc_16027",
    "wcId": 16027,
    "name": "THERMOCOOL GAS COOKER MY LADY 50G1E OG-4531 INX",
    "slug": "thermocool-gas-cooker-my-lady-50g1e-og-4531-inx",
    "sku": "HTC-16027",
    "price": 286160,
    "regularPrice": 286160,
    "salePrice": null,
    "onSale": false,
    "category": "Gas Cooker",
    "categorySlug": "gas-cooker",
    "categories": [
      "Gas Cooker"
    ],
    "shortDescription": "3 gas + 1 electric multiple sized burners durable pot support stylish grey design easy to clean detachable lid",
    "description": "3 gas + 1 electric multiple sized burners durable pot support stylish grey design easy to clean detachable lid",
    "specifications": [
      "3 gas + 1 electric multiple sized burners",
      "durable pot support stylish grey design",
      "easy to clean",
      "detachable lid"
    ],
    "images": [
      "/migrated/products/16028_STEP-503IE.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-gas-cooker-my-lady-50g1e-og-4531-inx/"
  },
  {
    "id": "wc_16025",
    "wcId": 16025,
    "name": "THERMOCOOL GAS COOKER MY LADY 504G OG-4540 INX",
    "slug": "thermocool-gas-cooker-my-lady-504g-og-4540-inx",
    "sku": "HTC-16025",
    "price": 257152,
    "regularPrice": 257152,
    "salePrice": null,
    "onSale": false,
    "category": "Gas Cooker",
    "categorySlug": "gas-cooker",
    "categories": [
      "Gas Cooker"
    ],
    "shortDescription": "Product features 4 Gas Burners High Grade S/Steel Cook Top Easy Removable Oven Glass Door Wide Finger Pot Stand",
    "description": "Product features 4 Gas Burners High Grade S/Steel Cook Top Easy Removable Oven Glass Door Wide Finger Pot Stand",
    "specifications": [
      "4 Gas Burners",
      "High Grade S/Steel Cook Top",
      "Easy Removable Oven Glass Door",
      "Wide Finger Pot Stand"
    ],
    "images": [
      "/migrated/products/16447_504G-2.jpeg",
      "/migrated/products/16448_504G-1.jpeg",
      "/migrated/products/16449_504G-3.jpeg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-gas-cooker-my-lady-504g-og-4540-inx/"
  },
  {
    "id": "wc_16020",
    "wcId": 16020,
    "name": "THERMOCOOL 3 GAS BURNER TEC TBL 3HOB TGC-3GB GLASS DELUX",
    "slug": "thermocool-3-gas-burner-tec-tbl-3hob-tgc-3gb-glass-delux",
    "sku": "HTC-16020",
    "price": 50624,
    "regularPrice": 50624,
    "salePrice": null,
    "onSale": false,
    "category": "Gas Cooker",
    "categorySlug": "gas-cooker",
    "categories": [
      "Gas Cooker"
    ],
    "shortDescription": "7mm tempered safety glass? The 3-burner glass gas cooker is equipped with 7mm tempered glass for double safety protection. Auto Ignition ?The Auto Ignition burner on this 3-burner ",
    "description": "7mm tempered safety glass? The 3-burner glass gas cooker is equipped with 7mm tempered glass for double safety protection. Auto Ignition ?The Auto Ignition burner on this 3-burner glass gas cooker helps save energy because you need less gas to light up your burners helping you reduce your gas costs. Strong, durable pot support The pot support on this 3-burner glass gas cooker gives you the assurance of stability as you cook and helps you minimise spills and messes.. Easy Stain Removal The glass surface on this 3-burner gas cooker allows for easy stain removal saving you time and minimising how much surface cleaner you need.",
    "specifications": [
      "7mm tempered safety glass? The 3-burner glass gas cooker is equipped with 7mm tempered glass for double safety protection.",
      "Auto Ignition ?The Auto Ignition burner on this 3-burner glass gas cooker helps save energy because you need less gas to light up your burners helping you reduce your gas costs.",
      "Strong, durable pot support The pot support on this 3-burner glass gas cooker gives you the assurance of stability as you cook and helps you minimise spills and messes..",
      "Easy Stain Removal The glass surface on this 3-burner gas cooker allows for easy stain removal saving you time and minimising how much surface cleaner you need."
    ],
    "images": [
      "/migrated/products/16021_TEC-CKR-TBL-3HOB-TGC-3GB-GLASS-DELUX-scaled.png"
    ],
    "inStock": false,
    "stockQuantity": 0,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-3-gas-burner-tec-tbl-3hob-tgc-3gb-glass-delux/"
  },
  {
    "id": "wc_16018",
    "wcId": 16018,
    "name": "THERMOCOOL 2 HOB TABLE BURNER (TGC-2TA TEFLON DUO)",
    "slug": "thermocool-2-hob-table-burner-tgc-2ta-teflon-duo",
    "sku": "HTC-16018",
    "price": 70060,
    "regularPrice": 70060,
    "salePrice": null,
    "onSale": false,
    "category": "Gas Cooker",
    "categorySlug": "gas-cooker",
    "categories": [
      "Gas Cooker"
    ],
    "shortDescription": "Tempered Luxury Glass Taped edges for added safety Auto Ignition Strong, durable pot support",
    "description": "Tempered Luxury Glass Taped edges for added safety Auto Ignition Strong, durable pot support",
    "specifications": [
      "Tempered Luxury Glass Taped edges for added safety Auto Ignition Strong, durable pot support"
    ],
    "images": [
      "/migrated/products/16019_TEC-CKR-TBL-2HOB-TGC-2TA-TEFLON-DUO.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-2-hob-table-burner-tgc-2ta-teflon-duo/"
  },
  {
    "id": "wc_16016",
    "wcId": 16016,
    "name": "THERMOCOOL BURNER TEC CKR TBL 2HOB TGC-2SA STAINLESS DUO",
    "slug": "thermocool-burner-tec-ckr-tbl-2hob-tgc-2sa-stainless-duo",
    "sku": "HTC-16016",
    "price": 58760,
    "regularPrice": 58760,
    "salePrice": null,
    "onSale": false,
    "category": "Gas Cooker",
    "categorySlug": "gas-cooker",
    "categories": [
      "Gas Cooker"
    ],
    "shortDescription": "Taped edges for added safety Auto Ignition Strong, durable pot support",
    "description": "Taped edges for added safety Auto Ignition Strong, durable pot support",
    "specifications": [
      "Taped edges for added safety Auto Ignition Strong, durable pot support"
    ],
    "images": [
      "/migrated/products/16017_TEC-CKR-TBL-2HOB-TGC-2SA-STAINLESS-DUO.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-burner-tec-ckr-tbl-2hob-tgc-2sa-stainless-duo/"
  },
  {
    "id": "wc_16013",
    "wcId": 16013,
    "name": "THERMOCOOL 3 HOB TABLE GAS BURNER (TGC-3GA GLASS TRIO)",
    "slug": "thermocool-3-hob-table-gas-burner-tgc-3ga-glass-trio",
    "sku": "HTC-16013",
    "price": 39889,
    "regularPrice": 39889,
    "salePrice": null,
    "onSale": false,
    "category": "Gas Cooker",
    "categorySlug": "gas-cooker",
    "categories": [
      "Gas Cooker"
    ],
    "shortDescription": "7mm tempered safety glass The 3-burner glass gas cooker is equipped with 7mm tempered glass for double safety protection. Auto Ignition The Auto Ignition burner on this 3-burner gl",
    "description": "7mm tempered safety glass The 3-burner glass gas cooker is equipped with 7mm tempered glass for double safety protection. Auto Ignition The Auto Ignition burner on this 3-burner glass gas cooker helps save energy because you need less gas to light up your burners helping you reduce your gas costs. Strong, durable pot supportThe pot support on this 3-burner glass gas cooker gives you the assurance of stability as you cook and helps you minimise spills and messes.. Easy Stain RemovalThe glass surface on this 3-burner gas cooker allows for easy stain removal saving you time and minimising how much surface cleaner you need.",
    "specifications": [
      "7mm tempered safety glass The 3-burner glass gas cooker is equipped with 7mm tempered glass for double safety protection.",
      "Auto Ignition The Auto Ignition burner on this 3-burner glass gas cooker helps save energy because you need less gas to light up your burners helping you reduce your gas costs.",
      "Strong, durable pot supportThe pot support on this 3-burner glass gas cooker gives you the assurance of stability as you cook and helps you minimise spills and messes..",
      "Easy Stain RemovalThe glass surface on this 3-burner gas cooker allows for easy stain removal saving you time and minimising how much surface cleaner you need."
    ],
    "images": [
      "/migrated/products/16015_TEC-CKR-TBL-3HOB-TGC-3GA-GLASS-TRIO-scaled.png"
    ],
    "inStock": false,
    "stockQuantity": 0,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-3-hob-table-gas-burner-tgc-3ga-glass-trio/"
  },
  {
    "id": "wc_16011",
    "wcId": 16011,
    "name": "THERMOCOOL TABLE 2 HOB GAS BURNER (TBL 2HOB TGC-2GA GLASS) DUO",
    "slug": "thermocool-table-2-hob-gas-burner-tbl-2hob-tgc-2ga-glass",
    "sku": "HTC-16011",
    "price": 81360,
    "regularPrice": 81360,
    "salePrice": null,
    "onSale": false,
    "category": "Deals",
    "categorySlug": "deals",
    "categories": [
      "Deals",
      "Gas Cooker"
    ],
    "shortDescription": "Gas Cooker?s Features7mm tempered safety glassAuto IgnitionStrong, durable pot supportEasy Stain Removal",
    "description": "Gas Cooker?s Features7mm tempered safety glassAuto IgnitionStrong, durable pot supportEasy Stain Removal",
    "specifications": [
      "Gas Cooker?s Features7mm tempered safety glassAuto IgnitionStrong, durable pot supportEasy Stain Removal"
    ],
    "images": [
      "/migrated/products/16012_TEC-CKR-TBL-2HOB-TGC-2GA-GLASS-DUO-scaled.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-table-2-hob-gas-burner-tbl-2hob-tgc-2ga-glass/"
  },
  {
    "id": "wc_16008",
    "wcId": 16008,
    "name": "Thermocool Microwave DIGITAL SOLO SLV SBH207QJB-P)",
    "slug": "thermocool-microwave-solo-slv-sbh207qsb-p-2",
    "sku": "HTC-16008",
    "price": 124670,
    "regularPrice": 124670,
    "salePrice": null,
    "onSale": false,
    "category": "Microwave",
    "categorySlug": "microwave",
    "categories": [
      "Microwave"
    ],
    "shortDescription": "Product features Express Cooking Auto Defrost Grill function 700W microwave power 20L Capacity",
    "description": "Product features Express Cooking Auto Defrost Grill function 700W microwave power 20L Capacity",
    "specifications": [
      "Product features Express Cooking Auto Defrost Grill function 700W microwave power 20L Capacity"
    ],
    "images": [
      "/migrated/products/16531_IMG20211008114717-scaled.jpg",
      "/migrated/products/16532_IMG20211008114724-scaled.jpg"
    ],
    "inStock": false,
    "stockQuantity": 0,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-microwave-solo-slv-sbh207qsb-p-2/"
  },
  {
    "id": "wc_16001",
    "wcId": 16001,
    "name": "THERMOCOOL MICROWAVE DIGITAL SLAY BLK MDG30BS01-BLK",
    "slug": "thermocool-microwave-digital-slay-blk-mdg30bs01-blk",
    "sku": "HTC-16001",
    "price": 227920,
    "regularPrice": 227920,
    "salePrice": null,
    "onSale": false,
    "category": "Microwave",
    "categorySlug": "microwave",
    "categories": [
      "Microwave"
    ],
    "shortDescription": "Product Specification Technical Details Customer Model SLAY SLV P90N30EP-ZK Microwave Frequency 2450MHz Technical details Warranty Coverage 12 Months Specifications Color Silver Ot",
    "description": "Product Specification Technical Details Customer Model SLAY SLV P90N30EP-ZK Microwave Frequency 2450MHz Technical details Warranty Coverage 12 Months Specifications Color Silver Other Cooker & Microwave Features Stainless Steel Body S.S Front N Grill Yes Defrosting (A=Automatic; M=Manual) A Voltage / Frequency 230~240V/50Hz Specification: Door release key/handle Button Stainless Steel Body Yes Removable Turnable Yes Pull Handle Door Yes",
    "specifications": [
      "Official Haier Thermocool Nigeria Warranty",
      "Available at Wuse 2 Abuja Showroom",
      "Paystack, Bank Transfer, Credably BNPL & PaySmallSmall Eligible"
    ],
    "images": [
      "/migrated/products/16002_SLAY-SLV-P90N30EP-ZK.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-microwave-digital-slay-blk-mdg30bs01-blk/"
  },
  {
    "id": "wc_15997",
    "wcId": 15997,
    "name": "THERMOCOOL MICROWAVE TRENDY SLV D90D25EL-QF",
    "slug": "thermocool-microwave-trendy-slv-d90d25el-qf",
    "sku": "HTC-15997",
    "price": 167664,
    "regularPrice": 167664,
    "salePrice": null,
    "onSale": false,
    "category": "Microwave",
    "categorySlug": "microwave",
    "categories": [
      "Microwave"
    ],
    "shortDescription": "900W microwave power Attractive silver colour 5 power levels Grill function 25L Capacity",
    "description": "900W microwave power Attractive silver colour 5 power levels Grill function 25L Capacity",
    "specifications": [
      "900W microwave power",
      "Attractive silver colour",
      "5 power levels",
      "Grill function",
      "25L Capacity"
    ],
    "images": [
      "/migrated/products/16529_IMG20211008114423-scaled.jpg",
      "/migrated/products/16530_IMG20211008114429-1-scaled.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/thermocool-microwave-trendy-slv-d90d25el-qf/"
  },
  {
    "id": "wc_15984",
    "wcId": 15984,
    "name": "Haier Thermocool Package Air Conditioner 2 HPU-18 CYW-01 WHT",
    "slug": "haier-thermocool-package-air-conditioner-2hpu-hpu-24cyw-01-wht",
    "sku": "HTC-15984",
    "price": 1372800,
    "regularPrice": 1372800,
    "salePrice": null,
    "onSale": false,
    "category": "Air Conditioner",
    "categorySlug": "air-conditioner",
    "categories": [
      "Air Conditioner"
    ],
    "shortDescription": "15 Metres Strong Air Flow ? 4 Directional Air Flow",
    "description": "15 Metres Strong Air Flow ? 4 Directional Air Flow",
    "specifications": [
      "15 Metres Strong Air Flow",
      "? 4 Directional Air Flow"
    ],
    "images": [
      "/migrated/products/15985_Haier-Thermocool-Package-Air-Conditioner-3HP.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-package-air-conditioner-2hpu-hpu-24cyw-01-wht/"
  },
  {
    "id": "wc_15871",
    "wcId": 15871,
    "name": "Haier Thermocool 32 Inch LED TV",
    "slug": "haier-thermocool-32-inch-led-tv-2",
    "sku": "HTC-15871",
    "price": 80250,
    "regularPrice": 80250,
    "salePrice": null,
    "onSale": false,
    "category": "TV & Video",
    "categorySlug": "tv-video",
    "categories": [
      "TV & Video"
    ],
    "shortDescription": "Digital Video Broadcasting (DVB) giving you access to satellite, cable, and terrestrial programming and in HD quality. Automatic Volume Leveller (AVL) to manage sudden volume chang",
    "description": "Digital Video Broadcasting (DVB) giving you access to satellite, cable, and terrestrial programming and in HD quality. Automatic Volume Leveller (AVL) to manage sudden volume changes when switching channels. USB Compatible so you can save your favourite TV clips & enjoy saved photos and music again and again. Up to 3 HDMI ports so you can connect multiple devices to your LED TV simultaneously.",
    "specifications": [
      "Digital Video Broadcasting (DVB) giving you access to satellite, cable, and terrestrial programming and in HD quality.",
      "Automatic Volume Leveller (AVL) to manage sudden volume changes when switching channels.",
      "USB Compatible so you can save your favourite TV clips & enjoy saved photos and music again and again.",
      "Up to 3 HDMI ports so you can connect multiple devices to your LED TV simultaneously."
    ],
    "images": [
      "/migrated/products/15873_sfed-1.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-32-inch-led-tv-2/"
  },
  {
    "id": "wc_15857",
    "wcId": 15857,
    "name": "Haier Thermocool Large Inverter Chest Freezer HTF-429H Silver",
    "slug": "haier-thermocool-large-chest-inverter-freezer-htf-429is-silver",
    "sku": "HTC-15857",
    "price": 1120112,
    "regularPrice": 1120112,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "Energy Saving Up To 50% 429-Litre storage capacity Dimensions mm (W*D*H) 1410*745*855 Low noise operation 75mm insulation thickness",
    "description": "Energy Saving Up To 50% 429-Litre storage capacity Dimensions mm (W*D*H) 1410*745*855 Low noise operation 75mm insulation thickness",
    "specifications": [
      "Energy Saving Up To 50%",
      "429-Litre storage capacity",
      "Dimensions mm (W*D*H) 1410*745*855",
      "Low noise operation",
      "75mm insulation thickness"
    ],
    "images": [
      "/migrated/products/16300_429.jpg",
      "/migrated/products/15859_b55e41d402b94fb43e740f7cb71d38eb51b86daa.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": true,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-large-chest-inverter-freezer-htf-429is-silver/"
  },
  {
    "id": "wc_15851",
    "wcId": 15851,
    "name": "Haier Thermocool Medium Inverter Chest Freezer HTF-319IS SLV",
    "slug": "haier-thermocool-medium-chest-freezer-htf-319is-slv",
    "sku": "HTC-15851",
    "price": 659232,
    "regularPrice": 659232,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "319 Litres storage capacity Dimensions mm (W*D*H) 1055*740*835 Anti rust protected 75mm insulation thickness 100-hours (4 days) freezing capacity after power interruption",
    "description": "319 Litres storage capacity Dimensions mm (W*D*H) 1055*740*835 Anti rust protected 75mm insulation thickness 100-hours (4 days) freezing capacity after power interruption",
    "specifications": [
      "319 Litres storage capacity",
      "Dimensions mm (W*D*H) 1055*740*835",
      "Anti rust protected",
      "75mm insulation thickness",
      "100-hours (4 days) freezing capacity after power interruption"
    ],
    "images": [
      "/migrated/products/16302_WhatsApp-Image-2021-08-16-at-3.41.01-PM-3.jpeg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-medium-chest-freezer-htf-319is-slv/"
  },
  {
    "id": "wc_15852",
    "wcId": 15852,
    "name": "Haier Thermocool inverter chest Freezer HTF 319IW R6 – White",
    "slug": "haier-thermocool-freezer-htf-319iw-r6-white",
    "sku": "HTC-15852",
    "price": 640080,
    "regularPrice": 640080,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "Key Features Colour: White Capacity: 319 Litres Food stays frozen after 100 hours of power failure Super freezing function Extra-density insulation Anti-rust cabinet 3yrs Warranty ",
    "description": "Key Features Colour: White Capacity: 319 Litres Food stays frozen after 100 hours of power failure Super freezing function Extra-density insulation Anti-rust cabinet 3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Low voltage and tropicalized compressor.",
    "specifications": [
      "Colour: White",
      "Capacity: 319 Litres",
      "Food stays frozen after 100 hours of power failure",
      "Super freezing function",
      "Extra-density insulation",
      "Anti-rust cabinet",
      "3yrs Warranty",
      "Up to 50% energy savings with eco-friendly refrigerant.",
      "Low voltage and tropicalized compressor."
    ],
    "images": [
      "/migrated/products/16303_319-wite.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-freezer-htf-319iw-r6-white/"
  },
  {
    "id": "wc_15849",
    "wcId": 15849,
    "name": "Haier Thermocool Medium Inverter Chest Freezer HTF-219IS Silver",
    "slug": "haier-thermocool-medium-inverter-chest-freezer-htf-219is-silver",
    "sku": "HTC-15849",
    "price": 548352,
    "regularPrice": 548352,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "219 Litres storage capacity Dimensions mm (W*D*H) 790*745*855 Low noise operation 75mm insulation thickness 3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Ke",
    "description": "219 Litres storage capacity Dimensions mm (W*D*H) 790*745*855 Low noise operation 75mm insulation thickness 3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compressor. Anti- rust cabinet.",
    "specifications": [
      "219 Litres storage capacity",
      "Dimensions mm (W*D*H) 790*745*855",
      "Low noise operation",
      "75mm insulation thickness",
      "3yrs Warranty",
      "Up to 50% energy savings with eco-friendly refrigerant.",
      "Keeps food frozen up to 100hrs after power outage.",
      "Super freezing function.",
      "Low voltage and tropicalized compressor.",
      "Anti- rust cabinet."
    ],
    "images": [
      "/migrated/products/16432_219-silver.jpeg",
      "/migrated/products/16434_219-silver-2.jpeg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": true,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-medium-inverter-chest-freezer-htf-219is-silver/"
  },
  {
    "id": "wc_15845",
    "wcId": 15845,
    "name": "Haier Thermocool Medium Inverter Chest Freezer HTF-219IW R6White",
    "slug": "haier-thermocool-medium-chest-freezer-htf-219iw-r6-white",
    "sku": "HTC-15845",
    "price": 530208,
    "regularPrice": 530208,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "Features: 219 Litres storage capacity Dimensions mm (W*D*H) 790*745*855 3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after p",
    "description": "Features: 219 Litres storage capacity Dimensions mm (W*D*H) 790*745*855 3yrs Warranty Up to 50% energy savings with eco-friendly refrigerant. Keeps food frozen up to 100hrs after power outage. Super freezing function. Low voltage and tropicalized compressor. Anti- rust cabinet. Low noise operation 75mm insulation thickness",
    "specifications": [
      "219 Litres storage capacity",
      "Dimensions mm (W*D*H) 790*745*855",
      "3yrs Warranty",
      "Up to 50% energy savings with eco-friendly refrigerant.",
      "Keeps food frozen up to 100hrs after power outage.",
      "Super freezing function.",
      "Low voltage and tropicalized compressor.",
      "Anti- rust cabinet.",
      "Low noise operation",
      "75mm insulation thickness"
    ],
    "images": [
      "/migrated/products/16467_219w-1.jpg",
      "/migrated/products/15847_Freezers_77400-2359_HTF-219H_White_Side_1.1477904506.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-medium-chest-freezer-htf-219iw-r6-white/"
  },
  {
    "id": "wc_15831",
    "wcId": 15831,
    "name": "Haier Thermocool Inverter Chest Freezer HTF-200HAS-White",
    "slug": "haier-thermocool-inverter-chest-freezer-htf-200-white",
    "sku": "HTC-15831",
    "price": 406784,
    "regularPrice": 406784,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "Key Features Dimensions mm (W*D*H) 940*560*845 Anti rust protected 50% Energy saving Tropicalized and low voltage compressor (160V-260V) 100 hours frozen after power outage Low noi",
    "description": "Key Features Dimensions mm (W*D*H) 940*560*845 Anti rust protected 50% Energy saving Tropicalized and low voltage compressor (160V-260V) 100 hours frozen after power outage Low noise operation 75mm insulation thickness super freezing Extra density insulation 3 years warranty",
    "specifications": [
      "Dimensions mm (W*D*H) 940*560*845",
      "Anti rust protected",
      "50% Energy saving",
      "Tropicalized and low voltage compressor (160V-260V)",
      "100 hours frozen after power outage",
      "Low noise operation",
      "75mm insulation thickness",
      "super freezing",
      "Extra density insulation",
      "3 years warranty"
    ],
    "images": [
      "/migrated/products/16429_200-white-1-scaled.jpg",
      "/migrated/products/16492_200-white-scaled.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-inverter-chest-freezer-htf-200-white/"
  },
  {
    "id": "wc_15832",
    "wcId": 15832,
    "name": "Haier Thermocool Inverter Chest Freezer HTF-150HAS white",
    "slug": "haier-thermocool-inverter-chest-freezer-htf-150-white",
    "sku": "HTC-15832",
    "price": 280280,
    "regularPrice": 280280,
    "salePrice": null,
    "onSale": false,
    "category": "Inverter Deep Freezer",
    "categorySlug": "inverter-deep-freezer",
    "categories": [
      "Inverter Deep Freezer"
    ],
    "shortDescription": "Haier Thermocool Chest Freezer HTF-150H?100 hours Freeze Capacity the 100-hours freezing capacity makes freezer content stay frozen for 100 hours even after a power outage, which m",
    "description": "Haier Thermocool Chest Freezer HTF-150H?100 hours Freeze Capacity the 100-hours freezing capacity makes freezer content stay frozen for 100 hours even after a power outage, which makes life convenient and stress-free. Anti Rust Protected The zinc coated body protects the freezer from rust.   The Thermocool Chest Freezer HTF-150H has a low noise operation The low noise operation helps maintain a quieter environment. Super Freezing Function Makes compressor work efficiently and increases its lifespan. Features of Haier Thermocool Chest Freezer HTF-150H: Brand Name: Haier Thermocool Model: HTF-150H Capacity: 146Litres Anti-rust protected Low noise operation 890*775*585mm",
    "specifications": [
      "Brand Name: Haier Thermocool",
      "Model: HTF-150H",
      "Capacity: 146Litres",
      "Anti-rust protected",
      "Low noise operation",
      "890*775*585mm"
    ],
    "images": [
      "/migrated/products/17951_download-1.png",
      "/migrated/products/16492_200-white-scaled.jpg"
    ],
    "inStock": false,
    "stockQuantity": 0,
    "featured": false,
    "bestSeller": true,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-inverter-chest-freezer-htf-150-white/"
  },
  {
    "id": "wc_15793",
    "wcId": 15793,
    "name": "Haier Thermocool Gen JNR1500ms 1.25KVA",
    "slug": "tec-generator-1-0kw-1-1kw-1-25kva-junior-max-1500-manual-start",
    "sku": "HTC-15793",
    "price": 260400,
    "regularPrice": 260400,
    "salePrice": null,
    "onSale": false,
    "category": "Generators",
    "categorySlug": "generators",
    "categories": [
      "Generators"
    ],
    "shortDescription": "Main Features Capacity: 1.5KVA Fuel Tank Capacity: 8.5 Liters Engine: 4 Stroke 300 hours Continuous Running Design Better Fuel Efficiency and Engine Vibration. Easy Start Up Superi",
    "description": "Main Features Capacity: 1.5KVA Fuel Tank Capacity: 8.5 Liters Engine: 4 Stroke 300 hours Continuous Running Design Better Fuel Efficiency and Engine Vibration. Easy Start Up Superior quality alternator. Starting: Manual Low oil alert Circuit breaker AVR stabilizes the output power. Dustproof control panel and water resistance. Portable and compact design Comes with an AVR",
    "specifications": [
      "Capacity: 1.5KVA",
      "Fuel Tank Capacity: 8.5 Liters",
      "Engine: 4 Stroke",
      "300 hours Continuous Running Design",
      "Better Fuel Efficiency and Engine Vibration.",
      "Easy Start Up",
      "Superior quality alternator.",
      "Starting: Manual",
      "Low oil alert",
      "Circuit breaker",
      "AVR stabilizes the output power.",
      "Dustproof control panel and water resistance."
    ],
    "images": [
      "/migrated/products/16381_jnr.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/tec-generator-1-0kw-1-1kw-1-25kva-junior-max-1500-manual-start/"
  },
  {
    "id": "wc_15790",
    "wcId": 15790,
    "name": "Haier Thermocool Front Load Washing Machine fla08v929s -12829S 8KG SLV",
    "slug": "haier-thermocool-front-load-washing-machine-fla08v929s-12829s-8kg-slv",
    "sku": "HTC-15790",
    "price": 636048,
    "regularPrice": 636048,
    "salePrice": null,
    "onSale": false,
    "category": "Washing Machine",
    "categorySlug": "washing-machine",
    "categories": [
      "Washing Machine"
    ],
    "shortDescription": "Wave Drum Technology Intense Wash Cycle Option Delicate Garment Protection Extra Rinse Cycle Option Quick Wash Programme",
    "description": "Wave Drum Technology Intense Wash Cycle Option Delicate Garment Protection Extra Rinse Cycle Option Quick Wash Programme",
    "specifications": [
      "Wave Drum Technology",
      "Intense Wash Cycle Option",
      "Delicate Garment Protection",
      "Extra Rinse Cycle Option",
      "Quick Wash Programme"
    ],
    "images": [
      "/migrated/products/15792_4-1.1542031276.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-front-load-washing-machine-fla08v929s-12829s-8kg-slv/"
  },
  {
    "id": "wc_15789",
    "wcId": 15789,
    "name": "Haier Thermocool Front Load Washing / Drying Machine 8/5kg",
    "slug": "haier-thermocool-front-load-washing-8-5kg",
    "sku": "HTC-15789",
    "price": 648816,
    "regularPrice": 648816,
    "salePrice": null,
    "onSale": false,
    "category": "Washing Machine",
    "categorySlug": "washing-machine",
    "categories": [
      "Washing Machine"
    ],
    "shortDescription": "Wave Drum Technology Intense Wash Cycle Option Delicate Garment Protection Extra Rinse Cycle Option Quick Wash Programme",
    "description": "Wave Drum Technology Intense Wash Cycle Option Delicate Garment Protection Extra Rinse Cycle Option Quick Wash Programme",
    "specifications": [
      "Wave Drum Technology",
      "Intense Wash Cycle Option",
      "Delicate Garment Protection",
      "Extra Rinse Cycle Option",
      "Quick Wash Programme"
    ],
    "images": [
      "/migrated/products/15791_14.1542025611.png"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-front-load-washing-8-5kg/"
  },
  {
    "id": "wc_15722",
    "wcId": 15722,
    "name": "Haier Thermocool Generator OGA 7500ES 6.25KVA",
    "slug": "haier-thermocool-generator-oga-7500es-6-25kva",
    "sku": "HTC-15722",
    "price": 958720,
    "regularPrice": 958720,
    "salePrice": null,
    "onSale": false,
    "category": "Generators",
    "categorySlug": "generators",
    "categories": [
      "Generators"
    ],
    "shortDescription": "Required Product Description OGA6900ES Warranty 3 years Load required 5 pcs 60W bulb, 4 pcs 100W fan, 2 pcs 200W TV, 1 piece 75W Home Theatre, 1 piece 100W DVD, 1 piece 50W DSTV De",
    "description": "Required Product Description OGA6900ES Warranty 3 years Load required 5 pcs 60W bulb, 4 pcs 100W fan, 2 pcs 200W TV, 1 piece 75W Home Theatre, 1 piece 100W DVD, 1 piece 50W DSTV Decoder, 2 pcs 1.0hp AC, 1 piece 1.5hp AC, 1 piece 270W large size fridge/freezer Performance Power Output (Rated) 5000 Power Output (Max) 5500 Voltage 230 Current 21.7 Frequency 50 Voltage DC 12 Current DC 8.3 Design life *** 1000 Power factor 1 Fuel consumption (rated output) 2.75 Oil consumption 0.77 Noise level (7m from front side) 75.90 Life time 1000 Electrical Start method Electric + Recoil Socket Locking, 2 Battery type BS, 14 Ah Plug Locking Plug Digit AVR No Remote controller No ATS No Engine Model 183FE/P-F Supplier ZONGSHEN Material Aluminium Cooling style Forced air cooling Cylinder Qty single Bore 83 Stroke 66 Displacement 357 Max Power 8.0 Smart throttle No Compression ratio 8.2:1 Oil capacity 1.1 Carburettor automatic fuel shut-off Yes Low oil shut down Yes Recoil starter handle direction 2 O ‘ clock Fuel Recommended 90#/93# Gasket–Asbestos free Yes Certification Safety Standard SONCAP Standard conformed ISO9001 Evaporative N/A Emission level Euroll Alternator Rotor Windings Copper Stator Windings Copper Stack Length ?190?125 Excitation Carbon brush Temperature Rise (Rated Load) ?110K THD ?25% Panel Main Circuit Breaker 22 Voltmeter, VFT 3 in 1 Yes Sockets Locking Engine Switch Push DC output Yes Material Steel Label OGA6900ES Certified parts NO Frame Frame tube diameter 25 Paint–lead content &lt;90PPM Paint colour Black Vibration absorber 4 Wheel and Handle Wheel number 2 Wheel type 9.5″ Wheel colour Yellow Supporting foot Single Supporting foot colour Black Handle bar 2 Handle bar colour Black Handle bar sheath PVC Fuel tank Tank Cap Buckle Ventilation Mode Tank cap Fuel spill direction Toward recoil Colour scheme Frame colour Black Fuel tank colour Yellow Recoil starter colour Yellow Alternator end cover colour Yellow Control panel colour Black Package Dimension(W*H*D) 680 x 510 x 564 Packing (W*H*D) 700 x 530 x 585 Net/Gross weight 88.5/91 Carton 5 flutting paper Recommended Stack Height 5 layers Container Loading Qty?per /40”HQ 288 Accessories Option Oil No Oil Funnel Yes DC wire Yes Plug Yes Warranty Card Yes Manual Yes Hardware Tooling Yes",
    "specifications": [
      "Official Haier Thermocool Nigeria Warranty",
      "Available at Wuse 2 Abuja Showroom",
      "Paystack, Bank Transfer, Credably BNPL & PaySmallSmall Eligible"
    ],
    "images": [
      "/migrated/products/16545_IMG-20211019-WA0003.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-generator-oga-7500es-6-25kva/"
  },
  {
    "id": "wc_15715",
    "wcId": 15715,
    "name": "Haier Thermocool Generator IGWE 8500ES 7.5KVA",
    "slug": "tec-generator-6-5kw-6kva-7-5kva-igwe-max-8100-remote-start",
    "sku": "HTC-15715",
    "price": 1127504,
    "regularPrice": 1127504,
    "salePrice": null,
    "onSale": false,
    "category": "Generators",
    "categorySlug": "generators",
    "categories": [
      "Generators"
    ],
    "shortDescription": "Product Description IGWE8100RS Warranty 3 month Load required 5 pcs 60W bulb, 4 pcs 100W fan, 2 pcs 200W TV, 1 piece 75W Home Theatre, 1 piece 100W DVD, 1 piece 50W DSTV Decoder, 2",
    "description": "Product Description IGWE8100RS Warranty 3 month Load required 5 pcs 60W bulb, 4 pcs 100W fan, 2 pcs 200W TV, 1 piece 75W Home Theatre, 1 piece 100W DVD, 1 piece 50W DSTV Decoder, 2 pcs 1.0hp AC, 1 piece 1.5hp AC, 1 piece 270W large size fridge/freezer Performance Power Output (Rated) 6000 Power Output (Max) 6500 Voltage 230 Current 26.1 Frequency 50 Voltage DC 12 Current DC 8.3 Design life *** 1000 Power factor 1 Fuel consumption (rated output) 3.36 Oil consumption 0.91 Noise level (7m from front side) 0.90 Life time 1000 Electrical Start method Electric + Recoil + Remote Socket Locking, 2 Battery type BS, 14 Ah Plug Locking Plug Digit AVR No Remote controller Yes ATS Yes Engine Model 190FE/P-F Supplier ZONGSHEN Material Aluminium Cooling style Forced air cooling Cylinder Qty single Bore 90 Stroke 66 Displacement 420 Max Power 9.2 Smart throttle No Compression ratio 8.4:1 Oil capacity 1.1 Carburettor automatic fuel shut-off Yes Low oil shut down Yes Recoil starter handle direction 2 O ‘ clock Fuel Recommended 90#/93# Gasket–Asbestos free Yes Certification Safety Standard SONCAP Standard conformed ISO9001 Evaporative N/A Emission level Euroll Alternator Rotor Windings Copper Stator Windings Copper Stack Length ?190?140 Excitation Carbon brush Temperature Rise (Rated Load) ?110K THD ?25% Panel Main Circuit Breaker 26 Voltmeter, VFT 3 in 1 Yes Sockets Locking Engine Switch Push DC output Yes Material Steel Label IGWE8100RS Certified parts NO Frame Frame tube diameter 25 Paint–lead content &lt;90PPM Paint colour Black Vibration absorber 4 Wheel and Handle Wheel number 2 Wheel type 9.5″ Wheel colour Yellow Supporting foot Single Supporting foot colour Black Handle bar 2 Handle bar colour Black Handle bar sheath PVC Fuel tank Tank Cap Buckle Ventilation Mode Tank cap Fuel spill direction Toward recoil Colour scheme Frame colour Black Fuel tank colour Yellow Recoil starter colour Yellow Alternator end cover colour Yellow Control panel colour Black Package Dimension(W*H*D) 680 x 510 x 564 Packing (W*H*D) 700 x 530 x 585 Net/Gross weight 91/93.5 Carton 5 flutting paper Recommended Stack Height 5 layers Container Loading Qty?per /40”HQ 288 Accessories Option Oil No Oil Funnel Yes DC wire Yes Plug Yes Warranty Card Yes Manual Yes Hardware Tooling Yes",
    "specifications": [
      "Official Haier Thermocool Nigeria Warranty",
      "Available at Wuse 2 Abuja Showroom",
      "Paystack, Bank Transfer, Credably BNPL & PaySmallSmall Eligible"
    ],
    "images": [
      "/migrated/products/16546_IMG-20211019-WA0002.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/tec-generator-6-5kw-6kva-7-5kva-igwe-max-8100-remote-start/"
  },
  {
    "id": "wc_15707",
    "wcId": 15707,
    "name": "Haier Thermocool Generator ODOGWU 10000RS 8.4KVA",
    "slug": "haier-thermocool-generator-odogwu-10000rs-8-4kva",
    "sku": "HTC-15707",
    "price": 1255408,
    "regularPrice": 1255408,
    "salePrice": null,
    "onSale": false,
    "category": "Generators",
    "categorySlug": "generators",
    "categories": [
      "Generators"
    ],
    "shortDescription": "Main Features Optimized Alternator Design- Loads 5ACs plus other Appliances 1000 Continuous Running Design Smart Choke for Easy remote Start Better Fuel Efficiency and Engine Vibra",
    "description": "Main Features Optimized Alternator Design- Loads 5ACs plus other Appliances 1000 Continuous Running Design Smart Choke for Easy remote Start Better Fuel Efficiency and Engine Vibration. 3 In 1 Digital Meter",
    "specifications": [
      "Optimized Alternator Design- Loads 5ACs plus other Appliances",
      "1000 Continuous Running Design",
      "Smart Choke for Easy remote Start",
      "Better Fuel Efficiency and Engine Vibration.",
      "3 In 1 Digital Meter"
    ],
    "images": [
      "/migrated/products/16430_10000rs-2.jpeg",
      "/migrated/products/16431_10000rs.jpeg"
    ],
    "inStock": false,
    "stockQuantity": 0,
    "featured": false,
    "bestSeller": true,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/haier-thermocool-generator-odogwu-10000rs-8-4kva/"
  },
  {
    "id": "wc_15690",
    "wcId": 15690,
    "name": "TEC Digital Stabiliser (2000A – 2000VA)",
    "slug": "tec-analogue-stabiliser-2000a-2000va",
    "sku": "HTC-15690",
    "price": 81088,
    "regularPrice": 81088,
    "salePrice": null,
    "onSale": false,
    "category": "Stabilizer",
    "categorySlug": "stabilizer",
    "categories": [
      "Stabilizer"
    ],
    "shortDescription": "Product features Load capacity of 2000VA in single phase Stabilizes voltage of medium,large fridges and deep freezers Stabilizes voltage of microwaves, blenders and washing machine",
    "description": "Product features Load capacity of 2000VA in single phase Stabilizes voltage of medium,large fridges and deep freezers Stabilizes voltage of microwaves, blenders and washing machine Stabilizes voltage of Printers or equivalent",
    "specifications": [
      "Load capacity of 2000VA in single phase",
      "Stabilizes voltage of medium,large fridges and deep freezers",
      "Stabilizes voltage of microwaves, blenders and washing machine",
      "Stabilizes voltage of Printers or equivalent"
    ],
    "images": [
      "/migrated/products/15700_eww.jpg"
    ],
    "inStock": true,
    "stockQuantity": 12,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/tec-analogue-stabiliser-2000a-2000va/"
  },
  {
    "id": "wc_15689",
    "wcId": 15689,
    "name": "TEC Digital Stabiliser (1500A-1500VA)",
    "slug": "tec-analogue-stabiliser-1500a-1500va",
    "sku": "HTC-15689",
    "price": 39340,
    "regularPrice": 39340,
    "salePrice": null,
    "onSale": false,
    "category": "Stabilizer",
    "categorySlug": "stabilizer",
    "categories": [
      "Stabilizer"
    ],
    "shortDescription": "Product features Load capacity of 1500VA in single phase Stabilizes voltage of blenders Stabilizes voltage of Medium fridges and deep freezers Stabilizes voltage of TV sets or equi",
    "description": "Product features Load capacity of 1500VA in single phase Stabilizes voltage of blenders Stabilizes voltage of Medium fridges and deep freezers Stabilizes voltage of TV sets or equivalent",
    "specifications": [
      "Load capacity of 1500VA in single phase",
      "Stabilizes voltage of blenders",
      "Stabilizes voltage of Medium fridges and deep freezers",
      "Stabilizes voltage of TV sets or equivalent"
    ],
    "images": [
      "/migrated/products/15701_tec-1000va.1521710956.jpg"
    ],
    "inStock": false,
    "stockQuantity": 0,
    "featured": false,
    "bestSeller": false,
    "latestArrival": false,
    "sourcePermalink": "https://thermocoolshowroomabuja.com/shop/tec-analogue-stabiliser-1500a-1500va/"
  }
];
