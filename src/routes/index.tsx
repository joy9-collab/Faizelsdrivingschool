import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import logoAsset from "@/assets/logo.jpg.asset.json";
import fullLogoAsset from "@/assets/faizels-full-logo.png.asset.json";

const LOGO = logoAsset.url;
const FULL_LOGO = fullLogoAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Faizel's Driving School — Port Elizabeth" },
      { name: "description", content: "Professional driving instruction in Port Elizabeth (Gqeberha). 29+ years experience, 2000+ successful passes. Code 08 & Code 10 packages." },
      { property: "og:title", content: "Faizel's Driving School" },
      { property: "og:description", content: "Your driver training expert in Port Elizabeth. Patient instructors, door-to-door service, high pass rate." },
      { property: "og:image", content: LOGO },
      { name: "twitter:image", content: LOGO },
    ],
  }),
  component: Index,
});

const RED = "#CC0000";
const BLACK = "#111111";
const WHITE = "#ffffff";
const LIGHTGRAY = "#f4f4f4";
const SHADOW = "0 10px 30px -10px rgba(0,0,0,0.18), 0 4px 12px -6px rgba(0,0,0,0.08)";
const SHADOW_HOVER = "0 18px 40px -12px rgba(204,0,0,0.25), 0 6px 16px -6px rgba(0,0,0,0.12)";

