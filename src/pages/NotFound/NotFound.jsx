import React from 'react';
import usePageMeta from '../../hooks/usePageMeta';
import Button from '../../components/Button/Button';
import DepthStack from '../../components/Motion/DepthStack/DepthStack';
import images from '../../assets/images';
import './NotFound.css';

export const NotFound = () => {
  usePageMeta(
    'Page Not Found',
    'The requested interior page could not be found. Please navigate to our homepage or contact our team.'
  );

  return (
    <div className="notfound-page">
      <div className="container notfound-container">
        <DepthStack
          enableDaylight={true}
          backgroundMedia={
            <div className="notfound-media">
              <img
                src={images.hero.minimalLiving}
                alt="Subtle warm architectural interior"
                className="notfound-img"
              />
            </div>
          }
        >
          <div className="notfound-content">
            <span className="eyebrow">Error 404</span>
            <h1 className="notfound-title">Space Not Found</h1>
            <p className="notfound-text">
              The page or resource you are looking for has been moved, renamed, or is unavailable. Explore our core services or return to the homepage below.
            </p>

            <div className="notfound-actions">
              <Button to="/" variant="primary" size="md" magnetic={true}>
                Return Home
              </Button>
              <Button to="/contact" variant="secondary" size="md">
                Contact Our Studio
              </Button>
            </div>
          </div>
        </DepthStack>
      </div>
    </div>
  );
};

export default NotFound;
