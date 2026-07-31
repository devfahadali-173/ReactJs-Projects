export async function getProductsByCategory(slug) {
    let response = await fetch(
        `https://dummyjson.com/products/category/${slug}?limit=12`,
    );
    let data = await response.json();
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
let timer;
export function searchhandle(item, setdata) {
    clearTimeout(timer);
    timer = setTimeout(async () => {
        let data = await SearchbarSearch(item)
        setdata(data);
    }, 1000)
}
export async function SearchbarSearch(items) {
    let response = await fetch(
        `https://dummyjson.com/products?limit=0`,
    );
    let data = await response.json();
    const filtering = items !== ""?data.products.filter((item) => item.title.toLowerCase().startsWith(items.toLowerCase())):[];
    return filtering;
}
export async function getProductbyid(pid) {
    let response = await fetch(
        `https://dummyjson.com/products/${pid}`,
    );
    let data = await response.json();
    return data;
}