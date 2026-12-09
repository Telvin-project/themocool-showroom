import { SiteSettings } from '../types';

export const ADMIN_BOOTSTRAP_EMAIL = 'usitakatelvin@gmail.com';

export const NIGERIA_STATES = [
  'FCT Abuja',
  'Lagos',
  'Nasarawa',
  'Niger',
  'Kaduna',
  'Kano',
  'Ogun',
  'Oyo',
  'Rivers',
  'Enugu',
  'Anambra',
  'Delta',
  'Edo',
  'Kogi',
  'Plateau',
  'Kwara',
  'Benue',
  'Ondo',
  'Osun',
  'Imo',
  'Abia',
  'Akwa Ibom',
  'Cross River',
  'Adamawa',
  'Bauchi',
  'Borno',
  'Ebonyi',
  'Ekiti',
  'Gombe',
  'Jigawa',
  'Katsina',
  'Kebbi',
  'Sokoto',
  'Taraba',
  'Yobe',
  'Zamfara',
  'Bayelsa',
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  whatsappNumber: '2349067565256',
  whatsappMessage:
    'Hello Thermocool Showroom Abuja! I am interested in one of your products and would like to know more about price and availability.',
  showroomAddress:
    'Plot 106, Aminu Kano Crescent, Inside Agape Regency Hotel, Wuse 2, Abuja',
  supportEmail: 'info@thermocoolshowroomabuja.com',
  supportPhones: ['09067565256', '08037886385', '08055164707'],
  deliveryZones: [
    {
      id: 'abuja_central',
      state: 'FCT Abuja',
      label: 'Abuja Central (Wuse, Maitama, Garki, Asokoro, Utako, Jabi)',
      fee: 7500,
      etaDays: 'Same Day – 24 Hours',
    },
    {
      id: 'abuja_satellite',
      state: 'FCT Abuja',
      label: 'Abuja Satellite Towns (Gwarinpa, Lugbe, Kubwa, Kuje, Karu)',
      fee: 12000,
      etaDays: '1 – 2 Business Days',
    },
    {
      id: 'nasarawa_niger',
      state: 'Nasarawa',
      label: 'Nasarawa / Niger / Kaduna Corridor',
      fee: 22000,
      etaDays: '2 – 3 Business Days',
    },
    {
      id: 'nationwide',
      state: 'Other States',
      label: 'Nationwide Insured Appliance Freight',
      fee: 38000,
      etaDays: '3 – 6 Business Days',
    },
    {
      id: 'showroom_pickup',
      state: 'FCT Abuja',
      label: 'Showroom Pickup (Wuse 2, Abuja — Only after 100% payment verification)',
      fee: 0,
      etaDays: 'Ready in 2 Hours',
    },
  ],
  banners: [
    {
      id: 'hero-1',
      title: 'Precision Cooling & Kitchen Engineering for Abuja Homes',
      subtitle:
        'Shop genuine Haier Thermocool inverter refrigerators, chest freezers, and glass-top cookers with official 3-year warranty.',
      ctaLabel: 'Shop Appliances',
      targetCategory: 'all',
      imageUrl: '/src/assets/images/hero_showroom_kitchen_1796824588443.jpg',
      badgeText: 'Authorized Wuse 2 Showroom',
    },
    {
      id: 'hero-2',
      title: 'Genpal & Luxury Inverter Air Conditioners',
      subtitle:
        'Save up to 50% on energy with low-voltage protection built for Nigerian power grids. Split, standing, and inverter units in stock.',
      ctaLabel: 'Explore Air Conditioners',
      targetCategory: 'air-conditioner',
      imageUrl: '/src/assets/images/hero_inverter_cooling_1796824589881.jpg',
      badgeText: 'Up to 50% Energy Saving',
    },
    {
      id: 'hero-3',
      title: 'PaySmallSmall & Credably Flexible Ownership',
      subtitle:
        'Start PaySmallSmall with a 30% minimum deposit and choose daily, weekly, or monthly instalments. You can also pay with Paystack cards, USSD or bank, use direct bank transfer, or apply for Credably Buy Now, Pay Later.',
      ctaLabel: 'Explore Payment Options',
      targetCategory: 'all',
      imageUrl: '/src/assets/images/hero_laundry_living_1796824596872.jpg',
      badgeText: 'Flexible Ways to Pay',
    },
    {
      id: 'hero-4',
      title: 'Visit Thermocool Showroom Abuja',
      subtitle:
        'Find us at Plot 106, Aminu Kano Crescent, inside Agape Regency Hotel, Wuse 2, Abuja. Visit our showroom for trusted Haier Thermocool appliances, or order online for delivery in Abuja and across Nigeria.',
      ctaLabel: 'Explore the Showroom',
      targetCategory: 'all',
      imageUrl: '/migrated/brand/banner-tcool.jpg',
      badgeText: 'Over 40 Years of Trusted Nigerian Heritage',
    },
  ],
  featuredProductIds: [],
  bankAccounts: [
    {
      bankName: 'UBA (United Bank for Africa) — Configure exact showroom account in Admin',
      accountName: 'Thermocool Showroom Abuja',
      accountNumber: 'Contact 09067565256 or set in Admin Settings',
    },
  ],
};

export function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}
