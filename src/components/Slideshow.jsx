import { useState, useEffect } from 'react';

// A slideshow of photos and short videos. Nothing is cropped: each picture or video is
// fitted inside the frame, whatever its shape. Previous / next arrows, a caption and a counter.
// Only the slide on show is on the page, so a video stops playing when you move on.
// If a picture or video can't be loaded, the frame says so and shows the path it tried.
// Props: slides (array of { type: 'image' or 'video', src, caption, alt })

const AUTO_ADVANCE_MS = 3000;

function Slideshow(props) {
  const slides = props.slides;
  const [current, setCurrent] = useState(0);
  const [failed, setFailed] = useState({});   // remembers which slides could not be loaded
  const [paused, setPaused] = useState(false); // true while a mouse is over the slideshow

  const slide = slides[current];
  const hasMedia = slide.src && !failed[current];
  const isVideo = hasMedia && slide.type === 'video';

  // Auto-advance. The timer restarts every time the slide changes, so clicking
  // an arrow also resets the countdown. Videos advance when they end instead.
  useEffect(() => {
    if (slides.length < 2 || paused || isVideo) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, AUTO_ADVANCE_MS);
    return () => clearTimeout(timer);
  }, [current, paused, isVideo, slides.length]);

  function goPrevious() {
    setCurrent((current - 1 + slides.length) % slides.length);
  }

  function goNext() {
    setCurrent((current + 1) % slides.length);
  }

  function markFailed() {
    setFailed({ ...failed, [current]: true });
  }

  return (
    <div 
      className="slideshow"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setPaused(false)}
    >

      <div className="slideshow-frame">
        {isVideo ? (
          <video
            key={current}
            className="slideshow-media"
            controls
            preload="metadata"
            onError={markFailed}
            onEnded={goNext}
          >
            <source src={slide.src} type="video/mp4" />
          </video>        
        ) : hasMedia ? (
          <img
            key={current}
            src={slide.src}
            alt={slide.alt || slide.caption || 'Slideshow photo'}
            className="slideshow-media"
            onError={markFailed}
          />
        ) : (
          <div className="slideshow-placeholder text-center px-3">
            {slide.src && failed[current] ? (
              <>
                {/* A path was given but the file could not be loaded: show the path that was tried */}
                <span>Couldn’t load this {slide.type === 'video' ? 'video' : 'photo'}</span>
                <small className="d-block mt-2 text-break opacity-75">{slide.src}</small>
              </>
            ) : (
              slide.type === 'video' ? '[ video ]' : '[ photo ]'
            )}
          </div>
        )}

        {slides.length > 1 && (
          <>
            <button type="button" className="slideshow-arrow slideshow-previous" onClick={goPrevious} aria-label="Previous">‹</button>
            <button type="button" className="slideshow-arrow slideshow-next" onClick={goNext} aria-label="Next">›</button>
          </>
        )}
      </div>

      <p className="slideshow-caption">{slide.caption}</p>
      <p className="slideshow-count">{current + 1} / {slides.length}</p>

    </div>
  );
}

export default Slideshow;
