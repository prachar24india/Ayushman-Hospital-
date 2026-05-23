import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CreditCard, 
  Smartphone, 
  Building2, 
  ShieldCheck, 
  Lock, 
  AlertCircle, 
  CheckCircle2, 
  Loader2,
  ChevronRight,
  QrCode,
  ArrowRight
} from 'lucide-react';

interface PaymentGatewayModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  itemName: string;
  patientDetails: {
    name: string;
    phone: string;
    email?: string;
  };
  onPaymentSuccess: (transactionId: string, paymentMethod: string, amountPaid: number) => void;
}

type PaymentMethod = 'card' | 'upi' | 'netbanking';

export default function PaymentGatewayModal({
  isOpen,
  onClose,
  amount,
  itemName,
  patientDetails,
  onPaymentSuccess,
}: PaymentGatewayModalProps) {
  const [activeMethod, setActiveMethod] = useState<PaymentMethod>('card');
  const [paymentStep, setPaymentStep] = useState<'selection' | 'processing' | 'otp' | 'success'>('selection');
  
  // Credit Card State
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardErrors, setCardErrors] = useState<{ [key: string]: string }>({});

  // UPI State
  const [upiId, setUpiId] = useState('');
  const [upiError, setUpiError] = useState('');
  const [upiMethod, setUpiMethod] = useState<'id' | 'qr'>('qr');
  const [qrProgress, setQrProgress] = useState(100);
  const qrIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Net Banking State
  const [selectedBank, setSelectedBank] = useState('');
  const [bankError, setBankError] = useState('');

  // General States
  const [otpValue, setOtpValue] = useState('');
  const [otpError, setOtpError] = useState('');
  const [simulatedTxId, setSimulatedTxId] = useState('');
  const [processingMessage, setProcessingMessage] = useState('Initiating secure link...');

  // Auto-format card number with spaces
  const handleCardNumberChange = (value: string) => {
    const digits = value.replace(/\D/g, '').substring(0, 16);
    const formatted = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formatted);
    // Remove error
    if (cardErrors.cardNumber) {
      setCardErrors(prev => ({ ...prev, cardNumber: '' }));
    }
  };

  // Card brand detector
  const getCardBrand = () => {
    const raw = cardNumber.replace(/\D/g, '');
    if (raw.startsWith('4')) return 'Visa';
    if (/^5[1-5]/.test(raw)) return 'Mastercard';
    if (/^(60|65|81|82)/.test(raw)) return 'RuPay';
    if (raw.startsWith('34') || raw.startsWith('37')) return 'Amex';
    return 'Card';
  };

  // Auto-format expiry MM/YY
  const handleExpiryChange = (value: string) => {
    let raw = value.replace(/\D/g, '').substring(0, 4);
    if (raw.length >= 2) {
      raw = raw.substring(0, 2) + '/' + raw.substring(2);
    }
    setExpiry(raw);
    if (cardErrors.expiry) {
      setCardErrors(prev => ({ ...prev, expiry: '' }));
    }
  };

  // Auto-set CVV to numbers only
  const handleCvvChange = (value: string) => {
    const digits = value.replace(/\D/g, '').substring(0, 4);
    setCvv(digits);
    if (cardErrors.cvv) {
      setCardErrors(prev => ({ ...prev, cvv: '' }));
    }
  };

  // Validate Card fields
  const validateCard = () => {
    const errors: { [key: string]: string } = {};
    const rawCard = cardNumber.replace(/\D/g, '');
    
    if (rawCard.length < 15) {
      errors.cardNumber = 'Provide a valid card details (15-16 digits).';
    }
    if (!cardName.trim()) {
      errors.cardName = 'Cardholder name is required.';
    }
    if (expiry.length < 5) {
      errors.expiry = 'Use MM/YY syntax.';
    } else {
      const [mm, yy] = expiry.split('/');
      const month = Number(mm);
      if (month < 1 || month > 12) {
        errors.expiry = 'Invalid Month.';
      }
    }
    if (cvv.length < 3) {
      errors.cvv = 'Invalid CVV code.';
    }

    setCardErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Validate UPI ID
  const validateUpi = () => {
    if (!upiId.trim() || !upiId.includes('@')) {
      setUpiError('Enter a valid UPI ID (e.g. name@okaxis)');
      return false;
    }
    setUpiError('');
    return true;
  };

  // Countdown timer for QR
  useEffect(() => {
    if (isOpen && activeMethod === 'upi' && upiMethod === 'qr' && paymentStep === 'selection') {
      setQrProgress(100);
      qrIntervalRef.current = setInterval(() => {
        setQrProgress((prev) => {
          if (prev <= 1) {
            return 100; // auto refresh QR
          }
          return prev - 0.5;
        });
      }, 500);
    } else {
      if (qrIntervalRef.current) {
        clearInterval(qrIntervalRef.current);
      }
    }
    return () => {
      if (qrIntervalRef.current) {
        clearInterval(qrIntervalRef.current);
      }
    };
  }, [isOpen, activeMethod, upiMethod, paymentStep]);

  // Handle pay initiation
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (activeMethod === 'card') {
      if (!validateCard()) return;
      startSecureProcessing('Authenticating card details with your bank...', 'otp');
    } else if (activeMethod === 'upi') {
      if (upiMethod === 'id') {
        if (!validateUpi()) return;
        startSecureProcessing('Sending payment request pull request to your UPI App...', 'success');
      } else {
        // QR flow
        startSecureProcessing('Verifying QR Code transaction confirmation status...', 'success');
      }
    } else if (activeMethod === 'netbanking') {
      if (!selectedBank) {
        setBankError('Please choose your prefer bank from list.');
        return;
      }
      setBankError('');
      startSecureProcessing('Directing to your bank secure login portal...', 'otp');
    }
  };

  const startSecureProcessing = (msg: string, nextStep: 'otp' | 'success') => {
    setPaymentStep('processing');
    setProcessingMessage('Handshaking with payment gateway...');
    
    // Simulate gateway steps
    setTimeout(() => {
      setProcessingMessage(msg);
      
      setTimeout(() => {
        const generatedId = 'TXN' + Math.floor(1000000000 + Math.random() * 9000000000);
        setSimulatedTxId(generatedId);
        
        if (nextStep === 'otp') {
          setPaymentStep('otp');
          setOtpValue('');
          setOtpError('');
        } else {
          setPaymentStep('success');
          // Automatically fire success after showing ticks
          setTimeout(() => {
            const methodLabel = activeMethod === 'upi' ? `UPI (${upiMethod === 'qr' ? 'QR Code Scan' : upiId})` : 'UPI';
            onPaymentSuccess(generatedId, methodLabel, amount);
          }, 2000);
        }
      }, 1500);
    }, 1000);
  };

  // Submit Simulated Bank OTP
  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpValue.length < 4) {
      setOtpError('Please input 4-6 digit authentication token.');
      return;
    }
    setOtpError('');
    setPaymentStep('processing');
    setProcessingMessage('Verifying One-time security cipher...');

    setTimeout(() => {
      setPaymentStep('success');
      setTimeout(() => {
        const methodLabel = activeMethod === 'card' 
          ? `Card ending in *${cardNumber.substring(cardNumber.length - 4)}` 
          : `Netbanking (${selectedBank})`;
        onPaymentSuccess(simulatedTxId, methodLabel, amount);
      }, 2000);
    }, 1500);
  };

  const popularBanks = [
    { id: 'SBI', name: 'State Bank of India', code: 'sbi' },
    { id: 'HDFC', name: 'HDFC Bank', code: 'hdfc' },
    { id: 'ICICI', name: 'ICICI Bank', code: 'icici' },
    { id: 'AXIS', name: 'Axis Bank', code: 'axis' },
    { id: 'PNB', name: 'Punjab National Bank', code: 'pnb' },
    { id: 'BOB', name: 'Bank of Baroda', code: 'bob' }
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-slate-950/80 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: 'spring', duration: 0.4 }}
          className="bg-white rounded-[32px] w-full max-w-2xl border border-slate-100 shadow-2xl flex flex-col md:flex-row overflow-hidden max-h-[90vh] md:max-h-none"
        >
          {/* LEFT SIDE BAR (Summary Banner) */}
          <div className="bg-slate-900 p-6 md:p-8 text-white flex flex-col justify-between md:w-5/12 shrink-0 relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.1),transparent)] pointer-events-none" />
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-[10px] tracking-wider uppercase">
                <Lock className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Encrypted secure channel</span>
              </div>

              <div>
                <span className="text-slate-400 text-[10.5px] uppercase font-black tracking-widest block">Checkout Payment</span>
                <h4 className="font-display font-extrabold text-white text-lg tracking-tight mt-1 leading-snug">
                  {itemName}
                </h4>
              </div>

              <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/30 space-y-2 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Patient</span>
                  <span className="font-bold text-slate-200">{patientDetails.name}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Mobile</span>
                  <span className="font-bold text-slate-200font-mono">{patientDetails.phone}</span>
                </div>
                {patientDetails.email && (
                  <div className="flex justify-between text-slate-400">
                    <span>Email</span>
                    <span className="font-bold text-slate-200 truncate max-w-[120px]">{patientDetails.email}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800/80 mt-6 md:mt-0 relative z-10 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Total Charge Due</span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display font-black text-white text-3xl sm:text-4xl">₹{amount.toLocaleString('en-IN')}</span>
                <span className="text-slate-400 text-xs font-medium">INR</span>
              </div>
              <p className="text-[10px] text-slate-400">Includes all processing fees & GST assessments.</p>
            </div>
          </div>

          {/* RIGHT SIDE (Interactive Gate Layout) */}
          <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto w-full md:w-7/12">
            
            {/* Header Area */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">Gateway active</span>
              </div>
              <button 
                onClick={onClose}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm bg-slate-50 hover:bg-slate-100 w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* SELECTION AND METHOD EDIT FORM */}
            <div className="flex-1 min-h-0">
              {paymentStep === 'selection' && (
                <div className="space-y-5">
                  {/* Select Payment Method Tabs */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'card', name: 'Card', icon: <CreditCard className="w-4 h-4" /> },
                      { id: 'upi', name: 'UPI', icon: <Smartphone className="w-4 h-4" /> },
                      { id: 'netbanking', name: 'Netbank', icon: <Building2 className="w-4 h-4" /> },
                    ].map((tab) => {
                      const isSel = activeMethod === tab.id;
                      return (
                        <button
                          id={`pay-tab-${tab.id}`}
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveMethod(tab.id as PaymentMethod)}
                          className={`py-2 px-1 rounded-2xl border flex flex-col items-center gap-1 transition-all text-xs font-bold font-display cursor-pointer ${
                            isSel
                              ? 'bg-primary border-primary text-white shadow shadow-blue-900/10'
                              : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                          }`}
                        >
                          {tab.icon}
                          <span>{tab.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Dynamic Form Area */}
                  <form onSubmit={handlePaymentSubmit} className="space-y-4">
                    {/* CARD METHOD */}
                    {activeMethod === 'card' && (
                      <div className="space-y-3">
                        <span className="text-[9.5px] font-bold uppercase text-slate-400 tracking-wider">Credit or Debit Card Billing</span>
                        
                        <div>
                          <label className="block text-slate-500 text-[10px] font-bold mb-1 uppercase">Cardholder Name</label>
                          <input
                            type="text"
                            placeholder="NAME ON CARD"
                            value={cardName}
                            onChange={(e) => {
                              setCardName(e.target.value.toUpperCase());
                              if (cardErrors.cardName) setCardErrors(prev => ({ ...prev, cardName: '' }));
                            }}
                            className={`w-full bg-slate-50 border rounded-xl px-3.5 py-2.5 text-xs focus:ring-2 focus:outline-none uppercase ${
                              cardErrors.cardName ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-primary/20'
                            }`}
                          />
                          {cardErrors.cardName && <span className="text-red-500 text-[9px] block mt-1">{cardErrors.cardName}</span>}
                        </div>

                        <div>
                          <label className="block text-slate-500 text-[10px] font-bold mb-1 uppercase">Card Number</label>
                          <div className="relative">
                            <input
                              type="text"
                              maxLength={19}
                              placeholder="0000 0000 0000 0000"
                              value={cardNumber}
                              onChange={(e) => handleCardNumberChange(e.target.value)}
                              className={`w-full bg-slate-50 border rounded-xl pl-3.5 pr-12 py-2.5 text-xs font-mono focus:ring-2 focus:outline-none ${
                                cardErrors.cardNumber ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-primary/20'
                              }`}
                            />
                            <span className="absolute right-3 top-3 text-[10px] font-black text-slate-400 tracking-wider font-mono">
                              {getCardBrand()}
                            </span>
                          </div>
                          {cardErrors.cardNumber && <span className="text-red-500 text-[9px] block mt-1">{cardErrors.cardNumber}</span>}
                        </div>

                        <div className="grid grid-cols-2 gap-3.5">
                          <div>
                            <label className="block text-slate-500 text-[10px] font-bold mb-1 uppercase">Expiry Date</label>
                            <input
                              type="text"
                              maxLength={5}
                              placeholder="MM/YY"
                              value={expiry}
                              onChange={(e) => handleExpiryChange(e.target.value)}
                              className={`w-full text-center bg-slate-50 border rounded-xl py-2.5 text-xs font-mono focus:ring-2 focus:outline-none ${
                                cardErrors.expiry ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-primary/20'
                              }`}
                            />
                            {cardErrors.expiry && <span className="text-red-500 text-[9px] block mt-1">{cardErrors.expiry}</span>}
                          </div>
                          <div>
                            <label className="block text-slate-500 text-[10px] font-bold mb-1 uppercase">Security CVV</label>
                            <input
                              type="password"
                              maxLength={4}
                              placeholder="•••"
                              value={cvv}
                              onChange={(e) => handleCvvChange(e.target.value)}
                              className={`w-full text-center bg-slate-50 border rounded-xl py-2.5 text-xs font-mono focus:ring-2 focus:outline-none ${
                                cardErrors.cvv ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-primary/20'
                              }`}
                            />
                            {cardErrors.cvv && <span className="text-red-500 text-[9px] block mt-1">{cardErrors.cvv}</span>}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* UPI METHOD */}
                    {activeMethod === 'upi' && (
                      <div className="space-y-4">
                        <div className="flex gap-2 p-1 bg-slate-100 rounded-xl">
                          <button
                            type="button"
                            onClick={() => setUpiMethod('qr')}
                            className={`flex-1 py-1.5 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer text-center ${
                              upiMethod === 'qr' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:bg-white/45'
                            }`}
                          >
                            Scan Instant QR Code
                          </button>
                          <button
                            type="button"
                            onClick={() => setUpiMethod('id')}
                            className={`flex-1 py-1.5 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer text-center ${
                              upiMethod === 'id' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:bg-white/45'
                            }`}
                          >
                            Pay via UPI ID
                          </button>
                        </div>

                        {upiMethod === 'qr' ? (
                          <div className="flex flex-col items-center justify-center space-y-2 border border-slate-100 bg-slate-50 p-4 rounded-2xl">
                            <div className="relative p-2.5 bg-white rounded-2xl border border-slate-200 shadow shadow-slate-100">
                              <QrCode className="w-32 h-32 text-slate-900" />
                              <div className="absolute inset-0 flex items-center justify-center p-2">
                                <div className="p-1 px-1.5 bg-white border border-slate-200 shadow-md font-bold text-[8.5px] rounded text-teal-600 font-sans tracking-wide">
                                  BHIM UPI
                                </div>
                              </div>
                            </div>
                            
                            <div className="text-center w-full max-w-[240px]">
                              <p className="text-[10px] text-slate-400">Scan with GPay, PhonePe, Paytm, or BHIM.</p>
                              
                              {/* Expire / Poll bar */}
                              <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden mt-3">
                                <div className="bg-teal-500 h-full transition-all" style={{ width: `${qrProgress}%` }} />
                              </div>
                              <span className="text-[9.5px] text-slate-400 mt-1 font-bold font-mono">Auto-refreshes in 4 mins</span>
                            </div>

                            <button
                              id="btn-fake-scan-qr"
                              type="button"
                              onClick={() => {
                                setPaymentStep('processing');
                                setProcessingMessage('Detecting mobile scan authorization handshake...');
                                setTimeout(() => {
                                  const generatedId = 'TXN' + Math.floor(1000000000 + Math.random() * 9000000000);
                                  setSimulatedTxId(generatedId);
                                  setPaymentStep('success');
                                  setTimeout(() => {
                                    onPaymentSuccess(generatedId, 'UPI (QR Code Scan)', amount);
                                  }, 1800);
                                }, 1500);
                              }}
                              className="mt-2 text-[10px] font-bold text-accent hover:text-accent/80 uppercase tracking-widest inline-flex items-center gap-1 cursor-pointer hover:underline"
                            >
                              <span>Demo QR Scan Autoconfirm</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <label className="block text-slate-500 text-[10px] font-bold mb-1 uppercase">Unified Payments Interface (UPI) ID</label>
                            <input
                              type="text"
                              placeholder="e.g. mobileNumber@okaxis or name@upi"
                              value={upiId}
                              onChange={(e) => {
                                setUpiId(e.target.value);
                                setUpiError('');
                              }}
                              className={`w-full bg-slate-50 border rounded-xl px-3.5 py-2.5 text-xs font-mono focus:ring-2 focus:outline-none ${
                                upiError ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-primary/20'
                              }`}
                            />
                            {upiError && <span className="text-red-500 text-[9px] block mt-1">{upiError}</span>}
                            <p className="text-[9px] text-slate-400 block mt-1">
                              Keep your UPI payment application open. A push demand request will trigger instantly on submit.
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* NET BANKING */}
                    {activeMethod === 'netbanking' && (
                      <div className="space-y-3">
                        <span className="text-[9.5px] font-bold uppercase text-slate-400 tracking-wider">Indian National Banks</span>
                        
                        <div className="grid grid-cols-2 gap-2">
                          {popularBanks.map((bk) => (
                            <button
                              id={`bank-sel-${bk.code}`}
                              key={bk.id}
                              type="button"
                              onClick={() => {
                                setSelectedBank(bk.name);
                                setBankError('');
                              }}
                              className={`py-2 px-3 border rounded-xl text-[10px] font-bold text-left transition-all cursor-pointer flex items-center justify-between ${
                                selectedBank === bk.name
                                  ? 'bg-blue-50 border-primary text-primary'
                                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                              }`}
                            >
                              <span>{bk.id}</span>
                              <span className="text-[8.5px] font-normal text-slate-400">SBI/HDFC</span>
                            </button>
                          ))}
                        </div>

                        <div className="pt-2">
                          <label className="block text-slate-500 text-[10px] font-bold mb-1 uppercase">Selected Bank Center</label>
                          <select
                            value={selectedBank}
                            onChange={(e) => {
                              setSelectedBank(e.target.value);
                              setBankError('');
                            }}
                            className={`w-full bg-slate-50 border rounded-xl px-3 py-2.5 text-xs focus:ring-2 focus:outline-none ${
                              bankError ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-primary/20'
                            }`}
                          >
                            <option value="">-- Or Select your Bank from list --</option>
                            <option value="State Bank of India">State Bank of India</option>
                            <option value="HDFC Bank">HDFC Bank</option>
                            <option value="ICICI Bank">ICICI Bank</option>
                            <option value="Axis Bank">Axis Bank</option>
                            <option value="Punjab National Bank">Punjab National Bank</option>
                            <option value="Bank of Baroda">Bank of Baroda</option>
                            <option value="Canara Bank">Canara Bank</option>
                            <option value="Union Bank of India">Union Bank of India</option>
                            <option value="Yes Bank">Yes Bank</option>
                            <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                          </select>
                          {bankError && <span className="text-red-500 text-[9px] block mt-1">{bankError}</span>}
                        </div>
                      </div>
                    )}

                    {/* Pay Button */}
                    {!(activeMethod === 'upi' && upiMethod === 'qr') && (
                      <button
                        id="btn-submit-secure-pay"
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/95 text-white py-3 border border-primary/20 rounded-xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer shadow flex items-center justify-center gap-1.5 mt-5"
                      >
                        <Lock className="w-3.5 h-3.5 shrink-0" />
                        <span>Pay securely ₹{amount.toLocaleString('en-IN')}</span>
                      </button>
                    )}
                  </form>
                </div>
              )}

              {/* PROCESSING GATEWAY ENGINE Screen */}
              {paymentStep === 'processing' && (
                <div className="flex flex-col items-center justify-center h-full py-10 text-center space-y-4">
                  <Loader2 className="w-10 h-10 text-teal-500 animate-spin" />
                  <div className="space-y-1">
                    <h5 className="font-display font-extrabold text-slate-800 text-sm tracking-tight uppercase">
                      PCI-DSS SECURE CHANNEL
                    </h5>
                    <p className="text-slate-400 text-xs max-w-sm mx-auto font-medium leading-relaxed">
                      {processingMessage}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-[9px] text-slate-400 bg-slate-50 border border-slate-100 p-2 px-3 rounded-full font-mono">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>256-bit Advanced SSL Encryption Link</span>
                  </div>
                </div>
              )}

              {/* OTP VALIDATION GATEWAY */}
              {paymentStep === 'otp' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h4 className="font-display font-extrabold text-slate-900 text-lg">Bank Security Authentication</h4>
                    <p className="text-slate-400 text-xs font-medium">
                      One time authorization verification token has been dispatched to {patientDetails.phone}.
                    </p>
                  </div>

                  <form onSubmit={handleOtpSubmit} className="space-y-4 pt-1">
                    <div>
                      <label className="block text-slate-500 text-[10px] font-bold mb-1 uppercase">Enter 6-Digit OTP</label>
                      <input
                        type="text"
                        maxLength={6}
                        placeholder="1 2 3 4 5 6"
                        value={otpValue}
                        onChange={(e) => {
                          setOtpValue(e.target.value.replace(/\D/g, ''));
                          setOtpError('');
                        }}
                        className="w-full text-center tracking-[12px] bg-slate-50 border border-slate-200 rounded-xl py-3 text-sm font-mono font-bold focus:ring-2 focus:ring-accent focus:outline-none"
                      />
                      {otpError && <span className="text-red-500 text-[9px] block mt-1">{otpError}</span>}
                    </div>

                    <div className="flex gap-2 font-mono text-[9.5px]">
                      <span className="text-slate-400">Did not receive?</span>
                      <button 
                        type="button" 
                        onClick={() => {
                          alert('OTP Resent to patient numbers!');
                        }}
                        className="text-accent underline font-bold cursor-pointer hover:text-accent/80"
                      >
                        Resend OTP Token
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <button
                        type="button"
                        onClick={() => setPaymentStep('selection')}
                        className="bg-slate-50 text-slate-600 font-bold text-xs py-3 rounded-xl border border-slate-100 hover:bg-slate-100 transition-all cursor-pointer text-center"
                      >
                        Cancel payment
                      </button>
                      <button
                        id="btn-otp-confirm"
                        type="submit"
                        className="bg-teal-600 font-bold text-xs text-white py-3 rounded-xl transition-all block text-center cursor-pointer hover:bg-teal-700 shadow shadow-teal-500/10 uppercase tracking-wider"
                      >
                        Authorize & Pay
                      </button>
                    </div>

                    {/* Developer Mocking values convenience banner */}
                    <div className="bg-cyan-50 border border-cyan-100 text-cyan-800 rounded-xl p-2 px-3 text-[9px] flex items-center justify-between text-left leading-normal font-mono">
                      <span>🔑 Hint: Input any 4-6 digits (e.g. 123456) to auto authenticate.</span>
                    </div>
                  </form>
                </div>
              )}

              {/* SUCCESS SECURE STATUS */}
              {paymentStep === 'success' && (
                <div className="flex flex-col items-center justify-center py-8 text-center space-y-3">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 border border-emerald-200 rounded-full flex items-center justify-center animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-display font-black text-slate-900 text-lg tracking-tight">
                      Transactional Settlement Verified
                    </h5>
                    <p className="text-slate-450 text-[11px] font-mono tracking-wide leading-normal">
                      ID: {simulatedTxId}
                    </p>
                    <p className="text-slate-500 text-xs">
                      Payment of ₹{amount.toLocaleString('en-IN')} is successfully settled. Generating client medical receipt files...
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Secure Footer Flags */}
            <div className="border-t border-slate-100 pt-4 mt-4 flex items-center justify-between text-[9px] text-slate-400 shrink-0">
              <span className="flex items-center gap-1 font-medium font-sans">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>PCI-DSS Secured System</span>
              </span>
              <span className="font-mono">SSL 256-Bit Cryptographics</span>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
