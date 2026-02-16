import { useState, useMemo } from 'react'
import './App.css'
import { product } from './data/product'
import ProductCard from './component/ProductCard'

function App() {
  const [q, setq] = useState('')

  const filterd = useMemo(() => {
    // Basic safety check: if product data isn't loaded yet
    if (!product) return []
    
    return product.filter((p) => 
      p.name.toLowerCase().includes(q.toLowerCase())
    )
  }, [q])

  return (
    <div style={{ padding: 24, fontFamily: 'system-ui' }}>
      <h1>Product Catalog</h1>


      {/* FIXED: Single parenthesis for (e) and matching setq */}
      <input 
        value={q} 
        onChange={(e) => setq(e.target.value)} 
        placeholder="Search products..."
        style={{
          padding: 10, 
          width: 320, 
          borderRadius: 10, 
          border: "1px solid #ccc", 
          marginBottom: 20,
          display: 'block',
          margin: '0 auto 20px auto'
        }}
      />
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: "repeat(3, 1fr)", 
        gap: 24 
      }}>
        {filterd.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {filterd.length === 0 && (
        <p style={{ marginTop: 20, color: '#666' }}>
          No products found for "{q}"
        </p>
      )}
    </div>
  )
}

export default App