import React, { useState } from 'react';
import useReveal from '../../hooks/useReveal';
import usePageMeta from '../../hooks/usePageMeta';
import PageHero from '../../components/PageHero/PageHero';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import EnquiryCTA from '../../components/EnquiryCTA/EnquiryCTA';
import Lightbox from '../../components/Lightbox/Lightbox';
import CameraDolly from '../../components/Motion/CameraDolly/CameraDolly';
import TiltMedia from '../../components/Motion/TiltMedia/TiltMedia';
import services from '../../data/services';
import images from '../../assets/images';
import './Office.css';

export const Office = () => {
  usePageMeta(
    'Office Furniture',
    'Commercial and executive office furniture by Greenwood Kitchen. Workstations, cabins, conference tables, and modular storage built for productive teams.'
  );

  const officeData = services.find((s) => s.id === 'office-furniture');

  const [layoutsRef, layoutsRevealed] = useReveal({ threshold: 0.1 });
  const [considerationsRef, considerationsRevealed] = useReveal({ threshold: 0.1 });
  const [galleryRef, galleryRevealed] = useReveal({ threshold: 0.1 });

  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <div className="service-detail-page office-page">
      <PageHero
        title="Commercial & Office Furniture"
        eyebrow="Workplace Architecture"
        description="Modular workstations, executive suites, conference facilities, and storage credenzas designed for corporate focus, collaboration, and enduring functionality."
        breadcrumbs={[
          { label: 'Services', to: '/services' },
          { label: 'Office Furniture' }
        ]}
        image={officeData.heroImage}
        alt={officeData.heroAlt}
      />

      {/* SIGNATURE: CAMERA DOLLY ZOOM-OUT WITH ARCHITECTURAL GRID */}
      <section className="office-dolly-section">
        <CameraDolly
          image={images.office.workstations}
          alt="Collaborative open-plan office workstation pods"
          eyebrow="Workplace Architecture"
          title="From Focused Detail to Full Corporate Scale"
          description="Whether planning a director cabin, an agile open-plan pod, or multi-participant boardroom facilities, our modular office systems integrate discreet cable management and modular flexibility to support business growth."
        />
      </section>

      {/* OFFICE SPACES WITH TILTMEDIA */}
      <section className="service-detail-layouts">
        <div className="container">
          <SectionHeading
            eyebrow="Workplace Environments"
            title="Office Furniture Solutions We Deliver"
            description="Explore our modular desking, executive suites, meeting setups, and secure filing units."
            align="left"
          />

          <div ref={layoutsRef} className={`service-detail-layouts__grid reveal-fade-up ${layoutsRevealed ? 'is-revealed' : ''}`}>
            {officeData.layouts.map((layout, idx) => (
              <TiltMedia key={idx} className="layout-card" maxTilt={5}>
                <div className="layout-card__media">
                  <img src={layout.image} alt={layout.alt} loading="lazy" />
                  <span className="layout-card__tag">Zone 0{idx + 1}</span>
                </div>
                <div className="layout-card__body">
                  <h3 className="layout-card__title">{layout.name}</h3>
                  <p className="layout-card__desc">{layout.description}</p>
                </div>
              </TiltMedia>
            ))}
          </div>
        </div>
      </section>

      {/* DESIGN CONSIDERATIONS */}
      <section className="service-detail-considerations">
        <div className="container">
          <SectionHeading
            eyebrow="Ergonomics & Infrastructure"
            title="Office Planning Principles"
            description="Crucial factors we assess to ensure productive, ergonomic, and clutter-free commercial environments."
            align="center"
          />

          <div ref={considerationsRef} className={`considerations-grid reveal-fade-up ${considerationsRevealed ? 'is-revealed' : ''}`}>
            {officeData.designConsiderations.map((item, idx) => (
              <div key={idx} className="consideration-card">
                <span className="consideration-card__num">0{idx + 1}</span>
                <h3 className="consideration-card__title">{item.title}</h3>
                <p className="consideration-card__desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY WITH TILTMEDIA */}
      <section className="service-detail-gallery">
        <div className="container">
          <SectionHeading
            eyebrow="Design Inspiration"
            title="Office Furniture Detail & Installations"
            description="Representative commercial interior inspiration showcasing collaborative clusters, boardrooms, and storage joinery."
            align="left"
          />

          <div ref={galleryRef} className={`gallery-grid reveal-fade-up ${galleryRevealed ? 'is-revealed' : ''}`}>
            {officeData.gallery.map((item, idx) => (
              <TiltMedia
                key={idx}
                className="gallery-item"
                onClick={() => setLightboxIndex(idx)}
                onKeyDown={(e) => { if (e.key === 'Enter') setLightboxIndex(idx); }}
                tabIndex={0}
                role="button"
                aria-label={`View ${item.title}`}
              >
                <div className="gallery-item__media">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                  <div className="gallery-item__overlay">
                    <span className="gallery-item__zoom-cue">View Detail</span>
                  </div>
                </div>
                <div className="gallery-item__caption">
                  <h3 className="gallery-item__title">{item.title}</h3>
                </div>
              </TiltMedia>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCTA
        title="Planning an Office Furniture Fit-Out?"
        subtitle="Speak with our commercial furniture specialists to evaluate workstation counts, cabin requirements, and timeline planning."
        serviceSlug="office-furniture"
      />

      <Lightbox
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        items={officeData.gallery}
        currentIndex={lightboxIndex || 0}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
};

export default Office;
