import React from 'react';

interface CanonicalHtmlPageProps {
  source: string;
  title: string;
}

export const CanonicalHtmlPage: React.FC<CanonicalHtmlPageProps> = ({ source, title }) => {
  return (
    <iframe
      title={title}
      src={source}
      className="canonical-html-page"
    />
  );
};