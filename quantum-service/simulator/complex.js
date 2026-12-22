export function c(re, im = 0) {
  return { re, im };
}

export function add(a, b) {
  return { re: a.re + b.re, im: a.im + b.im };
}

export function mul(a, b) {
  return {
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re
  };
}

export function abs2(a) {
  return a.re * a.re + a.im * a.im;
}

export function formatComplex(a) {
  const re = Math.abs(a.re) < 1e-6 ? 0 : a.re;
  const im = Math.abs(a.im) < 1e-6 ? 0 : a.im;
  const reStr = re.toFixed(3);
  if (im === 0) return reStr;
  const sign = im >= 0 ? '+' : '-';
  return `(${reStr} ${sign} ${Math.abs(im).toFixed(3)}i)`;
}
