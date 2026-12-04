import tiles from './tiles.json';

type CategoryTileProps = {
  title: string;
  image: string;
  alt: string;
  href: string;
  description?: string;
};

export function CategoryTile({
  title,
  image,
  alt,
  href,
  description,
}: CategoryTileProps) {
  return (
    <div className="category-tile">
      <a href={href} aria-label={`Shop ${title}`}>
        <img src={image} alt={alt} />
      </a>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      <a className="category-cta" href={href} aria-label={`Shop Now for ${title}`}>
        Shop Now
      </a>
    </div>
  );
}

export default function App() {
  return (
    <section aria-labelledby="category-title">
      <h2 id="category-title" className="second-title">Shop By Category</h2>
      <div className="categories">
        {tiles.map((tile) => (
          <CategoryTile key={tile.href} {...tile} />
        ))}
      </div>
    </section>
  );
}
