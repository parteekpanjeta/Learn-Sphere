import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

function pickIndex(max) {
  try {
    const value = new Uint32Array(1);
    window.crypto.getRandomValues(value);
    return value[0] % max;
  } catch {
    return Math.floor(Math.random() * max);
  }
}

function makeChallenge() {
  return Array.from({ length: 6 }, () => alphabet[pickIndex(alphabet.length)]).join('');
}

const Captcha = forwardRef(function Captcha({ value, onChange, onBlur, error, onChallengeChange, onRefresh }, ref) {
  const [challenge, setChallenge] = useState(makeChallenge);
  const inputRef = useRef(null);
  const refresh = useCallback(() => {
    setChallenge(makeChallenge());
    onRefresh?.();
  }, [onRefresh]);
  const describedBy = ['captcha-code', error ? 'captcha-input-error' : ''].filter(Boolean).join(' ');

  useEffect(() => onChallengeChange(challenge), [challenge, onChallengeChange]);

  useImperativeHandle(ref, () => ({
    refresh,
    verify: (attempt) => String(attempt ?? '').trim().toUpperCase() === challenge,
    focus: () => inputRef.current?.focus(),
  }), [challenge, refresh]);

  return (
    <div className="field captcha-field">
      <label htmlFor="captcha-input">CAPTCHA verification</label>
      <div className="captcha-challenge"><span className="captcha-code" id="captcha-code" aria-label="Generated CAPTCHA" aria-live="polite">{challenge}</span><button className="captcha-refresh" type="button" onClick={refresh} aria-label="Generate a new CAPTCHA">Refresh</button></div>
      <input ref={inputRef} id="captcha-input" name="captcha" type="text" inputMode="text" autoCapitalize="characters" autoComplete="off" spellCheck="false" maxLength={6} aria-describedby={describedBy} aria-invalid={Boolean(error)} value={value} onChange={onChange} onBlur={onBlur} />
      {error && <p className="field-error" id="captcha-input-error" role="alert">{error}</p>}
    </div>
  );
});

export default Captcha;
