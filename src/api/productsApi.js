export function getProducts() {
  return Promise.all([
    fetch('https://dummyjson.com/products/category/beauty'),
    fetch('https://dummyjson.com/products/category/skin-care'),
    fetch('https://dummyjson.com/products/category/fragrances')
  ])
    .then(responses => {
      return Promise.all(responses.map(res => res.json()));
    })
    .then(data => {
      return data.flatMap(item => item.products);
    });
}