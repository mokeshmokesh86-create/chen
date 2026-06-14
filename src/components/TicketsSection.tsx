import React, { useState } from 'react';
import { MATCHES } from '../data';
import { MapPin, Calendar, Check, Landmark, User, CreditCard, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TicketsSectionProps {
  initialMatchId?: string;
  onWhistle: () => void;
}

interface SeatStand {
  id: string;
  name: string;
  price: number;
  color: string;
  available: number;
}

const CHEPAUK_STANDS: SeatStand[] = [
  { id: 'msd-pavilion', name: 'MS Dhoni Stand (Pavilion North)', price: 4500, color: 'bg-yellow-500', available: 14 },
  { id: 'anna-club', name: 'Anna Pavilion Club Level', price: 2999, color: 'bg-indigo-600', available: 32 },
  { id: 'whistle-gallery', name: 'Whistle Podu Gallery (Stand C & D)', price: 1500, color: 'bg-blue-500', available: 120 },
  { id: 'general-lower', name: 'Lower Tier East Gallery', price: 850, color: 'bg-emerald-600', available: 210 }
];

export default function TicketsSection({ initialMatchId, onWhistle }: TicketsSectionProps) {
  const upcomingMatches = MATCHES.filter(m => m.status !== 'COMPLETED');
  const [selectedMatchId, setSelectedMatchId] = useState<string>(initialMatchId || upcomingMatches[0]?.id || 'match-45');
  const [selectedStandId, setSelectedStandId] = useState<string>('whistle-gallery');
  const [ticketQuantity, setTicketQuantity] = useState<number>(2);
  const [couponCode, setCouponCode] = useState<string>('');
  const [discountApplied, setDiscountApplied] = useState<boolean>(false);
  
  // Seating grid selection
  const [selectedSeats, setSelectedSeats] = useState<string[]>(['C-12', 'C-13']);
  const maxSeats = 6;

  // Checkout states
  const [bookingStep, setBookingStep] = useState<'SELECT' | 'PAYMENT' | 'TICKET'>('SELECT');
  const [fanName, setFanName] = useState<string>('');
  const [fanEmail, setFanEmail] = useState<string>('');
  const [paymentDone, setPaymentDone] = useState<boolean>(false);
  const [receiptCode, setReceiptCode] = useState<string>('');

  const currentMatch = MATCHES.find(m => m.id === selectedMatchId) || MATCHES[0];
  const selectedStand = CHEPAUK_STANDS.find(s => s.id === selectedStandId) || CHEPAUK_STANDS[2];

  const basePrice = selectedStand.price * ticketQuantity;
  const discountAmount = discountApplied ? basePrice * 0.2 : 0;
  const totalPrice = basePrice - discountAmount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'WHISTLE20' || couponCode.toUpperCase() === 'CHEPAUK') {
      setDiscountApplied(true);
    } else {
      alert('Invalid coupon code. Try entering "WHISTLE20" to save 20%!');
    }
  };

  const handleSelectSeat = (seatId: string) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(prev => prev.filter(s => s !== seatId));
    } else {
      if (selectedSeats.length >= maxSeats) {
        alert(`You can select at most ${maxSeats} seats per fan booking.`);
        return;
      }
      setSelectedSeats(prev => [...prev, seatId]);
    }
  };

  const handleConfirmSeats = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat to proceed to payment.');
      return;
    }
    setBookingStep('PAYMENT');
  };

  const handleCompletePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fanName.trim() || !fanEmail.trim()) {
      alert('Please provide your name and email to deliver the digital tickets.');
      return;
    }
    onWhistle();
    setReceiptCode(`CSKTKT-${Math.floor(100000 + Math.random() * 900000)}`);
    setBookingStep('TICKET');
  };

  const handleResetBooking = () => {
    setBookingStep('SELECT');
    setSelectedSeats(['C-12', 'C-13']);
    setTicketQuantity(2);
    setFanName('');
    setFanEmail('');
    setDiscountApplied(false);
    setCouponCode('');
  };

  // Generate a mock seating layout grid
  const rowNames = ['A', 'B', 'C', 'D', 'E'];
  const seatNums = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19];

  return (
    <div className="bg-csk-bg px-4 py-8">
      {/* Title block */}
      <div className="mb-6 text-center">
        <h3 className="font-headline text-3xl text-csk-blue uppercase">
          🏟 CHEPAUK TICKET BOX
        </h3>
        <p className="text-xs text-csk-gray-text max-w-md mx-auto">
          M.A. Chidambaram Stadium official seat reservation system. Lock down your place in the roaring Yellow Army stand.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 1: Select Stands and Seats */}
        {bookingStep === 'SELECT' && (
          <motion.div
            key="select-step"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid lg:grid-cols-3 gap-8"
          >
            {/* Left side column: selectors, stands and details */}
            <div className="lg:col-span-2 bg-white border-2 border-csk-blue p-6 rounded-sm block-shadow">
              <h4 className="font-headline text-lg text-csk-blue uppercase mb-4 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 fill-csk-yellow text-csk-blue animate-pulse" />
                1. Stand & Match Selection
              </h4>

              {/* Match selector dropdown */}
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-xs font-bold text-csk-blue uppercase mb-1">Select Match fixture</label>
                  <select
                    value={selectedMatchId}
                    onChange={(e) => {
                      setSelectedMatchId(e.target.value);
                      handleResetBooking();
                    }}
                    className="w-full border-2 border-csk-blue px-3 py-2 text-sm rounded bg-csk-bg focus:outline-none"
                  >
                    {upcomingMatches.map(m => (
                      <option key={m.id} value={m.id}>
                        {m.team1} vs {m.team2} - {m.date}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-csk-blue uppercase mb-1">Available Stands & Pricing</label>
                  <select
                    value={selectedStandId}
                    onChange={(e) => {
                      setSelectedStandId(e.target.value);
                      // Auto reset selected seats tag to match quantity
                      setSelectedSeats(Array.from({ length: ticketQuantity }, (_, i) => `${selectedStand.name.charAt(0)}-${12 + i}`));
                    }}
                    className="w-full border-2 border-csk-blue px-3 py-2 text-sm rounded bg-csk-bg focus:outline-none"
                  >
                    {CHEPAUK_STANDS.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.name} - ₹{s.price}/seat
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Interactive Seat Planner */}
              <div className="border-2 border-csk-blue p-4 rounded bg-csk-bg/60 text-center relative overflow-hidden">
                <div className="absolute top-2 left-2 bg-csk-blue text-white px-2 py-0.5 rounded text-[10px] font-bold">
                  interactive map
                </div>

                {/* Simulated Pitch (The Stadium middle) */}
                <span className="text-[11px] font-bold text-csk-gray-text tracking-widest block uppercase mb-1.5">
                  CRICKET FIELD / INTERACTIVE PITCH AREA
                </span>
                <div className="h-4 bg-green-700 max-w-sm mx-auto rounded-full border border-white mb-6 relative">
                  <div className="absolute inset-1 border border-dashed border-white/50 rounded-full" />
                </div>

                {/* Chepauk Stand Grid Selection */}
                <span className="text-xs font-bold text-csk-blue block mb-4 uppercase">
                  Select {ticketQuantity} Seating Pins on the {selectedStand.name} Area:
                </span>

                <div className="space-y-2 max-w-md mx-auto">
                  {rowNames.map((rowName) => (
                    <div key={rowName} className="flex gap-1 justify-center items-center">
                      <span className="w-5 font-headline text-xs text-csk-blue">{rowName}</span>
                      <div className="flex flex-wrap gap-1">
                        {seatNums.map((num) => {
                          const seatId = `${rowName}-${num}`;
                          const isBooked = (rowName === 'B' && num === 14) || (rowName === 'D' && num === 17);
                          const isCurrentSelect = selectedSeats.includes(seatId);

                          return (
                            <button
                              key={num}
                              id={`seat-${seatId}`}
                              disabled={isBooked}
                              onClick={() => handleSelectSeat(seatId)}
                              className={`w-7 h-7 font-sans text-[10px] font-bold rounded flex items-center justify-center border-2 transition-all ${
                                isBooked
                                  ? 'bg-slate-300 border-slate-400 text-slate-500 cursor-not-allowed'
                                  : isCurrentSelect
                                  ? 'bg-csk-yellow border-csk-blue text-csk-blue scale-110 shadow-sm'
                                  : 'bg-white border-csk-lightblue hover:border-csk-blue text-csk-charcoal'
                              }`}
                              title={isBooked ? 'Already reserved' : seatId}
                            >
                              {num}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Map Legend indicators */}
                <div className="flex justify-center gap-6 mt-6 border-t border-dashed border-csk-lightblue/60 pt-4 text-xs font-bold">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 bg-white border border-csk-blue rounded inline-block" />
                    <span>Free</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 bg-csk-yellow border-2 border-csk-blue rounded inline-block animate-pulse" />
                    <span className="text-csk-blue">Your Seat</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 bg-slate-300 border border-slate-400 rounded inline-block" />
                    <span className="text-slate-400">Reserved</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side column: billing details and calculations */}
            <div className="bg-white border-2 border-csk-blue p-6 rounded-sm block-shadow flex flex-col justify-between">
              <div>
                <h4 className="font-headline text-lg text-csk-blue uppercase mb-4">CSK Cart Bill</h4>

                {/* Ticket Details summary brief */}
                <div className="space-y-4 border-b-2 border-dashed border-csk-darkbg pb-4 mb-4">
                  <div>
                    <span className="text-[10px] font-bold text-csk-gray-text block uppercase">Reserved Match</span>
                    <span className="font-bold text-sm text-csk-blue leading-snug">
                      CSK vs {currentMatch.team2}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-csk-gray-text block uppercase">Selected Stand</span>
                    <span className="font-bold text-sm text-csk-blue">
                      {selectedStand.name}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-csk-gray-text block uppercase">Allocated Seats</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {selectedSeats.map(s => (
                        <span key={s} className="bg-csk-yellow text-csk-blue font-bold px-2 py-0.5 rounded border border-csk-blue text-xs uppercase">
                          Seat {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Quantity manual input sync */}
                  <div>
                    <label className="block text-[10px] font-bold text-csk-gray-text uppercase mb-1">Fan Seats Counter</label>
                    <div className="flex items-center gap-3">
                      <button
                        id="btn-decrement-qt"
                        onClick={() => {
                          const val = Math.max(1, ticketQuantity - 1);
                          setTicketQuantity(val);
                          setSelectedSeats(prev => prev.slice(0, val));
                        }}
                        className="w-8 h-8 rounded border-2 border-csk-blue flex items-center justify-center font-bold text-csk-blue hover:bg-csk-bg transition-colors"
                      >
                        -
                      </button>
                      <span className="font-headline text-lg text-csk-blue">{ticketQuantity}</span>
                      <button
                        id="btn-increment-qt"
                        onClick={() => {
                          const val = Math.min(maxSeats, ticketQuantity + 1);
                          setTicketQuantity(val);
                          // Auto add a mock seat code
                          if (selectedSeats.length < val) {
                            setSelectedSeats(prev => [...prev, `Row ${String(val)}`]);
                          }
                        }}
                        className="w-8 h-8 rounded border-2 border-csk-blue flex items-center justify-center font-bold text-csk-blue hover:bg-csk-bg transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Promo coupon form fields */}
                <form onSubmit={handleApplyCoupon} className="mb-4">
                  <label className="block text-xs font-bold text-csk-blue uppercase mb-1">Have a Whistle Promo code?</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. WHISTLE20"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 px-3 py-1.5 border-2 border-csk-blue rounded text-xs uppercase font-sans focus:outline-none"
                    />
                    <button
                      id="btn-apply-ticket-promo"
                      type="submit"
                      className="bg-csk-blue text-white px-3 font-headline text-sm uppercase border border-csk-blue hover:bg-csk-darkblue"
                    >
                      Apply
                    </button>
                  </div>
                </form>

                {/* Receipts breakdowns pricing */}
                <div className="space-y-1.5 text-sm font-sans mb-6">
                  <div className="flex justify-between">
                    <span className="text-csk-gray-text">Base Fare (₹{selectedStand.price} x {ticketQuantity})</span>
                    <span className="font-bold text-csk-charcoal">₹{basePrice.toLocaleString()}</span>
                  </div>
                  
                  {discountApplied && (
                    <div className="flex justify-between text-green-700 font-bold">
                      <span>Promo Coupon Discount (20%)</span>
                      <span>-₹{discountAmount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-csk-gray-text text-xs border-b border-dashed pb-2 mb-2">
                    <span>Booking Fee & GST</span>
                    <span>FREE</span>
                  </div>

                  <div className="flex justify-between text-base font-headline text-csk-blue uppercase">
                    <span>Total Bill Price</span>
                    <span>₹{totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Confirm CTA */}
              <button
                id="btn-confirm-seats"
                onClick={handleConfirmSeats}
                className="w-full bg-csk-yellow hover:bg-csk-darkyellow text-csk-blue font-headline text-xl uppercase py-4 border-2 border-csk-blue block-shadow block-shadow-hover transition-all text-center"
              >
                Confirm Stand Seats →
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 2: Checkout Page payment */}
        {bookingStep === 'PAYMENT' && (
          <motion.div
            key="payment-step"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="max-w-xl mx-auto bg-white border-2 border-csk-blue p-6 rounded-sm block-shadow"
          >
            <h4 className="font-headline text-xl text-csk-blue uppercase mb-2 text-center">
              👤 Checkout Fan Details
            </h4>
            <p className="text-xs text-csk-gray-text text-center mb-6">
              Fill in the secure form to deliver your official CSK ticket receipts.
            </p>

            <form onSubmit={handleCompletePayment} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-csk-blue uppercase mb-1">
                  Full Fan Name (Matches ID)
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="w-4 h-4 text-csk-blue" />
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mokesh Kumar"
                    value={fanName}
                    onChange={(e) => setFanName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border-2 border-csk-blue rounded text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-csk-blue uppercase mb-1">
                  Email Address for Delivery
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <AlertCircle className="w-4 h-4 text-csk-blue" />
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="e.g. mokesh@gmail.com"
                    value={fanEmail}
                    onChange={(e) => setFanEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border-2 border-csk-blue rounded text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="bg-csk-bg p-4 rounded border-2 border-dashed border-csk-lightblue font-sans text-xs text-csk-gray-text space-y-2">
                <span className="font-bold text-csk-blue block uppercase mb-1">Match Recap Overview</span>
                <div className="flex justify-between">
                  <span>Match Summary</span>
                  <span className="font-semibold text-csk-charcoal">CSK vs {currentMatch.team2}</span>
                </div>
                <div className="flex justify-between">
                  <span>Seats Assigned</span>
                  <span className="font-semibold text-csk-charcoal">{selectedSeats.join(', ')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Amount Due</span>
                  <span className="font-bold text-csk-blue">₹{totalPrice.toLocaleString()}</span>
                </div>
              </div>

              {/* Payment Card type mockup instructions */}
              <div className="border border-csk-lightblue p-3 bg-slate-50 rounded flex items-start gap-2.5 text-xs text-csk-gray-text">
                <CreditCard className="w-5 h-5 text-csk-blue shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-csk-blue block uppercase leading-none mb-1">Instant Booking Portal</span>
                  Since this is the official preview sandbox, payment verification is bypassed! Complete process to download your printable coupon.
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 flex gap-4">
                <button
                  type="button"
                  id="btn-back-to-seats"
                  onClick={() => setBookingStep('SELECT')}
                  className="flex-1 bg-csk-darkbg text-csk-blue font-headline uppercase py-3 border border-csk-blue hover:bg-csk-lightblue/40 transition-all text-center"
                >
                  Back to seats
                </button>
                <button
                  id="btn-pay-complete"
                  type="submit"
                  className="flex-1 bg-csk-blue hover:bg-csk-darkblue text-white font-headline uppercase py-3 border-2 border-white block-shadow-yellow block-shadow-hover transition-all text-center"
                >
                  Confirm Tickets ✓
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* STEP 3: Final Digital Ticket Receipt Card */}
        {bookingStep === 'TICKET' && (
          <motion.div
            key="ticket-step"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl mx-auto"
          >
            {/* Confirmation Banner */}
            <div className="text-center mb-6">
              <span className="bg-green-100 text-green-800 border border-green-200 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest inline-flex items-center gap-1">
                <Sparkles className="w-4.5 h-4.5 text-green-700 animate-spin mr-0.5" /> Stand Ticket Reserved Successfully!
              </span>
            </div>

            {/* Premium Physical Ticket Style container */}
            <div className="bg-white border-4 border-csk-blue rounded-sm block-shadow relative overflow-hidden">
              {/* Header top bar */}
              <div className="bg-csk-blue text-white p-4 text-center border-b-2 border-csk-blue">
                <span className="font-headline text-lg text-csk-yellow uppercase tracking-widest block">
                  CHENNAI SUPER KINGS OFFICIAL GATED ADMISSION
                </span>
                <span className="text-[10px] text-csk-lightblue uppercase font-bold tracking-widest block">
                  IPL 2026 OFFICIAL EVENT SEAT COUUPON
                </span>
              </div>

              {/* Match overview stats */}
              <p className="font-headline text-3xl text-csk-blue text-center uppercase tracking-tighter mt-4 italic leading-none">
                CSK vs {currentMatch.team2}
              </p>
              
              <div className="px-6 py-4 grid sm:grid-cols-2 gap-4 text-sm mt-2 border-b-2 border-dashed border-csk-lightblue">
                <div>
                  <span className="text-[10px] text-csk-gray-text font-bold block uppercase">Ticket Holder Name</span>
                  <span className="font-bold text-csk-charcoal text-base">{fanName}</span>
                </div>
                <div>
                  <span className="text-[10px] text-csk-gray-text font-bold block uppercase">Gate Receipt Code</span>
                  <span className="font-bold text-csk-blue text-base font-mono">{receiptCode}</span>
                </div>
                <div>
                  <span className="text-[10px] text-csk-gray-text font-bold block uppercase">Date & Stadium Host</span>
                  <span className="font-bold text-csk-charcoal">{currentMatch.date} • MA Chepauk</span>
                </div>
                <div>
                  <span className="text-[10px] text-csk-gray-text font-bold block uppercase">Stand Block / Row / Seats</span>
                  <span className="font-bold text-csk-blue bg-csk-yellow/30 border border-csk-yellow px-1.5 rounded inline-block text-xs uppercase">
                    {selectedStand.name.split(' ')[0]} - {selectedSeats.join(', ')}
                  </span>
                </div>
              </div>

              {/* Barcode representation */}
              <div className="p-6 bg-csk-bg border-t-2 border-csk-blue text-center flex flex-col items-center">
                <span className="text-[9px] font-sans text-csk-gray-text uppercase block mb-2 tracking-widest">
                  Present this scanner code at Gate 4B Entry
                </span>

                {/* Drawn HTML Barcode */}
                <div className="flex gap-0.5 h-12 justify-center items-center max-w-xs w-full bg-white border border-csk-lightblue p-2 rounded">
                  {Array.from({ length: 42 }).map((_, i) => {
                    const barWidth = i % 3 === 0 ? 'w-2' : i % 5 === 0 ? 'w-0.5' : 'w-1';
                    const barColor = i % 7 === 0 ? 'bg-slate-300' : 'bg-csk-blue';
                    return <div key={i} className={`h-full ${barWidth} ${barColor}`} />;
                  })}
                </div>
                <span className="text-[10px] font-mono font-bold text-csk-blue mt-1.5">
                  *{receiptCode}*
                </span>
              </div>
            </div>

            {/* actions footer row */}
            <div className="mt-6 flex gap-4">
              <button
                id="btn-print-ticket"
                onClick={() => {
                  window.print();
                }}
                className="flex-1 bg-white hover:bg-csk-darkbg text-csk-blue font-headline uppercase py-3 border-2 border-csk-blue block-shadow"
              >
                Print Receipt 🖨
              </button>
              <button
                id="btn-book-another-ticket"
                onClick={handleResetBooking}
                className="flex-1 bg-csk-yellow hover:bg-csk-darkyellow text-csk-blue font-headline uppercase py-3 border-2 border-csk-blue block-shadow block-shadow-hover transition-all"
              >
                Book More seats
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
