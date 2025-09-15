import React, { useState, useEffect } from 'react';
import { display, value } from '../utils/fields.js';
import './HardwareCatalog.css';

export default function HardwareCatalog({ service, onAddToCart }) {
  const [hardware, setHardware] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadHardware();
  }, [service]);

  const loadHardware = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await service.getCatalog();
      setHardware(data);
    } catch (err) {
      setError('Failed to load hardware catalog. Please try again.');
      console.error('Error loading catalog:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredHardware = hardware.filter(item => {
    if (filter === 'all') return true;
    return display(item.device_type) === filter;
  });

  const deviceTypes = [...new Set(hardware.map(item => display(item.device_type)))];

  if (loading) {
    return (
      <div className="catalog-container">
        <div className="loading">Loading hardware catalog...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="catalog-container">
        <div className="error">
          {error}
          <button onClick={loadHardware} className="retry-btn">Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="catalog-container">
      <div className="catalog-header">
        <h2>Hardware Replacement Catalog</h2>
        <p>Select replacement equipment for your ISP services. All items include a discount from retail price.</p>
      </div>

      <div className="catalog-filters">
        <button 
          className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('all')}
        >
          All Items ({hardware.length})
        </button>
        {deviceTypes.map(type => (
          <button 
            key={type}
            className={filter === type ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter(type)}
          >
            {type} ({hardware.filter(item => display(item.device_type) === type).length})
          </button>
        ))}
      </div>

      <div className="catalog-grid">
        {filteredHardware.map(item => (
          <div key={value(item.sys_id)} className="hardware-card">
            <div className="card-header">
              <h3>{display(item.name)}</h3>
              <span className="device-type">{display(item.device_type)}</span>
            </div>
            
            <div className="card-content">
              <p className="model">Model: {display(item.model)}</p>
              <p className="description">{display(item.description)}</p>
              
              {display(item.specifications) && (
                <div className="specifications">
                  <strong>Specifications:</strong>
                  <p>{display(item.specifications)}</p>
                </div>
              )}
              
              {display(item.compatibility) && (
                <div className="compatibility">
                  <strong>Compatibility:</strong>
                  <p>{display(item.compatibility)}</p>
                </div>
              )}
            </div>
            
            <div className="card-footer">
              <div className="pricing">
                <div className="current-price">${display(item.price)}</div>
                {display(item.retail_price) && parseFloat(display(item.retail_price)) > parseFloat(display(item.price)) && (
                  <div className="retail-price">
                    Retail: <span className="crossed-out">${display(item.retail_price)}</span>
                  </div>
                )}
              </div>
              
              <button 
                className="add-to-cart-btn"
                onClick={() => onAddToCart({
                  sys_id: value(item.sys_id),
                  name: display(item.name),
                  model: display(item.model),
                  price: display(item.price),
                  device_type: display(item.device_type)
                })}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredHardware.length === 0 && (
        <div className="no-results">
          No hardware items found for the selected filter.
        </div>
      )}
    </div>
  );
}