import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AppContext } from '../../Context/storeContext';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

export default function Details() {
  const [productDetails, setProductDetails] = useState({});
  const { id } = useParams();   // ✅ استخراج الـ id من الـ params
  const { addProductToCart } = useContext(AppContext);

  async function addToCart(product) {
    toast.success('Product added to cart!');
    addProductToCart(product);
  }

  async function getProductDetails() {
    try {
      let { data } = await axios.get(`https://fakestoreapi.com/products/${id}`);
      setProductDetails(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getProductDetails();
  }, [id]);

  return (
    <div className="container-fluid px-5 my-4">
      <div className="my-3 d-flex justify-content-between align-items-center">
        <div>
          <h2 className='text-decoration-underline'>Product Details</h2>
        </div>
        <div>
          <Link to="/products">
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: "#333", color: "#fff" }}
              whileTap={{ scale: 0.95 }}
              className='btn btn-sm btn-dark mb-3'
            >
              <i className="fa-solid fa-arrow-left" /> Back To Products
            </motion.button>
          </Link>
        </div>
      </div>

      <div className="row">
        <motion.div
          className="col-md-6 offset-md-3"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="card shadow-lg"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <motion.img
              src={productDetails.image}
              alt={productDetails.title}
              className="card-img-top p-3"
              style={{ height: '300px', objectFit: 'contain' }}
              initial={{ y: -10 }}
              animate={{ y: [ -10, 10, -10 ] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="card-body">
              <motion.h5
                className="card-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
              >
                {productDetails.title}
              </motion.h5>
              <p className='fw-light'>
                <span className='fw-bolder'>Description:</span> {productDetails.description}
              </p>
              <p className="card-text">
                <span className='fw-bold'>Category:</span> {productDetails.category}
              </p>
              <div className="d-flex justify-content-between align-items-center">
                <p className="card-text">
                  <span className='fw-bold'>Price:</span> {productDetails.price} $
                </p>
                {productDetails.rating && (
                  <p className="card-text">
                    <span className='fw-bold'>Rating:</span> {productDetails.rating.rate}
                    <i className="fa-solid fa-star text-warning"></i> ({productDetails.rating.count})
                  </p>
                )}
              </div>
              <motion.button
                onClick={() => addToCart(productDetails)}
                className='btn btn-sm btn-success'
                whileHover={{ scale: 1.1, boxShadow: "0 0 15px rgba(0,0,0,0.3)" }}
                whileTap={{ scale: 0.95 }}
              >
                Add to Cart
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
