import { ExternalLink } from '../components/ExternalLink.js';
import { PostalAddress } from '../components/PostalAddress.js';
import { SupportEmail } from '../components/SupportEmail.js';
import { deleteAccountPages } from '../content/deleteAccountPages.js';

export function Privacy() {
  return (
    <main className="page page--narrow">
      <h1>Privacy Policy</h1>

      <section className="prose">
        <p className="prose__meta">Effective date: January 2, 2027</p>
        <p>
          This policy covers the apps published by Christopher Bridewell at chrisbridewell.dev, on their
          websites and in their Android apps: Household Manager, Collectible Catalog, Open World Baseball
          Sim, Poster Walls Editor and Photo Swiper, and the Guitar Tuner Android app. It explains what each app collects, why, who processes it, and how
          to delete it.
        </p>
        <p>
          These apps are run by Christopher Bridewell, a sole proprietor in Kentucky, United States, who decides
          how your personal data is used (the "controller"). Contact details are at the end of this policy.
        </p>
        <p>
          The short version: each app stores what you put into it so it can show it back to you and anyone
          you choose to share it with. There are no ads. Your data is not sold, and it is not used to train
          AI models.
        </p>
      </section>

      <section className="prose">
        <h2>One account for every app</h2>
        <p>
          All the apps share one sign-in service. An account you create in one app works in the others.
          The account itself holds your email address, a hashed password managed by Amazon Cognito, and
          whether your email is verified. Signing in keeps a session token on your device so you stay
          signed in.
        </p>
      </section>

      <section className="prose">
        <h2>What each app collects</h2>

        <h3>Household Manager</h3>
        <ul>
          <li>
            The households you belong to, and everything members add to them: tasks and due dates,
            checklists, notes, links and board settings.
          </li>
          <li>Email addresses you invite to a household, kept until the invite is accepted or revoked.</li>
          <li>
            Reminder settings. Reminders are delivered by email and, in the Android app, by push
            notification. A push notification includes the task's title.
          </li>
          <li>A push notification token for each device where you allow notifications.</li>
          <li>
            If you pair a wall display, a record of that device with a hashed credential and a shortened
            description of its browser.
          </li>
          <li>
            If you connect Google Calendar: an encrypted authorization token for the connected Google
            account, the email address of that account, and the calendars you choose. Calendar events are
            read live from Google to show them in the app and are not stored separately. If you turn on
            task syncing, the app creates and updates calendar events that mirror your tasks. Household
            Manager's use of information received from Google APIs follows the{' '}
            <ExternalLink href="https://developers.google.com/terms/api-services-user-data-policy">
              Google API Services User Data Policy
            </ExternalLink>
            , including its Limited Use requirements.
          </li>
          <li>
            If you accept analytics, usage statistics through Google Analytics for Firebase: which screens
            are opened and when a few kinds of action happen (a board opened or created, a task created or
            completed, a checklist item added or checked). See <a href="#analytics">Analytics and cookies</a>.
          </li>
        </ul>

        <h3>Collectible Catalog</h3>
        <ul>
          <li>
            Your collections and their items: names, statuses, quantities, values, value history, notes,
            custom fields and photos.
          </li>
          <li>
            Photos you upload. Each upload is resized and re-encoded, and the original file is deleted. A
            photo is deleted once no item uses it.
          </li>
          <li>Account settings: display name, currency and theme.</li>
          <li>
            Without an account, your collection, its photos and your currency and theme are kept only on your
            device, in the browser's storage on the website or in the Android app's storage, and are not sent
            to the app's servers. Clearing the browser's or app's data deletes them. Catalog lookups send only
            the filters you pick. If you sign in on that device, you can move the collection into your
            account, which uploads it.
          </li>
          <li>
            Collections are private unless you make one public. A public collection, its items, photos and
            value history (unless you hide values) and your display name can be seen by anyone, without
            signing in.
          </li>
          <li>
            Optional catalog lookups fill items from a public reference catalog. Lookup data comes from that
            catalog, not from you.
          </li>
          <li>
            If you accept analytics, which screens are opened, through Google Analytics. See{' '}
            <a href="#analytics">Analytics and cookies</a>.
          </li>
          <li>
            If you send feedback or suggest a theme, the email address you enter and your message. See{' '}
            <a href="#feedback">Feedback</a>.
          </li>
        </ul>

        <h3>Open World Baseball Sim</h3>
        <ul>
          <li>
            The game is playable without an account. If you sign in, the app stores your saved game
            profiles: game progress, settings and statistics.
          </li>
          <li>
            The device remembers the last profile you played. Nothing else is stored on the device beyond
            normal game data.
          </li>
          <li>
            If you accept analytics, which screens are opened, through Google Analytics. See{' '}
            <a href="#analytics">Analytics and cookies</a>.
          </li>
        </ul>

        <h3>Poster Walls Editor</h3>
        <ul>
          <li>Your projects, walls, posters and their positions, sizes and colors.</li>
          <li>
            You can use it without an account. Projects you make that way, with their pictures and finished wall
            photos, are saved only in your browser, or on your phone in the Android app, and are not sent to the
            app's servers. If you sign in and choose Move to my account, they are uploaded and handled as below.
            Clearing the browser's or the app's data deletes them.
          </li>
          <li>
            Images you upload. Each upload is resized and re-encoded, and the original file is deleted. An
            image is deleted once no poster uses it and when its project is deleted.
          </li>
          <li>
            Photos of a finished wall, if you add one. Each is resized and re-encoded like other uploads, and is
            deleted when you remove or replace it, or when its wall or project is deleted.
          </li>
          <li>
            Projects are private unless you make one public. A public project, its walls, its images and its
            finished wall photos can be seen by anyone, without signing in. An image in a private project can be opened by anyone who
            has its exact web address.
          </li>
          <li>
            On the website, if you accept analytics, which screens are opened and how often a few kinds of
            action happen, through Google Analytics. The Android app sends no analytics. See{' '}
            <a href="#analytics">Analytics and cookies</a>.
          </li>
          <li>
            If you report a public project, the report is an email you send to <SupportEmail />, so it holds
            your email address and what you write. A reported project can be made private by the operator.
          </li>
          <li>
            If you send feedback, the email address you enter and your message. See{' '}
            <a href="#feedback">Feedback</a>.
          </li>
          <li>
            If you buy Pro: your plan, its status and renewal date, and the customer and subscription IDs that
            Paddle assigns, so the app knows to give you Pro. Card and bank details go to Paddle only and are
            never seen or stored by the app.
          </li>
        </ul>

        <h3>Photo Swiper</h3>
        <ul>
          <li>
            Your settings (batch size and reminder schedule), where your next batch starts, and totals of
            batches finished and items kept and deleted.
          </li>
          <li>
            If you connect Google Photos, a Google access grant for the read-only Google Photos Picker
            permission. With it the app sees only the photos and videos you pick in Google's picker, never
            the rest of your library, and it cannot delete anything. Disconnecting in Settings or deleting
            your account revokes it.
          </li>
          <li>
            Picked photos and videos are downloaded from Google to your device and kept there only until the
            batch is finished. They are not stored on the app's servers. If your device cannot load a photo
            from Google directly, the app's server fetches it for you and passes it on without keeping it.
          </li>
          <li>
            Your keep and delete choices stay on your device. The app gives you a list, and you delete the
            photos yourself in Google Photos.
          </li>
          <li>
            Reminders in the Android app are notifications scheduled on your device. If you accept analytics,
            which screens are opened, through Google Analytics. See <a href="#analytics">Analytics and cookies</a>.
          </li>
          <li>
            Photo Swiper's use of information received from Google APIs adheres to the Google API Services
            User Data Policy, including the Limited Use requirements.
          </li>
        </ul>

        <h3 id="guitar-tuner">Guitar Tuner</h3>
        <ul>
          <li>
            Guitar Tuner has no account and stores nothing about you on any server. It keeps the tunings you
            add, the tuning you last chose and your analytics choice on your device.
          </li>
          <li>
            It uses your phone's microphone while the tuner is on, to hear the note you play. The sound is
            analyzed on your phone as it comes in and is never recorded, saved or sent anywhere. The
            microphone stops when you press Stop or leave the app.
          </li>
          <li>
            If you accept analytics, that the tuner screen was opened, through Google Analytics. See{' '}
            <a href="#analytics">Analytics and cookies</a>.
          </li>
        </ul>

        <h3 id="calorie-counter">Calorie Counter</h3>
        <ul>
          <li>
            Calorie Counter is invite only: only accounts the developer adds can use it. It does not use
            Google Analytics.
          </li>
          <li>
            Your profile for working out targets: sex, birth date, height, activity level, goal, units, time
            zone and any targets you set yourself.
          </li>
          <li>
            The food you log (name, meal, date, time, calories and protein), your saved meals and their sides,
            meals you are partway through, and the weights you enter.
          </li>
          <li>
            If you connect Garmin Connect, the personal API key you create in Garmin, stored encrypted, and
            the daily summaries Garmin returns for your account. The app uses their calories burned; the
            summary it keeps can also hold other figures Garmin includes, such as steps and heart rate.
            Disconnecting in Settings or deleting your account deletes the key. Garmin's own privacy policy
            covers what Garmin does with your data.
          </li>
          <li>
            Reminders in the Android app are notifications scheduled on your device and are not sent to the
            app's servers.
          </li>
        </ul>

        <h3>Every app</h3>
        <ul>
          <li>
            Requests to the apps' servers are logged, including the time, the address requested and
            technical details such as an IP address, so problems can be found and abuse can be stopped. Logs
            are kept for about a month.
          </li>
          <li>
            The apps do not collect your location, contacts or phone number, or files beyond the photos and
            images you choose to upload or pick. Card and bank details for paid plans are collected by Paddle,
            never by the apps.
          </li>
        </ul>
      </section>

      <section className="prose" id="analytics">
        <h2>Analytics and cookies</h2>
        <p>
          This website, the apps above except Calorie Counter, AI Playground and Servers for Minecraft use Google Analytics to count which
          screens are opened and, in some apps, how often a few kinds of action happen. It only runs after you
          press Accept on the banner shown the first time you open a site or app. If you decline, or never
          choose, nothing is sent to Google Analytics and no analytics cookies are set.
        </p>
        <ul>
          <li>
            What is sent: the kind of screen opened (for example "/servers/:id", never the real address or
            ID), your device and browser type, and an approximate location that Google Analytics works out
            from your IP address. Never names, email addresses or anything you type.
          </li>
          <li>
            On the websites, Google Analytics sets <code>_ga</code> cookies that tell repeat visits apart, for up to
            2 years. The Android apps keep a similar identifier inside the app.
          </li>
          <li>
            Advertising features, Google signals and ad personalization are turned off. Google Analytics keeps
            the data for up to 14 months.
          </li>
          <li>
            You can change your choice at any time with the Cookie settings link in a site's footer or an app's
            settings. The choice is saved on that device, for that site or app.
          </li>
        </ul>
        <p>
          The apps also keep things on your device that they need to work, such as your sign-in session, theme
          and your analytics choice. These are not used for analytics and need no consent.
        </p>
      </section>

      <section className="prose" id="feedback">
        <h2>Feedback</h2>
        <p>
          Collectible Catalog and Poster Walls Editor have a Feedback page, and Collectible Catalog's theme
          editor has a Suggest a theme form. What you send there is emailed to the developer with the email
          address you enter, so a reply can come back to you, and your account ID if you are signed in. The
          apps do not keep the message. To limit abuse, each app keeps a one-way hash of your IP address for
          one day; the address itself is not stored. The email is kept in the developer's inbox for as long
          as it is needed to answer you, and you can ask for it to be deleted at <SupportEmail />.
        </p>
      </section>

      <section className="prose">
        <h2>Connecting an AI assistant</h2>
        <p>
          Several apps can be connected to an AI assistant such as Claude. When you connect one, you sign in
          with your account and the assistant reads and changes your data in that app on your behalf, only
          when you ask it to. What the assistant does with that data is governed by the assistant
          provider's own privacy policy.
        </p>
      </section>

      <section className="prose">
        <h2>Paid plans</h2>
        <p>
          Paid plans are sold by Paddle.com, which acts as the Merchant of Record: it is the seller of record
          for your order, takes payment, charges and pays sales tax and VAT, sends receipts and handles refunds.
          When you buy a plan, you give Paddle your name, email address, country and postal code, and your
          payment details, and Paddle handles them under its own{' '}
          <ExternalLink href="https://www.paddle.com/legal/privacy">privacy notice</ExternalLink>.
        </p>
        <p>
          Paddle tells the app which account bought which plan, the plan's status and renewal date, and its own
          customer and subscription IDs. The app uses these only to give you the plan you paid for and to answer
          billing questions.
        </p>
      </section>

      <section className="prose">
        <h2>Who processes your data</h2>
        <ul>
          <li>
            <strong>Amazon Web Services</strong> hosts the apps and stores all app data, uploaded images and
            accounts, in the United States. It also sends account and reminder email.
          </li>
          <li>
            <strong>Google Firebase</strong> delivers Household Manager's push notifications.
          </li>
          <li>
            <strong>Google Analytics</strong> counts screen and action statistics for the people who accept
            analytics, through Firebase for Household Manager.
          </li>
          <li>
            <strong>Google Calendar</strong>, only for Household Manager households that connect it.
          </li>
          <li>
            <strong>Google Photos</strong>, only for Photo Swiper users who connect it.
          </li>
          <li>
            <strong>Garmin Connect</strong>, only for Calorie Counter users who connect it. The app reads from
            Garmin and sends Garmin nothing but the key.
          </li>
          <li>
            <strong>Paddle.com</strong> sells paid plans as the Merchant of Record and processes payments,
            taxes, receipts and refunds. Paddle receives the details you enter at checkout and the email address
            of your account.
          </li>
        </ul>
        <p>
          These services process data on the developer's behalf, except Paddle, which also uses checkout and
          payment data for its own legal duties as the seller of record (tax, fraud prevention and accounting).
          No data is sold, rented or shared with anyone for their own purposes, and there is no advertising.
        </p>
      </section>

      <section className="prose">
        <h2>How long data is kept</h2>
        <ul>
          <li>Account and app data are kept until you delete them or delete your account.</li>
          <li>
            Uploaded images are deleted when nothing uses them. Deleted images can remain in storage for up
            to 7 days.
          </li>
          <li>Database backups keep deleted data for up to 35 days before it is gone for good.</li>
          <li>Server logs are kept for about a month.</li>
          <li>
            Records of paid plans (plan, dates, amounts and Paddle's IDs) are kept for as long as tax and
            accounting law requires, usually up to 7 years, even after the account is deleted. Paddle keeps its
            own records under its privacy notice.
          </li>
        </ul>
      </section>

      <section className="prose" id="delete-your-account">
        <h2>Delete your account</h2>
        <p>
          You can delete individual items, collections, projects, boards and households in each app at any
          time.
        </p>
        <p>
          To delete your whole account and all of its data in every app, sign in on any app's delete account
          page and confirm. The same option is at the bottom of each app's account or profile page. Your
          data is removed from every app, then the account itself is deleted. Copies in backups are gone
          within 35 days.
        </p>
        <p>
          Deleting your account cancels any paid plan's next renewal. Billing records that the law requires to
          be kept are kept as described under "How long data is kept".
        </p>
        <ul>
          {deleteAccountPages.map((page) => (
            <li key={page.url}>
              {page.app}: <ExternalLink href={page.url}>{page.url.replace('https://', '')}</ExternalLink>
            </li>
          ))}
        </ul>
        <p>
          If you can't sign in, email <SupportEmail /> from the address you sign in with, with the subject
          "Delete my account". The account and all of its data are deleted within 30 days, and you get a
          reply when it is done. If you connected Google Calendar or Google Photos, you can also remove the
          app's access in your Google Account's security settings.
        </p>
        <p>To delete only some of your data without deleting the account, email the same address and say what to delete.</p>
      </section>

      <section className="prose">
        <h2>Your choices and rights</h2>
        <ul>
          <li>Accept or decline analytics, and change that choice at any time with Cookie settings.</li>
          <li>Keep collections and projects private, or make public ones private again.</li>
          <li>
            Export: Collectible Catalog exports each collection as a CSV file, and its Download a backup
            gives one file with your settings and every collection, including photos kept on your device,
            which the app can restore. Poster Walls Editor's Download
            my data, on the Account page, gives a file with your account, plan and every project you own,
            with uploaded images listed as links, and its Export button saves one project with its pictures as
            a file on your device, which Import projects reads back. For a copy of anything else, email{' '}
            <SupportEmail />.
          </li>
          <li>
            Depending on where you live, you may have the right to access, correct, delete or export your
            personal data, or to object to how it is used. Email <SupportEmail /> and the request will be
            answered within 30 days.
          </li>
        </ul>
      </section>

      <section className="prose">
        <h2>Security</h2>
        <p>
          All traffic to the apps is encrypted with HTTPS. Data is encrypted at rest by AWS. Passwords are
          handled by Amazon Cognito and are never seen by the apps. The developer can access account data when
          needed to provide support, fix problems, keep the apps secure or meet legal requirements, and does
          not look at it otherwise. Access to the servers and database is limited to the developer and
          protected with multi-factor sign-in.
        </p>
      </section>

      <section className="prose">
        <h2>Children</h2>
        <p>
          The apps are not directed to children under 13, and accounts may not be created by anyone under
          13. If you believe a child under 13 has created an account, email <SupportEmail /> and it will be
          deleted.
        </p>
      </section>

      <section className="prose">
        <h2>Changes to this policy</h2>
        <p>
          When this policy changes, the effective date above changes. Significant changes are announced in
          the apps before they take effect.
        </p>
      </section>

      <section className="prose">
        <h2>Contact</h2>
        <p>
          <PostalAddress />
          <br />
          <SupportEmail /> (privacy questions and requests too)
        </p>
      </section>
    </main>
  );
}
