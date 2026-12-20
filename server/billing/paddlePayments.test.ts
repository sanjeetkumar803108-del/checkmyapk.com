import assert from 'node:assert/strict';
import crypto from 'crypto';
import {
  getPaddleBillingStatus,
  resolvePlanFromPriceId,
  unwrapPaddleWebhook,
  verifyPaddleSignature,
} from './paddlePayments.ts';

const secret = 'pdl_ntfset_test_secret_for_local_tests_only';
const body = JSON.stringify({
  event_id: 'evt_test123',
  event_type: 'subscription.created',
  data: { id: 'sub_test123', customer_id: 'ctm_test123', status: 'active' },
});

function sign(rawBody: string, ts: number, key = secret): string {
  const h1 = crypto.createHmac('sha256', key).update(`${ts}:${rawBody}`).digest('hex');
  return `ts=${ts};h1=${h1}`;
}

const now = Math.floor(Date.now() / 1000);

// Valid signature passes and unwraps.
assert.equal(
  verifyPaddleSignature({ rawBody: body, signatureHeader: sign(body, now), secret }),
  true,
  'valid signature should pass'
);
const event = unwrapPaddleWebhook(body, sign(body, now), { PADDLE_WEBHOOK_SECRET: secret });
assert.equal(event.event_type, 'subscription.created');

// Tampered body fails.
assert.equal(
  verifyPaddleSignature({ rawBody: body.replace('active', 'canceled'), signatureHeader: sign(body, now), secret }),
  false,
  'tampered body should fail'
);

// Wrong secret fails.
assert.equal(
  verifyPaddleSignature({ rawBody: body, signatureHeader: sign(body, now, 'wrong-secret'), secret }),
  false,
  'wrong secret should fail'
);

// Stale timestamp fails even with a correct signature.
assert.equal(
  verifyPaddleSignature({ rawBody: body, signatureHeader: sign(body, now - 3600), secret }),
  false,
  'stale timestamp should fail'
);

// Missing/garbage header fails.
assert.equal(verifyPaddleSignature({ rawBody: body, signatureHeader: undefined, secret }), false);
assert.equal(verifyPaddleSignature({ rawBody: body, signatureHeader: 'garbage', secret }), false);

// Price ID -> plan/cycle mapping.
const env = {
  VITE_PADDLE_CLIENT_TOKEN: 'live_test_token',
  VITE_PADDLE_PRICE_PRO_MONTHLY: 'pri_pro_monthly',
  VITE_PADDLE_PRICE_PRO_ANNUAL: 'pri_pro_annual',
  VITE_PADDLE_PRICE_AGENCY_MONTHLY: 'pri_agency_monthly',
  VITE_PADDLE_PRICE_AGENCY_ANNUAL: 'pri_agency_annual',
  PADDLE_WEBHOOK_SECRET: secret,
};
assert.deepEqual(resolvePlanFromPriceId('pri_pro_monthly', env), { plan: 'pro', billingCycle: 'monthly' });
assert.deepEqual(resolvePlanFromPriceId('pri_pro_annual', env), { plan: 'pro', billingCycle: 'annual' });
assert.deepEqual(resolvePlanFromPriceId('pri_agency_monthly', env), { plan: 'agency', billingCycle: 'monthly' });
assert.deepEqual(resolvePlanFromPriceId('pri_agency_annual', env), { plan: 'agency', billingCycle: 'annual' });
assert.equal(resolvePlanFromPriceId('pri_unknown', env), null);
assert.equal(resolvePlanFromPriceId('', env), null);
assert.equal(resolvePlanFromPriceId(null, env), null);

// Status reports booleans only, never values.
const status = getPaddleBillingStatus(env);
assert.equal(status.configured, true);
assert.equal(status.checkoutConfigured, true);
assert.ok(!JSON.stringify(status).includes('live_test_token'));
assert.ok(!JSON.stringify(status).includes(secret));
assert.equal(getPaddleBillingStatus({}).configured, false);

console.log('paddlePayments tests: all passed');
