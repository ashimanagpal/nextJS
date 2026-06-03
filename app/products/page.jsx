import ProductsList from "./productsList";

const products = async({searchParams}) => {
    const searchparam = await searchParams;
    console.log(searchparam);
    return (
        <div>
            <h1> Products Page {searchparam.category} - page {searchparam.page} - sorting {searchparam.sort} </h1>
            <ProductsList />
        </div>
    )
}

export default products;