import { useState, useEffect } from 'react';

// Shows a friendly box if a photo is missing or the filename is wrong.
export default function Photo({ src, alt, eager }) {
  const [broken, setBroken] = useState(false);
  useEffect(() => { setBroken(false); }, [src]);

  if (!src || broken) {
    return <div className="photo missing" role="img" aria-label={`${alt}: photo coming soon`}>Photo coming soon</div>;
  }
  return (
    <img className="photo" src={src} alt={alt} width="1200" height="800"
      loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setBroken(true)} />
  );
}
