

interface Props {
    image: string;
    title: string;
}

export const ImgComponent = ({ image, title }: Props) => {
    return (
        <img 
            src={image} 
            className="card-img-top p-3" 
            alt={title}
            style={{
                height: '300px',
                objectFit: "contain",
                backgroundColor: 'white'
            }}
        />
    );
}