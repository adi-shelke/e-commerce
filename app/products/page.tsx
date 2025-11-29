import { getProducts, getCategories } from "@/actions/products";
import { ProductCard } from "@/components/products/product-card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Products",
  description: "Browse our complete collection of products",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: {
    category?: string;
    search?: string;
    sort?: string;
    page?: string;
  };
}) {
  const page = Number(searchParams.page) || 1;
  const { products, pagination } = await getProducts({
    categoryId: searchParams.category,
    search: searchParams.search,
    sortBy: searchParams.sort || "createdAt",
    page,
  });

  const categories = await getCategories();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            All Products
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Showing {products.length} of {pagination.total} products
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 sticky top-20">
              <h2 className="font-semibold text-lg mb-4 text-gray-900 dark:text-white">
                Filters
              </h2>

              {/* Categories */}
              <div className="mb-6">
                <h3 className="font-medium text-sm mb-3 text-gray-900 dark:text-white">
                  Categories
                </h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <a
                      key={category.id}
                      href={`/products?category=${category.id}`}
                      className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <span>{category.name}</span>
                      <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded">
                        {category._count.products}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div>
                <h3 className="font-medium text-sm mb-3 text-gray-900 dark:text-white">
                  Sort By
                </h3>
                <div className="space-y-2">
                  <a
                    href="/products?sort=createdAt"
                    className="block text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Newest First
                  </a>
                  <a
                    href="/products?sort=price"
                    className="block text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Price: Low to High
                  </a>
                  <a
                    href="/products?sort=price&order=desc"
                    className="block text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Price: High to Low
                  </a>
                  <a
                    href="/products?sort=salesCount"
                    className="block text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Best Selling
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {products.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {products.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {pagination.pages > 1 && (
                  <div className="flex justify-center gap-2">
                    {Array.from(
                      { length: pagination.pages },
                      (_, i) => i + 1
                    ).map((pageNum) => (
                      <a
                        key={pageNum}
                        href={`/products?page=${pageNum}${
                          searchParams.category
                            ? `&category=${searchParams.category}`
                            : ""
                        }${
                          searchParams.search
                            ? `&search=${searchParams.search}`
                            : ""
                        }`}
                        className={`px-4 py-2 rounded-lg ${
                          pageNum === pagination.currentPage
                            ? "bg-blue-600 text-white"
                            : "bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                        }`}
                      >
                        {pageNum}
                      </a>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📦</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No products found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Try adjusting your filters or search query
                </p>
                <a
                  href="/products"
                  className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Clear Filters
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
