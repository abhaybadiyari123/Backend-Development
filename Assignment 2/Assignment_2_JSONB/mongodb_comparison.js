db.products.insertMany([
{name:"Clean Code",category:"book",price:499,attributes:{author:"Robert C. Martin",pages:464}},
{name:"Database System Concepts",category:"book",price:799,attributes:{author:"Abraham Silberschatz",pages:1376}},
{name:"Pro Laptop",category:"laptop",price:75000,attributes:{ram_gb:16,cpu:"Intel i7"}},
{name:"Gaming Laptop",category:"laptop",price:95000,attributes:{ram_gb:32,cpu:"AMD Ryzen 7"}},
{name:"Wireless Mouse",category:"accessory",price:1499,attributes:{color:"black",wireless:true}}
]);
db.products.find({category:"laptop","attributes.ram_gb":{$gte:16}});
db.products.find({category:"accessory","attributes.wireless":true});