const S: Record<string, React.CSSProperties> = {
  nav: { background: BLACK, padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, borderBottom: `4px solid ${RED}`, minHeight: "70px", flexWrap: "wrap", gap: "12px", transition: "transform 0.35s ease, box-shadow 0.35s ease", boxShadow: "0 4px 20px rgba(0,0,0,0.25)" },
  navLogoWrap: { display: "flex", alignItems: "center", gap: "12px", padding: "10px 0" },
  navLogo: { width: "50px", height: "50px", objectFit: "contain" },
  navBrand: { fontFamily: "'Oswald', sans-serif", fontSize: "1.3rem", fontWeight: 700, color: WHITE, lineHeight: 1.1, textTransform: "uppercase", letterSpacing: "1px" },
  navBrandSub: { color: RED, fontSize: "0.7rem", letterSpacing: "2px", display: "block", fontWeight: 400 },
  navLinks: { display: "flex", gap: "8px", listStyle: "none", flexWrap: "wrap", padding: "10px 0", margin: 0 },
  navBtn: { color: WHITE, textDecoration: "none", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "1px", background: "#333", border: "2px solid #444", padding: "7px 14px", borderRadius: "3px", cursor: "pointer", display: "inline-block", transition: "all 0.2s" },
  navBtnBook: { color: WHITE, textDecoration: "none", fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "1px", background: RED, border: `2px solid ${RED}`, padding: "7px 14px", borderRadius: "3px", cursor: "pointer", display: "inline-block" },
  hero: { background: WHITE, padding: "120px 40px 80px", display: "flex", alignItems: "center", justifyContent: "center", gap: "48px", flexWrap: "wrap", position: "relative", overflow: "hidden" },
  heroBg: { position: "absolute", inset: 0, background: "radial-gradient(circle at 20% 20%, rgba(204,0,0,0.06), transparent 60%), linear-gradient(180deg, #ffffff 0%, #fafafa 100%)", zIndex: 0 },
  heroLeft: { position: "relative", zIndex: 1, textAlign: "left", maxWidth: "520px" },
  heroLogo: { width: "140px", objectFit: "contain", marginBottom: "24px" },
  heroEyebrow: { fontFamily: "'Oswald', sans-serif", fontSize: "0.85rem", letterSpacing: "3px", color: RED, textTransform: "uppercase", marginBottom: "10px" },
  heroH1: { fontFamily: "'Oswald', sans-serif", fontSize: "clamp(2.4rem, 6vw, 4.2rem)", fontWeight: 700, color: BLACK, lineHeight: 1.05, textTransform: "uppercase", marginBottom: "6px" },
  heroH1Red: { color: RED },
  heroSub: { fontFamily: "'Oswald', sans-serif", fontSize: "1rem", color: "#666", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "20px" },
  heroTagline: { fontFamily: "'Open Sans', sans-serif", fontSize: "1rem", fontStyle: "italic", color: "#555", borderLeft: `4px solid ${RED}`, paddingLeft: "14px", marginBottom: "32px", lineHeight: 1.5 },
  heroCta: { display: "inline-block", background: RED, color: WHITE, fontFamily: "'Oswald', sans-serif", fontSize: "1.1rem", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", padding: "14px 36px", borderRadius: "6px", textDecoration: "none", marginRight: "12px", boxShadow: SHADOW },
  heroStatBox: { position: "relative", zIndex: 1, background: WHITE, border: `1px solid #eee`, borderTop: `4px solid ${RED}`, borderRadius: "10px", padding: "28px 32px", textAlign: "center", minWidth: "220px", boxShadow: SHADOW },
  heroStatNum: { fontFamily: "'Oswald', sans-serif", fontSize: "3.5rem", fontWeight: 700, color: RED, lineHeight: 1 },
  heroStatLabel: { color: "#666", fontSize: "0.85rem", marginTop: "8px", lineHeight: 1.4 },
  heroStatDivider: { width: "40px", height: "3px", background: RED, margin: "12px auto" },
  heroStatNum2: { fontFamily: "'Oswald', sans-serif", fontSize: "3rem", fontWeight: 700, color: BLACK, lineHeight: 1, marginTop: "16px" },
  factBanner: { background: RED, padding: "14px 32px", textAlign: "center" },
  factText: { fontFamily: "'Oswald', sans-serif", fontSize: "0.95rem", color: WHITE, letterSpacing: "1px" },
  aboutH2: { fontFamily: "'Oswald', sans-serif", fontSize: "2rem", fontWeight: 700, color: BLACK, textTransform: "uppercase", letterSpacing: "2px", marginBottom: "8px" },
  aboutH2Red: { color: RED },
  aboutDivider: { width: "50px", height: "4px", background: RED, marginBottom: "20px" },
  aboutP: { color: "#444", fontSize: "0.97rem", lineHeight: 1.8 },
  sectionWrap: { padding: "64px 40px" },
  sectionWrapAlt: { padding: "64px 40px", background: LIGHTGRAY },
  sectionTitle: { fontFamily: "'Oswald', sans-serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "3px", color: BLACK, textAlign: "center", marginBottom: "8px" },
  sectionTitleRed: { color: RED },
  divider: { width: "50px", height: "4px", background: RED, margin: "10px auto 14px" },
  sectionSub: { textAlign: "center", color: "#777", fontSize: "0.85rem", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "44px" },
  pricingGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", maxWidth: "1100px", margin: "0 auto" },
  pricingCol: { background: WHITE, border: "1px solid #eee", borderTop: `5px solid ${RED}`, borderRadius: "10px", padding: "28px 24px", boxShadow: SHADOW },
  pricingH3: { fontFamily: "'Oswald', sans-serif", fontSize: "1.4rem", fontWeight: 700, color: RED, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "20px", paddingBottom: "10px", borderBottom: "1px solid #eee" },
  pricingH3Dark: { fontFamily: "'Oswald', sans-serif", fontSize: "1.4rem", fontWeight: 700, color: RED, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "20px", paddingBottom: "10px", borderBottom: "1px solid #333" },
  pricingItem: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px", padding: "10px 0", borderBottom: "1px solid #f0f0f0" },
  pricingLabel: { color: "#333", fontSize: "0.9rem", fontWeight: 600 },
  pricingPrice: { fontFamily: "'Oswald', sans-serif", fontSize: "1.3rem", fontWeight: 700, color: RED },
  pricingFree: { fontFamily: "'Oswald', sans-serif", fontSize: "0.85rem", fontWeight: 700, color: RED, display: "block", textAlign: "right" },
  servicesGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", maxWidth: "900px", margin: "0 auto" },
  serviceCard: { background: WHITE, border: "1px solid #eee", borderRadius: "10px", padding: "28px 20px", textAlign: "center", boxShadow: SHADOW, transition: "transform 0.3s ease, box-shadow 0.3s ease" },
  serviceIcon: { fontSize: "2rem", marginBottom: "12px" },
  serviceTitle: { fontFamily: "'Oswald', sans-serif", fontSize: "1rem", fontWeight: 600, color: BLACK, textTransform: "uppercase", letterSpacing: "1px" },
  contactGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px", maxWidth: "1000px", margin: "0 auto" },
  contactCard: { background: WHITE, border: "1px solid #eee", borderTop: `4px solid ${RED}`, borderRadius: "10px", padding: "28px 20px", textAlign: "center", boxShadow: SHADOW },
  cIcon: { fontSize: "1.8rem", marginBottom: "10px" },
  cLabel: { fontFamily: "'Oswald', sans-serif", fontSize: "0.95rem", fontWeight: 700, color: RED, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "8px" },
  cVal: { color: "#333", fontSize: "0.9rem", lineHeight: 1.7, textDecoration: "none" },
  footer: { background: BLACK, borderTop: `4px solid ${RED}`, padding: "40px 40px", textAlign: "center" },
  fLogo: { maxWidth: "320px", width: "100%", height: "auto", marginBottom: "16px" },
  fText: { color: "#666", fontSize: "0.78rem", letterSpacing: "1px" },
};

const code08 = [
  { label: "5 Hour Package", price: "R1 350" },
  { label: "10 Hour Package", price: "R2 500", bonus: "+ 1 hour FREE" },
  { label: "15 Hour Package", price: "R3 750" },
  { label: "20 Hour Package", price: "R4 800", bonus: "+ 1 hour FREE" },
];

const services = [
  { icon: "🚗", title: "Door to Door Service" },
  { icon: "🧑‍🏫", title: "Patient & Reliable Instructors" },
  { icon: "🎓", title: "Professional & Qualified" },
  { icon: "✅", title: "Maintaining a High Pass Rate" },
];

const contacts: { icon: string; label: string; val: string; href: string | null }[] = [
  { icon: "📱", label: "Phone / WhatsApp", val: "079 842 7540\n083 560 6789", href: "tel:0798427540" },
  { icon: "✉️", label: "Email", val: "faizelsdrivingschool@mail.com\ninfo@faizelsdrivingschool.co.za", href: "mailto:faizelsdrivingschool@mail.com" },
  { icon: "🌐", label: "Website", val: "www.faizelsdrivingschool.co.za", href: "https://www.faizelsdrivingschool.co.za" },
  { icon: "📍", label: "Location", val: "Port Elizabeth\n(Gqeberha)", href: null },
];

function Index() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [navHidden, setNavHidden] = useState(false);
  const lastScroll = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastScroll.current && y > 100) setNavHidden(true);
      else setNavHidden(false);
      lastScroll.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-visible", "true");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <style>{`
        [data-reveal]{opacity:0;transform:translateY(28px);transition:opacity 0.7s ease, transform 0.7s ease;}
        [data-reveal][data-visible="true"]{opacity:1;transform:none;}
        html{scroll-behavior:smooth;}
      `}</style>
      <nav style={{ ...S.nav, transform: navHidden ? "translateY(-110%)" : "translateY(0)" }}>
        <div style={S.navLogoWrap}>
          <img src={LOGO} alt="Faizel's Driving School" style={S.navLogo} />
          <div style={S.navBrand}>
            Faizel's<span style={S.navBrandSub}>Driving School</span>
          </div>
        </div>
        <ul style={S.navLinks}>
          {[["#about", "About"], ["#pricing", "Pricing"], ["#services", "Services"], ["#contact", "Contact"]].map(([href, label]) => (
            <li key={href}>
              <a
                href={href}
                style={hovered === href ? { ...S.navBtn, background: RED, borderColor: RED } : S.navBtn}
                onMouseEnter={() => setHovered(href)}
                onMouseLeave={() => setHovered(null)}
              >
                {label}
              </a>
            </li>
          ))}
          <li><a href="#contact" style={S.navBtnBook}>Book Now</a></li>
        </ul>
      </nav>
      <div style={{ height: "70px" }} />

      <section style={S.hero}>
        <div style={S.heroBg} />
        <div style={S.heroLeft} data-reveal>
          <img src={LOGO} alt="Faizel's Driving School Logo" style={S.heroLogo} />
          <p style={S.heroEyebrow}>Professional &amp; Qualified Driving Instruction</p>
          <h1 style={S.heroH1}>
            Faizel's<br />
            <span style={S.heroH1Red}>Driving</span><br />
            School
          </h1>
          <p style={S.heroSub}>Your Driver Training Expert</p>
          <p style={S.heroTagline}>"...putting the <strong>DRIVE</strong> in you"</p>
          <a href="#pricing" style={S.heroCta}>View Packages</a>
          <a href="#contact" style={{ ...S.heroCta, background: "transparent", color: RED, border: `2px solid ${RED}`, padding: "12px 28px", boxShadow: "none" }}>Contact Us</a>
        </div>
        <div style={S.heroStatBox} data-reveal>
          <div style={S.heroStatNum}>29+</div>
          <div style={S.heroStatDivider} />
          <div style={S.heroStatLabel}>Years of industry<br />experience</div>
          <div style={S.heroStatNum2}>2000+</div>
          <div style={S.heroStatDivider} />
          <div style={S.heroStatLabel}>Successful passes</div>
        </div>
      </section>

      <div style={S.factBanner}>
        <p style={S.factText}>
          <span style={{ fontWeight: 700 }}>29+ Years of Experience</span> — 2,000+ successful passes. We prepare you to beat the odds.
        </p>
      </div>

      <section id="about" style={{ padding: "64px 40px", background: WHITE }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }} data-reveal>
          <h2 style={S.aboutH2}>About <span style={S.aboutH2Red}>Us</span></h2>
          <div style={S.aboutDivider} />
          <p style={S.aboutP}>
            At Faizel's Driving School, the key objective is to ensure our students become responsible drivers.
            Responsibility covers areas such as safe driving, social skills, ecological driving, and the willingness
            to access one's own actions and the impact of those actions. Our training sessions are meticulously planned
            and are designed in a manner geared towards maximization of efficiency.
          </p>
          <br />
          <p style={S.aboutP}>
            With more than <strong>29 years of experience</strong> in the driving school industry and with more than
            <strong> 2,000 successful passes</strong>, we prepare you best for your driver's test.
          </p>
        </div>
      </section>

      <section id="pricing" style={S.sectionWrapAlt}>
        <div data-reveal>
          <h2 style={S.sectionTitle}>Our <span style={S.sectionTitleRed}>Packages</span></h2>
          <div style={S.divider} />
          <p style={S.sectionSub}>Month End Special — Code 08 &amp; Code 10</p>
        </div>

        <div style={{ ...S.pricingGrid, gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", maxWidth: "900px" }}>
          <div style={S.pricingCol} data-reveal>
            <h3 style={S.pricingH3}>Code 08 — Car</h3>
            {code08.map(({ label, price, bonus }) => (
              <div key={label} style={S.pricingItem}>
                <span style={S.pricingLabel}>{label}</span>
                <span>
                  <span style={S.pricingPrice}>{price}</span>
                  {bonus && <span style={S.pricingFree}>{bonus}</span>}
                </span>
              </div>
            ))}
          </div>

          <div style={S.pricingCol} data-reveal>
            <h3 style={S.pricingH3}>Code 10 — Truck</h3>
            <div style={{ ...S.pricingItem, borderBottom: "1px dashed #e0e0e0", marginBottom: "20px" }}>
              <span style={S.pricingLabel}>Contact us for Code 10 packages</span>
            </div>
            <p style={{ color: "#555", fontSize: "0.88rem", lineHeight: 1.7 }}>
              We offer comprehensive Code 10 truck licence training. All packages include pick-up &amp; drop-off and
              transport to the testing centre. Contact us directly for current pricing and availability.
            </p>
            <a href="#contact" style={{ ...S.heroCta, marginTop: "20px", fontSize: "0.9rem", padding: "10px 24px", display: "inline-block" }}>Get a Quote</a>
          </div>
        </div>
      </section>

      <section id="services" style={S.sectionWrap}>
        <div data-reveal>
          <h2 style={S.sectionTitle}>Our <span style={S.sectionTitleRed}>Services</span></h2>
          <div style={S.divider} />
          <p style={S.sectionSub}>What makes us different</p>
        </div>
        <div style={S.servicesGrid}>
          {services.map(({ icon, title }) => (
            <div key={title} style={S.serviceCard} data-reveal>
              <div style={S.serviceIcon}>{icon}</div>
              <div style={S.serviceTitle}>{title}</div>
            </div>
          ))}
        </div>
        <div data-reveal style={{ maxWidth: "900px", margin: "40px auto 0", background: WHITE, border: `1px solid #eee`, borderLeft: `4px solid ${RED}`, borderRadius: "10px", padding: "28px 32px", boxShadow: SHADOW }}>
          <p style={{ fontFamily: "'Oswald', sans-serif", fontSize: "1.1rem", fontWeight: 600, color: BLACK, marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>
            What makes us different?
          </p>
          <p style={{ color: "#444", fontSize: "0.9rem", lineHeight: 1.8 }}>
            With more than 29 years in the driving school industry and over 2,000 successful passes, we don't just teach you to drive —
            we prepare you to be a confident, responsible, and road-ready driver. Our sessions are tailored, our instructors are patient,
            and our results speak for themselves.
          </p>
        </div>
      </section>

      <section id="contact" style={S.sectionWrapAlt}>
        <div data-reveal>
          <h2 style={S.sectionTitle}>Contact <span style={S.sectionTitleRed}>Us</span></h2>
          <div style={S.divider} />
          <p style={S.sectionSub}>Get in touch &amp; book your lesson today</p>
        </div>
        <div style={S.contactGrid}>
          {contacts.filter((c) => c.label !== "Website").map(({ icon, label, val, href }) => (
            <div key={label} style={S.contactCard} data-reveal>
              <div style={S.cIcon}>{icon}</div>
              <div style={S.cLabel}>{label}</div>
              {href ? (
                <a href={href} style={S.cVal}>
                  {val.split("\n").map((l, i) => <span key={i} style={{ display: "block" }}>{l}</span>)}
                </a>
              ) : (
                <p style={S.cVal}>
                  {val.split("\n").map((l, i) => <span key={i} style={{ display: "block" }}>{l}</span>)}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <footer style={S.footer}>
        <img src={FULL_LOGO} alt="Faizel's Driving School — Professional & Qualified Driving Instruction" style={S.fLogo} />
        <p style={S.fText}>...putting the DRIVE in you · Port Elizabeth · faizelsdrivingschool.co.za</p>
      </footer>
    </>
  );
}
