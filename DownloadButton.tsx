import React, { ReactNode } from 'react';

export interface DownloadButtonProps {
  href: string;
  fileName?: string;
  className?: string;
  children?: ReactNode;
  disabled?: boolean;
  onClick?: () => void;
}

const DownloadButton: React.FC<DownloadButtonProps> = ({
  href,
  fileName = 'download',
  className = '',
  children = 'Download',
  disabled = false,
  onClick,
}) => {
  const handleDownload = () => {
    if (onClick) {
      onClick();
    }

    const link = document.createElement('a');
    link.href = href;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      onClick={handleDownload}
      disabled={disabled}
      className={`download-button ${className}`}
    >
      {children}
    </button>
  );
};

export default DownloadButton;