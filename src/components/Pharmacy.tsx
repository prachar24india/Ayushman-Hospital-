import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Pill, 
  Search, 
  Upload, 
  ShoppingCart, 
  ChevronRight, 
  Star, 
  ShieldCheck, 
  Activity, 
  X,
  CheckCircle2,
  Truck,
  Store
} from 'lucide-react';

const POPULAR_MEDICATIONS = [
  { id: 'm1', name: 'Paracetamol 500mg', category: 'Fever & Pain', price: 45, rating: 4.8, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80' },
  { id: 'm2', name: 'Cetirizine 10mg', category: 'Allergy', price: 30, rating: 4.5, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80' },
  { id: 'm3', name: 'Azithromycin 500mg', category: 'Antibiotic', price: 120, rating: 4.9, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80' },
  { id: 'm4', name: 'Pantoprazole 40mg', category: 'Acidity', price: 65, rating: 4.7, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80' },
];

const HEALTH_SUPPLEMENTS = [
  { id: 's1', name: 'Multivitamin Complex', category: 'Vitamins', price: 350, rating: 4.9, image: 'https://images.unsplash.com/photo-1550572017-edb799347c6e?w=400&q=80' },
  { id: 's2', name: 'Whey Protein 1kg', category: 'Sports Nutrition', price: 1800, rating: 4.6, image: 'https://images.unsplash.com/photo-1550572017-edb799347c6e?w=400&q=80' },
  { id: 's3', name: 'Vitamin C + Zinc', category: 'Immunity', price: 220, rating: 4.8, image: 'https://images.unsplash.com/photo-1550572017-edb799347c6e?w=400&q=80' },
  { id: 's4', name: 'Omega 3 Fish Oil', category: 'Heart Health', price: 450, rating: 4.7, image: 'https://images.unsplash.com/photo-1550572017-edb799347c6e?w=400&q=80' },
];

export default function Pharmacy() {
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<{id: string, name: string, price: number, quantity: number}[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [prescriptionFile, setPrescriptionFile] = useState<File | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [orderMethod, setOrderMethod] = useState<'delivery' | 'pickup'>('delivery');

  const addToCart = (product: { id: string, name: string, price: number }) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPrescriptionFile(e.target.files[0]);
      setTimeout(() => setUploadSuccess(true), 1000); // Simulate upload
    }
  };

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-20">
      {/* Pharmacy Hero Section */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1628771065518-0d82f1938462?q=80&w=2000')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold mb-6 backdrop-blur-md"
          >
            <Pill className="w-4 h-4 text-accent" />
            <span>24/7 Digital Pharmacy</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white mb-6 font-display"
          >
            Your Health, <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-teal-300">Delivered.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-blue-100 max-w-2xl mb-8"
          >
            Order authentic medicines, health supplements, and healthcare devices from our certified pharmacy. Fast delivery and secure packaging guaranteed.
          </motion.p>

          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full max-w-2xl relative"
          >
            <div className="flex bg-white rounded-2xl p-2 pl-6 shadow-2xl items-center focus-within:ring-4 ring-accent/30 transition-all">
              <Search className="w-6 h-6 text-slate-400 group-focus-within:text-accent" />
              <input 
                type="text"
                placeholder="Search for medicines, health products..."
                className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-slate-700 placeholder:text-slate-400 font-medium"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="bg-secondary hover:bg-secondary/90 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md">
                Search
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col lg:flex-row gap-8">
        {/* Main Content */}
        <div className="flex-1 space-y-12">
          
          {/* Prescription Upload Section */}
          <section>
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
              
              <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-sm font-bold mb-4">
                    <Upload className="w-4 h-4" />
                    Upload Prescription
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 mb-4 font-display">Got a valid prescription?</h2>
                  <p className="text-slate-600 mb-6 font-medium">Upload your prescription and we will have your medicines ready for pickup or delivered to your doorstep.</p>
                  
                  <div className="flex flex-wrap gap-4 text-sm font-semibold text-slate-700 mb-6">
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Authenticity Guaranteed</span>
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Fast Processing</span>
                  </div>
                </div>

                <div className="w-full md:w-auto">
                  {!uploadSuccess ? (
                    <label className="flex flex-col items-center justify-center w-full md:w-72 h-48 border-2 border-dashed border-slate-300 hover:border-accent hover:bg-accent/5 rounded-2xl cursor-pointer transition-all group">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-10 h-10 text-slate-400 group-hover:text-accent mb-3 transition-colors" />
                        <p className="mb-2 text-sm text-slate-600 font-semibold"><span className="text-accent underline">Click to upload</span> or drag</p>
                        <p className="text-xs text-slate-500">JPG, PNG or PDF (MAX. 5MB)</p>
                      </div>
                      <input id="dropzone-file" type="file" className="hidden" accept=".jpg,.jpeg,.png,.pdf" onChange={handleFileUpload} />
                    </label>
                  ) : (
                    <div className="flex flex-col items-center justify-center w-full md:w-72 h-48 border-2 border-emerald-500 bg-emerald-50 rounded-2xl relative">
                      <CheckCircle2 className="w-12 h-12 text-emerald-500 mb-2" />
                      <p className="text-emerald-700 font-bold">Prescription Uploaded</p>
                      <p className="text-sm text-emerald-600 truncate px-4 max-w-full">{prescriptionFile?.name}</p>
                      <button 
                        onClick={() => { setUploadSuccess(false); setPrescriptionFile(null); }}
                        className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 p-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Popular Medications Section */}
          <section>
            <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-2xl font-black text-slate-900 font-display">Popular Medications</h2>
                <p className="text-slate-600 font-medium">Frequently ordered pharmacy items</p>
              </div>
              <button className="text-accent font-bold hover:text-primary transition-colors flex items-center gap-1 text-sm">
                View All <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {POPULAR_MEDICATIONS.map(product => (
                <div key={product.id} className="bg-white rounded-2xl border border-slate-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] overflow-hidden group hover:shadow-xl transition-all">
                  <div className="h-40 bg-slate-100 relative overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-bold text-slate-700">
                      {product.category}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-slate-900 mb-1">{product.name}</h3>
                    <div className="flex items-center gap-1 text-amber-500 mb-3">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="text-sm font-bold text-slate-700">{product.rating}</span>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <span className="text-lg font-black text-primary">₹{product.price}</span>
                      <button 
                        onClick={() => addToCart(product)}
                        className="bg-slate-100 hover:bg-secondary hover:text-white text-slate-700 px-3 py-1.5 rounded-lg font-bold text-sm transition-colors flex items-center gap-1.5"
                      >
                        Add <ShoppingCart className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Health Supplements Section */}
          <section>
            <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-2xl font-black text-slate-900 font-display">Health Supplements</h2>
                <p className="text-slate-600 font-medium">Boost your immunity and wellness</p>
              </div>
              <button className="text-accent font-bold hover:text-primary transition-colors flex items-center gap-1 text-sm">
                View All <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {HEALTH_SUPPLEMENTS.map(product => (
                <div key={product.id} className="bg-white rounded-2xl border border-slate-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] overflow-hidden group hover:shadow-xl transition-all">
                  <div className="h-40 bg-slate-100 relative overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-bold text-slate-700">
                      {product.category}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-slate-900 mb-1">{product.name}</h3>
                    <div className="flex items-center gap-1 text-amber-500 mb-3">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="text-sm font-bold text-slate-700">{product.rating}</span>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <span className="text-lg font-black text-primary">₹{product.price}</span>
                      <button 
                        onClick={() => addToCart(product)}
                        className="bg-slate-100 hover:bg-secondary hover:text-white text-slate-700 px-3 py-1.5 rounded-lg font-bold text-sm transition-colors flex items-center gap-1.5"
                      >
                        Add <ShoppingCart className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>

      {/* Floating Cart Button */}
      {cart.length > 0 && !isCartOpen && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-24 right-6 lg:right-10 bg-primary hover:bg-primary/90 text-white p-4 rounded-full shadow-2xl z-40 transition-transform group"
        >
          <div className="relative">
            <ShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-primary">
              {cart.reduce((a, c) => a + c.quantity, 0)}
            </span>
          </div>
        </motion.button>
      )}

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 w-full md:w-[400px] h-full bg-white shadow-2xl z-50 flex flex-col"
            >
              <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-accent" />
                  Your Cart
                </h2>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4">
                    <ShoppingCart className="w-16 h-16 opacity-20" />
                    <p className="font-semibold text-lg">Your cart is empty.</p>
                    <button onClick={() => setIsCartOpen(false)} className="text-accent hover:underline font-bold">Continue Shopping</button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex justify-between items-center p-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                          <span className="text-slate-500 text-xs">Qty: {item.quantity} × ₹{item.price}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-black text-primary">₹{item.price * item.quantity}</span>
                          <button onClick={() => removeFromCart(item.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}

                    {/* Prescription status in cart */}
                    {prescriptionFile && (
                      <div className="mt-6 p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        <div>
                          <p className="text-sm font-bold text-emerald-800">Prescription Attached</p>
                          <p className="text-xs text-emerald-600 truncate max-w-[200px]">{prescriptionFile.name}</p>
                        </div>
                      </div>
                    )}

                    {/* Order Method Selection */}
                    <div className="mt-8 pt-6 border-t border-slate-100">
                      <h4 className="font-black text-slate-900 mb-4 text-sm uppercase tracking-wider">Select Method</h4>
                      <div className="grid grid-cols-2 gap-3">
                        <button 
                          onClick={() => setOrderMethod('delivery')}
                          className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${orderMethod === 'delivery' ? 'border-accent bg-accent/5' : 'border-slate-100 hover:border-slate-200'}`}
                        >
                          <Truck className={`w-5 h-5 ${orderMethod === 'delivery' ? 'text-accent' : 'text-slate-400'}`} />
                          <span className={`text-sm font-bold ${orderMethod === 'delivery' ? 'text-accent' : 'text-slate-500'}`}>Delivery</span>
                        </button>
                        <button 
                          onClick={() => setOrderMethod('pickup')}
                          className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${orderMethod === 'pickup' ? 'border-primary bg-primary/5' : 'border-slate-100 hover:border-slate-200'}`}
                        >
                          <Store className={`w-5 h-5 ${orderMethod === 'pickup' ? 'text-primary' : 'text-slate-400'}`} />
                          <span className={`text-sm font-bold ${orderMethod === 'pickup' ? 'text-primary' : 'text-slate-500'}`}>Pickup</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 bg-slate-50 border-t border-slate-200">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-medium text-slate-600">Subtotal</span>
                    <span className="font-black text-slate-900 text-lg">₹{cartTotal}</span>
                  </div>
                  <button className="w-full py-4 rounded-xl bg-secondary hover:bg-secondary/90 text-white font-black text-lg transition-colors shadow-lg hover:shadow-xl active:scale-[0.98]">
                    Place Order ({orderMethod === 'delivery' ? 'Delivery' : 'Pickup'})
                  </button>
                  <p className="text-center text-xs text-slate-500 mt-3 flex items-center justify-center gap-1">
                    <ShieldCheck className="w-4 h-4" /> Secure Checkout
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
