import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Calendar, Clock, CheckCircle, Package, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function BookingFlow() {
  const location = useLocation();
  const navigate = useNavigate();
  const preSelectedProduct = location.state?.selectedProduct || null;

  const { cart, removeFromCart, updateQuantity, setItemQuantity, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [bookingType, setBookingType] = useState('hourly'); // 'hourly' or 'daily'
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [duration, setDuration] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [clientInfo, setClientInfo] = useState({ name: '', email: '', phone: '', address: '', city: '', state: '', zip: '' });
  const [paymentInfo, setPaymentInfo] = useState({ cardNumber: '', expiry: '', cvv: '' });

  const calculateSubtotal = () => {
    return cart.reduce((total, item) => {
      const price = bookingType === 'hourly' ? item.product.priceHourly : item.product.priceDaily;
      return total + (price * item.quantity * parseInt(duration || 1));
    }, 0);
  };

  const deliveryFee = cart.length > 0 ? 50 : 0; // Demo flat fare for all addresses

  const calculateTotal = () => {
    return calculateSubtotal() + deliveryFee;
  };

  const handleNext = () => {
    if (step === 1 && cart.length === 0) {
      alert("Your cart is empty. Please add items to your cart first.");
      return;
    }
    if (step === 2 && (!date || !time)) {
      alert("Please select a date and start time.");
      return;
    }
    const isClientInfoValid = clientInfo.name && clientInfo.email && clientInfo.phone && clientInfo.address && clientInfo.city && clientInfo.state && clientInfo.zip;
    if (step === 3 && !isClientInfoValid) {
      alert("Please fill in all contact and address details.");
      return;
    }
    window.scrollTo(0, 0);
    setStep(step + 1);
  };

  const handleConfirm = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      clearCart();
      window.scrollTo(0, 0);
      setStep(5); // Success step
    }, 1500);
  };

  const handleSkipPayment = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      clearCart();
      window.scrollTo(0, 0);
      setStep(5); // Success step
    }, 1000);
  };

  return (
    <div className="animate-fade-in" style={{ paddingTop: '100px', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        
        {/* Progress Bar */}
        <div style={styles.progressContainer}>
          {[1, 2, 3, 4].map((num) => (
            <div key={num} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{
                ...styles.stepCircle,
                background: step >= num ? 'var(--primary)' : '#E2E8F0',
                color: step >= num ? 'white' : 'var(--text-muted)'
              }}>
                {num}
              </div>
              {num < 4 && (
                <div style={{
                  ...styles.stepLine,
                  background: step > num ? 'var(--primary)' : '#E2E8F0'
                }}></div>
              )}
            </div>
          ))}
        </div>

        <div style={styles.card} className="glass">
          {/* STEP 1: Review Cart */}
          {step === 1 && (
            <div className="animate-fade-in">
              <h2 style={styles.stepTitle}>Review Your Cart</h2>
              
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <Package size={48} color="var(--text-muted)" style={{ margin: '0 auto 24px' }} />
                  <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Your cart is empty.</p>
                  <button className="btn btn-primary" onClick={() => navigate('/shop')}>Browse Products</button>
                </div>
              ) : (
                <>
                  <div style={styles.cartList}>
                    {cart.map((item) => (
                      <div key={item.product.id} style={styles.cartItem}>
                        <img src={item.product.image} alt={item.product.name} style={styles.cartImage} />
                        <div style={{ flexGrow: 1 }}>
                          <h4 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{item.product.name}</h4>
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            ${item.product.priceHourly}/hr | ${item.product.priceDaily}/day
                          </p>
                        </div>
                        <div style={styles.quantityControls}>
                          <button onClick={() => updateQuantity(item.product.id, -1)} style={styles.qtyBtn}><Minus size={16} /></button>
                          <input 
                            type="number" 
                            value={item.quantity} 
                            onChange={(e) => setItemQuantity(item.product.id, e.target.value)}
                            style={styles.qtyInput}
                            min="1"
                          />
                          <button onClick={() => updateQuantity(item.product.id, 1)} style={styles.qtyBtn}><Plus size={16} /></button>
                        </div>
                        <button onClick={() => removeFromCart(item.product.id)} style={styles.removeBtn}>
                          <Trash2 size={20} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div style={styles.actions}>
                    <button className="btn btn-outline" onClick={() => navigate('/shop')}>Continue Shopping</button>
                    <button className="btn btn-primary" onClick={handleNext}>
                      Continue to Details
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* STEP 2: Booking Details */}
          {step === 2 && (
            <div className="animate-fade-in">
              <h2 style={styles.stepTitle}>Booking Details</h2>
              
              <div style={styles.toggleGroup}>
                <button 
                  style={{...styles.toggleBtn, ...(bookingType === 'hourly' ? styles.toggleActive : {})}}
                  onClick={() => setBookingType('hourly')}
                >
                  <Clock size={18} /> Hourly
                </button>
                <button 
                  style={{...styles.toggleBtn, ...(bookingType === 'daily' ? styles.toggleActive : {})}}
                  onClick={() => setBookingType('daily')}
                >
                  <Calendar size={18} /> Daywise
                </button>
              </div>

              <div style={styles.grid2}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Select Date:</label>
                  <input 
                    type="date" 
                    className="input" 
                    value={date} 
                    onChange={(e) => setDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Start Time:</label>
                  <input 
                    type="time" 
                    className="input" 
                    value={time} 
                    onChange={(e) => setTime(e.target.value)}
                  />
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>
                  Duration ({bookingType === 'hourly' ? 'Hours' : 'Days'}):
                </label>
                <input 
                  type="number" 
                  className="input" 
                  value={duration} 
                  onChange={(e) => setDuration(e.target.value)}
                  min="1"
                />
              </div>

              <div style={styles.actions}>
                <button className="btn btn-outline" onClick={() => { window.scrollTo(0, 0); setStep(1); }}>Back</button>
                <div style={{ textAlign: 'right' }}>
                  <button className="btn btn-primary" onClick={handleNext} disabled={!date || !time}>
                    Review Summary
                  </button>
                  {(!date || !time) && (
                    <p style={{ color: 'var(--secondary)', fontSize: '0.8rem', marginTop: '8px' }}>
                      Please select date and time to continue.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Checkout */}
          {step === 3 && (
            <div className="animate-fade-in">
              <h2 style={styles.stepTitle}>Checkout</h2>
              
              <div style={styles.summaryBox}>
                <div style={styles.summaryRow}>
                  <span style={{ color: 'var(--text-muted)' }}>Items</span>
                  <div style={{ textAlign: 'right' }}>
                    {cart.map(item => (
                      <div key={item.product.id} style={{ fontSize: '0.9rem' }}>
                        {item.product.name} x{item.quantity}
                      </div>
                    ))}
                  </div>
                </div>
                <div style={styles.summaryRow}>
                  <span style={{ color: 'var(--text-muted)' }}>Booking Type</span>
                  <span style={{ textTransform: 'capitalize' }}>{bookingType}</span>
                </div>
                <div style={styles.summaryRow}>
                  <span style={{ color: 'var(--text-muted)' }}>Date & Time</span>
                  <span>{date} at {time}</span>
                </div>
                <div style={styles.summaryRow}>
                  <span style={{ color: 'var(--text-muted)' }}>Duration</span>
                  <span>{duration} {bookingType === 'hourly' ? 'Hours' : 'Days'}</span>
                </div>
                
                <div style={styles.totalRow}>
                  <span>Subtotal Amount</span>
                  <span className="text-gradient">${calculateSubtotal()}</span>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'right', marginTop: '8px' }}>
                  * Delivery fare will be calculated in the next step
                </p>
              </div>

              <h3 style={{ fontSize: '1.5rem', marginTop: '40px', marginBottom: '24px' }}>Contact Details</h3>
              <div style={styles.grid2}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Full Name</label>
                  <input type="text" className="input" placeholder="John Doe" value={clientInfo.name} onChange={e => setClientInfo({...clientInfo, name: e.target.value})} />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Email Address</label>
                  <input type="email" className="input" placeholder="john@example.com" value={clientInfo.email} onChange={e => setClientInfo({...clientInfo, email: e.target.value})} />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Phone Number</label>
                  <input type="tel" className="input" placeholder="(555) 123-4567" value={clientInfo.phone} onChange={e => setClientInfo({...clientInfo, phone: e.target.value})} />
                </div>
              </div>

              <h3 style={{ fontSize: '1.5rem', marginTop: '40px', marginBottom: '24px' }}>Event Location / Address</h3>
              <div style={styles.grid2}>
                <div style={{...styles.formGroup, gridColumn: '1 / -1'}}>
                  <label style={styles.label}>Street Address</label>
                  <input type="text" className="input" placeholder="123 Party Lane" value={clientInfo.address} onChange={e => setClientInfo({...clientInfo, address: e.target.value})} />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>City</label>
                  <input type="text" className="input" placeholder="Fun City" value={clientInfo.city} onChange={e => setClientInfo({...clientInfo, city: e.target.value})} />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>State</label>
                  <input type="text" className="input" placeholder="CA" value={clientInfo.state} onChange={e => setClientInfo({...clientInfo, state: e.target.value})} />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>ZIP Code</label>
                  <input type="text" className="input" placeholder="90210" value={clientInfo.zip} onChange={e => setClientInfo({...clientInfo, zip: e.target.value})} />
                </div>
              </div>

              <div style={styles.actions}>
                <button className="btn btn-outline" onClick={() => { window.scrollTo(0, 0); setStep(2); }}>Edit Details</button>
                <div style={{ textAlign: 'right' }}>
                  <button 
                    className="btn btn-primary" 
                    onClick={handleNext} 
                    disabled={!(clientInfo.name && clientInfo.email && clientInfo.phone && clientInfo.address && clientInfo.city && clientInfo.state && clientInfo.zip)}
                  >
                    Proceed to Payment
                  </button>
                  {!(clientInfo.name && clientInfo.email && clientInfo.phone && clientInfo.address && clientInfo.city && clientInfo.state && clientInfo.zip) && (
                    <p style={{ color: 'var(--secondary)', fontSize: '0.8rem', marginTop: '8px' }}>
                      Please fill in all contact and address details.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Payment */}
          {step === 4 && (
            <div className="animate-fade-in">
              <h2 style={styles.stepTitle}>Payment Details</h2>
              
              <div style={styles.summaryBox} className="mb-4">
                 <div style={styles.summaryRow}>
                   <span style={{ color: 'var(--text-muted)' }}>Rental Subtotal</span>
                   <strong>${calculateSubtotal()}</strong>
                 </div>
                 <div style={styles.summaryRow}>
                   <span style={{ color: 'var(--text-muted)' }}>Delivery Fare ({clientInfo.zip || 'Demo'})</span>
                   <strong>${deliveryFee}</strong>
                 </div>
                 <div style={{ ...styles.totalRow, marginTop: '16px', paddingTop: '16px', borderTop: '1px solid rgba(0,0,0,0.1)' }}>
                   <span>Total Amount</span>
                   <span className="text-gradient">${calculateTotal()}</span>
                 </div>
              </div>

              <div style={styles.grid2}>
                <div style={{ ...styles.formGroup, gridColumn: '1 / -1' }}>
                  <label style={styles.label}>Card Number</label>
                  <input type="text" className="input" placeholder="0000 0000 0000 0000" value={paymentInfo.cardNumber} onChange={e => setPaymentInfo({...paymentInfo, cardNumber: e.target.value})} />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Expiry Date</label>
                  <input type="text" className="input" placeholder="MM/YY" value={paymentInfo.expiry} onChange={e => setPaymentInfo({...paymentInfo, expiry: e.target.value})} />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>CVV</label>
                  <input type="text" className="input" placeholder="123" value={paymentInfo.cvv} onChange={e => setPaymentInfo({...paymentInfo, cvv: e.target.value})} />
                </div>
              </div>

              <div style={styles.actions}>
                <button className="btn btn-outline" onClick={() => { window.scrollTo(0, 0); setStep(3); }} style={{ marginRight: 'auto' }}>Back</button>
                <button className="btn btn-outline" onClick={handleSkipPayment} disabled={isSubmitting} style={{ borderColor: 'var(--text-muted)', color: 'var(--text-muted)' }}>
                  Skip Payment (Demo)
                </button>
                <button className="btn btn-primary" onClick={handleConfirm} disabled={isSubmitting || !paymentInfo.cardNumber || !paymentInfo.expiry || !paymentInfo.cvv}>
                  {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: Success */}
          {step === 5 && (
            <div className="animate-fade-in text-center" style={{ padding: '32px 0' }}>
              <CheckCircle size={64} color="var(--primary)" style={{ margin: '0 auto 24px' }} />
              <h2 style={styles.stepTitle}>Booking Confirmed!</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
                Thank you for your demo reservation. In a real application, you would receive an email confirmation.
              </p>
              <button className="btn btn-primary" onClick={() => navigate('/shop')}>
                <Package size={18} /> Continue Shopping
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

const styles = {
  progressContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '40px',
  },
  stepCircle: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '1.2rem',
    fontFamily: 'Outfit',
  },
  stepLine: {
    height: '4px',
    width: '60px',
    margin: '0 8px',
    borderRadius: '2px',
  },
  card: {
    padding: '40px',
    borderRadius: 'var(--radius-lg)',
  },
  stepTitle: {
    fontSize: '2rem',
    marginBottom: '32px',
    textAlign: 'center',
  },
  formGroup: {
    marginBottom: '24px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '500',
    color: 'var(--text-main)',
  },
  productPreview: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '16px',
    background: 'rgba(0,0,0,0.02)',
    borderRadius: 'var(--radius-md)',
    marginTop: '24px',
  },
  previewImage: {
    width: '80px',
    height: '80px',
    objectFit: 'cover',
    borderRadius: 'var(--radius-sm)',
  },
  toggleGroup: {
    display: 'flex',
    gap: '16px',
    marginBottom: '32px',
  },
  toggleBtn: {
    flex: 1,
    padding: '16px',
    borderRadius: 'var(--radius-md)',
    border: '2px solid #E2E8F0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontWeight: '600',
    fontSize: '1.1rem',
    color: 'var(--text-muted)',
  },
  toggleActive: {
    borderColor: 'var(--primary)',
    color: 'var(--primary)',
    background: 'rgba(245, 158, 11, 0.05)',
  },
  actions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '16px',
    marginTop: '40px',
    paddingTop: '24px',
    borderTop: '1px solid rgba(0,0,0,0.1)',
  },
  summaryBox: {
    background: 'rgba(0,0,0,0.02)',
    padding: '32px',
    borderRadius: 'var(--radius-md)',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    paddingBottom: '16px',
    marginBottom: '16px',
    borderBottom: '1px solid rgba(0,0,0,0.05)',
    fontSize: '1.1rem',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '1.5rem',
    fontWeight: '700',
    marginTop: '24px',
  },
  grid2: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
  },
  cartList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginBottom: '32px',
  },
  cartItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '16px',
    background: 'rgba(0,0,0,0.02)',
    borderRadius: 'var(--radius-md)',
  },
  cartImage: {
    width: '60px',
    height: '60px',
    objectFit: 'cover',
    borderRadius: 'var(--radius-sm)',
  },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginRight: '16px',
  },
  qtyBtn: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    border: '1px solid #E2E8F0',
    background: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    color: 'var(--text-main)',
  },
  qtyInput: {
    width: '50px',
    textAlign: 'center',
    border: '1px solid #E2E8F0',
    borderRadius: '4px',
    padding: '4px',
    fontSize: '1rem',
    fontWeight: '600',
    background: 'white',
    appearance: 'textfield',
  },
  removeBtn: {
    background: 'none',
    border: 'none',
    color: '#EF4444',
    cursor: 'pointer',
    padding: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }
};
