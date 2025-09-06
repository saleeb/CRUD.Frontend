import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { useApi } from '../shared/ApiContext';   

function ProductForm() {
  const [product, setProduct] = useState({ name: '', description: '' });
  const navigate = useNavigate();
  const { id } = useParams();
  const apiBaseUrl = useApi();  

  useEffect(() => {
    if (id) {
      axios.get(`${apiBaseUrl}/get-by-id/${id}`)
        .then((response) => setProduct(response.data))
        .catch((error) => console.error('Error fetching product:', error));
    }
  }, [id]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (id) {
      axios.put(`${apiBaseUrl}/update/${id}`, product)
        .then(() => navigate('/'))
        .catch((error) => console.error('Error updating product:', error));
    } else {
      axios.post(`${apiBaseUrl}/create-new`, product)
        .then(() => navigate('/'))
        .catch((error) => console.error('Error creating product:', error));
    }
  };

  return (
    <div>
      <h1>{id ? 'Edit Product' : 'Add Product'}</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={product.name}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <input
            type="text"
            className="form-control"
            name="description"
            value={product.description}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
        <button type="submit" className="btn btn-primary">
          Save
        </button>

         <button type="button" className="btn btn-primary" onClick={() => navigate('/')}>
          back
        </button>
        </div>
      </form>
    </div>
  );
}

export default ProductForm; 
