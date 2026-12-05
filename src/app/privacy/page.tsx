import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, LOCATION, OPERATOR } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy | CivicKettle",
  description: "What CivicKettle collects about volunteers and coordinators, why, who sees it, and how to have it removed.",
};

export default function PrivacyPage() {
  return (
    <LegalPage kicker="Privacy" title="Privacy Policy" updated="December 4, 2026">
      <p className="ck-legal-lead">
        CivicKettle helps community organizations sign up volunteers, remind them, check them in, and count their hours. This page explains what information that takes and what happens to it.
      </p>
      <p>
        CivicKettle is operated by {OPERATOR}, based in {LOCATION}. In this policy, &quot;CivicKettle,&quot; &quot;we&quot; and &quot;us&quot; mean {OPERATOR}, who is responsible for the information described here.
      </p>

      <div className="ck-legal-short">
        <h2>The short version</h2>
        <ul>
          <li><strong>We collect what a sign-up sheet needs.</strong> A name, an email, the shift, and when someone checked in and out.</li>
          <li><strong>Among organizations, only the one you signed up with sees it.</strong> The companies that run our systems, and anyone you give an hours letter to, are covered below.</li>
          <li><strong>We never sell it or use it for ads.</strong> There are no advertising trackers anywhere on CivicKettle.</li>
          <li><strong>No analytics or advertising trackers on volunteer pages.</strong> The only cookie a volunteer gets remembers their sign-up so check-in takes one tap. Coordinators get one more, to stay signed in.</li>
          <li><strong>You can stop emails or have your information deleted.</strong> Every email has the link, and you can write to us at any time.</li>
        </ul>
      </div>

      <h2>What we collect, and why</h2>
      <div className="ck-legal-table" role="table" aria-label="What we collect, and why">
        <div role="row" className="h"><span role="columnheader">Who</span><span role="columnheader">What</span><span role="columnheader">Why</span></div>
        <div role="row"><span role="cell"><strong>Volunteers</strong></span><span role="cell">Name and email. A mobile number if you choose to give one.</span><span role="cell">To hold your spot and email your confirmation and reminders. The mobile number is only so the organization can reach you about the event. CivicKettle does not send text messages.</span></div>
        <div role="row"><span role="cell" /><span role="cell">The shifts you signed up for, whether you cancelled, and whether you confirmed you were coming.</span><span role="cell">So the organization knows who to expect.</span></div>
        <div role="row"><span role="cell" /><span role="cell">The times you checked in and out, and the hours that result.</span><span role="cell">So the organization can record and report volunteer hours.</span></div>
        <div role="row"><span role="cell" /><span role="cell">If you ask for an hours letter: a record of that letter, with your name, email, the hours and dates on it, and its code.</span><span role="cell">So the letter can be issued and later checked.</span></div>
        <div role="row"><span role="cell"><strong>Volunteers under 18</strong></span><span role="cell">That the volunteer is under 18 (no birthdate), plus a parent or guardian&apos;s name, email and consent, and the adult&apos;s mobile number if they choose to give one. A volunteer aged 13 to 17 can also give their own mobile number.</span><span role="cell">So an adult makes the sign-up and receives the emails.</span></div>
        <div role="row"><span role="cell"><strong>Coordinators</strong></span><span role="cell">Email and password. The password is stored by our sign-in provider as a one-way scramble, never as readable text.</span><span role="cell">To sign you in.</span></div>
        <div role="row"><span role="cell" /><span role="cell">Your organization&apos;s name, time zone and contact email, and the events, shifts, notes and messages you create.</span><span role="cell">To run your workspace.</span></div>
        <div role="row"><span role="cell" /><span role="cell">If you issue hours letters: your organization&apos;s mailing address and phone, and the name and title of the person who approves them.</span><span role="cell">To print on the letter.</span></div>
        <div role="row"><span role="cell" /><span role="cell">Any feedback note you send us from your workspace.</span><span role="cell">So we can read it and reply.</span></div>
        <div role="row"><span role="cell"><strong>Everyone</strong></span><span role="cell">Short-lived technical logs kept by our hosting provider: IP address, browser type, pages requested.</span><span role="cell">To keep the service working and secure.</span></div>
        <div role="row"><span role="cell" /><span role="cell">A scrambled record of sign-up, sign-in and similar attempts, made from the connection&apos;s address or the email typed. It can&apos;t be read back, and it is deleted after about two days.</span><span role="cell">To stop automated abuse of the forms.</span></div>
      </div>
      <p>We don&apos;t collect volunteers&apos; home addresses, anyone&apos;s payment details, birthdates or precise location.</p>

      <h2>Who can see it</h2>
      <ul>
        <li><strong>The organization you signed up with.</strong> Its coordinators see your sign-up, contact details, attendance and hours. Each organization agrees in our Terms of Use to use volunteers&apos; contact details only for its volunteer work. What it does with information outside CivicKettle is up to its own practices, and its email address is at the bottom of every sign-up page and every email.</li>
        <li><strong>The companies that run our systems</strong>, only so they can provide them: Supabase (database and sign-in), Vercel (website hosting), Resend (email delivery), GitHub (a private nightly backup copy of the database), Google (the Gmail inbox where messages sent to us arrive) and PostHog (visit counts, described below). They may process information in the United States and other countries where they operate.</li>
        <li><strong>Anyone you give an hours letter to.</strong> If you ask for a letter confirming your hours and the organization approves it, the letter carries a code. A person who has that code can open a page showing your name, the organization, your hours and the dates, so they can check the letter is real. Anyone who has the code can open that page, so give the letter only to people you want to see it. The code is twelve random characters and the page is kept out of search engines, so it cannot be found by guessing or searching. Before a letter is requested, the person asking is told this and has to agree. For a volunteer under 18, the person asking must be the parent or guardian. The organization can cancel a letter at any time.</li>
        <li><strong>Authorities</strong>, if the law requires it.</li>
      </ul>
      <p>We don&apos;t sell or rent personal information, we don&apos;t show ads, and we don&apos;t use volunteer contact details to promote anything.</p>

      <h2>Cookies and visit counts</h2>
      <ul>
        <li><strong>Coordinator sign-in cookie.</strong> Keeps a coordinator signed in.</li>
        <li><strong>Volunteer device memory.</strong> When you sign up, a cookie on your phone or computer remembers that sign-up for up to a year, so scanning the QR code at an event can check you in with one tap. It holds a private code for each sign-up, not your name or contact details. It is not used to follow you anywhere else, and you can clear it in your browser&apos;s settings.</li>
        <li><strong>Visit counts.</strong> On our own website and inside the coordinator workspace, we use PostHog to count page visits, and how many times the sign-up form on our homepage is submitted, so we can see which pages are used. It sets no cookies, does not record what you type or your screen, never receives the email address entered, and is not used for advertising. It is switched off on every volunteer page.</li>
        <li><strong>Do Not Track.</strong> We don&apos;t follow anyone across other websites, and no other company collects information about your activity over time on CivicKettle for its own purposes. Because of that, the site does not change how it behaves when a browser sends a &quot;Do Not Track&quot; signal.</li>
      </ul>

      <h2>Emails, and how to stop them</h2>
      <p>
        Every email sent for an organization has a link at the bottom to stop reminders and messages from that organization. It applies straight away, and you can turn emails back on from the same link.
        You&apos;ll still get a confirmation when you sign up or cancel, because that message is the record of what you did, and any email you ask for yourself, such as a check-in link or an hours letter.
      </p>

      <h2>Volunteers under 18</h2>
      <p>
        A parent or guardian signs up a volunteer under 18 and gives their own email address, so confirmations and reminders go to the adult. We don&apos;t knowingly collect contact details directly from a child under 13.
        If you believe a child signed up without a guardian, write to the organization or to us and the sign-up will be removed.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Sign-ups, attendance and hours are kept for as long as the organization uses CivicKettle, because organizations often report volunteer hours for past years.
        Information is deleted when the organization asks, when you ask, or when an organization closes its workspace. A nightly backup copy of the database is kept for up to 90 days, so deleted information can remain in those copies for that long before it is gone for good.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask to see the information held about you, have it corrected, or have it deleted. The organization you volunteered with keeps its own volunteer records, so asking it directly is quickest. You can also write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> from the email address you signed up with.
        We aim to answer within 30 days. If you write to us, we confirm the request came from you and let the organization know, because deleting your information also removes your recorded hours from its records. It is removed from the live system then, and from backup copies within 90 days.
      </p>

      <h2>Security</h2>
      <p>
        Information travels over an encrypted connection, passwords are stored as a one-way scramble, and the database is set up so that each organization&apos;s coordinators can reach only their own records. No system is perfectly secure.
        If we discover a security incident that may have exposed personal information, we will tell the affected organizations without unreasonable delay and give them what they need to respond. We will notify affected people and authorities where the law requires it.
      </p>

      <h2>Changes to this policy</h2>
      <p>If this policy changes in a way that matters, we&apos;ll update the date at the top and tell coordinators by email. We do that in advance whenever we can, and promptly afterward when a change is needed for legal or security reasons.</p>

      <h2>Contact</h2>
      <p>CivicKettle is operated by {OPERATOR}, {LOCATION}.<br />Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><br />Call or text <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a></p>
    </LegalPage>
  );
}
