// Get Category Name List

const BASE_URL="https://dummyjson.com/products"


export async function getCategories(){
    const response = await fetch(`${BASE_URL}/category-list`)
    const data = await response.json()
    return data
}