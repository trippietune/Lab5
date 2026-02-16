export default function ProductCard({ product }) {
  // Add a safety check: if product is undefined, don't crash the app
  if (!product) return null;

  return (
    <div style={{ 
      border: '2px solid #000', 
      borderRadius: '8px', 
      padding: '20px',
      backgroundColor: '#fff',
      color: '#000',
      overflow: 'hidden',
    }}>
      <img 
        src={product.image} 
        alt={product.name}
        style={{
          width: '100%',
          height: '200px',
          objectFit: 'cover',
          borderRadius: '6px',
          marginBottom: '15px'
        }}
      />
      <h2 style={{ margin: '0 0 10px 0' }}>{product.name}</h2>
      <p style={{ margin: '0' }}>Price: ${product.price}</p>
    </div>
  );
}