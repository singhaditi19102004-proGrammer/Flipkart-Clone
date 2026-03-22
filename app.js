
const products = [
    { name: "Premium Monitors", price: "From ₹9,999", img: "https://rukminim2.flixcart.com/image/200/200/xif0q/monitor/s/g/u/-original-imagz6zgqy786ybe.jpeg" },
    { name: "Printers", price: "From ₹3,999", img: "https://rukminim2.flixcart.com/image/200/200/xif0q/printer/s/b/m/-original-imagp39dyz9rt32z.jpeg" },
    { name: "Smart Watches", price: "From ₹1,299", img: "https://rukminim2.flixcart.com/image/200/200/xif0q/smartwatch/j/h/a/-original-imagvpa8sqm7nryh.jpeg" },
    { name: "Camera Canon", price: "From ₹35,000", img: "https://rukminim2.flixcart.com/image/200/200/xif0q/dslr-camera/i/d/6/eos-r50-24-2-r50-canon-original-imagngdfsqqyzpba.jpeg" },
    { name: "Projectors", price: "From ₹6,999", img: "https://rukminim2.flixcart.com/image/200/200/xif0q/projector/i/h/k/-original-imagz7yp3v3v3v3v.jpeg" }
];

const container = document.getElementById('product-container');


function loadProducts() {
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p style="color: green; font-weight: bold;">${product.price}</p>
        `;
        
        container.appendChild(card);
    });
}


window.onload = loadProducts;