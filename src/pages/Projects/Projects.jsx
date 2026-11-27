import React, { useState, useMemo } from 'react';
import useReveal from '../../hooks/useReveal';
import usePageMeta from '../../hooks/usePageMeta';
import PageHero from '../../components/PageHero/PageHero';
import EnquiryCTA from '../../components/EnquiryCTA/EnquiryCTA';
import Lightbox from '../../components/Lightbox/Lightbox';
import TiltMedia from '../../components/Motion/TiltMedia/TiltMedia';
import useFlip from '../../motion/useFlip';
import projects, { projectCategories } from '../../data/projects';
import images from '../../assets/images';
import './Projects.css';

export const Projects = () => {
  usePageMeta(
    'Projects & Design Inspiration',
    'Explore our curated portfolio and design inspiration gallery featuring modular kitchens, custom wardrobes, office workstations, and residential interiors.'
  );

  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [gridRef, gridRevealed] = useReveal({ threshold: 0.1 });

  // Filter projects
  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Native FLIP animation hook to smoothly transition cards across filter state changes
  const flipContainerRef = useFlip(activeCategory, '.project-card');

  return (
    <div className="projects-page">
      <PageHero
        title="Portfolio & Design Inspiration"
        eyebrow="Curated Spaces & Concepts"
        description="A visual showcase of architectural modular layouts, authentic textures, and ergonomic furniture configurations."
        breadcrumbs={[{ label: 'Projects & Inspiration' }]}
        image={images.hero.minimalLiving}
        alt="Curated modern interior spaces and bespoke modular furniture"
      />

      {/* HONEST CLIENT / VISITOR NOTICE */}
      <section className="projects-notice">
        <div className="container">
          <div className="projects-notice__box">
            <span className="projects-notice__badge">Honest Portfolio Note</span>
            <p className="projects-notice__text">
              The images below are representative design inspiration. Greenwood Kitchen project photography will be added here as commissioned client installations conclude.
            </p>
          </div>
        </div>
      </section>

      {/* FILTER & GALLERY */}
      <section className="projects-gallery">
        <div className="container">
          {/* Working Filter Buttons */}
          <div className="projects-filter" role="tablist" aria-label="Filter gallery by category">
            {projectCategories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  className={`projects-filter__btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={isActive}
                  aria-selected={isActive}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Editorial Asymmetric Masonry Grid with FLIP and Tilt */}
          <div
            ref={(node) => {
              gridRef.current = node;
              flipContainerRef.current = node;
            }}
            className={`projects-grid reveal-fade-up ${gridRevealed ? 'is-revealed' : ''}`}
          >
            {filteredProjects.map((item, index) => {
              // Asymmetric spans for editorial feel
              const isFeatured = index === 0 || index === 7;
              return (
                <TiltMedia
                  key={item.id}
                  data-id={item.id}
                  maxTilt={4}
                  className={`project-card ${isFeatured ? 'project-card--featured' : ''}`}
                  onClick={() => setLightboxIndex(index)}
                  onKeyDown={(e) => { if (e.key === 'Enter') setLightboxIndex(index); }}
                  tabIndex={0}
                  role="button"
                  aria-label={`View ${item.title}`}
                >
                  <div className="project-card__media">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="project-card__overlay">
                      <span className="project-card__cue">Enlarge Photo</span>
                    </div>
                    <span className="project-card__category">{item.category}</span>
                  </div>

                  <div className="project-card__info">
                    <h3 className="project-card__title">{item.title}</h3>
                    <p className="project-card__desc">{item.description}</p>
                  </div>
                </TiltMedia>
              );
            })}
          </div>
        </div>
      </section>

      <EnquiryCTA />

      {/* Lightbox Component */}
      <Lightbox
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        items={filteredProjects}
        currentIndex={lightboxIndex || 0}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
};

export default Projects;
