import React from 'react';
import useReveal from '../../hooks/useReveal';
import usePageMeta from '../../hooks/usePageMeta';
import PageHero from '../../components/PageHero/PageHero';
import EnquiryCTA from '../../components/EnquiryCTA/EnquiryCTA';
import BlueprintReveal from '../../components/Motion/BlueprintReveal/BlueprintReveal';
import processStages from '../../data/process';
import images from '../../assets/images';
import './Process.css';

export const Process = () => {
  usePageMeta(
    'Our Process',
    'Discover the typical 6-stage project journey at Greenwood Kitchen, from initial space consultation to precision manufacturing and pristine handover.'
  );

  const [timelineRef, timelineRevealed] = useReveal({ threshold: 0.1 });

  return (
    <div className="process-page">
      <PageHero
        title="Our Collaborative Process"
        eyebrow="The Customer Journey"
        description="A clear, structured pathway transforming your initial spatial aspirations into impeccably finished modular environments."
        breadcrumbs={[{ label: 'Our Process' }]}
        image={images.hero.luxuryKitchen}
        alt="Interior design planning and modular kitchen craftsmanship"
      />

      {/* SIGNATURE: BLUEPRINT TO ROOM APERTURE */}
      <section className="process-blueprint-section">
        <BlueprintReveal
          completedImage={images.hero.luxuryKitchen}
          alt="Completed luxury modular kitchen interior"
        />
      </section>

      {/* INTRO */}
      <section className="process-intro">
        <div className="container">
          <div className="process-intro__wrapper">
            <span className="eyebrow">Clarity at Every Step</span>
            <h2 className="process-intro__title">
              How We Turn Ideas into Enduring Physical Spaces
            </h2>
            <p className="process-intro__lead">
              Every interior is unique. The six stages below outline our typical journey — a disciplined roadmap built to ensure accurate dimensions, transparent finish selections, and unhurried on-site execution.
            </p>
            <p className="process-intro__disclaimer">
              * Note: This represents a typical project journey. Specific steps and schedules are confirmed during consultation tailored to your building or room conditions.
            </p>
          </div>
        </div>
      </section>

      {/* TIMELINE SECTION */}
      <section className="process-timeline-section">
        <div className="container">
          <div
            ref={timelineRef}
            className={`process-timeline reveal-fade-up ${timelineRevealed ? 'is-revealed' : ''}`}
          >
            {processStages.map((stage, idx) => {
              const isEven = idx % 2 === 1;
              return (
                <div
                  key={stage.step}
                  className={`process-item ${isEven ? 'process-item--even' : 'process-item--odd'}`}
                >
                  <div className="process-item__spine" aria-hidden="true">
                    <span className="process-item__dot" />
                    <span className="process-item__line" />
                  </div>

                  <div className="process-item__card">
                    <div className="process-item__header">
                      <span className="process-item__num">{stage.step}</span>
                      <span className="eyebrow process-item__eyebrow">{stage.eyebrow}</span>
                    </div>

                    <h3 className="process-item__title">{stage.title}</h3>
                    <p className="process-item__desc">{stage.description}</p>

                    <div className="process-item__highlights">
                      <span className="process-item__highlights-label">Key Milestones:</span>
                      <ul className="process-item__highlights-list">
                        {stage.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>

                    {stage.image && (
                      <div className="process-item__visual">
                        <img src={stage.image} alt={stage.alt} loading="lazy" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <EnquiryCTA
        title="Ready to Begin Stage 01?"
        subtitle="Schedule your initial consultation with our interior joinery team to review room layouts and storage needs."
      />
    </div>
  );
};

export default Process;
