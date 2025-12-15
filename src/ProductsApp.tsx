import { useCallback, useEffect, useState } from 'react';
import { NavBar, CardComponent } from './pages/productsComponents';
import { productService } from './services/productService';
import type { Product } from './services/productService';

export const ProductsApp = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [allProducts, setAllProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async() => {
            try {
                const data = await productService.getAllProducts();
                setProducts(data);
                setAllProducts(data);
            } catch(error) {
                console.log(`Error en fetching data: ${error}`);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    const handleSearch = useCallback(async(query: string) => {
        query = query.trim().toLowerCase();

        if(query.length === 0) {
            setProducts(allProducts);
            return;
        }

        try {
            const wantedProducts = await productService.searchProducts(query);
            setProducts(wantedProducts);
        } catch(error) {
            console.log(`Error en búsqueda: ${error}`);
            setProducts(allProducts);
        }
    }, [allProducts]);


    if (loading) {
        return (
            <div className="container-fluid bg-dark min-vh-100 d-flex align-items-center justify-content-center">
                <div className="text-center text-white">
                    <div className="spinner-border text-primary mb-3" role="status">
                        <span className="visually-hidden">Cargando...</span>
                    </div>
                    <p>Cargando productos...</p>
                </div>
            </div>
        );
    }

    return (
        <div 
            className="container-fluid min-vh-100"
            style={{
                background: 'linear-gradient(135deg, #66ea87ff 0%, #d81900ff 100%)',
                minHeight: '100vh'
            }}
        >
            <div className="row">
                <NavBar onQuery={handleSearch} />
                <div className="container mt-4">
                    <div className="row">
                        <CardComponent products={products} />
                    </div>
                </div>
            </div>
        </div>
    );
}