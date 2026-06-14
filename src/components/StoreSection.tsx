import React, { useState } from 'react';
import { MERCHANDISE_ITEMS } from '../data';
import { MerchandiseItem, CartItem } from '../types';
import { ShoppingBag, ShoppingCart, Trash2, Heart, Check, Plus, Minus, X, Star, CreditCard, Sparkles, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StoreSectionProps {
  onWhistle: () => void;
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
}

export default function StoreSection({ onWhistle, cart, setCart }: StoreSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'Apparel' | 'Accessories'>('ALL');
  const [selectedSize, setSelectedSize] = useState<{ [key: string]: string }>({});
  const [activeItemDetails, setActiveItemDetails] = useState<MerchandiseItem | null>(null);
  
  // Slide-out Shopping Cart panel state
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [promoCode, setPromoCode] = useState<string>('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0); // rupee discount

  // Checkout states
  const [storeStep, setStoreStep] = useState<'BROWSE' | 'CONFIRMATION'>('BROWSE');
  const [shippingName, setShippingName] = useState<string>('');
  const [shippingAddress, setShippingAddress] = useState<string>('');
  const [deliveryReceipt, setDeliveryReceipt] = useState<string>('');

  const filteredItems = MERCHANDISE_ITEMS.filter(item => {
    if (selectedCategory === 'ALL') return true;
    return item.category === selectedCategory;
  });

  const cartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const itemsSubtotal = cart.reduce((acc, curr) => acc + (curr.item.price * curr.quantity), 0);
  const finalBillTotal = Math.max(0, itemsSubtotal - appliedDiscount);

  const handleAddToCart = (item: MerchandiseItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    
    // Choose size
    const size = selectedSize[item.id] || item.sizes[0] || 'One Size';
    const cartId = `${item.id}-${size}`;

    setCart(prev => {
      const existing = prev.find(i => i.id === cartId);
      if (existing) {
        return prev.map(i => i.id === cartId ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { id: cartId, item, size, quantity: 1 }];
    });

    onWhistle();
    // Bounce animation feedback trigger
    alert(`Successfully added 1x ${item.name} (${size}) to your Whistle Cart!`);
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === cartId) {
          const newQty = item.quantity + delta;
          if (newQty <= 0) return null;
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveFromCart = (cartId: string) => {
    setCart(prev => prev.filter(i => i.id !== cartId));
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.toUpperCase() === 'WHISTLE10') {
      const discount = Math.round(itemsSubtotal * 0.1);
      setAppliedDiscount(discount);
      alert(`✓ Code WHISTLE10 Applied! saved 10% (₹${discount})`);
    } else {
      alert('Invalid promo code. Try "WHISTLE10" for 10% off!');
    }
  };

  const handleCompletePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert('Your cart is empty. Please add items before checking out.');
      return;
    }
    if (!shippingName.trim() || !shippingAddress.trim()) {
      alert('Please fill out shipping details to complete your order.');
      return;
    }
    
    onWhistle();
    setDeliveryReceipt(`CSK-ORD-${Math.floor(200000 + Math.random() * 790000)}`);
    setStoreStep('CONFIRMATION');
    setIsCartOpen(false);
  };

  const handleResetStore = () => {
    setCart([]);
    setAppliedDiscount(0);
    setPromoCode('');
    setStoreStep('BROWSE');
  };

  return (
    <div className="bg-csk-bg px-4 py-8">
      {/* Search & Header panel bar */}
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h3 className="font-headline text-3xl text-csk-blue uppercase flex items-center gap-2">
            <span className="w-3 h-8 bg-csk-blue block" />
            CSK Fans Store
          </h3>
          <p className="text-xs text-csk-gray-text ">
            Official original player apparel & whistles. Gear up in bright yellow.
          </p>
        </div>

        {/* Floating Cart Launcher Button */}
        <button
          id="btn-store-cart-launcher"
          onClick={() => setIsCartOpen(true)}
          className="bg-csk-yellow text-csk-blue px-4 py-2 border-2 border-csk-blue block-shadow block-shadow-hover transition-all font-headline text-base uppercase flex items-center gap-2"
        >
          <ShoppingCart className="w-5 h-5 text-csk-blue" />
          <span>Basket ({cartCount})</span>
        </button>
      </div>

      {storeStep === 'BROWSE' ? (
        <>
          {/* Categories Filters buttons bar */}
          <div className="flex gap-2 mb-6 justify-center sm:justify-start">
            {['ALL', 'Apparel', 'Accessories'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as any)}
                className={`px-4 py-1.5 font-bold font-sans text-xs uppercase tracking-wider rounded border-2 transition-all ${
                  selectedCategory === cat
                    ? 'bg-csk-blue text-white border-csk-blue'
                    : 'bg-white text-csk-blue border-csk-lightblue hover:border-csk-blue'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Catalog Items Grid */}
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {filteredItems.map((item) => {
              const defaultSize = item.sizes[0] || 'One Size';
              const currentSelectSize = selectedSize[item.id] || defaultSize;
              
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveItemDetails(item)}
                  className="bg-white border-2 border-csk-blue rounded-sm block-shadow relative group overflow-hidden flex flex-col justify-between cursor-pointer hover:border-csk-yellow transition-colors"
                >
                  {/* Decorative badge overlays */}
                  {item.isNew && (
                    <span className="absolute top-2 left-2 bg-red-600 text-white font-sans text-[10px] font-bold tracking-widest px-1.5 py-0.5 uppercase z-10 border border-white">
                      NEW JERSEY
                    </span>
                  )}
                  {item.isSpecial && (
                    <span className="absolute top-2 left-2 bg-csk-yellow text-csk-blue font-headline text-xs tracking-widest px-2 py-0.5 uppercase z-10 border border-csk-blue">
                      GOLD EDITION
                    </span>
                  )}

                  {/* Image Cover container */}
                  <div className="h-48 overflow-hidden relative bg-neutral-900 flex items-center justify-center">
                    <img
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
                  </div>

                  {/* Item text specs */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] text-csk-gray-text font-bold uppercase tracking-widest block">
                        {item.category}
                      </span>
                      <h4 className="font-headline text-lg text-csk-blue line-clamp-1 group-hover:text-csk-darkyellow transition-colors uppercase mt-0.5">
                        {item.name}
                      </h4>
                      <p className="text-xs text-csk-gray-text font-sans line-clamp-2 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Size and Pricing selector triggers */}
                    <div className="mt-4 pt-3 border-t border-dashed border-csk-lightblue/60">
                      <div className="flex items-center justify-between gap-1 mb-3">
                        <span className="font-headline text-xl text-csk-blue">
                          ₹{item.price.toLocaleString()}
                        </span>

                        {/* Sizing pill row if applicable */}
                        {item.sizes.length > 1 && (
                          <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
                            {item.sizes.slice(0, 3).map((sz) => (
                              <button
                                key={sz}
                                onClick={() => setSelectedSize(prev => ({ ...prev, [item.id]: sz }))}
                                className={`w-6 h-6 rounded border font-sans text-[10px] font-bold flex items-center justify-center transition-all ${
                                  currentSelectSize === sz
                                    ? 'bg-csk-blue text-white border-csk-blue'
                                    : 'bg-csk-bg text-csk-gray-text border-csk-darkbg hover:border-csk-blue'
                                }`}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Buy Action button */}
                      <button
                        id={`btn-store-add-${item.id}`}
                        onClick={(e) => handleAddToCart(item, e)}
                        className="w-full bg-csk-blue hover:bg-csk-darkblue text-white font-headline text-sm uppercase py-2 border border-white block-shadow-yellow block-shadow-hover transition-all flex items-center justify-center gap-1.5"
                      >
                        <ShoppingBag className="w-4 h-4 text-csk-yellow" />
                        <span>Add To Basket</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick promo note */}
          <div className="mt-8 bg-csk-blue text-white p-4 border-2 border-csk-blue block-shadow flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2">
              <Tag className="w-5 h-5 text-csk-yellow animate-bounce" />
              <span>Enter promo code <span className="font-bold text-csk-yellow bg-csk-gold px-1.5 py-0.5 border border-csk-yellow rounded">WHISTLE10</span> inside basket checkout to redeem 10% discount on any order!</span>
            </span>
            <button
              id="btn-trigger-promo-open"
              onClick={() => setIsCartOpen(true)}
              className="text-csk-yellow font-bold underline font-headline hover:text-white shrink-0 text-xs tracking-wider"
            >
              Open cart
            </button>
          </div>
        </>
      ) : (
        /* CONFIRMATION WORKFLOW order receipt */
        <motion.div
          key="confirmation-step"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl mx-auto bg-white border-4 border-csk-blue p-6 rounded-sm block-shadow-yellow text-center"
        >
          <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center border-2 border-green-500 mx-auto mb-4 animate-bounce">
            <Check className="w-8 h-8 font-bold" />
          </div>

          <span className="bg-csk-yellow text-csk-blue border border-csk-blue px-3 py-1 rounded text-xs font-bold uppercase tracking-widest inline-block mb-3">
            Whistle Order Placed!
          </span>

          <h4 className="font-headline text-2xl text-csk-blue uppercase mb-2">
            Pack Arranged For {shippingName}!
          </h4>
          <p className="text-xs text-csk-gray-text leading-relaxed max-w-sm mx-auto mb-6">
            Your official Chennai Super Kings goodies are being prepared for dispatch to: <span className="font-semibold text-csk-charcoal block mt-0.5">{shippingAddress}</span>
          </p>

          <div className="bg-csk-bg p-4 rounded border-2 border-dashed border-csk-lightblue text-sm max-w-sm mx-auto space-y-1.5 font-sans mb-6 text-left">
            <span className="font-bold text-csk-blue block uppercase text-xs mb-1 border-b">Tracking Summary</span>
            <div className="flex justify-between">
              <span>Receipt Ref Code</span>
              <span className="font-bold text-csk-blue font-mono">{deliveryReceipt}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Status</span>
              <span className="font-bold text-green-800 flex items-center gap-1">
                <span className="w-2 h-2 bg-green-600 rounded-full animate-ping" /> Dispatch queue
              </span>
            </div>
            <div className="flex justify-between">
              <span>Billing Paid</span>
              <span className="font-semibold text-csk-charcoal">₹{finalBillTotal.toLocaleString()} via Sandbox Pay</span>
            </div>
          </div>

          <button
            id="btn-return-store-browse"
            onClick={handleResetStore}
            className="bg-csk-blue hover:bg-csk-darkblue text-white font-headline text-lg uppercase px-8 py-3 border-2 border-white block-shadow-yellow block-shadow-hover transition-all"
          >
            Browse Fan Store
          </button>
        </motion.div>
      )}

      {/* Slide-out Cart Drawer Sheet Overlay */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex justify-end">
            {/* Dark background click back close */}
            <div className="absolute inset-0 z-0" onClick={() => setIsCartOpen(false)} />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="bg-white max-w-md w-full h-full border-l-4 border-csk-blue relative z-10 flex flex-col justify-between"
            >
              {/* Header inside drawer */}
              <div className="bg-csk-blue text-white p-4 flex justify-between items-center border-b-2 border-csk-blue">
                <h4 className="font-headline text-xl text-csk-yellow uppercase flex items-center gap-1.5">
                  <ShoppingCart className="w-5 h-5 text-csk-yellow" />
                  Your Fan Basket
                </h4>
                <button
                  id="btn-close-store-cart"
                  onClick={() => setIsCartOpen(false)}
                  className="bg-csk-yellow hover:bg-csk-darkyellow text-csk-blue px-2 py-1 border border-csk-blue rounded-sm"
                >
                  <X className="w-4 h-4 font-bold" />
                </button>
              </div>

              {/* Items List scrollable */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-20 bg-csk-bg border-2 border-dashed border-csk-lightblue/60 p-6 rounded">
                    <ShoppingBag className="w-12 h-12 text-csk-blue/30 mx-auto mb-2 animate-bounce" />
                    <h5 className="font-headline text-lg text-csk-blue uppercase">Basket Is Empty</h5>
                    <p className="text-xs text-csk-gray-text leading-normal">
                      Browse our high-fidelity merchandise catalog and grab your matchday colors!
                    </p>
                  </div>
                ) : (
                  cart.map((cartItem) => (
                    <div
                      key={cartItem.id}
                      className="bg-white border-2 border-csk-lightblue p-3 rounded-sm flex gap-3 relative hover:border-csk-blue transition-colors"
                    >
                      {/* Product Thumbnail image */}
                      <div className="w-16 h-16 rounded overflow-hidden shrink-0 border border-csk-darkbg bg-neutral-900">
                        <img
                          className="w-full h-full object-cover"
                          src={cartItem.item.image}
                          alt={cartItem.item.name}
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Info details */}
                      <div className="flex-1 flex flex-col justify-between text-sm">
                        <div>
                          <span className="text-[9px] font-bold text-csk-blue block uppercase leading-none">
                            {cartItem.item.category} • Size {cartItem.size}
                          </span>
                          <h5 className="font-headline text-sm text-csk-blue leading-tight truncate uppercase leading-tight mt-1">
                            {cartItem.item.name}
                          </h5>
                          <span className="font-bold text-csk-charcoal block">
                            ₹{(cartItem.item.price * cartItem.quantity).toLocaleString()}
                          </span>
                        </div>

                        {/* Quantity trigger increments */}
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            id={`btn-cart-qty-dec-${cartItem.id}`}
                            onClick={() => handleUpdateQuantity(cartItem.id, -1)}
                            className="w-5 h-5 border border-csk-blue rounded flex items-center justify-center font-bold text-csk-blue text-xs hover:bg-csk-bg"
                          >
                            -
                          </button>
                          <span className="font-bold text-xs">{cartItem.quantity}</span>
                          <button
                            id={`btn-cart-qty-inc-${cartItem.id}`}
                            onClick={() => handleUpdateQuantity(cartItem.id, 1)}
                            className="w-5 h-5 border border-csk-blue rounded flex items-center justify-center font-bold text-csk-blue text-xs hover:bg-csk-bg"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Remove item bin click */}
                      <button
                        id={`btn-cart-trash-${cartItem.id}`}
                        onClick={() => handleRemoveFromCart(cartItem.id)}
                        className="text-red-500 hover:text-red-700 p-1.5 hover:bg-red-50 rounded shrink-0 self-center"
                        title="Remove item"
                      >
                        <Trash2 className="w-4.5 h-4.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Bill checkout summary block footer */}
              {cart.length > 0 && (
                <div className="border-t-2 border-csk-blue bg-csk-bg p-4 sticky bottom-0">
                  {/* Promo coupon code apply form */}
                  <form onSubmit={handleApplyPromo} className="flex gap-2 mb-3">
                    <input
                      type="text"
                      placeholder="e.g. WHISTLE10"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 bg-white border border-csk-blue px-3 py-1 text-xs uppercase focus:outline-none rounded"
                    />
                    <button
                      id="btn-apply-drawer-promo"
                      type="submit"
                      className="bg-csk-blue text-white px-3 font-headline text-xs uppercase hover:bg-csk-darkblue"
                    >
                      REDEEM
                    </button>
                  </form>

                  {/* Calculations breakdown */}
                  <div className="space-y-1 text-xs border-b border-dashed border-csk-lightblue/60 pb-3 mb-3 font-sans">
                    <div className="flex justify-between">
                      <span>Subtotal items</span>
                      <span>₹{itemsSubtotal.toLocaleString()}</span>
                    </div>
                    {appliedDiscount > 0 && (
                      <div className="flex justify-between text-green-700 font-bold">
                        <span>Whistle Coupon (10%)</span>
                        <span>-₹{appliedDiscount.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Shipping Fees</span>
                      <span className="text-green-700 font-bold">FREE Delivery</span>
                    </div>

                    <div className="flex justify-between text-sm font-headline text-csk-blue uppercase pt-1 inline-block">
                      <span>Total Amount</span>
                      <span>₹{finalBillTotal.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Fan details for custom shipping */}
                  <form onSubmit={handleCompletePurchase} className="space-y-2 mt-2">
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Shipping Fan Name"
                        value={shippingName}
                        onChange={(e) => setShippingName(e.target.value)}
                        className="w-full bg-white border border-csk-blue px-3 py-1.5 text-xs focus:outline-none rounded"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Detailed Postal Address for Delivery"
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        className="w-full bg-white border border-csk-blue px-3 py-1.5 text-xs focus:outline-none rounded"
                      />
                    </div>

                    {/* Proceed checkout */}
                    <button
                      id="btn-confirm-order"
                      type="submit"
                      className="w-full bg-csk-yellow hover:bg-csk-darkyellow text-csk-blue font-headline text-lg uppercase py-3 border-2 border-csk-blue block-shadow block-shadow-hover transition-all text-center flex items-center justify-center gap-1"
                    >
                      <CreditCard className="w-4 h-4" /> Place Sandbox Order ✓
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Item Detail Dialog Popups (Bento detailed) */}
      <AnimatePresence>
        {activeItemDetails && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border-4 border-csk-blue p-6 max-w-md w-full rounded-sm block-shadow-yellow relative"
            >
              <button
                id="btn-close-item-detail"
                onClick={() => setActiveItemDetails(null)}
                className="absolute top-3 right-3 bg-csk-yellow hover:bg-csk-darkyellow text-csk-blue border-2 border-csk-blue p-1 rounded-sm block-shadow-hover"
              >
                <X className="w-5 h-5 font-bold" />
              </button>

              <div className="mt-2 text-center">
                <div className="h-44 overflow-hidden rounded border border-csk-lightblue bg-neutral-900 flex justify-center items-center mb-4">
                  <img
                    className="w-full h-full object-cover"
                    src={activeItemDetails.image}
                    alt={activeItemDetails.name}
                    referrerPolicy="no-referrer"
                  />
                </div>

                <span className="text-[10px] font-bold text-csk-blue block uppercase">
                  {activeItemDetails.category}
                </span>

                <h4 className="font-headline text-2xl text-csk-blue uppercase mb-1">
                  {activeItemDetails.name}
                </h4>

                <div className="flex justify-center items-center gap-1.5 mb-2">
                  <span className="font-headline text-xl text-csk-blue">
                    ₹{activeItemDetails.price.toLocaleString()}
                  </span>
                  <span className="text-xs text-csk-gray-text font-bold flex items-center gap-0.5 bg-csk-yellow/35 text-csk-blue px-2 py-0.5 rounded border border-csk-yellow">
                    <Star className="w-3.5 h-3.5 fill-current text-current" /> {activeItemDetails.rating} Rating
                  </span>
                </div>

                <p className="text-xs text-csk-gray-text font-sans leading-normal px-4 mb-4">
                  {activeItemDetails.description}
                </p>

                {/* Sizing dropdown selectors details */}
                {activeItemDetails.sizes.length > 1 && (
                  <div className="mb-4">
                    <span className="text-[11px] font-bold text-csk-blue uppercase block mb-1">Select Apparel Size</span>
                    <div className="flex gap-1.5 justify-center">
                      {activeItemDetails.sizes.map(size => {
                        const currentSelectSize = selectedSize[activeItemDetails.id] || activeItemDetails.sizes[0];
                        return (
                          <button
                            key={size}
                            onClick={() => setSelectedSize(prev => ({ ...prev, [activeItemDetails.id]: size }))}
                            className={`w-8 h-8 rounded border-2 font-bold flex items-center justify-center text-xs transition-all ${
                              currentSelectSize === size
                                ? 'bg-csk-blue text-white border-csk-blue'
                                : 'bg-csk-bg text-csk-gray-text border-csk-lightblue hover:border-csk-blue'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <button
                  id="btn-active-item-add"
                  onClick={() => {
                    handleAddToCart(activeItemDetails);
                    setActiveItemDetails(null);
                  }}
                  className="w-full bg-csk-yellow hover:bg-csk-darkyellow text-csk-blue font-headline text-lg uppercase py-3 border-2 border-csk-blue block-shadow block-shadow-hover transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Add To Basket Bag</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
