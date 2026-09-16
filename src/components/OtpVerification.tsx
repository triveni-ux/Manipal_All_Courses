import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, RefreshCw, ShieldCheck, AlertCircle, Edit2, Loader2, ArrowRight } from 'lucide-react';
import { sendOtp, verifyOtp, resendOtp } from '../services/otpService';

export interface OtpVerificationProps {
  phone: string;
  onVerified: (verificationToken: string) => void;
  onCancelChangePhone?: () => void;
  primaryColor?: string; // Hex color (e.g. '#F26522' or '#E67E22')
  autoSendOnMount?: boolean;
  className?: string;
}

export function OtpVerification({
  phone,
  onVerified,
  onCancelChangePhone,
  primaryColor = '#F26522',
  autoSendOnMount = true,
  className = ''
}: OtpVerificationProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [isSimulated, setIsSimulated] = useState(false);

  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null)
  ];

  // Send OTP when component mounts if requested
  useEffect(() => {
    let isMounted = true;
    if (autoSendOnMount && phone) {
      handleSendOtp();
    }
    return () => {
      isMounted = false;
    };
  }, []);

  // 30-second Timer countdown
  useEffect(() => {
    let interval: any = null;
    if (timer > 0 && !canResend) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timer, canResend]);

  const handleSendOtp = async () => {
    setIsSending(true);
    setErrorMessage('');
    setSuccessMessage('');
    try {
      const res = await sendOtp(phone);
      if (res.success) {
        setSuccessMessage('OTP sent via SMS to +91 ' + phone);
        if (res.isSimulated) {
          setIsSimulated(true);
        }
        setTimer(30);
        setCanResend(false);
        setTimeout(() => {
          inputRefs[0].current?.focus();
        }, 100);
      } else {
        setErrorMessage(res.message || 'Failed to send OTP. Please check your number.');
      }
    } catch (err) {
      setErrorMessage('Network error while sending OTP.');
    } finally {
      setIsSending(false);
    }
  };

  const handleResendOtp = async () => {
    if (!canResend || isResending) return;
    setIsResending(true);
    setErrorMessage('');
    try {
      const res = await resendOtp(phone);
      if (res.success) {
        setSuccessMessage('A new verification code has been sent via SMS.');
        setTimer(30);
        setCanResend(false);
        setOtp(['', '', '', '', '', '']);
        inputRefs[0].current?.focus();
      } else {
        setErrorMessage(res.message || 'Failed to resend OTP. Please try again.');
      }
    } catch (err) {
      setErrorMessage('Network error while resending OTP.');
    } finally {
      setIsResending(false);
    }
  };

  const handleInputChange = (index: number, value: string) => {
    const cleanVal = value.replace(/\D/g, '');
    if (cleanVal.length > 1) {
      // Handle paste
      const digits = cleanVal.slice(0, 6).split('');
      const newOtp = [...otp];
      digits.forEach((d, i) => {
        if (i < 6) newOtp[i] = d;
      });
      setOtp(newOtp);
      const nextIndex = Math.min(digits.length, 5);
      inputRefs[nextIndex].current?.focus();
      if (digits.length >= 6) {
        triggerVerify(newOtp.join(''));
      }
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = cleanVal;
    setOtp(newOtp);

    // Auto-advance
    if (cleanVal && index < 5) {
      inputRefs[index + 1].current?.focus();
    }

    // Auto-verify if all 6 digits filled
    const fullCode = newOtp.join('');
    if (fullCode.length === 6) {
      triggerVerify(fullCode);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleManualSubmit();
    }
  };

  const triggerVerify = async (otpCode: string) => {
    if (isVerifying || isVerified) return;
    setIsVerifying(true);
    setErrorMessage('');

    try {
      const res = await verifyOtp(phone, otpCode);
      if (res.success && res.verificationToken) {
        setIsVerified(true);
        setSuccessMessage('Mobile verified successfully!');
        onVerified(res.verificationToken);
      } else {
        setErrorMessage(res.message || 'Incorrect OTP code. Please check and try again.');
      }
    } catch (err) {
      setErrorMessage('Error verifying OTP. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleManualSubmit = (e?: React.FormEvent | React.MouseEvent) => {
    if (e) e.preventDefault();
    const fullCode = otp.join('').trim();
    if (fullCode.length < 4) {
      setErrorMessage('Please enter the complete verification code.');
      return;
    }
    triggerVerify(fullCode);
  };

  if (isVerified) {
    return (
      <div className={`bg-green-50 border border-green-200 rounded-xl p-4 text-center ${className}`}>
        <div className="flex items-center justify-center gap-2 text-green-700 font-bold text-sm mb-1">
          <CheckCircle2 size={18} className="text-green-600" />
          <span>Mobile Number Verified (+91 {phone})</span>
        </div>
        <p className="text-xs text-green-600">
          OTP verification completed. Submitting your details...
        </p>
      </div>
    );
  }

  return (
    <div className={`bg-gray-50/80 border border-gray-200 rounded-xl p-4 transition-all duration-200 ${className}`}>
      {/* Header Info */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-800">
          <ShieldCheck size={16} style={{ color: primaryColor }} />
          <span>Verify Mobile OTP</span>
        </div>

        {onCancelChangePhone && (
          <button
            type="button"
            onClick={onCancelChangePhone}
            className="text-[11px] text-gray-500 hover:text-gray-800 flex items-center gap-1 transition-colors underline cursor-pointer"
          >
            <Edit2 size={11} /> Change Number
          </button>
        )}
      </div>

      <p className="text-xs text-gray-600 mb-3">
        Enter the 6-digit code sent via SMS to <span className="font-semibold text-gray-900">+91 {phone}</span>
      </p>

      {/* Error & Success Notice */}
      {errorMessage && (
        <div className="mb-3 bg-red-50 text-red-700 text-xs p-2.5 rounded-lg border border-red-200 flex items-start gap-1.5 font-medium">
          <AlertCircle size={14} className="flex-shrink-0 mt-0.5 text-red-500" />
          <span>{errorMessage}</span>
        </div>
      )}

      {isSimulated && (
        <div className="mb-3 bg-amber-50 text-amber-800 text-[11px] p-2 rounded-lg border border-amber-200 font-medium">
          💡 Demo Mode active: Enter <span className="font-bold">123456</span> to verify instantly.
        </div>
      )}

      {/* OTP Inputs */}
      <div className="space-y-3">
        <div className="flex items-center justify-center gap-1.5 sm:gap-2">
          {otp.map((digit, idx) => (
            <input
              key={idx}
              ref={inputRefs[idx]}
              id={`otp-digit-${idx}`}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={1}
              value={digit}
              onChange={(e) => handleInputChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className="w-10 h-11 sm:w-11 sm:h-12 text-center text-base sm:text-lg font-bold bg-white text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all"
              style={{
                borderColor: digit ? primaryColor : '#D1D5DB'
              }}
              disabled={isVerifying || isSending}
            />
          ))}
        </div>

        {/* Action Button & Resend */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1">
          <div className="text-xs text-gray-500 text-center sm:text-left">
            {timer > 0 ? (
              <span>Resend OTP in <strong className="text-gray-700">{timer}s</strong></span>
            ) : (
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={isResending}
                className="text-xs font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                style={{ color: primaryColor }}
              >
                <RefreshCw size={12} className={isResending ? 'animate-spin' : ''} />
                {isResending ? 'Sending...' : 'Resend OTP'}
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={handleManualSubmit}
            disabled={isVerifying || otp.join('').length < 4}
            className="w-full sm:w-auto px-4 py-2 rounded-lg text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            style={{ backgroundColor: primaryColor }}
          >
            {isVerifying ? (
              <>
                <Loader2 size={13} className="animate-spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <>
                <span>Verify OTP</span>
                <ArrowRight size={13} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
