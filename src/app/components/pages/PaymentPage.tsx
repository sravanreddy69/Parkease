import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { CreditCard, Smartphone, Wallet, CheckCircle, Lock } from 'lucide-react';
import { store } from '../../store/mockData';

export function PaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state;

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'wallet'>('upi');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!bookingData) {
    navigate('/search');
    return null;
  }

  const { parking, slot, date, startTime, endTime, duration, totalCost, vehicleType } = bookingData;
  const finalAmount = (totalCost * 1.23).toFixed(0);

  const handlePayment = () => {
    setProcessing(true);

    setTimeout(() => {
      const bookingId = 'B' + Date.now().toString().slice(-6);
      const newBooking = {
        id: bookingId,
        parkingId: parking.id,
        parkingName: parking.name,
        slotNumber: slot,
        date,
        startTime,
        endTime,
        duration,
        totalCost: Number(finalAmount),
        status: 'active' as const,
        vehicleType
      };

      store.addBooking(newBooking);
      setProcessing(false);
      setSuccess(true);

      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    }, 2000);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-border max-w-md w-full text-center">
          <div className="bg-accent/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-accent" />
          </div>
          <h2 className="mb-2">Payment Successful!</h2>
          <p className="text-muted-foreground mb-6">
            Your parking slot has been booked successfully
          </p>
          <div className="bg-primary/5 rounded-lg p-4 mb-6">
            <div className="text-sm text-muted-foreground mb-1">Booking ID</div>
            <div className="text-xl text-primary font-semibold">{slot}</div>
          </div>
          <p className="text-sm text-muted-foreground">
            Redirecting to your dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="mb-2">Secure Payment</h1>
          <p className="text-muted-foreground">Choose your preferred payment method</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <div className="flex items-center gap-2 mb-6">
                <Lock className="w-5 h-5 text-accent" />
                <span className="text-sm text-muted-foreground">Secure SSL Encrypted Payment</span>
              </div>

              <h3 className="mb-4">Select Payment Method</h3>

              <div className="space-y-3 mb-6">
                <button
                  onClick={() => setPaymentMethod('upi')}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                    paymentMethod === 'upi'
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <Smartphone className="w-6 h-6 text-primary" />
                  <div className="flex-1 text-left">
                    <div className="font-semibold">UPI Payment</div>
                    <div className="text-sm text-muted-foreground">Pay via Google Pay, PhonePe, Paytm</div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 ${
                    paymentMethod === 'upi'
                      ? 'border-primary bg-primary'
                      : 'border-muted-foreground'
                  }`}>
                    {paymentMethod === 'upi' && (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                </button>

                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                    paymentMethod === 'card'
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <CreditCard className="w-6 h-6 text-primary" />
                  <div className="flex-1 text-left">
                    <div className="font-semibold">Credit / Debit Card</div>
                    <div className="text-sm text-muted-foreground">Visa, Mastercard, Rupay</div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 ${
                    paymentMethod === 'card'
                      ? 'border-primary bg-primary'
                      : 'border-muted-foreground'
                  }`}>
                    {paymentMethod === 'card' && (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                </button>

                <button
                  onClick={() => setPaymentMethod('wallet')}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                    paymentMethod === 'wallet'
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <Wallet className="w-6 h-6 text-primary" />
                  <div className="flex-1 text-left">
                    <div className="font-semibold">Wallet</div>
                    <div className="text-sm text-muted-foreground">Paytm, Mobikwik, Amazon Pay</div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 ${
                    paymentMethod === 'wallet'
                      ? 'border-primary bg-primary'
                      : 'border-muted-foreground'
                  }`}>
                    {paymentMethod === 'wallet' && (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                </button>
              </div>

              {paymentMethod === 'card' && (
                <div className="space-y-4 p-4 bg-secondary rounded-lg">
                  <div>
                    <label className="block text-sm mb-2">Card Number</label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2">Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div className="p-4 bg-secondary rounded-lg">
                  <label className="block text-sm mb-2">UPI ID</label>
                  <input
                    type="text"
                    placeholder="username@upi"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white"
                  />
                </div>
              )}

              {paymentMethod === 'wallet' && (
                <div className="p-4 bg-secondary rounded-lg">
                  <label className="block text-sm mb-2">Mobile Number</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border sticky top-24">
              <h3 className="mb-4">Booking Summary</h3>

              <div className="space-y-3 mb-6 pb-6 border-b border-border">
                <div className="text-sm">
                  <div className="text-muted-foreground mb-1">Location</div>
                  <div className="font-semibold">{parking.name}</div>
                </div>
                <div className="text-sm">
                  <div className="text-muted-foreground mb-1">Slot</div>
                  <div className="font-semibold">{slot}</div>
                </div>
                <div className="text-sm">
                  <div className="text-muted-foreground mb-1">Date & Time</div>
                  <div className="font-semibold">{new Date(date).toLocaleDateString()}</div>
                  <div className="text-sm text-muted-foreground">{startTime} - {endTime}</div>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{totalCost.toFixed(0)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Taxes & Fees</span>
                  <span>₹{(totalCost * 0.23).toFixed(0)}</span>
                </div>
                <div className="border-t border-border pt-3">
                  <div className="flex justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="text-2xl text-primary font-semibold">₹{finalAmount}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handlePayment}
                disabled={processing}
                className="w-full bg-primary text-white py-4 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {processing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    Pay ₹{finalAmount}
                  </>
                )}
              </button>

              <button
                onClick={() => navigate(-1)}
                disabled={processing}
                className="w-full mt-3 bg-secondary text-foreground py-3 rounded-xl hover:bg-muted transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
