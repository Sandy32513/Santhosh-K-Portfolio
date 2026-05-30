import { useCallback, useState } from 'react';

const RESUME_URL = '/Santhosh_K_Resume.pdf';
const RESUME_FILE_NAME = 'Santhosh_K_Resume.pdf';

async function verifyResumeFile(url) {
  if (!window.fetch) return true;

  try {
    const headResponse = await fetch(url, {
      method: 'HEAD',
      cache: 'no-store'
    });

    if (headResponse.ok) return true;
    if (headResponse.status !== 405) return false;
  } catch {
    return true;
  }

  const rangeResponse = await fetch(url, {
    method: 'GET',
    headers: { Range: 'bytes=0-0' },
    cache: 'no-store'
  });

  return rangeResponse.ok || rangeResponse.status === 206;
}

function triggerDownload(url, fileName) {
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export default function ResumeButton() {
  const [status, setStatus] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = useCallback(async event => {
    event.preventDefault();
    if (isDownloading) return;

    setIsDownloading(true);
    setStatus('Preparing download...');

    try {
      const isAvailable = await verifyResumeFile(RESUME_URL);
      if (!isAvailable) {
        throw new Error('Resume file was not found.');
      }

      triggerDownload(RESUME_URL, RESUME_FILE_NAME);
      setStatus('Download started.');
    } catch {
      setStatus('Resume file is unavailable right now. Please try again later.');
    } finally {
      window.setTimeout(() => setIsDownloading(false), 700);
    }
  }, [isDownloading]);

  return (
    <div className="resume-download-wrap">
      <a
        className="resume-download"
        href={RESUME_URL}
        download={RESUME_FILE_NAME}
        aria-describedby="resume-download-status"
        aria-busy={isDownloading}
        onClick={handleDownload}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2" />
        </svg>
        <span>{isDownloading ? 'Preparing...' : 'Download Resume'}</span>
      </a>
      <p id="resume-download-status" className="resume-status" role="status" aria-live="polite">
        {status}
      </p>
    </div>
  );
}
