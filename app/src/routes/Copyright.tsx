import { Link } from 'react-router';
import { PostalAddress } from '../components/PostalAddress.js';
import { SupportEmail } from '../components/SupportEmail.js';

export function Copyright() {
  return (
    <main className="page page--narrow">
      <h1>Copyright Policy</h1>

      <section className="prose">
        <p className="prose__meta">Effective date: December 10, 2026</p>
        <p>
          The apps at chrisbridewell.dev let people upload images and publish projects and collections. Most
          uploaded artwork belongs to someone else, and uploading it requires the owner's permission. This page
          explains how to report content that infringes your copyright, how to respond if your content was
          removed, and what happens to accounts that infringe repeatedly. It follows the US Digital Millennium
          Copyright Act (17 U.S.C. 512).
        </p>
      </section>

      <section className="prose">
        <h2>Report infringing content</h2>
        <p>Send a written notice to the designated agent below. It must include:</p>
        <ol>
          <li>Your physical or electronic signature (typing your full name works for email).</li>
          <li>The copyrighted work you believe is infringed, or a list if there are several.</li>
          <li>
            The web address of each page or image that infringes, precise enough to find it (for example the
            public project's link or the image's link).
          </li>
          <li>Your name, postal address, phone number and email address.</li>
          <li>
            A statement that you have a good-faith belief that the use is not authorized by the copyright owner,
            its agent or the law.
          </li>
          <li>
            A statement that the information in the notice is accurate and, under penalty of perjury, that you
            are the copyright owner or are authorized to act for the owner.
          </li>
        </ol>
        <p>
          A notice that leaves out any of these may not be acted on. Sending a notice you know is false can make
          you liable for damages.
        </p>
        <h3>Designated agent</h3>
        <p>
          <PostalAddress />
          <br />
          Email: <SupportEmail />, subject "Copyright notice"
        </p>
      </section>

      <section className="prose">
        <h2>What happens next</h2>
        <p>
          The reported content is removed or made unavailable promptly, usually within 2 business days. The
          person who posted it is told what was removed and gets a copy of the notice, with your contact details
          as the law requires.
        </p>
      </section>

      <section className="prose">
        <h2>Counter-notice</h2>
        <p>
          If your content was removed and you believe that was a mistake or that you have the right to use it,
          send a counter-notice to the designated agent with:
        </p>
        <ol>
          <li>Your physical or electronic signature.</li>
          <li>What was removed and where it appeared before removal.</li>
          <li>
            A statement, under penalty of perjury, that you have a good-faith belief the content was removed by
            mistake or misidentification.
          </li>
          <li>
            Your name, address and phone number, and a statement that you consent to the jurisdiction of the
            federal district court for your address (or, if you are outside the US, any judicial district where
            the service provider may be found), and that you will accept service of process from the person who
            sent the original notice or their agent.
          </li>
        </ol>
        <p>
          The counter-notice is forwarded to the person who sent the original notice. The content is restored 10
          to 14 business days later unless they tell the designated agent that they have filed a court action to
          stop it.
        </p>
      </section>

      <section className="prose">
        <h2>Repeat infringers</h2>
        <p>
          An account that receives valid notices for infringing content more than twice, or once for clearly
          deliberate infringement, is closed. Notices withdrawn or overturned by a counter-notice do not count.
        </p>
      </section>

      <section className="prose">
        <h2>Other complaints</h2>
        <p>
          For content that is offensive, abusive or breaks the <Link to="/terms">Terms of Service</Link> in
          another way, use the "Report" link on the public page or email <SupportEmail />.
        </p>
      </section>
    </main>
  );
}
