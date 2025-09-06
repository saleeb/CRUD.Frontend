 import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useApi } from '../shared/ApiContext';   

function ProductList() {
  const [products, setProducts] = useState([]);
  const apiBaseUrl = useApi();   
  useEffect(() => {
     axios.get(`${apiBaseUrl}/get-All`)
      .then(response => setProducts(response.data))
      .catch(error => console.error('Error fetching products:', error));
  }, []);

  const deleteProduct = (id) => {
     axios.delete(`${apiBaseUrl}/delete/${id}`)
      .then(() => setProducts(products.filter(product => product.id !== id)))
      .catch(error => console.error('Error deleting product:', error));
  };

  return (
    <div>
      <h1>Product List</h1>
      <Link to="/add" className="btn btn-primary">Add New Product</Link>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.description}</td>
              <td>
                <Link to={`/edit/${product.id}`} className="btn btn-warning">Edit</Link>
                <button onClick={() => deleteProduct(product.id)} className="btn btn-danger">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;  
