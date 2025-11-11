// src/pages/Products/Products.jsx
import { Card, Button } from 'react-bootstrap'

import './Products.css'
// ⚠️ ต้อง import Card และ Button จากไลบรารีที่คุณใช้ (เช่น 'react-bootstrap')

function Products({ products, carts, setCarts }) {
  return (
    <div className='products-container'>
      <div className='products-items-container'>
        {products.map((product) => {
          return ( // 👈 โค้ดจากการรวมรูป image_e9c922.png, image_ead0a2.png
            <Card style={{ width: '18rem' }} key={product.id}>
              <Card.Img variant='top' src={product.thumbnailUrl} />
              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text>
                    <b>${product.price.toFixed(2)}</b></Card.Text>
                
                {carts.find((cart) => cart.id === product.id) ? (
                  <span className='badge bg-danger'>Added</span>
                ) : (
                  // ถ้าไม่มีใน carts ให้แสดงปุ่ม Add to Carts
                  <Button variant='outline-primary'
                  onClick={() =>{
                    setCarts([...carts, product])
                  }}>Add to Carts</Button>
                )}
                
              </Card.Body>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
export default Products

// src/pages/Products/Products.css
/*
.products-container { 
  border: 1px solid lightgray;
  border-radius: 0.5rem;
  padding: 0.5rem;
  margin: auto;
  box-shadow: 0 0 0.25rem gray;
  text-align: center;
}
.products-items-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  overflow-y: auto;
  height: 560px;
}
*/