// Utility functions for Black-Scholes Math

// Standard Normal cumulative distribution function
// Using the error function approximation
export function normalCdf(x: number): number {
  let sign = 1;
  if (x < 0) {
    sign = -1;
  }
  
  const xAbs = Math.abs(x) / Math.sqrt(2.0);
  let t = 1.0 / (1.0 + 0.3275911 * xAbs);
  
  let y = 1.0 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-xAbs * xAbs);
  
  return 0.5 * (1.0 + sign * y);
}

// Standard Normal probability density function
export function normalPdf(x: number): number {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

// Black-Scholes d1
export function calculateD1(S: number, K: number, t: number, r: number, v: number): number {
  if (t <= 0) return S > K ? Infinity : -Infinity;
  return (Math.log(S / K) + (r + (v * v) / 2) * t) / (v * Math.sqrt(t));
}

// Black-Scholes d2
export function calculateD2(d1: number, t: number, v: number): number {
  if (t <= 0) return d1;
  return d1 - v * Math.sqrt(t);
}

export type Greeks = {
  price: number;
  delta: number;
  gamma: number;
  theta: number;
  vega: number;
};

/**
 * Calculate Call Price and standard Greeks
 * @param S Stock Price
 * @param K Strike Price
 * @param t Time to Expiration (in years)
 * @param r Risk-Free Rate (e.g. 0.05 for 5%)
 * @param v Volatility (e.g. 0.2 for 20%)
 */
export function calculateBlackScholesCall(S: number, K: number, t: number, r: number, v: number): Greeks {
  // Handle boundary conditions for expiration
  if (t <= 0) {
    return {
      price: Math.max(0, S - K),
      delta: S > K ? 1 : (S === K ? 0.5 : 0),
      gamma: 0,
      theta: 0,
      vega: 0
    };
  }

  const d1 = calculateD1(S, K, t, r, v);
  const d2 = calculateD2(d1, t, v);

  const Nd1 = normalCdf(d1);
  const Nd2 = normalCdf(d2);
  const Nd1_prime = normalPdf(d1);

  // Call Price
  const price = S * Nd1 - K * Math.exp(-r * t) * Nd2;

  // Delta: rate of change of option value with respect to changes in the underlying asset's price
  const delta = Nd1;

  // Gamma: rate of change in delta with respect to changes in the underlying price
  const gamma = Nd1_prime / (S * v * Math.sqrt(t));

  // Theta: rate of change of option value with respect to the passage of time (usually expressed per day)
  // Divide by 365 to get daily theta
  const theta = (- (S * v * Nd1_prime) / (2 * Math.sqrt(t)) - r * K * Math.exp(-r * t) * Nd2) / 365;

  // Vega: rate of change of option value with respect to volatility (usually expressed for 1% change)
  const vega = (S * Math.sqrt(t) * Nd1_prime) / 100;

  return { price, delta, gamma, theta, vega };
}

/**
 * Generate a 3D grid consisting of [x_values], [y_values], and [z_matrix]
 * for a specific greek to plot on a 3D surface.
 */
export function generateSurfaceData(
  greekType: 'delta' | 'gamma' | 'theta' | 'vega' | 'price',
  fixedK: number = 200,
  fixedR: number = 0.05,
  fixedV: number = 0.2,
  sResolution: number = 40,
  tResolution: number = 40
) {
  const sMin = 100;
  const sMax = 300;
  const tMin = 0.01;
  const tMax = 2.0;

  const sStep = (sMax - sMin) / (sResolution - 1);
  const tStep = (tMax - tMin) / (tResolution - 1);

  const x = []; // Stock Price (S)
  for (let i = 0; i < sResolution; i++) {
    x.push(sMin + i * sStep);
  }

  const y = []; // Time to expiry (T)
  for (let j = 0; j < tResolution; j++) {
    y.push(tMin + j * tStep);
  }

  const z: number[][] = []; // The Greek value
  for (let j = 0; j < tResolution; j++) { // y is outer loop (rows in z)
    const tCurrent = y[j];
    const zRow = [];
    for (let i = 0; i < sResolution; i++) { // x is inner loop (cols in z)
      const sCurrent = x[i];
      const greeks = calculateBlackScholesCall(sCurrent, fixedK, tCurrent, fixedR, fixedV);
      zRow.push(greeks[greekType]);
    }
    z.push(zRow);
  }

  return {
    x, // Stock price
    y, // Time
    z  // Value
  };
}
