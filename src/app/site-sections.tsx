import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import SiteHeader from "./site-header";
import { contactDetails, group7, insuranceCompanyLogos, navigationLinks, profile } from "./site-content";
import styles from "./page.module.css";
import inner from "./supporting-pages.module.css";

export function Eyebrow({ children }: { children: string }) {
  return <p className={styles.eyebrow}><span className={styles.accent} aria-hidden="true" />{children}</p>;
}

export function Arrow({ down = false }: { down?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={down ? styles.arrowDown : styles.arrow}>
    <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

export function Group7Mark() {
  const logo = group7.logo;
  return <a href={group7.href} className={styles.companyMark} aria-label={`Visit ${group7.name}`}>
    <Image src={logo.src} alt={logo.name} width={logo.width} height={logo.height} sizes="144px" />
  </a>;
}

export function InsuranceCompanies() {
  return <section id="insurance-companies" tabIndex={-1} className={inner.insuranceCompanies} aria-labelledby="insurance-companies-title">
    <Eyebrow>Through Group 7</Eyebrow>
    <h2 id="insurance-companies-title" className={inner.heading}>Insurance companies Group 7 works with</h2>
    <p className={inner.prose}>Through Group 7, we work with the insurance companies shown below. These relationships support the options we can explore together.</p>
    <ul className={inner.logoGrid}>
      {insuranceCompanyLogos.map(logo => <li key={logo.name}>
        <a href={logo.href} target="_blank" rel="noopener noreferrer"
          aria-label={`${logo.name} (opens in a new tab)`}
          title={`${logo.name} (opens in a new tab)`}>
          <Image src={logo.src} alt={logo.name} width={logo.width} height={logo.height}
            sizes="(max-width: 700px) 32vw, (max-width: 900px) 22vw, 240px" />
        </a>
      </li>)}
    </ul>
  </section>;
}

export function ContactDetails({ className = "" }: { className?: string }) {
  return <div className={`${styles.contactDetails} ${className}`}>
    <div><p className={styles.contactLabel}>Email</p><a href={contactDetails.emailHref}>{contactDetails.email}</a></div>
    <div><p className={styles.contactLabel}>Phone</p><a href={contactDetails.phoneHref}>{contactDetails.phone}</a></div>
  </div>;
}

export function ContactPanel({
  heading = <>I’d be glad<br /> to hear from you.</>,
  children,
}: {
  heading?: ReactNode;
  children?: ReactNode;
}) {
  return <section id="contact" tabIndex={-1} className={styles.contact} aria-labelledby="contact-heading">
    <div className={styles.sectionHeading}>
      <Eyebrow>Let’s connect</Eyebrow>
      <h2 id="contact-heading" className={styles.sectionTitle}>{heading}</h2>
    </div>
    <div className={styles.sectionCopy}>
      {children ?? <p>Have an insurance question or an introduction in mind? Email or call me.</p>}
      <a href={contactDetails.emailHref} className={`${styles.primaryLink} ${styles.emailButton}`}>Email me <Arrow /></a>
      <ContactDetails />
    </div>
  </section>;
}

export function SiteFooter() {
  return <footer className={styles.footer}>
    <div className={styles.footerIdentity}>
      <Link href="/" className={styles.wordmark} aria-label="Ted Leung, home">Ted Leung<span aria-hidden="true">.</span></Link>
      <p>{profile.role}<br /><a href={group7.href} className={styles.companyTextLink}>{group7.legalName}</a><br />{profile.division}</p>
      <Group7Mark />
    </div>
    <nav aria-label="Footer navigation" className={styles.footerNav}>
      {navigationLinks.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
    </nav>
    <ContactDetails className={styles.footerContact} />
    <p className={styles.copyright}>© {new Date().getFullYear()} Ted Leung</p>
  </footer>;
}

export function PageShell({ children }: { children: ReactNode }) {
  return <div id="top" tabIndex={-1} className={styles.page}>
    <a className={styles.skipLink} href="#main">Skip to content</a>
    <div className={styles.frame}>
      <SiteHeader />
      <main id="main" tabIndex={-1} className={`${styles.main} ${inner.main}`}>{children}</main>
      <SiteFooter />
    </div>
  </div>;
}
