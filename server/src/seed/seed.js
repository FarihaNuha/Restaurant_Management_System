import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from '../config/db.js';
import env from '../config/env.js';
import { ROLES, ORDER_STATUS, RESERVATION_STATUS, TABLE_STATUS, PAYMENT_METHODS, INVENTORY_UNITS } from '../utils/constants.js';
import { User, Restaurant, MenuItem, Order, Reservation, Inventory, Staff, Table } from '../models/index.js';

const DEMO_EMAIL = 'admin@epicure.com';
const DEMO_PASSWORD = 'password123';

const seed = async () => {
  try {
    await connectDB();

    const existingRestaurant = await Restaurant.findOne({ slug: 'epicure' });
    if (existingRestaurant) {
      console.log('Clearing existing seed data...');
      await Promise.all([
        User.deleteMany({ restaurant: existingRestaurant._id }),
        MenuItem.deleteMany({ restaurant: existingRestaurant._id }),
        Order.deleteMany({ restaurant: existingRestaurant._id }),
        Reservation.deleteMany({ restaurant: existingRestaurant._id }),
        Inventory.deleteMany({ restaurant: existingRestaurant._id }),
        Staff.deleteMany({ restaurant: existingRestaurant._id }),
        Table.deleteMany({ restaurant: existingRestaurant._id }),
      ]);
      await Restaurant.deleteOne({ _id: existingRestaurant._id });
      await User.deleteOne({ email: DEMO_EMAIL });
      console.log('Cleared existing seed data.');
    }

    console.log('Seeding Epicure demo data...');

    const restaurant = await Restaurant.create({
      name: 'Epicure',
      slug: 'epicure',
      description: 'An exquisite fine-dining experience blending modern techniques with timeless flavors.',
      cuisine: ['Contemporary', 'Fusion', 'French-Asian'],
      contact: { phone: '+1 (555) 100-2000', email: 'hello@epicure.com', website: 'https://epicure.com' },
      address: { street: '742 Gourmet Boulevard', city: 'San Francisco', state: 'CA', zipCode: '94102', country: 'US' },
      settings: {
        currency: 'USD',
        timezone: 'America/Los_Angeles',
        taxRate: 8.75,
        serviceCharge: 5,
        defaultTableCapacity: 4,
        openingHours: {
          monday: { open: '11:00', close: '22:00' },
          tuesday: { open: '11:00', close: '22:00' },
          wednesday: { open: '11:00', close: '22:00' },
          thursday: { open: '11:00', close: '23:00' },
          friday: { open: '11:00', close: '23:30' },
          saturday: { open: '10:00', close: '23:30' },
          sunday: { open: '10:00', close: '21:00' },
        },
      },
      subscription: { plan: 'michelin', status: 'active', expiresAt: new Date('2027-01-01') },
    });
    console.log(`  Restaurant created: ${restaurant.name}`);

    const hashedPassword = await bcrypt.hash(DEMO_PASSWORD, 12);

    const baseUser = { password: hashedPassword, restaurant: restaurant._id, isActive: true, emailVerified: true };
    const users = await User.create([
      { name: 'Alex Mercer', email: DEMO_EMAIL, role: ROLES.ADMIN, phone: '+1 (555) 100-0001', ...baseUser },
      { name: 'Sarah Chen', email: 'manager@epicure.com', role: ROLES.MANAGER, phone: '+1 (555) 100-0002', ...baseUser },
      { name: 'Marco Rossi', email: 'chef@epicure.com', role: ROLES.CHEF, phone: '+1 (555) 100-0003', ...baseUser },
      { name: 'Emily Park', email: 'waiter@epicure.com', role: ROLES.WAITER, phone: '+1 (555) 100-0004', ...baseUser },
      { name: 'James Wilson', email: 'staff@epicure.com', role: ROLES.STAFF, phone: '+1 (555) 100-0005', ...baseUser },
    ]);
    console.log(`  Users created: ${users.length}`);

    const tables = await Table.create([
      { restaurant: restaurant._id, number: 'T1', section: 'main', capacity: 2, shape: 'round', status: TABLE_STATUS.AVAILABLE, position: { x: 150, y: 120 }, isWindow: true },
      { restaurant: restaurant._id, number: 'T2', section: 'main', capacity: 4, shape: 'square', status: TABLE_STATUS.OCCUPIED, position: { x: 300, y: 120 }, isWindow: false },
      { restaurant: restaurant._id, number: 'T3', section: 'main', capacity: 4, shape: 'square', status: TABLE_STATUS.RESERVED, position: { x: 450, y: 120 }, isWindow: false },
      { restaurant: restaurant._id, number: 'T4', section: 'main', capacity: 6, shape: 'rectangle', status: TABLE_STATUS.AVAILABLE, position: { x: 600, y: 120 }, isWindow: true, isVip: true },
      { restaurant: restaurant._id, number: 'T5', section: 'patio', capacity: 2, shape: 'round', status: TABLE_STATUS.AVAILABLE, position: { x: 150, y: 280 }, isWindow: false },
      { restaurant: restaurant._id, number: 'T6', section: 'patio', capacity: 4, shape: 'oval', status: TABLE_STATUS.CLEANING, position: { x: 300, y: 280 }, isWindow: false },
      { restaurant: restaurant._id, number: 'T7', section: 'patio', capacity: 6, shape: 'rectangle', status: TABLE_STATUS.AVAILABLE, position: { x: 450, y: 280 }, isWindow: false, isVip: true },
      { restaurant: restaurant._id, number: 'T8', section: 'bar', capacity: 1, shape: 'round', status: TABLE_STATUS.OCCUPIED, position: { x: 150, y: 420 }, isWindow: false },
      { restaurant: restaurant._id, number: 'T9', section: 'bar', capacity: 1, shape: 'round', status: TABLE_STATUS.AVAILABLE, position: { x: 280, y: 420 }, isWindow: false },
      { restaurant: restaurant._id, number: 'T10', section: 'private', capacity: 10, shape: 'round', status: TABLE_STATUS.AVAILABLE, position: { x: 500, y: 420 }, isVip: true, isWindow: true },
      { restaurant: restaurant._id, number: 'T11', section: 'main', capacity: 4, shape: 'square', status: TABLE_STATUS.AVAILABLE, position: { x: 150, y: 560 } },
      { restaurant: restaurant._id, number: 'T12', section: 'main', capacity: 8, shape: 'rectangle', status: TABLE_STATUS.MAINTENANCE, position: { x: 350, y: 560 } },
    ]);
    console.log(`  Tables created: ${tables.length}`);

    const menuItemsData = [
      { name: 'Truffle Arancini', category: 'Appetizers', price: 18, description: 'Crispy risotto balls with black truffle, mozzarella, and parmesan cream.', preparationTime: 12, isFeatured: true, tags: ['vegetarian', 'popular'], ingredients: [{ name: 'Arborio rice', quantity: 200, unit: 'g' }, { name: 'Black truffle', quantity: 10, unit: 'g' }], modifiers: [{ name: 'Add-ons', options: [{ name: 'Extra truffle shavings', price: 6 }, { name: 'Prosciutto wrap', price: 4 }] }] },
      { name: 'Yellowtail Crudo', category: 'Appetizers', price: 24, description: 'Thinly sliced yellowtail with yuzu ponzu, serrano chili, and micro cilantro.', preparationTime: 8, isFeatured: true, tags: ['gluten-free', 'signature'], ingredients: [{ name: 'Yellowtail', quantity: 120, unit: 'g' }] },
      { name: 'Charred Octopus', category: 'Appetizers', price: 22, description: 'Spanish octopus with smoked paprika, lemon confit, and fingerling potatoes.', preparationTime: 15, tags: ['gluten-free'], ingredients: [{ name: 'Octopus', quantity: 150, unit: 'g' }] },
      { name: 'Roasted Bone Marrow', category: 'Appetizers', price: 20, description: 'Veal bone marrow with caramelized shallots, parsley salad, and grilled sourdough.', preparationTime: 18, tags: ['signature'], ingredients: [{ name: 'Bone marrow', quantity: 2, unit: 'pcs' }], modifiers: [{ name: 'Portion', options: [{ name: 'Single', price: 0 }, { name: 'Double', price: 16 }] }] },
      { name: 'Wagyu Tartare', category: 'Appetizers', price: 28, description: 'Hand-chopped Australian wagyu with cured egg yolk, capers, and truffle aioli.', preparationTime: 10, isFeatured: true, tags: ['signature', 'popular'], ingredients: [{ name: 'Wagyu beef', quantity: 150, unit: 'g' }] },
      { name: 'Lobster Bisque', category: 'Soups & Salads', price: 19, description: 'Creamy lobster bisque with sherry, tarragon, and lobster claw garnish.', preparationTime: 10, tags: ['gluten-free'], ingredients: [{ name: 'Lobster', quantity: 1, unit: 'pcs' }] },
      { name: 'Kale & Quinoa Salad', category: 'Soups & Salads', price: 17, description: 'Massaged kale, roasted quinoa, pomegranate, candied pecans, honey vinaigrette.', preparationTime: 8, tags: ['vegetarian', 'vegan'], ingredients: [{ name: 'Kale', quantity: 100, unit: 'g' }], modifiers: [{ name: 'Protein', options: [{ name: 'Grilled chicken', price: 6 }, { name: 'Seared salmon', price: 10 }, { name: 'Grilled tofu', price: 4 }] }] },
      { name: 'Seared Scallops', category: 'Mains - Seafood', price: 38, description: 'Day-boat scallops with cauliflower purée, brown butter, and crispy capers.', preparationTime: 16, isFeatured: true, tags: ['gluten-free', 'popular'], ingredients: [{ name: 'Scallops', quantity: 180, unit: 'g' }] },
      { name: 'Pan-Roasted Salmon', category: 'Mains - Seafood', price: 34, description: 'Atlantic salmon with dill crème fraîche, roasted asparagus, and fingerling potatoes.', preparationTime: 18, tags: ['gluten-free'], ingredients: [{ name: 'Salmon fillet', quantity: 200, unit: 'g' }], modifiers: [{ name: 'Doneness', options: [{ name: 'Medium-rare', price: 0 }, { name: 'Medium', price: 0 }, { name: 'Well-done', price: 0 }] }] },
      { name: 'Filet Mignon', category: 'Mains - Meat', price: 52, description: '8oz certified Angus beef filet with truffle mashed potatoes and red wine demi-glace.', preparationTime: 22, isFeatured: true, tags: ['signature', 'popular'], ingredients: [{ name: 'Beef filet', quantity: 227, unit: 'g' }], modifiers: [{ name: 'Doneness', options: [{ name: 'Rare', price: 0 }, { name: 'Medium-rare', price: 0 }, { name: 'Medium', price: 0 }, { name: 'Medium-well', price: 0 }, { name: 'Well-done', price: 0 }] }, { name: 'Sauce', options: [{ name: 'Red wine demi-glace', price: 0 }, { name: 'Peppercorn', price: 3 }, { name: 'Béarnaise', price: 4 }] }] },
      { name: 'Lamb Rack', category: 'Mains - Meat', price: 48, description: 'Herb-crusted New Zealand lamb rack with mint pea purée and roasted root vegetables.', preparationTime: 24, tags: ['gluten-free'], ingredients: [{ name: 'Lamb rack', quantity: 250, unit: 'g' }] },
      { name: 'Mushroom Risotto', category: 'Mains - Vegetarian', price: 26, description: 'Carnaroli risotto with wild mushrooms, aged parmesan, and truffle oil.', preparationTime: 20, tags: ['vegetarian'], ingredients: [{ name: 'Carnaroli rice', quantity: 200, unit: 'g' }, { name: 'Wild mushrooms', quantity: 150, unit: 'g' }], modifiers: [{ name: 'Protein', options: [{ name: 'Grilled chicken', price: 6 }, { name: 'Seared scallops', price: 12 }] }] },
      { name: 'Duck Confit', category: 'Mains - Meat', price: 42, description: 'Slow-cooked duck leg with orange gastrique, wild mushrooms, and crispy potatoes.', preparationTime: 20, isFeatured: true, tags: ['signature'], ingredients: [{ name: 'Duck leg', quantity: 1, unit: 'pcs' }] },
      { name: 'Lobster Linguine', category: 'Mains - Seafood', price: 44, description: 'Fresh linguine with lobster tail, cherry tomatoes, garlic, white wine, and chili flakes.', preparationTime: 18, tags: ['popular'], ingredients: [{ name: 'Lobster tail', quantity: 1, unit: 'pcs' }, { name: 'Linguine', quantity: 200, unit: 'g' }] },
      { name: 'Truffle Fries', category: 'Sides', price: 12, description: 'Hand-cut fries with parmesan, truffle oil, and herb aioli.', preparationTime: 8, tags: ['vegetarian'], ingredients: [{ name: 'Potatoes', quantity: 250, unit: 'g' }] },
      { name: 'Roasted Brussels Sprouts', category: 'Sides', price: 11, description: 'Crispy Brussels with balsamic glaze, pancetta, and shaved parmesan.', preparationTime: 10, tags: ['gluten-free'], ingredients: [{ name: 'Brussels sprouts', quantity: 200, unit: 'g' }] },
      { name: 'Dark Chocolate Lava Cake', category: 'Desserts', price: 16, description: 'Warm Valrhona chocolate cake with vanilla bean ice cream and raspberry coulis.', preparationTime: 14, isFeatured: true, tags: ['popular'], ingredients: [{ name: 'Valrhona chocolate', quantity: 80, unit: 'g' }], modifiers: [{ name: 'Add-ons', options: [{ name: 'Extra scoop ice cream', price: 4 }, { name: 'Gold leaf', price: 12 }] }] },
      { name: 'Crème Brûlée', category: 'Desserts', price: 14, description: 'Classic Madagascar vanilla crème brûlée with fresh berries.', preparationTime: 5, tags: ['gluten-free'], ingredients: [{ name: 'Vanilla bean', quantity: 1, unit: 'pcs' }] },
      { name: 'Artisan Cheese Board', category: 'Desserts', price: 24, description: 'Selection of three artisanal cheeses with honeycomb, fig jam, and crostini.', preparationTime: 8, tags: ['vegetarian', 'shareable'], ingredients: [{ name: 'Cheese selection', quantity: 150, unit: 'g' }] },
      { name: 'Espresso Martini', category: 'Beverages', price: 16, description: 'Vodka, Kahlúa, fresh espresso, and vanilla syrup.', preparationTime: 4, tags: ['alcoholic'], ingredients: [{ name: 'Vodka', quantity: 60, unit: 'ml' }] },
      { name: 'Craft Mocktail - Citrus Fizz', category: 'Beverages', price: 10, description: 'Fresh orange, grapefruit, lime, soda water, and rosemary syrup.', preparationTime: 4, tags: ['non-alcoholic'], ingredients: [{ name: 'Citrus juice', quantity: 150, unit: 'ml' }] },
      { name: 'Flat White', category: 'Beverages', price: 5, description: 'Double ristretto with silky steamed milk.', preparationTime: 3, tags: ['non-alcoholic', 'coffee'], ingredients: [{ name: 'Coffee beans', quantity: 18, unit: 'g' }] },
    ];

    const menuItems = await MenuItem.create(
      menuItemsData.map(item => ({
        ...item,
        restaurant: restaurant._id,
        nutritionalInfo: { calories: Math.floor(Math.random() * 800) + 200, protein: Math.floor(Math.random() * 40) + 5, carbs: Math.floor(Math.random() * 60) + 10, fat: Math.floor(Math.random() * 40) + 5, allergens: [] },
      }))
    );
    console.log(`  Menu items created: ${menuItems.length}`);

    const staffData = [
      { name: 'Marco Rossi', email: 'chef@epicure.com', phone: '+1 (555) 100-0003', position: 'Executive Chef', department: 'Kitchen', role: 'chef', hourlyRate: 45, employmentType: 'full-time', shifts: [{ day: 'monday', start: '14:00', end: '22:00' }, { day: 'tuesday', start: '14:00', end: '22:00' }, { day: 'wednesday', start: '14:00', end: '22:00' }, { day: 'thursday', start: '14:00', end: '23:00' }, { day: 'friday', start: '14:00', end: '23:30' }], joinedDate: new Date('2023-06-01') },
      { name: 'Emily Park', email: 'waiter@epicure.com', phone: '+1 (555) 100-0004', position: 'Head Waiter', department: 'Service', role: 'waiter', hourlyRate: 28, employmentType: 'full-time', shifts: [{ day: 'wednesday', start: '11:00', end: '19:00' }, { day: 'thursday', start: '11:00', end: '20:00' }, { day: 'friday', start: '11:00', end: '22:00' }, { day: 'saturday', start: '10:00', end: '22:00' }, { day: 'sunday', start: '10:00', end: '18:00' }], joinedDate: new Date('2023-08-15') },
      { name: 'David Kim', email: 'david.kim@epicure.com', phone: '+1 (555) 100-0006', position: 'Sous Chef', department: 'Kitchen', role: 'chef', hourlyRate: 35, employmentType: 'full-time', shifts: [{ day: 'monday', start: '10:00', end: '18:00' }, { day: 'tuesday', start: '10:00', end: '18:00' }, { day: 'wednesday', start: '10:00', end: '18:00' }, { day: 'thursday', start: '10:00', end: '18:00' }, { day: 'friday', start: '10:00', end: '18:00' }], joinedDate: new Date('2024-01-10') },
      { name: 'Sophia Martinez', email: 'sophia.m@epicure.com', phone: '+1 (555) 100-0007', position: 'Pastry Chef', department: 'Kitchen', role: 'chef', hourlyRate: 38, employmentType: 'full-time', shifts: [{ day: 'thursday', start: '06:00', end: '14:00' }, { day: 'friday', start: '06:00', end: '14:00' }, { day: 'saturday', start: '06:00', end: '14:00' }, { day: 'sunday', start: '06:00', end: '14:00' }, { day: 'monday', start: '06:00', end: '14:00' }], joinedDate: new Date('2024-03-20') },
      { name: 'Liam O\'Brien', email: 'liam.ob@epicure.com', phone: '+1 (555) 100-0008', position: 'Bartender', department: 'Bar', role: 'bartender', hourlyRate: 30, employmentType: 'part-time', shifts: [{ day: 'friday', start: '17:00', end: '23:30' }, { day: 'saturday', start: '17:00', end: '23:30' }], joinedDate: new Date('2024-05-01') },
      { name: 'Olivia Chen', email: 'olivia.chen@epicure.com', phone: '+1 (555) 100-0009', position: 'Host', department: 'Front Desk', role: 'host', hourlyRate: 22, employmentType: 'full-time', shifts: [{ day: 'tuesday', start: '10:00', end: '18:00' }, { day: 'wednesday', start: '10:00', end: '18:00' }, { day: 'thursday', start: '10:00', end: '18:00' }, { day: 'friday', start: '10:00', end: '22:00' }, { day: 'saturday', start: '10:00', end: '22:00' }], joinedDate: new Date('2024-06-15') },
      { name: 'Noah Williams', email: 'noah.w@epicure.com', phone: '+1 (555) 100-0010', position: 'Line Cook', department: 'Kitchen', role: 'chef', hourlyRate: 20, employmentType: 'full-time', shifts: [{ day: 'monday', start: '14:00', end: '22:00' }, { day: 'tuesday', start: '14:00', end: '22:00' }, { day: 'wednesday', start: '14:00', end: '22:00' }, { day: 'thursday', start: '14:00', end: '23:00' }, { day: 'friday', start: '14:00', end: '23:30' }], joinedDate: new Date('2024-09-01') },
      { name: 'Ava Thompson', email: 'ava.t@epicure.com', phone: '+1 (555) 100-0011', position: 'Waiter', department: 'Service', role: 'waiter', hourlyRate: 18, employmentType: 'part-time', shifts: [{ day: 'friday', start: '16:00', end: '23:30' }, { day: 'saturday', start: '16:00', end: '23:30' }, { day: 'sunday', start: '12:00', end: '21:00' }], joinedDate: new Date('2024-10-01') },
    ];

    const allUsers = await User.find({ restaurant: restaurant._id });
    const userByEmail = {};
    for (const u of allUsers) userByEmail[u.email] = u._id;

    const staffUserIds = [];
    for (const s of staffData) {
      if (userByEmail[s.email]) {
        staffUserIds.push(userByEmail[s.email]);
      } else {
        const newUser = await User.create({
          name: s.name, email: s.email, password: hashedPassword,
          role: ROLES.STAFF, restaurant: restaurant._id, phone: s.phone, isActive: true, emailVerified: true,
        });
        staffUserIds.push(newUser._id);
      }
    }

    const staffRecords = await Staff.create(
      staffData.map((s, i) => ({
        ...s,
        restaurant: restaurant._id,
        user: staffUserIds[i],
      }))
    );
    console.log(`  Staff records created: ${staffRecords.length}`);

    const inventoryData = [
      { name: 'Arborio Rice', category: 'Grains', quantity: 25, unit: INVENTORY_UNITS.KG, minQuantity: 10, maxQuantity: 50, reorderPoint: 15, unitCost: 3.5, supplier: { name: 'Gourmet Supply Co.', contact: '+1 (555) 200-1000' }, sku: 'GRN-001', location: 'Dry Storage A1' },
      { name: 'Black Truffle', category: 'Specialty', quantity: 2, unit: INVENTORY_UNITS.KG, minQuantity: 1, maxQuantity: 5, reorderPoint: 1.5, unitCost: 120, supplier: { name: 'Italian Imports Ltd.', contact: '+1 (555) 200-1001' }, sku: 'SPC-002', location: 'Cold Storage B2' },
      { name: 'Atlantic Salmon Fillet', category: 'Seafood', quantity: 18, unit: INVENTORY_UNITS.KG, minQuantity: 10, maxQuantity: 30, reorderPoint: 12, unitCost: 22, supplier: { name: 'Fresh Catch Seafood', contact: '+1 (555) 200-1002' }, sku: 'SFD-003', location: 'Cold Storage A1' },
      { name: 'Wagyu Beef', category: 'Meat', quantity: 8, unit: INVENTORY_UNITS.KG, minQuantity: 5, maxQuantity: 20, reorderPoint: 6, unitCost: 65, supplier: { name: 'Premium Meats Inc.', contact: '+1 (555) 200-1003' }, sku: 'MET-004', location: 'Cold Storage B1' },
      { name: 'Lamb Rack', category: 'Meat', quantity: 6, unit: INVENTORY_UNITS.KG, minQuantity: 4, maxQuantity: 15, reorderPoint: 5, unitCost: 38, supplier: { name: 'Premium Meats Inc.', contact: '+1 (555) 200-1003' }, sku: 'MET-005', location: 'Cold Storage B1' },
      { name: 'Lobster Tails', category: 'Seafood', quantity: 24, unit: INVENTORY_UNITS.PCS, minQuantity: 20, maxQuantity: 60, reorderPoint: 25, unitCost: 15, supplier: { name: 'Fresh Catch Seafood', contact: '+1 (555) 200-1002' }, sku: 'SFD-006', location: 'Cold Storage A2' },
      { name: 'Day-Boat Scallops', category: 'Seafood', quantity: 5, unit: INVENTORY_UNITS.KG, minQuantity: 3, maxQuantity: 10, reorderPoint: 4, unitCost: 28, supplier: { name: 'Fresh Catch Seafood', contact: '+1 (555) 200-1002' }, sku: 'SFD-007', location: 'Cold Storage A2' },
      { name: 'Valrhona Chocolate', category: 'Baking', quantity: 10, unit: INVENTORY_UNITS.KG, minQuantity: 5, maxQuantity: 20, reorderPoint: 8, unitCost: 18, supplier: { name: 'Artisan Baking Co.', contact: '+1 (555) 200-1004' }, sku: 'BAK-008', location: 'Dry Storage B1' },
      { name: 'Extra Virgin Olive Oil', category: 'Oils & Vinegars', quantity: 15, unit: INVENTORY_UNITS.L, minQuantity: 5, maxQuantity: 25, reorderPoint: 8, unitCost: 12, supplier: { name: 'Gourmet Supply Co.', contact: '+1 (555) 200-1000' }, sku: 'OIL-009', location: 'Dry Storage A2' },
      { name: 'Coffee Beans - Single Origin', category: 'Beverage Supplies', quantity: 6, unit: INVENTORY_UNITS.KG, minQuantity: 3, maxQuantity: 15, reorderPoint: 5, unitCost: 25, supplier: { name: 'Roast & Brew Imports', contact: '+1 (555) 200-1005' }, sku: 'BEV-010', location: 'Dry Storage A3' },
      { name: 'Napkins - Cloth', category: 'Linens', quantity: 120, unit: INVENTORY_UNITS.PCS, minQuantity: 50, maxQuantity: 200, reorderPoint: 80, unitCost: 3, supplier: { name: 'Hotel Supply Direct', contact: '+1 (555) 200-1006' }, sku: 'LIN-011', location: 'Storage Room 1' },
      { name: 'Candles - Table', category: 'Decor', quantity: 48, unit: INVENTORY_UNITS.PCS, minQuantity: 20, maxQuantity: 100, reorderPoint: 30, unitCost: 2.5, supplier: { name: 'Hotel Supply Direct', contact: '+1 (555) 200-1006' }, sku: 'DEC-012', location: 'Storage Room 1' },
      { name: 'Tomato - San Marzano', category: 'Produce', quantity: 3, unit: INVENTORY_UNITS.KG, minQuantity: 5, maxQuantity: 20, reorderPoint: 8, unitCost: 6, supplier: { name: 'Farm Fresh Produce', contact: '+1 (555) 200-1007' }, sku: 'PRD-013', location: 'Cold Storage C1' },
      { name: 'Shallots', category: 'Produce', quantity: 2, unit: INVENTORY_UNITS.KG, minQuantity: 3, maxQuantity: 10, reorderPoint: 4, unitCost: 4, supplier: { name: 'Farm Fresh Produce', contact: '+1 (555) 200-1007' }, sku: 'PRD-014', location: 'Cold Storage C1' },
      { name: 'Duck Legs', category: 'Meat', quantity: 12, unit: INVENTORY_UNITS.PCS, minQuantity: 10, maxQuantity: 30, reorderPoint: 12, unitCost: 7, supplier: { name: 'Premium Meats Inc.', contact: '+1 (555) 200-1003' }, sku: 'MET-015', location: 'Cold Storage B1' },
    ];

    const inventoryItems = await Inventory.create(
      inventoryData.map(item => ({ ...item, restaurant: restaurant._id }))
    );
    console.log(`  Inventory items created: ${inventoryItems.length}`);

    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const reservations = await Reservation.create([
      { restaurant: restaurant._id, table: tables[2]._id, customer: { name: 'Michael Chen', phone: '+1 (555) 300-1001', email: 'michael.chen@email.com', notes: 'Anniversary dinner' }, date: today, time: '19:00', guestCount: 4, status: RESERVATION_STATUS.CONFIRMED, occasion: 'Anniversary', specialRequests: 'Window table if possible', reminderSent: true },
      { restaurant: restaurant._id, table: tables[6]._id, customer: { name: 'Rachel Green', phone: '+1 (555) 300-1002', email: 'rachel.g@email.com' }, date: today, time: '20:30', guestCount: 6, status: RESERVATION_STATUS.CONFIRMED, occasion: 'Birthday', specialRequests: 'Gluten-free menu required', reminderSent: false },
      { restaurant: restaurant._id, table: tables[4]._id, customer: { name: 'John Smith', phone: '+1 (555) 300-1003' }, date: today, time: '18:00', guestCount: 2, status: RESERVATION_STATUS.PENDING, specialRequests: 'Quiet area', reminderSent: false },
      { restaurant: restaurant._id, table: tables[9]._id, customer: { name: 'Victoria Blackwood', phone: '+1 (555) 300-1004', email: 'v.blackwood@email.com' }, date: today, time: '19:30', guestCount: 10, status: RESERVATION_STATUS.CONFIRMED, occasion: 'Business Dinner', specialRequests: 'Wine pairing requested', reminderSent: true },
      { restaurant: restaurant._id, table: tables[7]._id, customer: { name: 'Tommy Lee', phone: '+1 (555) 300-1005' }, date: today, time: '17:00', guestCount: 1, status: RESERVATION_STATUS.SEATED, seatedAt: new Date(today.setHours(17, 5)) },
      { restaurant: restaurant._id, table: tables[1]._id, customer: { name: 'Priya Patel', phone: '+1 (555) 300-1006', email: 'priya.p@email.com' }, date: yesterday, time: '19:00', guestCount: 4, status: RESERVATION_STATUS.COMPLETED, completedAt: new Date(yesterday.setHours(21, 30)) },
      { restaurant: restaurant._id, table: tables[10]._id, customer: { name: 'Daniel Garcia', phone: '+1 (555) 300-1007' }, date: tomorrow, time: '18:30', guestCount: 4, status: RESERVATION_STATUS.CONFIRMED },
    ]);
    console.log(`  Reservations created: ${reservations.length}`);

    const now = new Date();
    const orderData = [
      { orderNumber: 'ORD-1001', table: tables[1]._id, tableNumber: 'T2', server: users[3]._id, customer: { name: 'Emily Park - Table 2' }, items: [{ menuItem: menuItems[9]._id, name: 'Filet Mignon', quantity: 2, unitPrice: 52, modifiers: [{ name: 'Doneness', optionName: 'Medium-rare', price: 0 }, { name: 'Sauce', optionName: 'Peppercorn', price: 3 }], totalPrice: 110, status: ORDER_STATUS.SERVED }, { menuItem: menuItems[14]._id, name: 'Truffle Fries', quantity: 1, unitPrice: 12, totalPrice: 12, status: ORDER_STATUS.SERVED }], status: ORDER_STATUS.SERVED, subtotal: 122, tax: 10.68, serviceCharge: 6.1, total: 138.78, isPaid: false, isDineIn: true, guestCount: 4, createdAt: new Date(now - 90 * 60000) },
      { orderNumber: 'ORD-1002', table: tables[7]._id, tableNumber: 'T8', server: users[3]._id, customer: { name: 'Bar Guest' }, items: [{ menuItem: menuItems[19]._id, name: 'Espresso Martini', quantity: 2, unitPrice: 16, totalPrice: 32, status: ORDER_STATUS.PREPARING, preparationTime: 4 }], status: ORDER_STATUS.PREPARING, subtotal: 32, tax: 2.80, serviceCharge: 1.6, total: 36.40, isPaid: false, isDineIn: true, guestCount: 1, createdAt: new Date(now - 15 * 60000) },
      { orderNumber: 'ORD-1003', server: users[4]._id, customer: { name: 'Takeaway Guest', phone: '+1 (555) 400-1001' }, items: [{ menuItem: menuItems[16]._id, name: 'Dark Chocolate Lava Cake', quantity: 2, unitPrice: 16, modifiers: [{ name: 'Add-ons', optionName: 'Extra scoop ice cream', price: 4 }], totalPrice: 40, status: ORDER_STATUS.READY }, { menuItem: menuItems[17]._id, name: 'Crème Brûlée', quantity: 1, unitPrice: 14, totalPrice: 14, status: ORDER_STATUS.READY }], status: ORDER_STATUS.READY, subtotal: 54, tax: 4.73, serviceCharge: 2.7, total: 61.43, isPaid: true, paidAmount: 61.43, isTakeaway: true, isDineIn: false, guestCount: 1, createdAt: new Date(now - 25 * 60000) },
      { orderNumber: 'ORD-1004', table: tables[2]._id, tableNumber: 'T3', server: users[3]._id, customer: { name: 'Michael Chen' }, items: [{ menuItem: menuItems[0]._id, name: 'Truffle Arancini', quantity: 1, unitPrice: 18, modifiers: [{ name: 'Add-ons', optionName: 'Extra truffle shavings', price: 6 }], totalPrice: 24, status: ORDER_STATUS.PENDING }, { menuItem: menuItems[4]._id, name: 'Wagyu Tartare', quantity: 1, unitPrice: 28, totalPrice: 28, status: ORDER_STATUS.PENDING }, { menuItem: menuItems[9]._id, name: 'Filet Mignon', quantity: 2, unitPrice: 52, modifiers: [{ name: 'Doneness', optionName: 'Medium', price: 0 }, { name: 'Sauce', optionName: 'Béarnaise', price: 4 }], totalPrice: 112, status: ORDER_STATUS.PENDING }, { menuItem: menuItems[16]._id, name: 'Dark Chocolate Lava Cake', quantity: 1, unitPrice: 16, totalPrice: 16, status: ORDER_STATUS.PENDING }], status: ORDER_STATUS.PENDING, subtotal: 180, tax: 15.75, serviceCharge: 9, total: 204.75, isPaid: false, isDineIn: true, guestCount: 4, createdAt: new Date(now - 5 * 60000) },
      { orderNumber: 'ORD-1005', table: tables[5]._id, tableNumber: 'T6', server: users[3]._id, customer: { name: 'Walk-in Patio' }, items: [{ menuItem: menuItems[7]._id, name: 'Seared Scallops', quantity: 2, unitPrice: 38, totalPrice: 76, status: ORDER_STATUS.CONFIRMED }, { menuItem: menuItems[15]._id, name: 'Roasted Brussels Sprouts', quantity: 1, unitPrice: 11, totalPrice: 11, status: ORDER_STATUS.CONFIRMED }, { menuItem: menuItems[20]._id, name: 'Craft Mocktail - Citrus Fizz', quantity: 2, unitPrice: 10, totalPrice: 20, status: ORDER_STATUS.CONFIRMED }], status: ORDER_STATUS.CONFIRMED, subtotal: 107, tax: 9.36, serviceCharge: 5.35, total: 121.71, isPaid: false, isDineIn: true, guestCount: 4, createdAt: new Date(now - 30 * 60000) },
      { orderNumber: 'ORD-1006', table: tables[0]._id, tableNumber: 'T1', server: users[3]._id, customer: { name: 'Walk-in Couple' }, items: [{ menuItem: menuItems[1]._id, name: 'Yellowtail Crudo', quantity: 1, unitPrice: 24, totalPrice: 24, status: ORDER_STATUS.COMPLETED }, { menuItem: menuItems[7]._id, name: 'Seared Scallops', quantity: 1, unitPrice: 38, totalPrice: 38, status: ORDER_STATUS.COMPLETED }, { menuItem: menuItems[17]._id, name: 'Crème Brûlée', quantity: 2, unitPrice: 14, totalPrice: 28, status: ORDER_STATUS.COMPLETED }, { menuItem: menuItems[21]._id, name: 'Flat White', quantity: 1, unitPrice: 5, totalPrice: 5, status: ORDER_STATUS.COMPLETED }], status: ORDER_STATUS.COMPLETED, subtotal: 95, tax: 8.31, serviceCharge: 4.75, total: 108.06, isPaid: true, paidAmount: 108.06, isDineIn: true, guestCount: 2, createdAt: new Date(now - 120 * 60000) },
    ];

    const orders = await Order.create(
      orderData.map(o => ({ ...o, restaurant: restaurant._id }))
    );
    console.log(`  Orders created: ${orders.length}`);

    const kitchenUser = await User.findOne({ email: 'chef@epicure.com' });
    console.log('');
    console.log('═══════════════════════════════════════════════');
    console.log('  Epicure Demo Data Seeded Successfully!');
    console.log('═══════════════════════════════════════════════');
    console.log('');
    console.log('  Demo Account:');
    console.log(`    Email:    ${DEMO_EMAIL}`);
    console.log(`    Password: ${DEMO_PASSWORD}`);
    console.log('');
    console.log('  Other Users (password: password123):');
    console.log('    manager@epicure.com  (Manager)');
    console.log('    chef@epicure.com     (Chef)');
    console.log('    waiter@epicure.com   (Waiter)');
    console.log('    staff@epicure.com    (Staff)');
    console.log('');
    console.log(`  Restaurant: ${restaurant.name}`);
    console.log(`  Menu Items: ${menuItems.length}`);
    console.log(`  Tables:     ${tables.length}`);
    console.log(`  Staff:      ${staffRecords.length}`);
    console.log(`  Inventory:  ${inventoryItems.length}`);
    console.log(`  Orders:     ${orders.length}`);
    console.log(`  Reservations: ${reservations.length}`);
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

seed();
