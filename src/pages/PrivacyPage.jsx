import LegalLayout from '../components/LegalLayout'

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="August 3, 2026">
      <section>
        <p>
          This page explains what information Pesafy collects, why we collect it, and what you
          can do about it. We tried to write it the way we would want it explained to us, so if
          any part is confusing, that is on us and we would like to hear about it.
        </p>
      </section>

      <section>
        <h2>Information we collect</h2>
        <p>
          When you join the beta or the waitlist, we collect the email address you give us.
          That is all we ask for at that stage.
        </p>
        <p>
          Once you are using the app, we collect the mobile money messages you choose to
          forward and the receipts you choose to scan, since reading those is the whole point of
          the app. We also collect basic information about how the app is used, like which
          screens are opened, so we can tell what is working and what is confusing.
        </p>
      </section>

      <section>
        <h2>How we use it</h2>
        <p>
          We use your email to give you access to the beta, to let you know when a spot opens
          up if you are on the waitlist, and to reach out with important updates about the app.
          We use the messages and receipts you share to read the amount, the merchant, and the
          category, and to keep your Vikoba and budget figures accurate.
        </p>
        <p>
          We do not use your information to advertise to you, and we do not sell it to anyone.
        </p>
      </section>

      <section>
        <h2>Reading your messages with AI</h2>
        <p>
          To turn a message or a receipt into an actual entry, we send its content to an AI
          service that reads and sorts it for you. That content is used only to produce your
          entry, not to train a public model or to build a profile of you for any other purpose.
        </p>
      </section>

      <section>
        <h2>Who we share information with</h2>
        <p>
          We share what is needed with the AI providers and hosting services that make the app
          work, and with no one else. None of these providers are allowed to use your
          information for their own purposes.
        </p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <p>
          We keep your information for as long as you are using the app or on our beta or
          waitlist, and for a reasonable period after that in case you come back. If you ask us
          to delete your information, we will do so, aside from anything we are required to keep
          for legal reasons.
        </p>
      </section>

      <section>
        <h2>Your choices</h2>
        <p>
          You can ask to see what we have on file for you, ask us to correct it, or ask us to
          delete it entirely. You can also unsubscribe from any email at any time using the link
          in that email, or by writing to us directly.
        </p>
      </section>

      <section>
        <h2>Keeping your information secure</h2>
        <p>
          We take reasonable steps to protect your information, including limiting who on our
          side can access it. No system is perfectly safe, so we cannot promise it is
          impossible for something to go wrong, but we take this seriously and will tell you if
          anything affecting your information ever happens.
        </p>
      </section>

      <section>
        <h2>Children</h2>
        <p>
          Pesafy is not meant for anyone under 18, and we do not knowingly collect information
          from children.
        </p>
      </section>

      <section>
        <h2>Changes to this policy</h2>
        <p>
          If we change how we handle your information in a way that matters, we will update this
          page and let you know through the app or by email.
        </p>
      </section>

      <section>
        <h2>Getting in touch</h2>
        <p>
          Questions about your information or this policy? Reach us at hello@pesafy.xyz.
        </p>
      </section>
    </LegalLayout>
  )
}
