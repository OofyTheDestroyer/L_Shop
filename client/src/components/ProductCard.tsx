
import React from 'react';
import type { IProduct } from '../types';

interface ProductCardProps {
  product: IProduct;
  onAddToCart: (product: IProduct) => void;
}

let ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  /**
   * Локальная утилитарная функция (хелпер) для визуализации уровня остроты блюда.
   * Повторяет эмодзи перца '🌶️' n-ое количество раз в соответствии с переданным уровнем.
   * * @function renderSpiciness
   * @param {number} level - Числовой уровень остроты (0 — не острое).
   * @returns {React.ReactElement|null} Спан со стилизованными эмодзи перцев или null, если уровень равен 0.
   */
  let renderSpiciness = (level: number) => {
    if (level === 0) return null;
    return (
      <span className={`product-card__spiciness spiciness--${level}`}>
        {'🌶️'.repeat(level)}
      </span>
    );
  };

  return (
    <div className="product-card">
      <div className="product-card__image-wrapper">
        <img src={product.imageUrl} alt={product.title} className="product-card__image" />
      </div>
      
      
      <h3 className="product-card__title" data-title>
        {product.title}
      </h3>
      
      <div className="product-card__meta">
        <span>{product.weight} г</span>
        {renderSpiciness(product.spicinessLevel)}
      </div>

      <p className="product-card__description">{product.description}</p>
      
      <div className="product-card__price-row">
        {product.oldPrice ? (
          <>
            
            <span className="product-card__price product-card__price--discount">
              <span data-price>{product.price.toFixed(2)}</span> BYN
            </span>
            <span className="product-card__old-price">{product.oldPrice.toFixed(2)} BYN</span>
          </>
        ) : (
          <span className="product-card__price">
            <span data-price>{product.price.toFixed(2)}</span> BYN
          </span>
        )}
      </div>
      
      <button 
        className="btn btn--primary product-card__btn" 
        onClick={() => onAddToCart(product)}
      >
        В корзину
      </button>
    </div>
  );
};

export default ProductCard;