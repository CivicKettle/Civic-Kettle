import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { OPERATOR } from "@/lib/contact";
import { PILOT_UNTIL, TRIAL_DAYS } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Terms of Use | CivicKettle",
  description: "The terms for organizations and volunteers using CivicKettle.",
};

const CONTACT = "civickettle@gmail.com";
const PILOT_DAY = new Date(`${PILOT_UNTIL}T12:00:00-08:00`).toLocaleDateString("en-US", { timeZone: "America/Los_Angeles", year: "numeric", month: "long", day: "numeric" });

export default function TermsPage() {
  return (
    <LegalPage kicker="Terms" title="Terms of Use" updated="December 4, 2026">
      <p className="ck-legal-lead">
        These terms cover the CivicKettle website and the volunteer sign-up, reminder, check-in and hours tools that run on it. A coordinator agrees to these terms and to the <a href="/privacy">Privacy Policy</a> by ticking the agreement box when creating a workspace. A volunteer, or the parent or guardian signing up a volunteer under 18, agrees by submitting the sign-up form, which says so directly above the button. We keep a record of each agreement. If you don&apos;t agree, please don&apos;t use CivicKettle.
      </p>
      <p>
        CivicKettle is operated by {OPERATOR}, based in Orange County, California. In these terms, &quot;CivicKettle,&quot; &quot;we&quot; and &quot;us&quot; mean {OPERATOR}.
      </p>

      <h2>What CivicKettle is</h2>
      <p>
        CivicKettle is software that organizations use to manage their own volunteers. We provide the tool. The organization runs its events, chooses its volunteers and is responsible for them.
        We aren&apos;t a party to the arrangement between an organization and a volunteer, and we don&apos;t supervise, screen or vouch for either.
      </p>

      <h2>An early product</h2>
      <p>
        CivicKettle is new and still changing. Features may be added, changed or removed, and there may be interruptions. We&apos;ll try to give notice of changes that affect how you work.
      </p>

      <h2>Cost</h2>
      <p>
        Volunteers never pay to use CivicKettle. CivicKettle is in a limited pilot through {PILOT_DAY}. It is free for every organization taking part, with no card and nothing that renews. We are inviting a small number of organizations and may limit new workspaces during the pilot.
        Outside the pilot, a new organization can use CivicKettle free for {TRIAL_DAYS} days. After that our planned price is $19 a month, or $150 a year, and we will set out the payment terms before offering a paid plan.
        Nothing is charged automatically: we don&apos;t ask for a card to start, and an organization is not charged unless it has agreed to continue.
      </p>

      <h2>If you coordinate volunteers</h2>
      <ul>
        <li>Give accurate information about your organization, and create a workspace only if you are authorized to accept these terms for it. Keep your sign-in email and password secure. You and your organization are responsible for what happens in your workspace.</li>
        <li>Use volunteers&apos; contact details only for your volunteer work. Messages you send through CivicKettle should be about your events and shifts, not advertising or fundraising appeals unrelated to them.</li>
        <li>Respect a volunteer&apos;s choice to stop emails. CivicKettle handles this for messages sent through it.</li>
        <li>For volunteers under 18, make sure a parent or guardian has agreed, and follow the child-safety rules and other laws that apply to your organization. CivicKettle records a guardian&apos;s consent to the sign-up; it does not replace your own policies or waivers.</li>
        <li>Hours in CivicKettle come from check-in and check-out times and from corrections you make. They show when someone checked in and out, not what they did in between. You&apos;re responsible for confirming them before relying on them for reports, school credit, court-ordered service or anything similar.</li>
        <li>An hours letter is issued only after you approve it, and it names the person at your organization who approved it. Approve a letter only for hours you are satisfied with, and give a real name and title. You can cancel a letter you issued. An hours letter confirms the hours your organization approved. CivicKettle records what was entered and approved, and does not independently verify a volunteer&apos;s identity or the work done.</li>
      </ul>

      <h2>If you volunteer</h2>
      <ul>
        <li>Give your real name and a working email address. Sign up only yourself, or a child you are the parent or legal guardian of.</li>
        <li>A volunteer under 18 must be signed up by a parent or legal guardian. That adult agrees to these terms on their own behalf, confirms they have the authority to give the information and permissions asked for, and authorizes the child&apos;s participation and the handling of the child&apos;s information as the Privacy Policy describes.</li>
        <li>If you can&apos;t make a shift, cancel with the link in your confirmation so someone else can take the spot.</li>
        <li>If you ask for an hours letter, anyone you give it to can use its code to see the name, the organization, the hours and the dates online. For a volunteer under 18, a parent or guardian must be the one who asks.</li>
      </ul>

      <h2>What isn&apos;t allowed</h2>
      <ul>
        <li>Sending spam, or messages that are unlawful, harassing or deceptive.</li>
        <li>Signing people up without their knowledge, or collecting information about volunteers for another purpose.</li>
        <li>Trying to reach another organization&apos;s information, probing or disrupting the service, or using it to break the law.</li>
      </ul>
      <p>We may suspend a workspace or remove content that breaks these rules.</p>

      <h2>Your information</h2>
      <p>
        Organizations keep their rights in what they put into CivicKettle, and volunteers keep whatever rights the law gives them in their own personal information. Nothing in these terms hands ownership of anyone&apos;s personal information to CivicKettle or to an organization. An organization gives us permission to store, process and display its information only as needed to provide, secure and support the service. How personal information is handled is described in the <a href="/privacy">Privacy Policy</a>.
        Coordinators can export volunteer lists, event summaries and hours as spreadsheet files from the workspace whenever the service is running.
      </p>

      <h2>Volunteer information an organization puts in</h2>
      <p>
        When an organization uses CivicKettle, we handle its volunteers&apos; information on the organization&apos;s behalf. The organization decides why it collects that information and is responsible for having the right to collect it.
        We use it only to provide, secure and support the service for that organization. We never sell it or use it for advertising. The companies that help us run the service are named in the <a href="/privacy">Privacy Policy</a>.
        If we discover a security incident that may have exposed an organization&apos;s volunteer information, we will tell that organization without unreasonable delay. When an organization closes its workspace, we delete its records as the Privacy Policy describes.
      </p>

      <h2>Stopping</h2>
      <p>
        You can stop using CivicKettle whenever you like. An organization can ask us to close its workspace and delete its records by writing to <a href={`mailto:${CONTACT}`}>{CONTACT}</a>. We may end or suspend access for a breach of these terms, and will give notice where we reasonably can. The parts of these terms about your information, warranties, liability and governing law keep applying after you stop.
      </p>

      <h2>No warranty</h2>
      <p>
        CivicKettle is provided as it is and as available. To the extent the law allows, we make no warranties about it, including that it will be uninterrupted, error-free, or fit for a particular purpose. Reminders can be delayed or filtered by email providers, so don&apos;t rely on CivicKettle as the only way to reach someone when safety is involved.
      </p>

      <h2>Limit of liability</h2>
      <p>
        To the extent the law allows, CivicKettle is not liable for indirect, incidental or consequential losses, or for anything that happens at or because of an organization&apos;s event.
        Our total liability for any claim about the service is limited to the amount you paid us in the twelve months before the claim, or 100 US dollars if that is greater.
        Nothing here limits liability that the law does not allow to be limited.
      </p>

      <h2>Changes to these terms</h2>
      <p>If these terms change in a way that matters, we&apos;ll update the date at the top and tell coordinators by email. We do that in advance whenever we can, and promptly afterward when a change is needed for legal or security reasons. Using CivicKettle after that means you accept the new terms.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the State of California, USA.</p>

      <h2>Contact</h2>
      <p>CivicKettle is operated by {OPERATOR}, Orange County, California.<br />Email <a href={`mailto:${CONTACT}`}>{CONTACT}</a><br />Call or text <a href="tel:+19492593625">(949) 259-3625</a></p>
    </LegalPage>
  );
}
