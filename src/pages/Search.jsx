import { useSearchParams } from "react-router-dom";
import { useSearchProductsQuery } from "../api/woocommerce";
import ProductGrid from "../components/product/ProductGrid";

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const { data: results = [], isLoading } = useSearchProductsQuery(query);

  return (
    <div className="min-h-screen bg-bluum-bg">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10 lg:py-14">
        <h1 className="text-heading-1 text-bluum-text mb-2">Search Results</h1>
        <p className="text-sm text-bluum-text-secondary mb-8">
          {query ? (
            <>
              Showing {results.length} result{results.length !== 1 ? "s" : ""}{" "}
              for "<strong>{query}</strong>"
            </>
          ) : (
            "Enter a search term to find products."
          )}
        </p>

        {isLoading ? (
          <div className="text-center py-20">
            <p className="text-bluum-text-secondary">Searching products...</p>
          </div>
        ) : results.length > 0 ? (
          <ProductGrid products={results} columns={4} />
        ) : query ? (
          <div className="text-center py-20">
            <p className="text-bluum-text-secondary">
              No products found for "{query}"
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Search;
