import { ExternalLink } from '../components/ExternalLink.js';
import { SupportEmail } from '../components/SupportEmail.js';

export function Refunds() {
  return (
    <main className="page page--narrow">
      <h1>Refund Policy</h1>

      <section className="prose">
        <p className="prose__meta">Effective date: December 10, 2026</p>
        <p>
          Paid plans for the apps at chrisbridewell.dev are sold through Paddle.com, which is the Merchant of
          Record for all orders and processes every refund.
        </p>
      </section>

      <section className="prose">
        <h2>30-day refunds</h2>
        <p>
          If you are not happy with a paid plan, you can get a full refund within 30 days of the payment, for
          the first purchase and for each renewal. No reason is needed.
        </p>
      </section>

      <section className="prose">
        <h2>How to ask for a refund</h2>
        <ul>
          <li>
            Go to <ExternalLink href="https://paddle.net">paddle.net</ExternalLink>, look up your order with the
            email you paid with, and request a refund; or
          </li>
          <li>
            email <SupportEmail /> from the email you paid with, with the subject "Refund".
          </li>
        </ul>
        <p>
          Refunds go back to the original payment method. Paddle usually processes them within a few business
          days; your bank may take longer to show them.
        </p>
      </section>

      <section className="prose">
        <h2>After a refund</h2>
        <p>
          A refunded plan ends straight away and the account returns to the free plan. Nothing is deleted:
          content above the free plan's limits becomes read-only and can still be viewed, exported and deleted.
        </p>
      </section>

      <section className="prose">
        <h2>After 30 days</h2>
        <p>
          Payments older than 30 days are generally not refunded, but cancelling stops all future charges and
          you keep the plan until the end of the period you paid for. If something went wrong (a charge you did
          not expect, an outage, a feature that stopped working), email <SupportEmail /> and it will be looked at
          case by case.
        </p>
      </section>

      <section className="prose">
        <h2>Your legal rights</h2>
        <p>
          This policy does not limit any refund or cancellation rights you have under the law where you live.
        </p>
      </section>
    </main>
  );
}
