import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../../assets/icons';
import useMagnetic from '../../motion/useMagnetic';
import './Button.css';

/**
 * Button Component (Enhanced with Magnetic Micro-Interaction)
 * Renders Link, <a>, or <button> with optional cursor attraction on primary CTAs.
 */
export const Button = ({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  target,
  rel,
  ariaLabel,
  icon = true,
  magnetic = false,
  ...rest
}) => {
  const magneticRef = useMagnetic(variant === 'primary' || magnetic ? 6 : 0);
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();

  const content = (
    <>
      <span className="btn__text">{children}</span>
      {variant === 'text' && icon && (
        <span className="btn__arrow" aria-hidden="true">
          <ArrowRightIcon size={16} />
        </span>
      )}
      {(variant === 'primary' || variant === 'secondary') && (
        <span className="btn__ripple" aria-hidden="true" />
      )}
    </>
  );

  if (to) {
    return (
      <Link ref={magneticRef} to={to} className={classes} aria-label={ariaLabel} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={magneticRef}
        href={href}
        className={classes}
        target={target}
        rel={target === '_blank' ? (rel || 'noopener noreferrer') : rel}
        aria-label={ariaLabel}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={magneticRef}
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      {...rest}
    >
      {content}
    </button>
  );
};

export default Button;
