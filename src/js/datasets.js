
const items = document.querySelectorAll('#items li');

// Display each item's data in the console
items.forEach(item => {
    console.log('Name:', item.dataset.name);
    console.log('Category:', item.dataset.category);
    console.log('Color:', item.dataset.color);
});

// Create a details section below the list
const details = document.createElement('div');
document.body.appendChild(details);

// Display item details when clicked
items.forEach(item => {
    item.addEventListener('click', () => {
        details.innerHTML = `
      <h2>Item Details</h2>
      <p>Name: ${item.dataset.name}</p>
      <p>Category: ${item.dataset.category}</p>
      <p>Color: ${item.dataset.color}</p>
    `;
    });
});
