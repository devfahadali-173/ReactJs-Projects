export async function getProductsByCategory(slug) {
    let response = await fetch(
        `https://dummyjson.com/products/category/${slug}?limit=12`,
    );
    console.log(slug);
    let data = await response.json();
    console.log(data.products);
    return data.products;
}
export async function fetchAllCategories() {
    const urls = [
        "https://dummyjson.com/products/category/beauty?limit=3",
        "https://dummyjson.com/products/category/groceries?limit=3",
        "https://dummyjson.com/products/category/laptops?limit=3",
        "https://dummyjson.com/products/category/tablets?limit=3"
    ];

    try {
        const responses = await Promise.all(
            urls.map(url => fetch(url).then(res => res.json()))
        );
        const combinedProducts = responses.flatMap(data => data.products);
        return combinedProducts;
    } catch (error) {
        console.log(error);
    }
}

