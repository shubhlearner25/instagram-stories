import React, { useCallback, useEffect, useRef, useState } from "react";

const STORY_DURATION = 5000;

function LoadingScreen() {
  return (
    <main className="app-shell">
      <div className="loading-card" aria-live="polite">
        <div className="spinner" />
        <p>Loading stories…</p>
      </div>
    </main>
  );
}

function ErrorScreen({ onRetry }) {
  return (
    <main className="app-shell">
      <div className="state-card">
        <div className="state-icon">!</div>
        <h1>Couldn’t load stories</h1>
        <p>Check your connection or try loading the story list again.</p>
        <button className="primary-button" onClick={onRetry}>Try again</button>
      </div>
    </main>
  );
}

function StoryTray({ stories, onOpen }) {
  return (
    <section className="tray-section" aria-label="Stories">
      <div className="tray-header">
        <h1>Stories</h1>
        <span>{stories.length} stories</span>
      </div>

      <div className="story-tray">
        {stories.map((story, index) => (
          <button
            className="story-item"
            key={story.id}
            onClick={() => onOpen(index)}
            aria-label={`Open ${story.username} story`}
          >
            <span className="story-ring">
              <img src={story.avatar} alt="" />
            </span>
            <span className="story-name">{story.username}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function StoryViewer({ stories, initialIndex, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const touchStartX = useRef(null);

  const story = stories[currentIndex];

  const goNext = useCallback(() => {
    if (currentIndex === stories.length - 1) {
      onClose();
      return;
    }
    setImageLoaded(false);
    setImageError(false);
    setCurrentIndex((index) => index + 1);
    setProgressKey((key) => key + 1);
  }, [currentIndex, stories.length, onClose]);

  const goPrevious = useCallback(() => {
    if (currentIndex === 0) return;
    setImageLoaded(false);
    setImageError(false);
    setCurrentIndex((index) => index - 1);
    setProgressKey((key) => key + 1);
  }, [currentIndex]);

  useEffect(() => {
    if (!imageLoaded || imageError) return;

    const timer = window.setTimeout(goNext, STORY_DURATION);
    return () => window.clearTimeout(timer);
  }, [imageLoaded, imageError, progressKey, goNext]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") goNext();
      if (event.key === "ArrowLeft") goPrevious();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrevious, onClose]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) < 40) return;
    if (delta < 0) goNext();
    else goPrevious();
  };

  return (
    <div
      className="viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`${story.username} story viewer`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="viewer-progress">
        {stories.map((item, index) => (
          <div className="progress-track" key={item.id}>
            <div
              key={`${item.id}-${index === currentIndex ? progressKey : "static"}`}
              className={[
                "progress-bar",
                index < currentIndex ? "completed" : "",
                index === currentIndex ? "active" : ""
              ].join(" ")}
            />
          </div>
        ))}
      </div>

      <button className="close-button" onClick={onClose} aria-label="Close stories">
        ×
      </button>

      <div className="viewer-user">
        <img src={story.avatar} alt="" />
        <span>{story.username}</span>
      </div>

      <div className="story-image-wrap">
        {!imageLoaded && !imageError && (
          <div className="image-loader" aria-live="polite">
            <div className="spinner light" />
          </div>
        )}

        {imageError ? (
          <div className="image-error">
            <div className="state-icon">!</div>
            <p>Unable to load this story.</p>
            <button
              className="secondary-button"
              onClick={() => {
                setImageError(false);
                setImageLoaded(false);
                setProgressKey((key) => key + 1);
              }}
            >
              Retry
            </button>
          </div>
        ) : (
          <img
            className={`story-image ${imageLoaded ? "visible" : ""}`}
            src={story.image}
            alt={story.alt}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
          />
        )}

        <button
          className="tap-zone tap-left"
          onClick={goPrevious}
          aria-label="Previous story"
        />
        <button
          className="tap-zone tap-right"
          onClick={goNext}
          aria-label="Next story"
        />
      </div>

      <div className="viewer-hint">
        Tap left or right to navigate
      </div>
    </div>
  );
}

export default function App() {
  const [stories, setStories] = useState([]);
  const [status, setStatus] = useState("loading");
  const [viewerIndex, setViewerIndex] = useState(null);

  const loadStories = useCallback(async () => {
    setStatus("loading");
    try {
      const response = await fetch("/stories.json", { cache: "no-store" });
      if (!response.ok) throw new Error("Failed to fetch stories");
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Invalid stories format");
      setStories(data);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    loadStories();
  }, [loadStories]);

  useEffect(() => {
    document.body.classList.toggle("viewer-open", viewerIndex !== null);
    return () => document.body.classList.remove("viewer-open");
  }, [viewerIndex]);

  if (status === "loading") return <LoadingScreen />;
  if (status === "error") return <ErrorScreen onRetry={loadStories} />;

  return (
    <main className="app-shell">
      <div className="phone-frame">
        <header className="app-header">
          <div className="brand">
            <span className="brand-mark">S</span>
            <span>Stories</span>
          </div>
          <span className="live-dot">LIVE</span>
        </header>

        <StoryTray stories={stories} onOpen={setViewerIndex} />

        <section className="empty-space">
          <div className="feature-copy">
            <span className="eyebrow">MOBILE EXPERIENCE</span>
            <h2>Tap a story<br />to start watching.</h2>
            <p>Stories advance automatically every 5 seconds. Use either side of the screen to move manually.</p>
          </div>
        </section>
      </div>

      {viewerIndex !== null && (
        <StoryViewer
          stories={stories}
          initialIndex={viewerIndex}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </main>
  );
}