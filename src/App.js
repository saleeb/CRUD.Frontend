import React from 'react';
import { Route, Routes } from 'react-router-dom';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import { ApiProvider } from './shared/ApiContext'; // Import the ApiProvider

function App() {
  return (
    <div className="App">
      <ApiProvider>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/add" element={<ProductForm />} />
          <Route path="/edit/:id" element={<ProductForm />} />
        </Routes>
      </ApiProvider>
    </div>
  );
}

export default App;
