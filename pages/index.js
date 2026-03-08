import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import prisma from '../lib/prisma';
import ProductCard from '../components/ProductCard';
import Layout from '../components/Layout';

const PRODUCTS_PER_PAGE = 6;

export default function Home({ products, totalCount, currentPage, searchQuery }) {
  const router = useRouter();
  const [searchInput, setSearchInput] = useState(searchQuery || '');

  const totalPages = Math.ceil(totalCount / PRODUCTS_PER_PAGE);

  const handleSearch = (e) => {
    e.preventDefault();
    router.push(`/?q=${searchInput}&page=1`);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Product Catalog</h1>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-8">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search products..."
            data-testid="search-input"
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            data-testid="search-button"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Search
          </button>
        </form>

        {/* Product Grid */}
        {products.length === 0 ? (
          <p className="text-gray-500">No products found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="flex justify-center gap-4 mt-10">
          {currentPage > 1 && (
            <Link
              href={`/?q=${searchQuery}&page=${currentPage - 1}`}
              data-testid="pagination-prev"
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              ← Previous
            </Link>
          )}
          <span className="px-4 py-2 text-gray-600">
            Page {currentPage} of {totalPages}
          </span>
          {currentPage < totalPages && (
            <Link
              href={`/?q=${searchQuery}&page=${currentPage + 1}`}
              data-testid="pagination-next"
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              Next →
            </Link>
          )}
        </div>
      </div>
    </Layout>
  );
}

export async function getServerSideProps(context) {
  const { q = '', page = '1' } = context.query;
  const currentPage = parseInt(page, 10) || 1;
  const skip = (currentPage - 1) * PRODUCTS_PER_PAGE;

  const where = q
    ? {
        OR: [
          { name: { contains: q, mode: 'insensitive' } },
          { description: { contains: q, mode: 'insensitive' } },
        ],
      }
    : {};

  const [products, totalCount] = await Promise.all([
    prisma.product.findMany({
      where,
      skip,
      take: PRODUCTS_PER_PAGE,
      orderBy: { createdAt: 'asc' },
    }),
    prisma.product.count({ where }),
  ]);

  return {
    props: {
      products: JSON.parse(JSON.stringify(products)),
      totalCount,
      currentPage,
      searchQuery: q,
    },
  };
}