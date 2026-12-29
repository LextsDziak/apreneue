import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/Layout';

const Shop: React.FC = () => (
  <Layout>
    <Head>
      <title>Shop — APRENEUE</title>
      <meta name="description" content="Explore our collection of minimalistic tech-forward fashion." />
    </Head>

    <div className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5]">
      <section className="p-4 pt-8">
        <p className="text-muted-xs uppercase tracking-[0.15em] text-[#6A6A6A] mb-1">Shop</p>
        <h1 className="text-sm tracking-[0.05em] uppercase">Collection</h1>
      </section>

      <div className="category-header flex items-center justify-between">
        <span>Products</span>
      </div>

      <section className="grid-3">
        <Link href="/shop/jacket-02" className="group cursor-pointer">
          <div className="product-tile shop-product-tile">
            <img
              src="/images/jacket02-01-jacket-02-main.jpg"
              alt="Jacket 02"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-end p-2">
              <span className="text-muted-2xs uppercase tracking-widest text-[#4A4A4A]">
                Jacket 02
              </span>
            </div>
          </div>
          <div className="product-info px-2">
            <p className="product-title">Jacket 02</p>
            <p className="product-price">Price TBA</p>
          </div>
        </Link>
      </section>
    </div>
  </Layout>
);

export default Shop;
