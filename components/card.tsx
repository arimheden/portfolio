type CardProps = {
  title: string;
  description: string;
  image: string;
  url: string;
};

export default function Card({ title, description, image, url }: CardProps) {
    if (title)
  return (
    <div className="col">
        <div className="card h-100">
            <div className="card-body">
              <h2 className="card-title text-center">{title}</h2>
              {image  && <img src={image} className="cardimage" />}
              <p className="card-text">{description}</p>
            </div>
            { url && 
            <div className="card-footer">
              <a className="btn btn-secondary float-end" href={url} role="button">Läs mer
                  här</a>
            </div>}
        </div>          
    </div>
  );
  else return ( <div className="col-2"></div> );
}