import { Link } from 'react-router';
import { ExternalLink } from '../components/ExternalLink.js';
import { PostalAddress } from '../components/PostalAddress.js';
import { SupportEmail } from '../components/SupportEmail.js';

export function Terms() {
  return (
    <main className="page page--narrow">
      <h1>Terms of Service</h1>

      <section className="prose">
        <p className="prose__meta">Effective date: December 10, 2026</p>
        <p>
          These terms are an agreement between you and Christopher Bridewell ("Chris"), a sole proprietor in
          Kentucky, United States ("I", "me"), who builds and runs the apps published at chrisbridewell.dev:
          Poster Walls Editor, Household Manager, Collectible Catalog, Open World Baseball Sim and Photo Swiper
          (the "apps"), on their websites, in their Android apps and through their AI assistant connectors. By
          creating an account or using an app, you agree to these terms. If you do not agree, do not use the
          apps.
        </p>
      </section>

      <section className="prose">
        <h2>Who can use the apps</h2>
        <p>
          You must be at least 13 years old. If you are under 18, you need a parent or guardian's permission to
          buy a paid plan. You may not use the apps where the law forbids it.
        </p>
      </section>

      <section className="prose">
        <h2>Your account</h2>
        <p>
          One account works in every app. Keep your password private; you are responsible for what happens
          under your account. Tell me at <SupportEmail /> if you think someone else has used it.
        </p>
        <p>
          You can delete your account at any time from each app's account page or its <code>/delete-account</code>{' '}
          page, as described in the <Link to="/privacy#delete-your-account">Privacy Policy</Link>.
        </p>
      </section>

      <section className="prose">
        <h2>Free plans and limits</h2>
        <p>
          Every app can be used for free. Free plans have limits on how much you can create and store, shown in
          each app. Limits exist to keep the apps fast and affordable to run, and they may change. When a limit
          is lowered or a paid plan ends, nothing you made is deleted: anything above the limit becomes
          read-only, and you can still view, export and delete it.
        </p>
      </section>

      <section className="prose">
        <h2>Paid plans</h2>
        <p>
          Some apps offer a paid plan. Poster Walls Editor offers <strong>Pro</strong>, which raises its limits,
          at the prices shown on its pricing page (at launch, $4 a month or $36 a year, in US dollars).
        </p>
        <ul>
          <li>
            <strong>Reseller.</strong> Our order process is conducted by our online reseller Paddle.com.
            Paddle.com is the Merchant of Record for all our orders. Paddle handles payment, billing, receipts,
            sales tax and VAT, and customer service for payments, and its{' '}
            <ExternalLink href="https://www.paddle.com/legal/buyer-terms">Buyer Terms</ExternalLink> also apply
            to your purchase.
          </li>
          <li>
            <strong>Taxes.</strong> Paddle adds any sales tax or VAT due where you live at checkout.
          </li>
          <li>
            <strong>Automatic renewal.</strong> A paid plan renews automatically at the end of each monthly or
            yearly period, and the card or payment method on file is charged the then-current price, until you
            cancel. Your renewal date is shown in the app and in Paddle's emails.
          </li>
          <li>
            <strong>Cancelling.</strong> You can cancel at any time from the app's account page ("Manage
            billing") or at <ExternalLink href="https://paddle.net">paddle.net</ExternalLink>. Cancelling stops
            the next renewal; you keep the paid plan until the end of the period you paid for, and then return
            to the free plan.
          </li>
          <li>
            <strong>Refunds.</strong> See the <Link to="/refunds">Refund Policy</Link>.
          </li>
          <li>
            <strong>Price changes.</strong> I will email you at least 30 days before a new price applies to your
            plan. The new price applies from your next renewal after that notice; you can cancel before then.
          </li>
          <li>
            <strong>Failed payments.</strong> If a renewal payment fails and is not fixed, the paid plan ends and
            the account returns to the free plan.
          </li>
          <li>
            <strong>Changes to what a plan includes.</strong> I may change features and limits. If a change
            significantly reduces what a paid plan includes during a period you paid for, you can ask for a
            prorated refund for the rest of that period.
          </li>
        </ul>
      </section>

      <section className="prose">
        <h2>Your content</h2>
        <p>
          You keep ownership of everything you put into the apps: projects, posters, images, collections, tasks
          and the rest ("your content"). You give me a worldwide, non-exclusive, royalty-free license to store,
          copy, resize, re-encode, display and transmit your content only as needed to run the apps for you,
          and, for anything you choose to make public, to show it to anyone. The license ends when you delete
          the content or your account, except for copies in backups that expire on the schedule in the Privacy
          Policy.
        </p>
        <p>
          You promise that you have the rights to everything you upload or publish, and that it does not break
          the law or anyone else's rights. Most posters and artwork belong to their artists: only upload images
          you own or have permission to use, and keep projects private if you are not sure.
        </p>
      </section>

      <section className="prose">
        <h2>Public content</h2>
        <p>
          Projects and collections are private unless you make them public. Public content can be seen by
          anyone, without signing in, and may be shown in each app's public browse pages. You can make it
          private again at any time. An image in a private project can be opened by anyone who has its exact
          web address, so do not upload anything you need to keep secret.
        </p>
      </section>

      <section className="prose">
        <h2>Copyright complaints</h2>
        <p>
          If you believe content in an app infringes your copyright, follow the{' '}
          <Link to="/copyright">Copyright Policy</Link>. Accounts that repeatedly infringe will be closed.
        </p>
      </section>

      <section className="prose">
        <h2>Acceptable use</h2>
        <p>Do not use the apps to:</p>
        <ul>
          <li>
            upload or share anything illegal, infringing, sexually explicit, hateful or harassing, or anything
            that invades someone's privacy;
          </li>
          <li>
            try to get around plan limits, rate limits or security, or access anyone else's account or data;
          </li>
          <li>
            scrape the apps, overload them, or use automated tools in ways that are not the apps' own connectors
            or published interfaces;
          </li>
          <li>upload malware, or use the apps to send spam;</li>
          <li>resell or rent access to the apps.</li>
        </ul>
      </section>

      <section className="prose">
        <h2>AI assistant connectors</h2>
        <p>
          Some apps can be connected to an AI assistant such as Claude, ChatGPT or Gemini. The assistant acts on
          your instructions with your account's access, and these terms apply to what it does. The assistant
          provider's own terms and privacy policy govern the assistant itself.
        </p>
      </section>

      <section className="prose">
        <h2>Suspension and termination</h2>
        <p>
          I may suspend or close an account, or remove content, that breaks these terms or the law, or that puts
          the apps or other users at risk. Where I can, I will tell you why first. If I close a paid account for
          a reason other than a breach of these terms, I will refund the unused part of the current period. I
          may also stop offering an app; if I do, I will give at least 30 days' notice, time to export your
          content, and a prorated refund of any unused paid period.
        </p>
      </section>

      <section className="prose">
        <h2>The apps are provided as-is</h2>
        <p>
          The apps are provided "as is" and "as available". To the extent the law allows, I make no warranties,
          express or implied, including that the apps will be uninterrupted, error-free or fit for a particular
          purpose, or that content will never be lost. Keep your own copies of anything important: each app's
          export features are there for that.
        </p>
      </section>

      <section className="prose">
        <h2>Limitation of liability</h2>
        <p>
          To the extent the law allows, I am not liable for any indirect, incidental, special, consequential or
          punitive damages, or for lost data, profits or revenue, arising from your use of the apps. My total
          liability for any claim relating to the apps is limited to the greater of the amount you paid me for
          the apps in the 12 months before the claim and US $50. Some places do not allow these limits, so they
          may not all apply to you. Nothing in these terms limits liability that cannot be limited by law.
        </p>
      </section>

      <section className="prose">
        <h2>Changes to these terms</h2>
        <p>
          When these terms change, the effective date above changes. For a significant change, I will announce
          it in the apps or by email at least 14 days before it takes effect. Continuing to use the apps after
          that means you accept the new terms.
        </p>
      </section>

      <section className="prose">
        <h2>Governing law</h2>
        <p>
          These terms are governed by the laws of the Commonwealth of Kentucky, United States, without regard to
          its conflict-of-law rules. Any dispute will be handled in the state or federal courts located in
          Kentucky, unless the law where you live gives you the right to bring it in your local courts.
        </p>
      </section>

      <section className="prose">
        <h2>Contact</h2>
        <p>
          <PostalAddress />
          <br />
          <SupportEmail />
        </p>
      </section>
    </main>
  );
}
