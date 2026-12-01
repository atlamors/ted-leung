import Image from "next/image";
import Link from "next/link";
import { Arrow, ContactDetails, ContactPanel, Eyebrow, Group7Mark, InsuranceCompanies, PageShell } from "./site-sections";
import { contactDetails, group7, profile } from "./site-content";
import styles from "./page.module.css";
import inner from "./supporting-pages.module.css";

export function AboutPage() {
  return <PageShell>
    <section className={inner.portraitIntro} aria-labelledby="about-title">
      <div className={inner.introCopy}><Eyebrow>About me</Eyebrow>
        <h1 id="about-title" className={inner.title}>I’m Ted.<br />Let’s start there.</h1>
        <p className={inner.lead}>I’m Ted Leung, {profile.role} at {group7.name}.</p>
        <p className={inner.profileDetails}><strong>{profile.qualifications}</strong><span>{profile.division}</span></p>
        <p>Life is full of surprises. Your insurance shouldn’t be one of them.</p>
        <nav className={inner.sectionLinks} aria-label="Explore about me">
          <a href="#my-approach">My approach</a>
          <a href="#group-7">My connection to Group 7</a>
          <a href="#credentials">Credentials</a>
        </nav>
      </div>
      <figure className={inner.portrait}><Image src="/images/ted-leung-seated.jpg" alt="Ted Leung seated in a light grey suit." width={1067} height={1600} sizes="(max-width: 900px) 85vw, 550px" preload /></figure>
    </section>
    <section id="my-approach" tabIndex={-1} className={inner.editorial} aria-labelledby="approach-title">
      <div><Eyebrow>My approach</Eyebrow><h2 id="approach-title" className={inner.heading}>A conversation<br />comes first.</h2></div>
      <div className={inner.prose}><p className={inner.lead}>I help people protect what they can’t afford to lose, without paying for coverage they don’t need.</p>
        <p>Most people spend hours researching a $30 air fryer and five minutes choosing their insurance. That’s where I come in.</p>
        <p>I help families, professionals, and business owners make sense of their options with practical, plain-English explanations, honest advice, and no pressure.</p>
        <p>For me, “Insurance as Hope” means understanding the people and plans that matter to you, then helping you make insurance decisions with confidence. Great insurance is about people as much as policies.</p>
        <p>When I’m not helping clients, you’ll likely find me enjoying British Columbia’s outdoors and supporting my local community.</p>
        <Link href="/my-work" className={styles.textLink}>Explore my work <Arrow /></Link>
      </div>
    </section>
    <section id="group-7" tabIndex={-1} className={inner.companySection} aria-labelledby="group-7-title">
      <div className={inner.editorial}>
        <div><Eyebrow>Founded on friendship</Eyebrow><h2 id="group-7-title" className={inner.heading}>My connection<br />to Group 7.</h2><Group7Mark /></div>
        <div className={inner.prose}>
          <p className={inner.lead}>I’m a Principal Partner &amp; Owner at Group 7 Insurance Brokers.</p>
          <p>Group 7 began with a group of friends in insurance, plenty of coffee, and a shared question: why did insurance so often feel impersonal? They wanted to build a brokerage where clients were known by their stories, not just their policy numbers.</p>
          <p>Group 7’s mission is to make insurance personal again, through trusted advice, attentive service, and genuine relationships. Its vision is to become British Columbia’s most trusted relationship-based brokerage, supporting clients and their families for generations.</p>
          <p>That’s a philosophy I share: relationships first, insurance second.</p>
        </div>
      </div>
      <div className={inner.pillars}>
        <h3>Group 7’s seven pillars</h3>
        <dl className={inner.pillarList}>{group7.pillars.map(pillar => <div key={pillar.title}>
          <dt>{pillar.title}</dt><dd>{pillar.copy}</dd>
        </div>)}</dl>
        <a href={group7.href} className={styles.textLink}>Visit Group 7 Insurance <Arrow /></a>
      </div>
    </section>
    <section id="credentials" tabIndex={-1} className={`${inner.editorial} ${inner.credentials}`} aria-labelledby="credentials-title">
      <div><Eyebrow>Qualifications &amp; licensing</Eyebrow><h2 id="credentials-title" className={inner.heading}>Professional<br />credentials.</h2></div>
      <div className={inner.prose}>
        <p className={inner.lead}>{profile.qualifications}</p>
        <dl className={inner.licenceList}>{profile.licences.map(licence => <div key={licence.label}>
          <dt>{licence.label}</dt><dd>{licence.number}</dd>
        </div>)}</dl>
      </div>
    </section>
    <ContactPanel />
  </PageShell>;
}

