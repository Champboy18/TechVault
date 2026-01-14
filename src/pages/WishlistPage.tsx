import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/button';

const WishlistPage = () => {
  const { items, removeItem, clearWishlist } = useWishlistStore();
  const { addItem } = useCartStore();

  const handleAddToCart = (product: typeof items[0]) => {
    addItem(product, product.variants.colors[0], product.variants.storage?.[0]);
    removeItem(product.id);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-secondary">
          <Heart className="h-12 w-12 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Your wishlist is empty</h1>
        <p className="text-muted-foreground mb-8 max-w-sm">
          Save items you love by clicking the heart icon on products.
        </p>
        <Button asChild size="lg" className="rounded-xl gap-2">
          <Link to="/products">
            Explore Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="container-custom py-8 lg:py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Wishlist</h1>
            <p className="text-muted-foreground">{items.length} items saved</p>
          </div>
          <Button variant="ghost" className="text-muted-foreground" onClick={clearWishlist}>
            Clear All
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group rounded-2xl bg-card border border-border overflow-hidden"
            >
              <Link to={`/product/${product.id}`} className="block relative aspect-square bg-secondary">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-3 right-3 h-9 w-9 rounded-full bg-background/80 backdrop-blur-sm text-destructive"
                  onClick={(e) => {
                    e.preventDefault();
                    removeItem(product.id);
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </Link>

              <div className="p-4 space-y-3">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">
                    {product.brand}
                  </p>
                  <Link
                    to={`/product/${product.id}`}
                    className="font-semibold hover:text-primary transition-colors line-clamp-2"
                  >
                    {product.name}
                  </Link>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold">${product.price.toLocaleString()}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ${product.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>

                <Button
                  className="w-full rounded-xl gap-2"
                  onClick={() => handleAddToCart(product)}
                >
                  <ShoppingCart className="h-4 w-4" />
                  Move to Cart
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
