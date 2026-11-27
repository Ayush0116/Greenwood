import React from 'react';
import useReveal from '../../hooks/useReveal';
import usePageMeta from '../../hooks/usePageMeta';
import PageHero from '../../components/PageHero/PageHero';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import EnquiryCTA from '../../components/EnquiryCTA/EnquiryCTA';
import Button from '../../components/Button/Button';
import TiltMedia from '../../components/Motion/TiltMedia/TiltMedia';
import businessInfo from '../../data/business';
import services from '../../data/services';
import images from '../../assets/images';
import './About.css';

export const About = () => {
  usePageMeta(
    'About Us',
    "Learn about Greenwood Kitchen, India's leading premium brand and manufacturer of modular furniture for home and office needs."
  );

  const [storyRef, storyRevealed] = useReveal({ threshold: 0.15 });
  const [valuesRef, valuesRevealed] = useReveal({ threshold: 0.15 });
  const [servicesRef, servicesRevealed] = useReveal({ threshold: 0.15 });

  return (
    <div className="about-page">
      <PageHero
        title="Crafting Spaces. Creating Homes."
        eyebrow="Our Story & Principles"
        description="India's leading premium brand and manufacturer of modular furniture — committed to setting trends and new landmarks in design through innovation."
        breadcrumbs={[{ label: 'About Us' }]}
        image={images.hero.minimalLiving}
        alt="Bright airy modern interior crafted with warmth and restraint"
      />

      {/* BRAND STORY WITH 3D EXPLODED DEPTH LAYERING */}
      <section className="about-story">
        <div className="container">
          <div ref={storyRef} className={`about-story__grid reveal-fade-up ${storyRevealed ? 'is-revealed' : ''}`}>
            <div className="about-story__content">
              <span className="eyebrow">Our Foundation</span>
              <h2 className="about-story__title">Build with Greenwood Kitchen</h2>
              <div className="about-story__divider" aria-hidden="true" />
              
              <p className="about-story__lead">
                We are India's leading premium brand and manufacturer of modular furniture — a one-stop solution for your home and office needs. We are committed to evolving continuously, setting trends and new landmarks in design through innovation.
              </p>
              
              <p className="about-story__p">
                Our approach to interior joinery is rooted in the conviction that physical spaces should elevate daily rituals. Whether conceptualising a culinary workstation where family members gather or engineering workstation clusters for an expanding organisation, we prioritize structural integrity, natural textures, and clear functional ergonomics.
              </p>

              <p className="about-story__p">
                By maintaining integrated manufacturing capabilities, we oversee every dimensional cut, edge band, and hardware alignment. This disciplined attention to craftsmanship ensures our modular kitchens, wardrobes, and office furniture look architectural and perform effortlessly year after year.
              </p>

              {/* Client-Provided Stats (Static) */}
              <div className="about-story__stats">
                {businessInfo.stats.map((stat) => (
                  <div key={stat.id} className="about-story__stat">
                    <span className="about-story__stat-num">{stat.value}{stat.suffix}</span>
                    <span className="about-story__stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-story__visual">
              <TiltMedia className="about-story__image-main" maxTilt={5}>
                <img
                  src={images.kitchen.countertop}
                  alt="Precision craftsmanship and premium countertop surfaces"
                  loading="lazy"
                />
              </TiltMedia>
              <TiltMedia className="about-story__image-sub" maxTilt={8}>
                <img
                  src={images.office.storage}
                  alt="Clean modular architectural storage units"
                  loading="lazy"
                />
              </TiltMedia>
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN VALUES & PHILOSOPHY WITH TILTMEDIA */}
      <section className="about-values">
        <div className="container">
          <SectionHeading
            eyebrow="Our Guiding Values"
            title="Design Principles That Shape Every Project"
            description="Our philosophy reflects a dedication to thoughtful planning, material integrity, and lifelong functionality."
            align="center"
          />

          <div ref={valuesRef} className={`about-values__grid reveal-fade-up ${valuesRevealed ? 'is-revealed' : ''}`}>
            <TiltMedia className="about-value-card" maxTilt={4}>
              <span className="about-value-card__num">01</span>
              <h3 className="about-value-card__title">Authentic Craftsmanship</h3>
              <p className="about-value-card__desc">
                We combine modern precision engineering with disciplined finishing techniques, selecting surface materials that endure daily wear while feeling warm and natural to the touch.
              </p>
            </TiltMedia>

            <TiltMedia className="about-value-card" maxTilt={4}>
              <span className="about-value-card__num">02</span>
              <h3 className="about-value-card__title">Human-Centric Ergonomics</h3>
              <p className="about-value-card__desc">
                Every dimension is considered: working counter heights, drawer pull resistances, reach zones, and traffic clearances are calibrated for seamless intuitive usage.
              </p>
            </TiltMedia>

            <TiltMedia className="about-value-card" maxTilt={4}>
              <span className="about-value-card__num">03</span>
              <h3 className="about-value-card__title">Continual Design Innovation</h3>
              <p className="about-value-card__desc">
                We continuously evolve our modular systems, integrating discrete lighting profiles, contemporary textures, and modular hardware that set new standards in interior design.
              </p>
            </TiltMedia>

            <TiltMedia className="about-value-card" maxTilt={4}>
              <span className="about-value-card__num">04</span>
              <h3 className="about-value-card__title">One-Stop Solution</h3>
              <p className="about-value-card__desc">
                From kitchen cabinetry to bedroom wardrobe sanctuaries and complete office furniture fit-outs, we offer a harmonised design aesthetic across residential and corporate domains.
              </p>
            </TiltMedia>
          </div>
        </div>
      </section>

      {/* WHAT WE DO (THE 3 CORE SERVICES) */}
      <section className="about-services">
        <div className="container">
          <SectionHeading
            eyebrow="Our Core Domains"
            title="What We Do"
            description="Focused craftsmanship across the three essential pillars of modern modular interiors."
            align="left"
          />

          <div ref={servicesRef} className={`about-services__grid reveal-fade-up ${servicesRevealed ? 'is-revealed' : ''}`}>
            {services.map((svc) => (
              <div key={svc.id} className="about-service-row">
                <div className="about-service-row__media">
                  <img src={svc.heroImage} alt={svc.heroAlt} loading="lazy" />
                </div>
                <div className="about-service-row__content">
                  <h3 className="about-service-row__title">{svc.title}</h3>
                  <p className="about-service-row__desc">{svc.shortDescription}</p>
                  <ul className="about-service-row__highlights">
                    {svc.highlights.slice(0, 3).map((hl, i) => (
                      <li key={i}>{hl}</li>
                    ))}
                  </ul>
                  <Button to={svc.slug} variant="secondary" size="md">
                    Explore {svc.title}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCTA />
    </div>
  );
};

export default About;
