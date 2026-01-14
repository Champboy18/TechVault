import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Truck, Shield, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/product/ProductCard';
import { categories, featuredProducts, flashDeals, newArrivals } from '@/data/products';

const HeroSection = () => (
  <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 py-20 lg:py-32">
    <div className="container-custom relative z-10">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
            <Zap className="h-4 w-4" />
            New Collection 2024
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1]">
            Shop the Latest{' '}
            <span className="text-gradient">Electronics</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-lg">
            Discover cutting-edge technology from world-renowned brands. Premium quality, unbeatable prices, and exceptional service.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" className="rounded-xl gap-2 h-12 px-8">
              <Link to="/products">
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-xl h-12 px-8">
              <Link to="/products?category=smartphones">
                Explore Phones
              </Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative aspect-square">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl" />
            <img
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80"
              alt="Latest smartphone"
              className="relative z-10 w-full h-full object-contain animate-float"
            />
          </div>
          {/* Floating badges */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute left-0 top-1/4 glass-card rounded-2xl p-4 shadow-elevated"
          >
            <p className="text-2xl font-bold">50+</p>
            <p className="text-sm text-muted-foreground">Top Brands</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute right-0 bottom-1/4 glass-card rounded-2xl p-4 shadow-elevated"
          >
            <p className="text-2xl font-bold">24/7</p>
            <p className="text-sm text-muted-foreground">Support</p>
          </motion.div>
        </motion.div>
      </div>
    </div>

    {/* Background decoration */}
    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
  </section>
);

const CategoriesSection = () => (
  <section className="section-padding bg-secondary/30">
    <div className="container-custom">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Shop by Category</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Browse our curated collection of premium electronics
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <Link
              to={`/products?category=${category.id}`}
              className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-background border border-border hover:border-primary/50 hover:shadow-card transition-all group"
            >
              <span className="text-4xl group-hover:scale-110 transition-transform">
                {category.icon}
              </span>
              <span className="font-medium text-sm">{category.name}</span>
              <span className="text-xs text-muted-foreground">
                {category.count} products
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const FlashDealsSection = () => (
  <section className="section-padding">
    <div className="container-custom">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Zap className="h-5 w-5 text-destructive" />
            <span className="text-sm font-semibold text-destructive">Limited Time</span>
          </div>
          <h2 className="text-3xl font-bold">Flash Deals</h2>
        </div>
        <Button asChild variant="outline" className="rounded-xl gap-2">
          <Link to="/products?sale=true">
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {flashDeals.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </div>
  </section>
);

const FeaturedSection = () => (
  <section className="section-padding bg-secondary/30">
    <div className="container-custom">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
          <p className="text-muted-foreground">Handpicked for you</p>
        </div>
        <Button asChild variant="outline" className="rounded-xl gap-2">
          <Link to="/products">
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuredProducts.slice(0, 8).map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </div>
  </section>
);

const NewArrivalsSection = () => (
  <section className="section-padding">
    <div className="container-custom">
      <div className="flex items-center justify-between mb-8">
        <div>
          <span className="text-sm font-semibold text-primary mb-2 block">Just In</span>
          <h2 className="text-3xl font-bold">New Arrivals</h2>
        </div>
        <Button asChild variant="outline" className="rounded-xl gap-2">
          <Link to="/products?sort=newest">
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {newArrivals.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </div>
  </section>
);

const FeaturesSection = () => {
  const features = [
    {
      icon: Truck,
      title: 'Free Shipping',
      description: 'On orders over ₹5,000',
    },
    {
      icon: Shield,
      title: 'Secure Payments',
      description: '100% protected transactions',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Dedicated customer service',
    },
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'Same-day dispatch available',
    },
  ];

  return (
    <section className="section-padding border-t border-border">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BrandsSection = () => {
  const brandLogos = [
    'Apple', 'Samsung', 'Sony', 'Google', 'Microsoft', 'Dell', 'ASUS', 'Bose'
  ];

  return (
    <section className="py-12 border-t border-border overflow-hidden">
      <div className="container-custom">
        <p className="text-center text-sm text-muted-foreground mb-8">
          Trusted by world-renowned brands
        </p>
        <div className="flex items-center justify-center gap-12 flex-wrap opacity-60">
          {brandLogos.map((brand) => (
            <span key={brand} className="text-xl font-bold text-muted-foreground">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

const Index = () => {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FlashDealsSection />
      <FeaturedSection />
      <NewArrivalsSection />
      <FeaturesSection />
      <BrandsSection />
    </>
  );
};

export default Index;
