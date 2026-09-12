import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ArrowLeft, RefreshCw, CheckCircle2, AlertCircle, Phone, Lock } from 'lucide-react';
import { requestOtp, confirmOtp, isPhoneVerifiedLocally } from '../services/otpService';

interface OtpVerificationProps {
  phone: string;
  onVerified: () => void;
  onEditPhone: () => void;
  accentColor?: string; // e.g. '#F26522' or '#E67E22'
  buttonText?: string;
  subTitle?: string;
}

export const OtpVerification: React.FC<OtpVerificationProps> = ({
  phone,
  onVerified,
  onEditPhone,
  accentColor = '#F26522',
  buttonText = 'Verify & Continue →',
  subTitle = 'Enter the 4-digit verification code sent to your mobile number'
}) => {
  const [digits, setDigits] = useState<string[]>(['', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [demoCode, setDemoCode] = useState<string | null>(null);
  const [timerSeconds, setTimerSeconds] = useState(30);
  const [canResend, setCanResend] = useState(false);

  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const cleanPhone = phone.replace(/\D/g, '').slice(-10);
  const maskedPhone = cleanPhone.length === 10
    ? `+91 ${cleanPhone.slice(0, 2)}******${cleanPhone.slice(-2)}`
    : `+91 ${cleanPhone}`;

  // Check if already verified
  useEffect(() => {
    if (isPhoneVerifiedLocally(cleanPhone)) {
      onVerified();
    }
  }, [cleanPhone, onVerified]);

  // Request OTP on initial mount
  useEffect(() => {
    let isMounted = true;

    async function sendInitialOtp() {
      setIsSending(true);
      setError('');
      try {
        const res = await requestOtp(cleanPhone);
        if (!isMounted) return;

        if (res.isCachedVerified) {
          onVerified();
          return;
        }

        if (res.success) {
          setSuccessMessage(res.message || 'OTP sent successfully!');
          if (res.demoOtp) {
            setDemoCode(res.demoOtp);
          }
          setTimerSeconds(res.resendWaitSeconds || 30);
          setCanResend(false);
        } else {
          setError(res.message || 'Unable to send OTP. Please try again.');
          if (res.demoOtp) {
            setDemoCode(res.demoOtp);
          }
        }
      } catch {
        if (isMounted) {
          setError('Failed to contact OTP service. Please retry.');
        }
      } finally {
        if (isMounted) setIsSending(false);
      }
    }

    sendInitialOtp();

    // Auto focus first digit
    setTimeout(() => {
      inputRefs[0]?.current?.focus();
    }, 150);

    return () => {
      isMounted = false;
    };
  }, [cleanPhone]);

  // Countdown timer effect
  useEffect(() => {
    if (timerSeconds <= 0) {
      setCanResend(true);
      return;
    }

    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timerSeconds]);

  // Handle individual digit input change
  const handleDigitChange = (index: number, value: string) => {
    // Only accept numeric characters
    const numeric = value.replace(/\D/g, '');

    // If pasted or multi-character input
    if (numeric.length > 1) {
      handlePasteValue(numeric);
      return;
    }

    const newDigits = [...digits];
    newDigits[index] = numeric;
    setDigits(newDigits);
    setError('');

    // If filled, focus next input
    if (numeric && index < 3) {
      inputRefs[index + 1]?.current?.focus();
    }

    // Auto-verify if all 4 digits are entered
    if (numeric && index === 3) {
      const fullCode = newDigits.join('');
      if (fullCode.length === 4) {
        verifyCode(fullCode);
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      // Focus previous input on backspace if current is empty
      inputRefs[index - 1]?.current?.focus();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const fullCode = digits.join('');
      if (fullCode.length === 4) {
        verifyCode(fullCode);
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '');
    handlePasteValue(pastedData);
  };

  const handlePasteValue = (val: string) => {
    const chars = val.slice(0, 4).split('');
    const newDigits = ['', '', '', ''];
    chars.forEach((c, idx) => {
      if (idx < 4) newDigits[idx] = c;
    });
    setDigits(newDigits);

    if (chars.length === 4) {
      inputRefs[3]?.current?.focus();
      verifyCode(newDigits.join(''));
    } else if (chars.length > 0) {
      inputRefs[Math.min(chars.length, 3)]?.current?.focus();
    }
  };

  const verifyCode = async (codeToVerify?: string) => {
    const code = codeToVerify || digits.join('');
    if (code.length !== 4) {
      setError('Please enter all 4 digits of the verification code.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const result = await confirmOtp(cleanPhone, code);
      if (result.success) {
        setSuccessMessage('Verified! Proceeding to next step...');
        setTimeout(() => {
          onVerified();
        }, 400);
      } else {
        setError(result.message || 'Incorrect verification code. Please try again.');
        // Clear digits for retry
        setDigits(['', '', '', '']);
        inputRefs[0]?.current?.focus();
      }
    } catch {
      setError('Verification failed. Please check your connection and retry.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (!canResend || isSending) return;

    setIsSending(true);
    setError('');
    setDigits(['', '', '', '']);

    try {
      const res = await requestOtp(cleanPhone);
      if (res.success) {
        setSuccessMessage(res.message || 'New OTP sent successfully!');
        if (res.demoOtp) {
          setDemoCode(res.demoOtp);
        }
        setTimerSeconds(res.resendWaitSeconds || 30);
        setCanResend(false);
        inputRefs[0]?.current?.focus();
      } else {
        setError(res.message || 'Failed to resend code. Please try again.');
        if (res.demoOtp) {
          setDemoCode(res.demoOtp);
        }
      }
    } catch {
      setError('Unable to resend OTP at this time.');
    } finally {
      setIsSending(false);
    }
  };

  const handleAutoFillDemo = () => {
    if (!demoCode) return;
    const chars = demoCode.slice(0, 4).split('');
    const newDigits = ['', '', '', ''];
    chars.forEach((c, idx) => {
      newDigits[idx] = c;
    });
    setDigits(newDigits);
    setError('');
    setTimeout(() => {
      verifyCode(demoCode);
    }, 150);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
      className="space-y-4"
    >
      {/* Verification Shield Header */}
      <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-3.5 border border-orange-200/70 flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-[#F26522]/10 flex items-center justify-center text-[#F26522] shrink-0 mt-0.5">
          <ShieldCheck size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] flex items-center gap-1">
              <Lock size={11} /> Mobile Verification
            </span>
            <button
              type="button"
              onClick={onEditPhone}
              className="text-[11px] font-semibold text-gray-500 hover:text-gray-900 underline underline-offset-2 flex items-center gap-1 transition-colors cursor-pointer"
            >
              Change Number
            </button>
          </div>
          <p className="text-xs text-gray-700 font-medium mt-0.5">
            Code sent to <span className="font-bold text-gray-900">{maskedPhone}</span>
          </p>
        </div>
      </div>

      <p className="text-xs text-gray-600 text-center">
        {subTitle}
      </p>

      {/* Error & Success Messages */}
      {error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-red-50 text-red-600 text-xs p-3 rounded-lg border border-red-200 font-medium flex items-center gap-2"
        >
          <AlertCircle size={15} className="shrink-0 text-red-500" />
          <span>{error}</span>
        </motion.div>
      )}

      {successMessage && !error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-green-50 text-green-700 text-xs p-2.5 rounded-lg border border-green-200 font-medium flex items-center gap-2"
        >
          <CheckCircle2 size={14} className="shrink-0 text-green-600" />
          <span className="truncate">{successMessage}</span>
        </motion.div>
      )}

      {/* 4-Digit OTP Input Boxes */}
      <div className="py-2">
        <div className="flex justify-center gap-3 sm:gap-4" onPaste={handlePaste}>
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={inputRefs[index]}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={1}
              autoComplete="one-time-code"
              value={digit}
              onChange={(e) => handleDigitChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className={`w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold rounded-xl border-2 transition-all outline-none ${
                digit
                  ? 'border-[#F26522] bg-orange-50/40 text-gray-900 shadow-sm'
                  : 'border-gray-300 bg-white text-gray-900 focus:border-[#F26522] focus:ring-4 focus:ring-orange-100'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Instant Demo Code Helper (for testing & demo reviewer convenience) */}
      {demoCode && (
        <div className="bg-amber-50/80 border border-amber-200 rounded-lg p-2.5 flex items-center justify-between text-xs text-amber-800">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold">Test Code:</span>
            <span className="font-mono font-bold tracking-widest bg-amber-100 px-2 py-0.5 rounded text-amber-900 border border-amber-300">
              {demoCode}
            </span>
          </div>
          <button
            type="button"
            onClick={handleAutoFillDemo}
            className="text-[11px] font-bold text-amber-900 hover:text-amber-950 underline underline-offset-2 cursor-pointer bg-white px-2 py-1 rounded shadow-xs border border-amber-200"
          >
            Auto-fill
          </button>
        </div>
      )}

      {/* Resend OTP / Timer Controls */}
      <div className="flex items-center justify-between text-xs text-gray-500 pt-1">
        <button
          type="button"
          onClick={onEditPhone}
          className="flex items-center gap-1 text-gray-600 hover:text-gray-900 font-medium cursor-pointer"
        >
          <ArrowLeft size={13} /> Edit Number
        </button>

        {canResend ? (
          <button
            type="button"
            onClick={handleResend}
            disabled={isSending}
            className="flex items-center gap-1.5 font-bold text-[#F26522] hover:text-[#D4551A] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw size={12} className={isSending ? 'animate-spin' : ''} />
            {isSending ? 'Sending...' : 'Resend OTP'}
          </button>
        ) : (
          <span className="text-gray-400 font-medium">
            Resend in <span className="font-semibold text-gray-600">00:{timerSeconds < 10 ? `0${timerSeconds}` : timerSeconds}</span>
          </span>
        )}
      </div>

      {/* Verify & Continue Button */}
      <button
        type="button"
        onClick={() => verifyCode()}
        disabled={isLoading || digits.join('').length !== 4}
        style={{ backgroundColor: accentColor }}
        className="w-full text-white py-3.5 rounded-xl font-bold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mt-2"
      >
        {isLoading ? (
          <>
            <RefreshCw size={16} className="animate-spin" />
            <span>Verifying Code...</span>
          </>
        ) : (
          <span>{buttonText}</span>
        )}
      </button>

      <p className="text-[10px] text-gray-400 text-center leading-tight">
        🔒 OTP verification protects your application and ensures immediate counselor assistance
      </p>
    </motion.div>
  );
};
