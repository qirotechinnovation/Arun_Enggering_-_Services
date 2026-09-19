import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { products } from '../data/products';
import PageTransition from '../components/shared/PageTransition';

// Modular Components
import ProductHero from '../components/products/ProductDetail/ProductHero';
import ProductSpecs from '../components/products/ProductDetail/ProductSpecs';
import ProductArchitecture from '../components/products/ProductDetail/ProductArchitecture';
import ProductApplications from '../components/products/ProductDetail/ProductApplications';

const ProductDetail = () => {
  const { slug } = useParams();
  const product = products.find(p => p.slug === slug);
  if (!product) return <Navigate to="/products" replace />;

  return (
    <PageTransition>
      <div className="font-sans bg-white mt-[80px] text-left min-h-screen overflow-x-hidden">
        <ProductHero product={product} />
        <ProductSpecs product={product} />
        <ProductArchitecture product={product} />
        <ProductApplications product={product} />
      </div>
    </PageTransition>
  );
};

export default ProductDetail;
