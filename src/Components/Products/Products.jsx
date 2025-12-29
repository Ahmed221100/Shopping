import React, { useState, useEffect, useContext } from 'react'
import axios from 'axios'
import { Link, useLocation } from 'react-router-dom'
import { AppContext } from '../../Context/storeContext'
import { toast } from 'react-toastify'
import { motion } from 'framer-motion'

export default function Products() {
  const [products, setProducts] = useState([])
  const { addProductToCart } = useContext(AppContext)
  const [loading, setLoading] = useState(false)
  const location = useLocation()



  
  async function getAllProducts() {
    setLoading(true)
    let { data } = await axios.get('https://fakestoreapi.com/products')
    setProducts(data)
    setLoading(false)
  }

  useEffect(() => {
    getAllProducts()
  }, [])

  // قراءة query من الـ URL
  const queryParams = new URLSearchParams(location.search)
  const searchTerm = queryParams.get("search") || ""

  // فلترة المنتجات
  const filteredProducts = products.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="container-fluid" >
      {loading ? (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="row">
          <h2 className='text-center mb-4'>Products Component</h2>

         {filteredProducts.map((product, index) => (
  <motion.div
    key={product.id}
    className="col-md-3 mb-3"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: index * 0.1 }}
    viewport={{ once: false, amount: 0.2 }} // once:false يعني يتكرر مع كل scroll
  >
    <motion.div 
      className="card h-100"
      whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(0,0,0,0.3)" }}
      transition={{ duration: 0.3 }}
    >
      <img 
        src={product.image} 
        className="card-img-top p-3" 
        alt={product.title} 
        style={{ height: '250px', objectFit: 'contain' }} 
      />
      <div className="card-body">
        <h5>{product.title.split(" ").slice(0, 4).join(" ") + " ..."}</h5>
        <p><span className='fw-bold'>Price:</span> {product.price} $</p>
        <div className='d-flex justify-content-between'>
          <button 
            onClick={() => {
              addProductToCart(product);
              toast.success('Product added to cart!');
            }} 
            className='btn btn-sm btn-success'
          >
            Add to Cart
          </button>
          <Link to={`/details/${product.id}`} className='btn btn-sm btn-outline-primary'>Details</Link>
        </div>
      </div>
    </motion.div>
  </motion.div>
))}

        </div>
      )}
    </div>
  )
}
