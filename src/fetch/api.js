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
        "https://dummyjson.com/products/category/beauty",
        "https://dummyjson.com/products/category/groceries",
        "https://dummyjson.com/products/category/laptops",
        "https://dummyjson.com/products/category/tablets"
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

