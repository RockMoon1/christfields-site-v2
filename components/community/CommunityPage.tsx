import type { ReactNode } from 'react';
import Link from 'next/link';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { InquiryForm } from '@/components/sections/faithflow/GetInvolved';
import { communitySchema, serializeSchema } from '@/lib/community-seo';
import styles from './community.module.css';

const links = [
  { href: '/small-groups', label: 'Small groups' },
  { href: '/faithflow', label: 'FaithFlow' },
  { href: '/about', label: 'About' },
  { href: '/small-groups#get-involved', label: 'Ask about a group', cta: true },
];

export function CommunityPage({ path, label, eyebrow, title, description, action, children }: {
  path: string; label: string; eyebrow: string; title: string; description: string; children: ReactNode;
  action?: { href: string; label: string };
}) {
  const local = path === '/small-groups';
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeSchema(communitySchema(path, label, description)) }} />
      <Nav links={links} alwaysScrolled />
      <main id="main" className={styles.page}>
        <Container>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link href="/">Christ Fields</Link><span aria-hidden>/</span><span aria-current="page">{label}</span>
          </nav>
          <header className={local ? styles.local : styles.header}>
            <div>
              <p className={styles.eyebrow}>{eyebrow}</p>
              <h1>{title}</h1>
              <p className={styles.lede}>{description}</p>
              {local ? (
                <p className={styles.localNote}>Membership is by invitation. Our founder, Lisandro, personally reviews requests and decides who to invite.</p>
              ) : (
                <Button href={action?.href ?? '/small-groups#get-involved'} fx={false} className={styles.button}>{action?.label ?? 'Ask about a group'} <span aria-hidden>→</span></Button>
              )}
            </div>
            {local && (
              <section id="get-involved" aria-labelledby="next-step" className={styles.anchor} tabIndex={-1}>
                <div className={styles.inquiry}>
                  <h2 id="next-step" className="scroll-mt-28">Ask about a group</h2>
                  <InquiryForm local />
                </div>
              </section>
            )}
          </header>
          {children}
          {local ? (
            <div className={styles.actions}>
              <Button href="#get-involved" fx={false} className={styles.button}>Ask about a group <span aria-hidden>↑</span></Button>
              <Link href="/faithflow/coffee-with-a-friend" className={styles.textLink}>Try the free conversation guide</Link>
            </div>
          ) : <section className={styles.invitation} aria-labelledby="next-step">
            <p className={styles.eyebrow}>A place to begin</p>
            <h2 id="next-step" className="scroll-mt-28">Start with a conversation.</h2>
            <p>Tell us a little about yourself, your general area, and the kind of community you are looking for. We can talk through current availability and a possible next step.</p>
            <div className={styles.actions}>
              <Button href="/small-groups#get-involved" fx={false} className={styles.button}>Get in touch <span aria-hidden>→</span></Button>
              <a href="mailto:proverbs@christfields2717.com" className={styles.textLink}>Email Christ Fields</a>
            </div>
            <p className={styles.note}>Lisandro reviews membership requests personally. An inquiry does not reserve a place in a group.</p>
          </section>}
        </Container>
      </main>
      <Footer />
    </>
  );
}

export { styles as communityStyles };
