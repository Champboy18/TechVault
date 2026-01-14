import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const OrderSuccessPage = () => {
  const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}`;

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-green-100 mx-auto"
        >
          <CheckCircle className="h-12 w-12 text-green-600" />
        </motion.div>

        <h1 className="text-3xl font-bold mb-4">Order Confirmed!</h1>
        <p className="text-muted-foreground mb-2">Thank you for your purchase.</p>
        <p className="text-sm text-muted-foreground mb-8">
          Order number: <span className="font-mono font-medium text-foreground">{orderNumber}</span>
        </p>

        <div className="p-6 rounded-2xl bg-secondary/50 border border-border mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Package className="h-5 w-5 text-primary" />
            <span className="font-medium">Estimated Delivery</span>
          </div>
          <p className="text-2xl font-bold">
            {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>

        <p className="text-sm text-muted-foreground mb-8">
          We've sent a confirmation email with your order details and tracking information.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild variant="outline" className="flex-1 rounded-xl">
            <Link to="/account/orders">Track Order</Link>
          </Button>
          <Button asChild className="flex-1 rounded-xl gap-2">
            <Link to="/products">
              Continue Shopping
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default OrderSuccessPage;