const audiences = [
  {
    id: "individuals-and-families", title: "Individuals and families", icon: "families-home",
    copy: [
      "Starting a family, changing jobs, or taking on new financial responsibilities can change what you need from your insurance.",
      "I help you connect those changes to the decisions in front of you: what matters most to protect, how your options differ, and what coverage you may not need. The aim is to make those choices easier to understand.",
    ],
    question: "What has changed since you last looked at your insurance?",
    contactLink: "Talk to me about your situation",
  },
  {
    id: "business-owners", title: "Business owners", icon: "business-briefcase",
    copy: [
      "When you own a business, decisions at work can affect your household, your future plans, and the people who rely on you.",
      "We can look at your business and personal responsibilities together. I’ll help you identify the questions worth asking and understand your insurance options in that wider context.",
    ],
    question: "What would you most want to keep on track if your circumstances changed?",
    contactLink: "Talk to me about your business",
  },
  {
    id: "contractors", title: "Contractors", icon: "contractors-hard-hat",
    copy: [
      "Your working year may include changing projects, busy periods, and gaps between jobs. Your insurance conversation should reflect how you actually earn a living.",
      "We can talk through your work, the people who depend on your income, and the commitments you need to meet. That gives us a practical starting point for considering your options.",
    ],
    question: "What does a typical working year look like for you—and what needs to keep going when work changes?",
    contactLink: "Talk to me about your work",
  },
];

export function WorkPage() {
  return <PageShell>
    <section className={inner.wideIntro} aria-labelledby="work-title"><Eyebrow>My work</Eyebrow>
      <h1 id="work-title" className={inner.title}>Let’s make sense of your insurance.</h1>
      <p className={inner.lead}>Whether you’re looking after your family, building a business, or working for yourself, your insurance should reflect your responsibilities and plans.</p>
      <p className={inner.lead}>I help individuals, families, professionals, business owners, and contractors understand their options and make informed decisions. Bring me your questions—we can start with what matters to you.</p>
      <nav className={inner.sectionLinks} aria-label="Explore my work">{audiences.map(a => <a key={a.id} href={`#${a.id}`}>{a.title}</a>)}</nav>
    </section>
    <div className={`${styles.audienceList} ${inner.workList}`}>{audiences.map((a, index) => <section key={a.id} id={a.id} tabIndex={-1} aria-labelledby={`${a.id}-title`} className={styles.audience} data-audience={index}>
      <div className={styles.audienceHeading}><div className={styles.audienceIcon} aria-hidden="true"><Image src={`/images/card-icons/${a.icon}.png`} alt="" fill sizes="(max-width: 900px) 76px, 87px" /></div><h2 id={`${a.id}-title`} className={inner.audienceTitle}>{a.title}</h2></div>
      <div className={styles.audienceCopy}>
        {a.copy.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        <h3 className={inner.questionLabel}>A useful starting point</h3>
        <p className={inner.questionPrompt}>{a.question}</p>
        <Link href="/contact" className={styles.audienceLink}><span>{a.contactLink}</span><Arrow /></Link>
      </div>
    </section>)}</div>
    <InsuranceCompanies />
    <ContactPanel heading="What would you like to understand?">
      <p>Perhaps something has changed, you’re unsure about your existing coverage, or you’d like a clearer explanation of your options.</p>
      <p>Tell me where you’re starting. We can take the conversation from there.</p>
    </ContactPanel>
  </PageShell>;
}

export function ConnectionsPage() {
  return <PageShell>
    <section className={inner.wideIntro} aria-labelledby="connections-title"><Eyebrow>Connections</Eyebrow><h1 id="connections-title" className={`${inner.title} ${inner.connectionsTitle}`}>I’d like to hear what you’re working on.</h1><p className={inner.lead}>Good relationships start with a conversation. I welcome introductions to business owners, contractors, and fellow professionals.</p></section>
    <figure className={inner.groupPhoto}><Image src="/images/ted-leung-connections.jpg" alt="Ted Leung with a group of five other people in a bright indoor space." width={1600} height={1067} sizes="(max-width: 900px) 85vw, 1200px" preload /></figure>
    <section className={inner.editorial} aria-labelledby="relationship-title"><div><Eyebrow>Relationships first</Eyebrow><h2 id="relationship-title" className={inner.heading}>Let’s compare notes.</h2></div><div className={inner.prose}><p>Tell me a little about your work and what prompted you to get in touch.</p><h3>Exchange ideas</h3><p>What are you working on or thinking about? I’d like to hear your perspective.</p><h3>Make an introduction</h3><p>Know someone I should meet? Tell me a little about them and why you thought of connecting us.</p><h3>Explore working together</h3><p>Have an idea for working together? Send me a short outline.</p></div></section><ContactPanel />
  </PageShell>;
}

export function ContactPage() {
  return <PageShell>
    <section className={inner.contactIntro} aria-labelledby="contact-title">
      <div className={inner.contactCopy}>
        <Eyebrow>Let’s connect</Eyebrow>
        <h1 id="contact-title" className={inner.title}>Let’s get<br />in touch.</h1>
        <p className={inner.lead}>For insurance questions or business introductions, you can reach me directly.</p>
        <a href={contactDetails.emailHref} className={styles.primaryLink}>Email me <Arrow /></a>
        <ContactDetails />
        <p className={inner.contactHelper}>Tell me a little about yourself and what you’d like to discuss.</p>
      </div>
      <figure className={inner.contactPortrait}>
        <Image src="/images/ted-leung-portrait.jpg" alt="Ted Leung smiling beside a window." width={1067} height={1600} sizes="(max-width: 700px) 85vw, 400px" preload />
      </figure>
    </section>
  </PageShell>;
}
