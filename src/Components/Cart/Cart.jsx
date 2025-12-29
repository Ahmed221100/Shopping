import React, { useContext } from 'react'
import { AppContext } from '../../Context/storeContext'
import { toast } from 'react-toastify';
import Empty from '../Empty/Empty';
import { motion } from 'framer-motion';

export default function Cart() {
  const { cart, removeProductFromCart } = useContext(AppContext)

  function handleRemove(productId) {
    toast.error('Product removed from cart!');
    removeProductFromCart(productId);
  }

  // إعداد الـ Animation للكروت
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.8, type: "spring" }
    })
  }

  return (
    <div className="container  h-100">
      <div className="row my-4 ">
        {cart.length === 0 ? (
          <Empty />
        ) : (
          cart.map((product, index) => (
            <motion.div
              key={index}
              className="col-md-4 mb-3"
              custom={index}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
            >
              <motion.div
                className="card h-100 shadow-sm"
                whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(0,0,0,0.3)" }}
                transition={{ duration: 0.3 }}
              >
                <motion.img
                  src={product.image}
                  alt={product.title}
                  style={{ height: '150px', objectFit: 'contain' }}
                  whileHover={{ rotate: 2, scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                  className="card-img-top p-3"
                />
                <div className="card-body">
                  <motion.h5
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    {product.title}
                  </motion.h5>
                  <p>Price: {product.price} $</p>
                  <motion.button
                    onClick={() => handleRemove(product.id)}
                    className='btn btn-sm btn-danger'
                    whileHover={{ scale: 1.1, backgroundColor: "#c82333" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Remove from Cart
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}
