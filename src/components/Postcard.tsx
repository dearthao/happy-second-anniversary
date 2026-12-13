import React, { useState, useEffect, useRef } from 'react';
import coverImage from '../assets/cover.jpg';
import {
  CARD_CONFIG,
  MEMORY_PHOTOS,
  type LetterContent,
  type MemoryPhoto,
} from '../content/letter';
import { PolaroidStack } from './PolaroidStack';
import { LetterPage } from './LetterPage';

interface PostcardProps {
  letter: LetterContent;
}

function shufflePhotos(
  items: readonly MemoryPhoto[],
  avoidFirstId?: string,
): MemoryPhoto[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  if (copy.length > 1 && avoidFirstId && copy[0].id === avoidFirstId) {
    const swapIndex = 1 + Math.floor(Math.random() * (copy.length - 1));
    [copy[0], copy[swapIndex]] = [copy[swapIndex], copy[0]];
  }
  return copy;
}

export const Postcard: React.FC<PostcardProps> = ({ letter }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCornerPeeking, setIsCornerPeeking] = useState(false);
  const [mobilePage, setMobilePage] = useState<'left' | 'right'>('right');
  const [photos, setPhotos] = useState<MemoryPhoto[]>(() =>
    shufflePhotos(MEMORY_PHOTOS),
  );
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const hasOpenedOnceRef = useRef(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        setIsCornerPeeking(false);
        setMobilePage('right');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleOpen = () => {
    if (!isOpen) {
      const lastVisibleId = hasOpenedOnceRef.current
        ? photos[activePhotoIndex]?.id
        : undefined;
      hasOpenedOnceRef.current = true;
      setPhotos(shufflePhotos(MEMORY_PHOTOS, lastVisibleId));
      setActivePhotoIndex(0);
      setIsOpen(true);
      setIsCornerPeeking(false);
      setMobilePage('right');
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsCornerPeeking(false);
    setMobilePage('right');
  };

  const handleSceneKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      handleOpen();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!isOpen || e.touches.length !== 1) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isOpen || touchStartX.current === null || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 42) return;
    if (dx > 0) {
      setMobilePage('left');
    } else {
      setMobilePage('right');
    }
  };

  return (
    <div
      className="postcard-stage"
      onClick={() => {
        if (isOpen) handleClose();
      }}
    >
      <div className="card-perspective-wrap">
        <div
          className={`card-scene ${isOpen ? 'is-open' : ''} ${
            isOpen && isCornerPeeking ? 'is-closing-peek' : ''
          } ${isOpen && mobilePage === 'left' ? 'mobile-focus-left' : ''}`}
          role={!isOpen ? 'button' : undefined}
          tabIndex={!isOpen ? 0 : undefined}
          aria-expanded={isOpen}
          aria-label={!isOpen ? 'Open 2nd anniversary postcard' : undefined}
          onClick={(e) => {
            e.stopPropagation();
            if (!isOpen) handleOpen();
          }}
          onKeyDown={handleSceneKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Ambient table shadow widening from 1 panel to 2 panels */}
          <div className="card-table-shadow" aria-hidden="true" />

          {/* Stationary Inside-Right Page (Letter) */}
          <section
            className="card-inside-right"
            aria-label="Anniversary letter"
            onClick={(e) => {
              if (isOpen && mobilePage === 'left') {
                e.stopPropagation();
                setMobilePage('right');
              }
            }}
          >
            <LetterPage letter={letter} />
          </section>

          {/* Hinged Left-Spine Cover Leaf (Front = wallpaper_2.jpg, Back = Inside-Left Photos) */}
          <div className="card-cover-leaf">
            <div className="card-face card-front">
              <div className="card-front-inner">
                <img
                  src={coverImage}
                  alt="Illustrated couple sitting at a cozy wooden cafe table with pine trees outside the window"
                  className="cover-art"
                />
                <div className="cover-title-badge">{CARD_CONFIG.coverBadge}</div>
              </div>
            </div>

            <section
              className="card-face card-inside-left"
              aria-label="Year 2 memory photos"
              onClick={(e) => {
                if (isOpen && mobilePage === 'right') {
                  e.stopPropagation();
                  setMobilePage('left');
                }
              }}
            >
              <PolaroidStack
                photos={photos}
                activeIndex={activePhotoIndex}
                onActiveIndexChange={setActivePhotoIndex}
                onClose={handleClose}
                onCornerHoverChange={setIsCornerPeeking}
              />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
