
const BASE_URL = "https://dummyjson.com/products"

// Get Products By Category 
export default async function getProductsbyCategoryName(categoryName){
    const response = await fetch(`https://dummyjson.com/products/category/${categoryName}?limit=0`)
    const data = await response.json()
    return data.products
}


export async function getFlashSalesProducts() {
  const response = await fetch(`${BASE_URL}?limit=0`)
  const data = await response.json()
  
  const shuffled = data.products.sort(() => Math.random() - 0.5)
  return shuffled.slice(0, 10)
}


export async function getBestSellingProducts() {
  const response = await fetch(`${BASE_URL}?limit=0`)
  const data = await response.json()
  const bestSelling = data.products
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4)
    
  return bestSelling
}

export async function getAllBestSellingProducts() {
  const response = await fetch(`${BASE_URL}?limit=0`)
  const data = await response.json()
  const bestSelling = data.products
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 30)
    
  return bestSelling
}






export async function getProductById(id){
  const response = await fetch(`${BASE_URL}/${id}`)
  const data = await response.json()
  return data 
}


export async function getRelatedProducts(category, id) {
  const response = await fetch(`${BASE_URL}/category/${category}?limit=0`)
  const data = await response.json()
  
  // شيل المنتج الحالي
  const filtered = data.products.filter(product => product.id !== id)
  
  const shuffled = filtered.sort(() => Math.random() - 0.5)
  return shuffled.slice(0, 4)
}
  export async function getAllProducts(){
    const response = await fetch(`${BASE_URL}?limit=0`)
    const data = await response.json()
    return data.products 
  }