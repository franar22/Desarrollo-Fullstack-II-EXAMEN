import type { ProductProps } from '../interfaces/products.interfaces';

export const productsData: ProductProps[] = [
    {
        id: 1,
        title: "Zapatillas Nike Air Max",
        price: 89.99,
        description: "Zapatillas deportivas de alta calidad con tecnología Air Max para máxima comodidad y rendimiento.",
        category: "calzado",
        image: "/images/products/zapatillas-nike.jpg",
        rating: {
            rate: 4.5,
            count: 120
        }
    },
    {
        id: 2,
        title: "Balón Adidas UCL",
        price: 29.99,
        description: "Balón oficial de la UEFA Champions League, diseño profesional con tecnología de costura térmica.",
        category: "accesorios",
        image: "/images/products/balon-adidas.jpg",
        rating: {
            rate: 4.8,
            count: 85
        }
    },
    {
        id: 3,
        title: "Camiseta Puma Training",
        price: 34.99,
        description: "Camiseta técnica para entrenamiento con tejido transpirable y secado rápido.",
        category: "ropa",
        image: "/images/products/camiseta-puma.jpg",
        rating: {
            rate: 4.3,
            count: 56
        }
    },
    {
        id: 4,
        title: "Guantes de Portero Reusch",
        price: 45.99,
        description: "Guantes profesionales con agarre superior y protección de dedos.",
        category: "accesorios",
        image: "/images/products/guantes-reusch.jpg",
        rating: {
            rate: 4.6,
            count: 42
        }
    },
    {
        id: 5,
        title: "Shorts Nike Dri-FIT",
        price: 24.99,
        description: "Shorts deportivos con tecnología Dri-FIT para mantenerte seco durante el ejercicio.",
        category: "ropa",
        image: "/images/products/shorts-nike.jpg",
        rating: {
            rate: 4.4,
            count: 78
        }
    },
    {
        id: 6,
        title: "Botines Adidas Predator",
        price: 129.99,
        description: "Botines de fútbol con control superior del balón y máximo agarre en el campo.",
        category: "calzado",
        image: "/images/products/botines-adidas.jpg",
        rating: {
            rate: 4.9,
            count: 156
        }
    },
    {
        id: 7,
        title: "Mochila Under Armour",
        price: 54.99,
        description: "Mochila deportiva resistente al agua con múltiples compartimentos.",
        category: "accesorios",
        image: "/images/products/mochila-ua.jpg",
        rating: {
            rate: 4.2,
            count: 63
        }
    },
    {
        id: 8,
        title: "Medias de Compresión Nike",
        price: 19.99,
        description: "Medias de compresión para mejorar la circulación durante el ejercicio.",
        category: "accesorios",
        image: "/images/products/medias-nike.jpg",
        rating: {
            rate: 4.1,
            count: 92
        }
    }
];
