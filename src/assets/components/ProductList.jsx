import React from 'react';

// Sample product data
const sampleProducts = [
  { id: 101, name: 'Apple' },
  { id: 102, name: 'Orange' },
  { id: 103, name: 'Banana' },
  { id: 104, name: 'Pineapple' },
];

const ProductList = ({ products }) => {
  if (!products || products.length === 0) {
    return (
      <div style={{ padding: 12, background: '#fff7e6', border: '1px solid #ffd591', borderRadius: 8, textAlign: 'center' }}>
        <p style={{ margin: 0, color: '#b45309', fontWeight: 600 }}>No products available (ไม่มีสินค้าที่แสดง)</p>
      </div>
    );
  }

  return (
    <div style={{ background: '#fff', padding: 12, borderRadius: 8, border: '1px solid #eee' }}>
      <h3 style={{ marginTop: 0, marginBottom: 8, color: '#334155' }}>รายการสินค้าที่ส่งผ่าน Props</h3>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
        {products.map((product) => (
          <li key={product.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 8, background: '#f8fafc', borderRadius: 6, borderLeft: '4px solid #60a5fa' }}>
            <span style={{ color: '#0f172a', fontWeight: 600 }}>{product.name}</span>
            <span style={{ fontFamily: 'monospace', background: '#e6f2ff', color: '#075985', padding: '4px 8px', borderRadius: 999 }}>ID: {product.id}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Default export: an example wrapper showing the component with data and empty array
export default function ProductListExample() {
  const productsWithData = sampleProducts;
  const productsEmpty = [];

  return (
    <div style={{ marginTop: 24 }}>
      <div style={{ maxWidth: 840, margin: '0 auto 18px' }}>
        <h2 style={{ textAlign: 'center', color: '#1e293b' }}>ProductList demo (มีสินค้า)</h2>
        <ProductList products={productsWithData} />
      </div>

      <div style={{ maxWidth: 840, margin: '18px auto 0', borderTop: '1px solid #e6e6e6', paddingTop: 18 }}>
        <h2 style={{ textAlign: 'center', color: '#7f1d1d' }}>ProductList demo (Array ว่าง)</h2>
        <ProductList products={productsEmpty} />
      </div>
    </div>
  );
}
