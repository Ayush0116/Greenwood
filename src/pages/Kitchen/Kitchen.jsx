import React, { useState } from 'react';
import useReveal from '../../hooks/useReveal';
import usePageMeta from '../../hooks/usePageMeta';
import PageHero from '../../components/PageHero/PageHero';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import EnquiryCTA from '../../components/EnquiryCTA/EnquiryCTA';
import Lightbox from '../../components/Lightbox/Lightbox';
import LayoutSwitcher from '../../components/Motion/LayoutSwitcher/LayoutSwitcher';
import MaterialLoupe from '../../components/Motion/MaterialLoupe/MaterialLoupe';
import TiltMedia from '../../components/Motion/TiltMedia/TiltMedia';
import services from '../../data/services';
import './Kitchen.css';

export const Kitchen = () => {
  usePageMeta(
    'Modular Kitchen',
    'Custom modular kitchen designs by Greenwood Kitchen. Explore L-shaped, U-shaped, island, parallel, and straight layouts tailored to your home.'
  );

  const kitchenData = services.find((s) => s.id === 'modular-kitchen');

  const [considerationsRef, considerationsRevealed] = useReveal({ threshold: 0.1 });
  const [galleryRef, galleryRevealed] = useReveal({ threshold: 0.1 });

  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <div className="service-detail-page kitchen-page">
      <PageHero
        title="Modular Kitchens"
        eyebrow="Culinary Architecture"
        description="Thoughtfully planned cooking sanctuaries balancing ergonomic movement, concealed pull-out storage, and timeless architectural finishes."
        breadcrumbs={[
          { label: 'Services', to: '/services' },
          { label: 'Modular Kitchen' }
        ]}
        image={kitchenData.heroImage}
        alt={kitchenData.heroAlt}
      />

      {/* INTRO OVERVIEW */}
      <section className="service-detail-intro">
        <div className="container">
          <div className="service-detail-intro__wrapper">
            <span className="eyebrow">The Culinary Heart of Your Home</span>
            <h2 className="service-detail-intro__title">
              Designed for Daily Rituals, Gatherings, and Effortless Flow
            </h2>
            <p className="service-detail-intro__p">
              A modular kitchen by Greenwood Kitchen is planned around the classical work triangle — the smooth journey between storage, preparation, and cooking. By tailoring counter heights, soft-close drawers, and integrated tall pantries, we ensure your kitchen is as effortless to use as it is inspiring to look at.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION: PINNED 3D LAYOUT SWITCHER */}
      <section className="service-detail-layouts-section">
        <LayoutSwitcher layouts={kitchenData.layouts} />
      </section>

      {/* SECTION: DESIGN CONSIDERATIONS WITH MATERIAL LOUPE */}
      <section className="service-detail-considerations">
        <div className="container">
          <SectionHeading
            eyebrow="Planning Principles"
            title="Key Kitchen Design Considerations"
            description="General considerations we review with homeowners during the consultation and planning phase. Hover images to inspect material joinery."
            align="center"
          />

          <div ref={considerationsRef} className={`considerations-grid reveal-fade-up ${considerationsRevealed ? 'is-revealed' : ''}`}>
            {kitchenData.designConsiderations.map((item, idx) => (
              <div key={idx} className="consideration-card">
                <span className="consideration-card__num">0{idx + 1}</span>
                <h3 className="consideration-card__title">{item.title}</h3>
                <p className="consideration-card__desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: GALLERY (DESIGN INSPIRATION) WITH TILTMEDIA */}
      <section className="service-detail-gallery">
        <div className="container">
          <SectionHeading
            eyebrow="Design Inspiration"
            title="Kitchen Detail & Feature Gallery"
            description="Representative design inspiration highlighting joinery, quartz transitions, and tall unit organisation."
            align="left"
          />

          <div ref={galleryRef} className={`gallery-grid reveal-fade-up ${galleryRevealed ? 'is-revealed' : ''}`}>
            {kitchenData.gallery.map((item, idx) => (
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
                  <MaterialLoupe src={item.image} alt={item.alt} zoom={1.7}>
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </MaterialLoupe>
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

      {/* ENQUIRY CTA (PRE-SELECTS MODULAR KITCHEN) */}
      <EnquiryCTA
        title="Ready to Plan Your Modular Kitchen?"
        subtitle="Book a consultation with our modular kitchen designers to review layouts, storage accessories, and finish samples."
        serviceSlug="modular-kitchen"
      />

      <Lightbox
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        items={kitchenData.gallery}
        currentIndex={lightboxIndex || 0}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
};

export default Kitchen;
