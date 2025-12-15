export interface Rating {
    rate: number;
    count: number;
}

export interface ProductProps {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: Rating;
}


export interface ProductsAllProps {
    ok: boolean;
    statusCode: number;
    products: ProductProps[];
}

export interface ProductByIdProps {
    ok: boolean;
    statusCode: number;
    product: ProductProps;
}

export interface ProductByNameProps {
    ok: boolean;
    statusCode: number;
    product: ProductProps;
}
