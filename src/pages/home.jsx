import { useState, useEffect } from "react";
import axios from "axios";
import "./home.css";

function Home() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);

    // ПРОДУКТЫ
    // const fetchProducts = async () => {
    //     try {
    //         let response = await axios.get(
    //             "https://fakestoreapi.noksha.dev/api/products"
    //         );

    //         setProducts(response.data.data);
    //     } catch (error) {
    //         console.log(error);
    //         setProducts([]);
    //     }
    // };
    const fetchProducts = async () => {
        try {
            let response = await axios.get(
                "https://fakestoreapi.noksha.dev/api/products"
            );

            console.log("FULL RESPONSE:", response);
            console.log("DATA:", response.data);
            console.log("DATA.DATA:", response.data.data);
            console.log("IS ARRAY:", Array.isArray(response.data.data));

            setProducts(response.data.data);
        } catch (error) {
            console.log("ERROR:", error);
            setProducts([]);
        }
    };

    // КАТЕГОРИИ
    const fetchCategories = async () => {
        try {
            let response = await axios.get(
                "https://fakestoreapi.noksha.dev/api/categories"
            );

            console.log("категории", response.data.data);
            setCategories(response.data.data);
        } catch (error) {
            console.log("Ошибка категорий:", error);
            setCategories([]);
        }
    };

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    // Фильтрация продуктов по выбранной категории
    const filteredProducts = selectedCategory
        ? products.filter((p) => p.category === selectedCategory)
        : products;


    return (
        <div className="home">
            <div className="container mt-5">
                <h1 className="mb-4">Каталог товаров</h1>

                {/* КАТЕГОРИИ */}
                <div className="categories-section mb-4">
                    <h5 className="mb-3">Категории:</h5>
                    <div className="categories-buttons">
                        <button
                            className={`btn ${selectedCategory === null
                                    ? "btn-primary"
                                    : "btn-outline-primary"
                                } me-2 mb-2`}
                            onClick={() => setSelectedCategory(null)}
                        >
                            Все товары
                        </button>
                        {categories.map((item) => (
                            <button
                                key={item._id}
                                className={`btn ${selectedCategory === item.name
                                        ? "btn-primary"
                                        : "btn-outline-primary"
                                    } me-2 mb-2`}
                                onClick={() => setSelectedCategory(item.name)}
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* ПРОДУКТЫ */}
                <div className="products-section">
                    {filteredProducts.length === 0 ? (
                        <div className="alert alert-info">Товары не найдены</div>
                    ) : (
                        <>
                            <p className="text-muted mb-3">
                                Найдено товаров: {filteredProducts.length}
                            </p>
                            <div className="row">
                                {filteredProducts.map((product) => (
                                    <div className="col-md-3 mb-4" key={product.id}>
                                        <div className="card h-100 shadow-sm">
                                            <img
                                                src={product.image}
                                                className="card-img-top"
                                                alt={product.title}
                                                height={200}
                                                style={{ objectFit: "contain", padding: "10px" }}
                                            />
                                            <div className="card-body d-flex flex-column">
                                                <h6 className="card-title">
                                                    {product.title.substring(0, 50)}...
                                                </h6>
                                                <p className="card-text small text-muted mb-2">
                                                    {product.brand}
                                                </p>
                                                <span className="badge bg-secondary mb-2">
                                                    {product.category}
                                                </span>
                                                <div className="mt-auto">
                                                    <p className="mb-1">
                                                        <del className="text-danger">
                                                            {product.price} сом
                                                        </del>
                                                    </p>
                                                    <p className="text-success fw-bold mb-2">
                                                        {product.discountedPrice} сом
                                                    </p>
                                                    <small className="text-muted">
                                                        В наличии: {product.stock} шт.
                                                    </small>
                                                </div>
                                            </div>
                                            <div className="card-footer">
                                                <button className="btn btn-primary w-100 btn-sm">
                                                    Добавить в корзину
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Home;