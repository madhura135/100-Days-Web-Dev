// Shopping cart: Keep the cart as an array of objects. 
// Add an item with push, remove the last with pop, and create an updated copy with a new item using spread.

const cart = [
    {
        id: 101,
        name: 'Wireless Mouse',
        price: 799,
        quantity: 1,
        inStock: true
    },
    {
        id: 102,
        name: 'Mechanical Keyboard',
        price: 2499,
        quantity: 2,
        inStock: true
    },
    {
        id: 103,
        name: 'USB-C Cable',
        price: 299,
        quantity: 3,
        inStock: false
    }
];

// Add an item with push
cart.push({
    id:104,
    name:'Lipstick',
    price:899,
    quantity:2,
    inStock:true
})
let newCart=[...cart];
console.log(cart);
//remove the last with pop

cart.pop()
console.log(cart);


//create an updated copy with a new item using spread
console.log("This is the new cart and copy of OG array")
console.log(newCart);