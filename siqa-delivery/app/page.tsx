import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getAnnouncements } from "@/lib/server-data";

export default async function HomePage() {
  const announcements = await getAnnouncements();

  return (
    <>
      <AnnouncementBar announcements={announcements} />
      <Navbar />

      {/* HERO */}
      <section className="section-hero">
        <div className="hero-content">
          <h1>Mirë se vini në Siqa Delivery</h1>
          <p>
            Nga brandet më të njohura në botë deri tek produktet që nuk i gjen askund tjetër.
            Ne organizojmë transportin dhe delivery-n që porosia jote të vijë shpejt tek ti.
          </p>
          <a href="#services" className="btn-primary">Shiko Sherbimet</a>
        </div>
      </section>

      {/* STATS */}
      <section className="section stats-section">
        <div className="stat">
          <h2>5000+</h2>
          <p>Dërgesa të Suksesshme</p>
        </div>
        <div className="stat">
          <h2>300+</h2>
          <p>Biznese të Kënaqura</p>
        </div>
        <div className="stat">
          <h2>190+</h2>
          <p>Vende të Mbuluara</p>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <h2>Rreth Kompanisë</h2>
        <p>
          Siqa Delivery është kompani logistike që sjell porositë nga Gjermania në Kosovë
          direkt në derën tuaj.
        </p>
      </section>

      {/* CONTACT FORM */}
      <section className="section">
        <h2>Na Kontaktoni</h2>

        <form action="/api/contact" method="POST" className="contact-form">
          <input name="name" placeholder="Emri juaj" required />
          <input name="email" type="email" placeholder="Email-i juaj" required />
          <textarea name="message" placeholder="Mesazhi juaj" required />
          <button type="submit">Dërgo</button>
        </form>
      </section>

      <Footer />
    </>
  );
}
