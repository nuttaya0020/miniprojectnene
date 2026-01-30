const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');

const mongodbUri =
  process.env.MONGODB_URI ||
  'mongodb://loeitech_admin:G7%23u4sK!8zWb@202.29.231.188:27018/cake_store?authSource=admin';

const PRODUCTS = [
  {
    name: 'Chocolate Fudge Cake',
    category: 'Chocolate Cake',
    price: 450,
    image: 'https://emsfoodiefix.com/wp-content/uploads/2023/11/DSC06529-5.jpg',
    stock: 10,
    description: 'Rich and decadent chocolate fudge cake with smooth texture'
  },
  {
    name: 'Strawberry Shortcake',
    category: 'Fruit Cake',
    price: 420,
    image: 'https://abrightmoment.com/wp-content/uploads/2025/05/2-National-Burger-Day-with-Masterbuilt-Strawberry-Shortcake-@brightmomentco-copy.jpg',
    stock: 10,
    description: 'Fresh strawberry shortcake with whipped cream'
  },
  {
    name: 'Matcha Cheesecake',
    category: 'Cheesecake',
    price: 480,
    image: 'https://www.uncommonlydelicious.com/wp-content/uploads/2020/08/Abdellah-Tayebi-July-24-2020-12-15-58.jpg',
    stock: 10,
    description: 'Creamy matcha cheesecake with unique green tea flavor'
  },
  {
    name: 'Red Velvet Cake',
    category: 'Special Cake',
    price: 500,
    image: 'https://cdn.prod.website-files.com/614a379840dbad1848e598c2/679906d29abceb2bbceb06b3_6799062816366d61273c52b4_IMG_1560.jpeg',
    stock: 10,
    description: 'Classic red velvet cake with cream cheese frosting'
  },
  {
    name: 'Thai Tea Cake',
    category: 'Special Cake',
    price: 430,
    image: 'https://nonnalia.ca/cdn/shop/files/Nonna_Lia_Thai_Tea_on_Table_1to1.jpg?v=1730344520&width=480',
    stock: 10,
    description: 'Traditional Thai tea flavored cake'
  },
  {
    name: 'Strawberry Cheesecake',
    category: 'Cheesecake',
    price: 399,
    image: 'https://ichef.bbci.co.uk/food/ic/food_16x9_1600/recipes/no-bake_strawberry_30276_16x9.jpg',
    stock: 10,
    description: 'Delicious strawberry and cream cheesecake'
  },
  {
    name: 'New York Cheesecake',
    category: 'Cheesecake',
    price: 799,
    image: 'https://glutenfreecuppatea.co.uk/wp-content/uploads/2018/09/gluten-free-new-york-cheese-cake-recipe-featured.jpg',
    stock: 10,
    description: 'Authentic New York style cheesecake'
  },
  {
    name: 'Vanilla Strawberry Cake',
    category: 'Cake',
    price: 299,
    image: 'https://flouringkitchen.com/wp-content/uploads/2024/05/strawberry_vanilla_cake_thumbnail.jpg',
    stock: 10,
    description: 'Classic vanilla cake with fresh strawberry'
  },
  {
    name: 'Vanilla Blueberry Cake',
    category: 'Cake',
    price: 299,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7lvwZFqOpDx1kz7jTaq6CeT8ZdoGdYLEnRw&s',
    stock: 10,
    description: 'Vanilla cake with sweet blueberry topping'
  },
  {
    name: 'Mango Cream Cake',
    category: 'Cake',
    price: 259,
    image: 'https://zhangcatherine.com/wp-content/uploads/2022/01/PC270068-Edit-768x1024.jpg',
    stock: 10,
    description: 'Tropical mango cream cake'
  },
  {
    name: 'Tiramisu Cake',
    category: 'Cake',
    price: 299,
    image: 'https://richanddelish.com/wp-content/uploads/2023/01/tiramisu-cake-7-of-20.jpg',
    stock: 10,
    description: 'Classic Italian tiramisu cake'
  },
  {
    name: 'Carrot Cake',
    category: 'Cake',
    price: 289,
    image: 'https://www.rainbownourishments.com/wp-content/uploads/2023/03/vegan-carrot-cake-1.jpg',
    stock: 10,
    description: 'Moist carrot cake with cream cheese frosting'
  },
];

async function seedDatabase() {
  try {
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect(mongodbUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Clear existing products
    console.log('🗑️  Clearing existing products...');
    await Product.deleteMany({});
    console.log('✅ Cleared existing products');

    // Insert new products
    console.log('📝 Inserting cake products...');
    const insertedProducts = await Product.insertMany(PRODUCTS);
    console.log(`✅ Successfully inserted ${insertedProducts.length} products`);

    // Display inserted products
    console.log('\n📦 Inserted Products:');
    insertedProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - ฿${product.price}`);
    });

    console.log('\n✅ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
