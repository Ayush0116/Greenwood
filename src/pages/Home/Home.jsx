import React, { useState } from 'react';
import useReveal from '../../hooks/useReveal';
import usePageMeta from '../../hooks/usePageMeta';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import EnquiryCTA from '../../components/EnquiryCTA/EnquiryCTA';
import Lightbox from '../../components/Lightbox/Lightbox';
import Button from '../../components/Button/Button';
import Intro from '../../components/Intro/Intro';
import { DepthStack } from '../../components/Motion/DepthStack/DepthStack';
import { ThresholdReveal } from '../../components/Motion/ThresholdReveal/ThresholdReveal';
import { DepthCardStack } from '../../components/Motion/DepthCardStack/DepthCardStack';
import { CorridorGallery } from '../../components/Motion/CorridorGallery/CorridorGallery';
import { TiltMedia } from '../../components/Motion/TiltMedia/TiltMedia';
import { MaterialLoupe } from '../../components/Motion/MaterialLoupe/MaterialLoupe';
import { ArrowDownIcon } from '../../assets/icons';
import businessInfo from '../../data/business';
import services from '../../data/services';
import projects from '../../data/projects';
import processStages from '../../data/process';
import images from '../../assets/images';
import './Home.css';

export const Home = () => {
  usePageMeta(
    'Premium Modular Kitchens, Wardrobes & Office Furniture',
    "Greenwood Kitchen is India's leading premium brand and manufacturer of modular furniture — a one-stop solution for your home and office needs."
  );

  const [aboutRef, aboutRevealed] = useReveal({ threshold: 0.15 });
  const [whyRef, whyRevealed] = useReveal({ threshold: 0.15 });
  const [processRef, processRevealed] = useReveal({ threshold: 0.15 });

  // Lightbox state for inspiration gallery
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const scrollToAbout = () => {
    const el = document.getElementById('home-about');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  // Curated inspiration items for home (honest: representative design inspiration)
  const homeInspirationItems = projects.slice(0, 6);

  return (
    <div className="home-page">
      {/* Brand Intro Animation (plays once per session) */}
      <Intro />

      {/* SECTION A: HERO WITH 3D DEPTH STACK & AMBIENT DAYLIGHT */}
      <section className="home-hero-wrapper" aria-label="Introduction">
        <DepthStack
          enableDaylight={true}
          backgroundMedia={
            <div className="home-hero__media">
              <img
                src={images.hero.luxuryKitchen}
                alt="Warm modern luxury modular kitchen with spacious island and daylight"
                className="home-hero__image"
                fetchPriority="high"
              />
              <div className="home-hero__scrim" />
            </div>
          }
          insetMedia={
            <img
              src={images.kitchen.countertop}
              alt="Close-up of precision crafted countertop and cabinetry"
              loading="lazy"
            />
          }
        >
          <div className="container home-hero__container">
            <div className="home-hero__content">
              <span className="eyebrow home-hero__eyebrow">Premium Modular Furniture</span>
              <h1 className="home-hero__title">
                <span className="hero-title-line">Interiors Crafted Around</span>
                <span className="hero-title-line">the Way You Live & Work.</span>
              </h1>
              <p className="home-hero__lead">
                A one-stop solution for home and office needs. We are committed to evolving continuously, setting trends and new landmarks in design through innovation.
              </p>
              <div className="home-hero__actions">
                <Button to="/projects" variant="primary" size="lg" magnetic={true}>
                  Explore Our Work
                </Button>
                <Button to="/contact" variant="secondary" size="lg">
                  Contact Us
                </Button>
              </div>
            </div>
          </div>

          {/* Scroll Cue */}
          <button
            type="button"
            onClick={scrollToAbout}
            className="home-hero__scroll-cue"
            aria-label="Scroll to About section"
          >
            <span className="home-hero__scroll-text">Explore</span>
            <ArrowDownIcon size={16} />
          </button>
        </DepthStack>
      </section>

      {/* SECTION B: THRESHOLD APERTURE TRANSITION INTO ABOUT */}
      <ThresholdReveal
        id="home-about"
        outgoingContent={
          <div className="threshold-outgoing-panel">
            <img
              src={images.hero.luxuryKitchen}
              alt=""
              className="threshold-outgoing-bg"
            />
            <div className="threshold-outgoing-scrim" />
            <div className="container threshold-outgoing-content">
              <span className="eyebrow">Transitioning Through Spaces</span>
              <h2 className="threshold-outgoing-title">Step Inside the Craft</h2>
            </div>
          </div>
        }
        incomingContent={
          <div className="home-about-section">
            <div className="container">
              <div ref={aboutRef} className={`home-about__grid reveal-fade-up ${aboutRevealed ? 'is-revealed' : ''}`}>
                {/* Editorial Layered Images with 3D Tilt */}
                <div className="home-about__visuals">
                  <TiltMedia className="home-about__image-primary" maxTilt={5}>
                    <img
                      src={images.kitchen.island}
                      alt="Modern kitchen island with pendant fixtures"
                      loading="lazy"
                      decoding="async"
                    />
                  </TiltMedia>
                  <TiltMedia className="home-about__image-offset" maxTilt={7}>
                    <img
                      src={images.wardrobe.sliding}
                      alt="Minimalist sliding wardrobe in bedroom"
                      loading="lazy"
                      decoding="async"
                    />
                  </TiltMedia>
                  <div className="home-about__badge">
                    <span className="home-about__badge-tag">Design Studio</span>
                    <span className="home-about__badge-sub">Quality Joinery</span>
                  </div>
                </div>

                {/* Brand Narrative */}
                <div className="home-about__text">
                  <span className="eyebrow">About Our Brand</span>
                  <h2 className="home-about__heading">Build with Greenwood Kitchen</h2>
                  <div className="home-about__divider" aria-hidden="true" />

                  <p className="home-about__paragraph">
                    We are India's leading premium brand and manufacturer of modular furniture — a one-stop solution for your home and office needs. We are committed to evolving continuously, setting trends and new landmarks in design through innovation.
                  </p>
                  <p className="home-about__paragraph">
                    From precision modular kitchens engineered for seamless cooking experiences to floor-to-ceiling wardrobe sanctuaries and high-performance corporate workstations, every solution is built around authentic materials and thoughtful functionality.
                  </p>

                  {/* Client-Provided Statistics (Static per Section 3 confirmation rules) */}
                  <div className="home-about__stats">
                    {businessInfo.stats.map((stat) => (
                      <div key={stat.id} className="home-about__stat-item">
                        <span className="home-about__stat-num">
                          {stat.value}{stat.suffix}
                        </span>
                        <span className="home-about__stat-label">
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="home-about__action">
                    <Button to="/about" variant="text" size="md">
                      More about our philosophy
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        }
      />

      {/* SECTION C: FEATURED SERVICES — 3D DEPTH CARD STACK */}
      <section className="home-services" aria-label="Our Three Core Services">
        <DepthCardStack services={services} />
      </section>

      {/* SECTION D: FEATURED PROJECTS / DESIGN INSPIRATION — 3D CORRIDOR GALLERY */}
      <section className="home-inspiration" aria-label="Design Inspiration Gallery">
        <div className="container">
          <div className="home-inspiration__header">
            <div>
              <span className="eyebrow">Design Inspiration</span>
              <h2 className="home-inspiration__title">Spaces We Love to Create</h2>
              <p className="home-inspiration__note">
                Representative imagery for design inspiration. Completed project photography will be added as installations conclude.
              </p>
            </div>
          </div>

          {/* 3D Curved Corridor Gallery */}
          <CorridorGallery
            items={homeInspirationItems}
            onSelect={(idx) => setLightboxIndex(idx)}
          />

          <div className="home-inspiration__footer">
            <Button to="/projects" variant="secondary" size="md">
              View Full Portfolio & Inspiration Gallery
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION E: WHY CHOOSE GREENWOOD KITCHEN */}
      <section className="home-why" aria-label="Why Choose Greenwood Kitchen">
        <div className="container">
          <div ref={whyRef} className={`home-why__grid reveal-fade-up ${whyRevealed ? 'is-revealed' : ''}`}>
            <div className="home-why__text-col">
              <span className="eyebrow">The Greenwood Difference</span>
              <h2 className="home-why__title">Built Around Your Space & Everyday Living</h2>
              <p className="home-why__lead">
                We believe modular interiors should achieve an effortless balance between structural durability, generous storage, and timeless architectural grace.
              </p>

              <div className="home-why__points">
                <div className="home-why__point">
                  <div className="home-why__point-marker">01</div>
                  <div className="home-why__point-content">
                    <h3 className="home-why__point-title">One-Stop Solution for Home & Office</h3>
                    <p className="home-why__point-desc">
                      A cohesive design vocabulary spanning culinary kitchens, bedroom storage, and corporate office furniture under a single reliable manufacturer.
                    </p>
                  </div>
                </div>

                <div className="home-why__point">
                  <div className="home-why__point-marker">02</div>
                  <div className="home-why__point-content">
                    <h3 className="home-why__point-title">Thoughtful Ergonomic Planning</h3>
                    <p className="home-why__point-desc">
                      Every drawer depth, counter height, and shelf spacing is tailored to your physical posture, storage items, and daily movement.
                    </p>
                  </div>
                </div>

                <div className="home-why__point">
                  <div className="home-why__point-marker">03</div>
                  <div className="home-why__point-content">
                    <h3 className="home-why__point-title">Authentic Materials & Finishes</h3>
                    <p className="home-why__point-desc">
                      Warm veneers, scratch-resistant laminates, engineered quartz, and soft-closing hardware built for lifelong daily endurance.
                    </p>
                  </div>
                </div>

                <div className="home-why__point">
                  <div className="home-why__point-marker">04</div>
                  <div className="home-why__point-content">
                    <h3 className="home-why__point-title">Setting Trends Through Innovation</h3>
                    <p className="home-why__point-desc">
                      Continual evolution in modular joinery techniques, integrated ambient LED channels, and contemporary aesthetic profiles.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="home-why__visual-col">
              <div className="home-why__image-wrap">
                <MaterialLoupe
                  src={images.kitchen.countertop}
                  alt="Finely finished modular kitchen countertop and cabinetry"
                  zoom={1.8}
                />
                <div className="home-why__callout">
                  <span className="home-why__callout-title">Precision Joinery</span>
                  <span className="home-why__callout-desc">Hover to inspect seamless quartz & laminate detail</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION F: PROCESS PREVIEW */}
      <section className="home-process" aria-label="Our Process Preview">
        <div className="container">
          <SectionHeading
            eyebrow="How We Work"
            title="A Structured, Transparent Journey"
            description="From initial spatial consultation to precision manufacturing and pristine handover."
            align="left"
          />

          <div ref={processRef} className={`home-process__timeline reveal-fade-up ${processRevealed ? 'is-revealed' : ''}`}>
            {processStages.map((stage) => (
              <div key={stage.step} className="home-process__step">
                <span className="home-process__step-num">{stage.step}</span>
                <h3 className="home-process__step-title">{stage.title}</h3>
                <p className="home-process__step-desc">{stage.description}</p>
              </div>
            ))}
          </div>

          <div className="home-process__action">
            <Button to="/process" variant="secondary" size="md">
              See the full 6-stage journey
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION G: CONSULTATION CTA BAND */}
      <EnquiryCTA />

      {/* Lightbox for Inspiration items */}
      <Lightbox
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        items={homeInspirationItems}
        currentIndex={lightboxIndex || 0}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
};

export default Home;
