import fs from 'fs';

const categories = {
  Biryani: { count: 20, isVegProb: 0.2, basePrice: 150, images: [
    "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600",
    "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=600",
    "https://plus.unsplash.com/premium_photo-1694141252774-c937ec584de3?q=80&w=600",
    "https://images.unsplash.com/photo-1701579231305-684e2a865ffb?q=80&w=600",
    "https://images.unsplash.com/photo-1704981335277-c937ec584de2?q=80&w=600"
  ]},
  Pizza: { count: 20, isVegProb: 0.6, basePrice: 200, images: [
    "https://images.unsplash.com/photo-1513104890d38-7c0f4fff4b7b?q=80&w=600",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600",
    "https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=600",
    "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=600",
    "https://plus.unsplash.com/premium_photo-1661762555601-47d088a26b50?q=80&w=600"
  ]},
  "South Indian": { count: 20, isVegProb: 0.9, basePrice: 80, images: [
    "https://images.unsplash.com/photo-1610192244261-3f33de71c0fa?q=80&w=600",
    "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=600",
    "https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?q=80&w=600",
    "https://images.unsplash.com/photo-1627308595229-7830f5c90683?q=80&w=600",
    "https://plus.unsplash.com/premium_photo-1694141253763-209b4c8f8ace?q=80&w=600"
  ]},
  Chinese: { count: 20, isVegProb: 0.4, basePrice: 120, images: [
    "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=600",
    "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=600",
    "https://images.unsplash.com/photo-1617093727343-374698b1b08d?q=80&w=600",
    "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=600",
    "https://images.unsplash.com/photo-1608658097951-e3f53835017d?q=80&w=600"
  ]},
  Desserts: { count: 20, isVegProb: 1.0, basePrice: 60, images: [
    "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=600",
    "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=600",
    "https://images.unsplash.com/photo-1515037893149-de7f840978e2?q=80&w=600",
    "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=600",
    "https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=600"
  ]}
};

let items = [];
let idCounter = 1;

for (const [catName, catData] of Object.entries(categories)) {
  for (let i = 1; i <= catData.count; i++) {
    const isVeg = Math.random() < catData.isVegProb;
    // Pick random image
    const randomImgUrl = catData.images[Math.floor(Math.random() * catData.images.length)];
    
    items.push({
      id: idCounter++,
      name: `${isVeg ? 'Veg' : 'Chicken'} ${catName} Style ${i}`,
      category: catName,
      price: catData.basePrice + Math.floor(Math.random() * 200),
      rating: +(Math.random() * (5 - 3.5) + 3.5).toFixed(1),
      image: randomImgUrl,
      description: `Delicious and freshly prepared ${catName} dish, perfect for your cravings.`,
      isVeg
    });
  }
}

// Make some specific names to look good
items[0].name = "Royal Hyderabadi Dum Biryani"; items[0].isVeg = false; items[0].price = 299; items[0].image = categories.Biryani.images[0];
items[1].name = "Lucknowi Chicken Biryani"; items[1].isVeg = false; items[1].image = categories.Biryani.images[1];
items[2].name = "Paneer Tikka Biryani"; items[2].isVeg = true; items[2].image = categories.Biryani.images[2];

const fileContent = `export const foodData = ${JSON.stringify(items, null, 2)};`;

fs.writeFileSync('e:/Resturent/frontend/src/data/foodData.js', fileContent);
console.log('Successfully generated foodData.js with ' + items.length + ' items.');
