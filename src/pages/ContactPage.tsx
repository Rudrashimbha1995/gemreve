import React, { useState } from 'react';

interface ContactPageProps {
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
}

const assetRoot = '/contact-gemreserve-io';
const icon = (name: string) => `${assetRoot}/icons/scalable-svg/${name}`;

const contactItems = [
  ['contact-envelope.svg', 'EMAIL', 'info@gemreserve.io', 'We aim to respond within 24 hours.'],
  ['contact-phone.svg', 'PHONE', '+41 41 511 02 20', 'Monday - Friday, 09:00 - 18:00 CET'],
  ['contact-lock.svg', 'SECURE INQUIRIES', 'investor-relations@gemreserve.io', 'For institutional and investor relations.'],
  ['contact-megaphone.svg', 'MEDIA INQUIRIES', 'media@gemreserve.io', 'For press and media related requests.'],
  ['contact-handshake.svg', 'PARTNERSHIP INQUIRIES', 'partnerships@gemreserve.io', 'For strategic and business partnerships.']
];

const offices = [
  ['office-switzerland-mountains.svg', 'SWITZERLAND HEADQUARTERS', <>Baarerstrasse 25<br />6300 Zug<br />Switzerland<br /><br />+41 41 511 02 20<br />info@gemreserve.io</>],
  ['office-asia-building.svg', 'ASIA OFFICE', <>8 Marina Boulevard<br />#05-02 Marina Bay Financial Centre<br />Singapore 018981<br /><br />+65 6733 4105<br />asia@gemreserve.io</>],
  ['office-americas-liberty.svg', 'AMERICAS OFFICE', <>1221 Avenue of the Americas<br />New York, NY 10020<br />United States<br /><br />+1 212 828 7180<br />americas@gemreserve.io</>]
];

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate, onOpenWaitlist }) => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="home-reference min-h-screen overflow-x-hidden bg-black text-[#eeeae2]">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                  <section className="contact-page-hero relative mb-4 min-h-[390px] overflow-hidden bg-black sm:min-h-[350px]">
          <div className="absolute inset-y-0 right-0 w-full sm:w-[70%]">
            <picture>
              <source media="(min-width: 1280px)" srcSet={`${assetRoot}/hero/desktop-3840x2160.png`} />
              <source media="(min-width: 768px)" srcSet={`${assetRoot}/hero/tablet-landscape-2732x2048.png`} />
              <source media="(max-width: 767px)" srcSet={`${assetRoot}/hero/mobile-2160x3840.png`} />
              <img src={`${assetRoot}/hero/desktop-3840x2160.png`} alt="GemReserve contact" className="h-full min-h-[390px] w-full object-cover object-right opacity-90" />
            </picture>
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[58%] bg-gradient-to-r from-black via-black/90 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-[20%] bg-gradient-to-l from-black/55 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-20 bg-gradient-to-t from-black/90 to-transparent" />
          <div className="relative z-10 max-w-[500px] py-7 sm:py-10">
            <div className="mb-5 text-[10px] text-[#eda31a]">HOME <span className="mx-2 text-white">›</span> COMPANY <span className="mx-2 text-white">›</span> <span className="text-white">CONTACT GEMRESERVE</span></div>
            <h1 className="font-serif text-4xl font-normal leading-[1.03] sm:text-5xl">Contact <em className="block not-italic text-[#eaa21a]">GemReserve.io</em></h1>
            <div className="my-5 h-px w-[292px] bg-[#9c620d]" />
            <h2 className="font-serif text-[15px] font-medium text-[#eaa21a]">WE ARE HERE TO CONNECT</h2>
            <p className="mt-3 max-w-[440px] text-[12px] leading-[1.7] text-[#e5e0d9]">Whether you are an investor, partner, media representative or interested in our platform, our team is ready to assist you with professionalism, discretion and speed.</p>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 lg:grid-cols-[31%_1fr]">
          <aside className="rounded-md border border-[#704507] bg-black p-4 shadow-[inset_0_0_25px_#000] sm:p-5">
            <h2 className="flex items-center gap-3 font-serif text-[15px] font-medium text-[#eaa21a]"><span className="home-heading-line" /><span className="shrink-0">GET IN TOUCH</span><span className="home-heading-line home-heading-line-right" /></h2>
            <div className="mt-3">{contactItems.map(([image, title, value, note]) => <div key={title} className="home-box-line relative flex items-center gap-3 border-b border-[#38290f] py-4 last:border-b-0"><img src={icon(image)} alt="" className="h-11 w-11 shrink-0" /><div><h3 className="text-[11px] font-normal text-[#eda31a]">{title}</h3><p className="mt-1 break-words text-[12px]">{value}</p><small className="mt-1 block text-[10px] text-[#d3cec6]">{note}</small></div></div>)}</div>
            <div className="home-box-line relative mt-5 grid grid-cols-[42px_1fr] gap-3 rounded border border-[#704507] p-4"><img src={icon('privacy-shield-lock.svg')} alt="" className="h-9 w-9" /><div><h4 className="text-[11px] text-[#eda31a]">YOUR PRIVACY MATTERS</h4><p className="mt-2 text-[9px] leading-[1.6] text-[#cfc9c1]">All communications with GemReserve.io are treated with the highest level of confidentiality. We respect your privacy and do not share your information with third parties.</p></div></div>
          </aside>

          <div className="space-y-4">
            <section className="rounded-md border border-[#704507] bg-black p-4 sm:p-5">
              <h2 className="flex items-center gap-3 font-serif text-[15px] font-medium text-[#eaa21a]"><span className="home-heading-line" /><span className="shrink-0">SEND US A MESSAGE</span><span className="home-heading-line home-heading-line-right" /></h2>
              <p className="mt-2 text-[11px] text-[#d7d2ca]">Fill out the form below and a member of our team will contact you.</p>
              {submitted ? <div className="mt-6 border border-[#4b6258] p-5 text-center text-sm text-[#b7d1c2]">Thank you. Your message has been received by the GemReserve team.</div> : <form className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
                <input required placeholder="Full Name *" className="rounded border border-[#714709] bg-black px-3 py-2.5 text-[11px] text-white outline-none focus:border-[#eaa21a]" />
                <input placeholder="Company / Organization" className="rounded border border-[#714709] bg-black px-3 py-2.5 text-[11px] text-white outline-none focus:border-[#eaa21a]" />
                <input required type="email" placeholder="Email Address *" className="rounded border border-[#714709] bg-black px-3 py-2.5 text-[11px] text-white outline-none focus:border-[#eaa21a]" />
                <input placeholder="Phone Number" className="rounded border border-[#714709] bg-black px-3 py-2.5 text-[11px] text-white outline-none focus:border-[#eaa21a]" />
                <select className="rounded border border-[#714709] bg-black px-3 py-2.5 text-[11px] text-white outline-none sm:col-span-2"><option>Subject *</option><option>Investor Relations</option><option>Partnership</option><option>Media Inquiry</option><option>General Inquiry</option></select>
                <textarea required placeholder="Your Message *\nHow can we assist you?" className="min-h-[114px] resize-none rounded border border-[#714709] bg-black px-3 py-2.5 text-[11px] text-white outline-none focus:border-[#eaa21a] sm:col-span-2" />
                <label className="text-[9px] text-[#d4cec5] sm:col-span-2"><input required type="checkbox" className="mr-2 accent-[#eaa21a]" />I confirm that I have read and agree to the <span className="text-[#eda31a] underline">Privacy Policy.</span></label>
                <button type="submit" className="w-fit rounded bg-gradient-to-b from-[#f1b13a] to-[#d89320] px-6 py-2.5 text-[12px] text-black">Send Message ◉</button>
              </form>}
            </section>

            <section className="rounded-md border border-[#704507] bg-black p-4 sm:p-5"><h2 className="flex items-center gap-3 font-serif text-[15px] font-medium text-[#eaa21a]"><span className="home-heading-line" /><span className="shrink-0">OUR GLOBAL OFFICES</span><span className="home-heading-line home-heading-line-right" /></h2><div className="mt-3 grid grid-cols-1 md:grid-cols-3">{offices.map(([image, title, address]) => <div key={title} className="home-box-line relative border-[#5c3d0d] p-4 text-center"><img src={icon(image)} alt="" className="mx-auto h-9 w-9" /><h3 className="mt-2 text-[10px] font-normal leading-[1.3] text-[#eda31a]">{title}</h3><p className="mt-2 text-[9px] leading-[1.55] text-[#d9d3cb]">{address}</p></div>)}</div></section>
          </div>
        </section>

        <section className="mt-4 grid grid-cols-1 overflow-hidden rounded-md border border-[#704507] bg-black md:grid-cols-[32%_33%_35%]"><div className="min-h-[190px] bg-cover bg-center" style={{ backgroundImage: `url(${assetRoot}/imagery/swiss-matterhorn-3840x2160.png)` }} /><div className="p-6"><h2 className="font-serif text-lg font-medium leading-[1.25] text-[#eca21a]">BUILT IN SWITZERLAND.<br />SERVING THE WORLD.</h2><p className="mt-3 text-[10px] leading-[1.65]">GemReserve.io is a Swiss company dedicated to building a transparent, secure and efficient ecosystem for the ownership, trading and redemption of the world's most exquisite gemstones through blockchain technology and institutional-grade infrastructure.</p></div><div className="border-t border-[#5b3d0c] p-5 md:border-l md:border-t-0">{[['swiss-company-shield-cross.svg', '100% SWISS COMPANY', 'Incorporated in Zug, Switzerland'], ['institutional-grade-temple.svg', 'INSTITUTIONAL GRADE', 'Built for investors, by experts'], ['global-reach-globe.svg', 'GLOBAL REACH', 'Serving clients and partners worldwide'], ['secure-compliant-shield.svg', 'SECURE & COMPLIANT', 'Regulated, audited and transparent']].map(([image, title, text]) => <div key={title} className="mb-3 grid grid-cols-[30px_1fr] gap-2"><img src={icon(image)} alt="" className="h-6 w-6" /><div><h4 className="text-[10px] text-[#eca21a]">{title}</h4><p className="text-[8px] text-[#d0cbc3]">{text}</p></div></div>)}</div></section>

        <footer className="border-t border-[#50370d] py-5"><div className="grid grid-cols-2 gap-5 text-[9px] sm:grid-cols-3 lg:grid-cols-6"><div className="col-span-2 sm:col-span-1"><div className="font-serif text-lg text-[#eaa21a]">GemReserve.io</div><small className="tracking-[2px]">OWN. TRADE. REDEEM.</small><p className="mt-3 leading-[1.5] text-[#c8c2ba]">GemReserve.io is a Swiss company building the bridge between precious gemstones and the future of digital assets.</p><div className="mt-3 flex gap-2">{['social-x.svg', 'social-linkedin.svg', 'social-telegram.svg', 'social-medium.svg', 'social-youtube.svg'].map((image) => <img key={image} src={icon(image)} alt="" className="h-4 w-4" />)}</div></div>{[['PLATFORM', ['Overview', 'Features', 'Security', 'Proof of Reserves']], ['ASSETS', ['All Gemstones', 'Asset Registry', 'Digital Asset Passports']], ['HOW IT WORKS', ['Our Process', 'Verification', 'Custody & Vaults', 'Redemption']], ['TECHNOLOGY', ['Blockchain', 'Smart Contracts', 'Security', 'Transparency']], ['COMPANY', ['About Us', 'Governance', 'News & Announcements', 'Contact Us']]].map(([title, links]) => <div key={title}><h4 className="mb-3 text-[9px] font-normal text-[#eda31a]">{title}</h4>{(links as string[]).map((link) => <button key={link} onClick={() => link === 'Contact Us' ? undefined : onNavigate(link === 'All Gemstones' ? '/assets/explore' : link === 'Digital Asset Passports' ? '/assets/passports' : link === 'Asset Registry' ? '/assets/registry' : '/')} className="mb-2 block text-left text-[#ccc6be] hover:text-[#eaa21a]">{link}</button>)}</div>)}</div><div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-[#50370d] pt-3 text-center text-[9px] text-[#d1ccc4] sm:flex-row"><span>© 2026 GemReserve.io. All rights reserved.</span><strong className="font-serif text-sm text-[#e9a21a]">♢ Built on Trust. Backed by Gems.</strong><em className="font-serif text-xs not-italic tracking-[3px] text-[#e9a21a]">OWN. TRADE. REDEEM.</em></div></footer>
      </div>
    </main>
  );
};
