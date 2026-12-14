/// <reference types="vite/client" />

export type PaidPlan = 'pro' | 'agency';
export type BillingCycle = 'monthly' | 'annual';

interface PaddleCheckoutOpenOptions {
  items: Array<{ priceId: string; quantity: number }>;
  customer?: { email: string };
  customData?: Record<string, string>;
  settings?: {
    displayMode: 'overlay';
    theme?: 'light' | 'dark';
    successUrl?: string;
  };
}

interface PaddleGlobal {
  Initialize: (options: {
    token: string;
    eventCallback?: (event: { name?: string; data?: unknown }) => void;
  }) => void;
  Checkout: {
    open: (options: PaddleCheckoutOpenOptions) => void;
    close?: () => void;
  };
}

declare global {
  interface Window {
    Paddle?: PaddleGlobal;
  }
}

const PADDLE_JS_SRC = 'https://cdn.paddle.com/paddle/v2/paddle.js';

let paddleScriptPromise: Promise<PaddleGlobal> | null = null;
let paddleInitialized = false;
let checkoutCompletedHandler: (() => void) | null = null;

function getPriceId(plan: PaidPlan, billingCycle: BillingCycle): string {
  const prices: Record<PaidPlan, Record<BillingCycle, string | undefined>> = {
    pro: {
      monthly: import.meta.env.VITE_PADDLE_PRICE_PRO_MONTHLY,
      annual: import.meta.env.VITE_PADDLE_PRICE_PRO_ANNUAL,
    },
    agency: {
      monthly: import.meta.env.VITE_PADDLE_PRICE_AGENCY_MONTHLY,
      annual: import.meta.env.VITE_PADDLE_PRICE_AGENCY_ANNUAL,
    },
  };
  return String(prices[plan][billingCycle] || '').trim();
}

function loadPaddleJs(): Promise<PaddleGlobal> {
  if (window.Paddle) return Promise.resolve(window.Paddle);
  if (paddleScriptPromise) return paddleScriptPromise;

  paddleScriptPromise = new Promise<PaddleGlobal>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = PADDLE_JS_SRC;
    script.async = true;
    script.onload = () => {
      if (window.Paddle) {
        resolve(window.Paddle);
      } else {
        paddleScriptPromise = null;
        reject(new Error('Paddle checkout could not be loaded. Please try again shortly.'));
      }
    };
    script.onerror = () => {
      paddleScriptPromise = null;
      reject(new Error('Paddle checkout could not be loaded. Please check your connection and try again.'));
    };
    document.head.appendChild(script);
  });
  return paddleScriptPromise;
}

/**
 * Open the Paddle overlay checkout for a paid plan.
 * Throws a clear, user-facing error when Paddle env vars are not set yet,
 * so the UI never silently falls back to another provider.
 */
export async function openPaddleCheckout(input: {
  plan: PaidPlan;
  billingCycle: BillingCycle;
  userId: string;
  email: string;
}): Promise<void> {
  const token = String(import.meta.env.VITE_PADDLE_CLIENT_TOKEN || '').trim();
  const priceId = getPriceId(input.plan, input.billingCycle);

  if (!token || !priceId) {
    throw new Error(
      'Online Paddle checkout is not configured yet. Please contact support or try again shortly.'
    );
  }

  const paddle = await loadPaddleJs();

  if (!paddleInitialized) {
    paddle.Initialize({
      token,
      eventCallback: (event) => {
        if (event?.name === 'checkout.completed' && checkoutCompletedHandler) {
          const handler = checkoutCompletedHandler;
          checkoutCompletedHandler = null;
          handler();
        }
      },
    });
    paddleInitialized = true;
  }

  const successUrl = `${window.location.origin}/?page=account&checkout=success&plan=${encodeURIComponent(
    input.plan
  )}&cycle=${encodeURIComponent(input.billingCycle)}`;

  // Redirect to the existing success banner once Paddle confirms completion.
  // The plan itself is activated server-side by the Paddle webhook.
  checkoutCompletedHandler = () => {
    window.location.href = successUrl;
  };

  paddle.Checkout.open({
    items: [{ priceId, quantity: 1 }],
    customer: input.email ? { email: input.email } : undefined,
    customData: {
      userId: input.userId,
      plan: input.plan,
      billingCycle: input.billingCycle,
    },
    settings: {
      displayMode: 'overlay',
      theme: 'dark',
    },
  });
}
