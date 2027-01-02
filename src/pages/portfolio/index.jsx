import React, { useEffect, useRef, useState } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { dataportfolio, meta } from "../../content_option";
import {
  FluxOscEmblem,
  FluxOscBrandTitle,
} from "../../components/fluxCentauri";
import {
  EventHorizonEmblem,
  EventHorizonBrandTitle,
} from "../../components/eventHorizon";
import {
  AstralVortexEmblem,
  AstralVortexBrandTitle,
} from "../../components/astralVortex";
import {
  PredatorDubEmblem,
  PredatorDubBrandTitle,
} from "../../components/hiltonDubChamber";

const CATEGORIES = [
  { id: "all", label: "All Work" },
  { id: "games", label: "Game Projects" },
  { id: "sound", label: "Sound & Hardware" },
  { id: "3d", label: "3D & Blender" },
];

function matchesCategory(item, filterId) {
  if (filterId === "all") return true;
  const cat = (item.category || "").toLowerCase();
  if (filterId === "games") return cat.includes("game") && !cat.includes("hardware");
  if (filterId === "sound") return cat.includes("sound") || cat.includes("synthesis");
  if (filterId === "3d") return cat.includes("3d");
  return true;
}

export const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeVideoItem, setActiveVideoItem] = useState(null);
  const [masterMixVol, setMasterMixVol] = useState(1.0);
  const videoModalRef = useRef(null);
  const soundscapeAudioRef = useRef(null);
  const soundscapeCtxRef = useRef(null);
  const soundscapeGainRef = useRef(null);

  // Computes the locked-ratio linear gains from the single Master Volume slider (0.0 .. 1.0):
  // - Game video volume scales to 0.0762 at 100% (matching the 50% Game Vol sweet spot)
  // - Astral Soundscape scales to 0.24 at 100% (matching the 24% Soundscape sweet spot)
  const computeLockedGains = (masterVal, item) => {
    const m = Math.max(0, Math.min(1, Number(masterVal) || 0));
    const hasSc = Boolean(item?.soundscapeAudio);
    const baseVid = item?.videoVolume ?? (hasSc ? 0.0762 : 0.85);
    const baseSc = item?.soundscapeVolume ?? 0.24;
    return {
      videoGain: Math.max(0, Math.min(1, m * baseVid)),
      soundscapeGain: Math.max(0, m * baseSc),
    };
  };

  useEffect(() => {
    if (soundscapeAudioRef.current) {
      soundscapeAudioRef.current.pause();
      soundscapeAudioRef.current = null;
    }
    if (soundscapeCtxRef.current) {
      soundscapeCtxRef.current.close().catch(() => {});
      soundscapeCtxRef.current = null;
      soundscapeGainRef.current = null;
    }

    if (!activeVideoItem) return undefined;

    setMasterMixVol(1.0);
    const { videoGain, soundscapeGain } = computeLockedGains(
      1.0,
      activeVideoItem
    );
    if (videoModalRef.current) {
      videoModalRef.current.volume = videoGain;
    }

    if (activeVideoItem.soundscapeAudio) {
      const scAudio = new Audio(activeVideoItem.soundscapeAudio);
      scAudio.loop = true;
      scAudio.volume = 1.0;

      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const src = ctx.createMediaElementSource(scAudio);
          const gainNode = ctx.createGain();
          gainNode.gain.value = soundscapeGain;
          src.connect(gainNode);
          gainNode.connect(ctx.destination);
          soundscapeCtxRef.current = ctx;
          soundscapeGainRef.current = gainNode;
        } else {
          scAudio.volume = Math.min(1, soundscapeGain);
        }
      } catch {
        scAudio.volume = Math.min(1, soundscapeGain);
      }

      soundscapeAudioRef.current = scAudio;
      scAudio.play().catch(() => {});
    }

    return () => {
      if (soundscapeAudioRef.current) {
        soundscapeAudioRef.current.pause();
        soundscapeAudioRef.current = null;
      }
      if (soundscapeCtxRef.current) {
        soundscapeCtxRef.current.close().catch(() => {});
        soundscapeCtxRef.current = null;
        soundscapeGainRef.current = null;
      }
    };
  }, [activeVideoItem]);

  const handleMasterVolChange = (e) => {
    const nextMaster = parseFloat(e.target.value);
    setMasterMixVol(nextMaster);
    const { videoGain, soundscapeGain } = computeLockedGains(
      nextMaster,
      activeVideoItem
    );
    if (videoModalRef.current) {
      videoModalRef.current.volume = videoGain;
      if (nextMaster > 0 && videoModalRef.current.muted) {
        videoModalRef.current.muted = false;
      }
    }
    if (soundscapeGainRef.current) {
      soundscapeGainRef.current.gain.value = soundscapeGain;
    } else if (soundscapeAudioRef.current) {
      soundscapeAudioRef.current.volume = Math.min(1, soundscapeGain);
    }
  };

  const filteredItems = dataportfolio.filter((item) =>
    matchesCategory(item, activeFilter)
  );

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Portfolio | {meta.title} </title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-4 mt-3 pt-md-3 align-items-end">
          <Col lg="8">
            <h1 className="display-4 mb-3">Portfolio &amp; Projects</h1>
            <p className="portfolio_lead mb-0">
              A showcase of my game projects (<strong>Astral Anomalies</strong>,{" "}
              <strong>Retro Platformer</strong>, <strong>Beyond The Dunes</strong>
              , and <strong>Climate Impact Arcade</strong>) alongside my{" "}
              <strong>Blender 3D pipeline</strong> and{" "}
              <strong>custom guitar &amp; hardware synth sound design</strong>.
            </p>
          </Col>
          <Col lg="4" className="text-lg-end mt-3 mt-lg-0 d-flex flex-wrap justify-content-lg-end gap-2">
            <Link to="/design-lab" className="showcase_repo_btn d-inline-block">
              3D &amp; Design Lab →
            </Link>
            <Link to="/sound-lab" className="showcase_sound_btn d-inline-block">
              Sound Lab →
            </Link>
          </Col>
        </Row>
        <hr className="t_border my-4 ml-0 text-left" />

        {/* Dynamic React Filter Bar */}
        <div className="portfolio_filters d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
          <div className="d-flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const count = dataportfolio.filter((item) =>
                matchesCategory(item, cat.id)
              ).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`filter_pill ${
                    activeFilter === cat.id ? "active" : ""
                  }`}
                  onClick={() => setActiveFilter(cat.id)}
                >
                  {cat.label} <span className="filter_count">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        <Row className="g-4 mb-5">
          {filteredItems.map((item) => (
            <Col lg="6" key={item.title} className="d-flex">
              <article className="showcase_card w-100 d-flex flex-column">
                <div
                  className={`showcase_media ${
                    item.video ? "has_gameplay_video" : ""
                  }`}
                  onClick={() => {
                    if (item.video) setActiveVideoItem(item);
                  }}
                  title={
                    item.video
                      ? `Click to watch ${item.title} gameplay in fullscreen with controls`
                      : undefined
                  }
                >
                  {item.video ? (
                    <>
                      <video
                        src={item.video}
                        poster={item.poster || undefined}
                        className="showcase_video"
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                      <div className="showcase_video_hud">
                        <span className="video_live_pill">
                          <span className="video_live_dot" />
                          GAMEPLAY CAPTURE
                        </span>
                        <span className="video_expand_pill">
                          ⤢ Fullscreen Video
                        </span>
                      </div>
                    </>
                  ) : item.img ? (
                    <img src={item.img} alt={item.title} className="showcase_img" />
                  ) : (
                    <div
                      className={`showcase_placeholder placeholder_${
                        item.placeholderType || "gamedev"
                      }`}
                    >
                      <div className="wireframe_grid"></div>
                      <div className="placeholder_inner">
                        {item.placeholderType === "fluxosc" && (
                          <div className="d-flex justify-content-center mb-2">
                            <FluxOscEmblem size={58} />
                          </div>
                        )}
                        {item.placeholderType === "eventhorizon" && (
                          <div className="d-flex justify-content-center mb-2">
                            <EventHorizonEmblem size={58} />
                          </div>
                        )}
                        {item.placeholderType === "astralvortex" && (
                          <div className="d-flex justify-content-center mb-2">
                            <AstralVortexEmblem size={58} />
                          </div>
                        )}
                        {item.placeholderType === "predatordub" && (
                          <div className="d-flex justify-content-center mb-2">
                            <PredatorDubEmblem size={58} />
                          </div>
                        )}
                        <span className="placeholder_code">
                          {item.codeLabel || "GAME & 3D LAB"}
                        </span>
                        <span className="placeholder_icon">
                          {item.placeholderType === "eventhorizon" ? (
                            <EventHorizonBrandTitle />
                          ) : item.placeholderType === "astralvortex" ? (
                            <AstralVortexBrandTitle />
                          ) : item.placeholderType === "predatordub" ? (
                            <PredatorDubBrandTitle />
                          ) : item.placeholderType === "fluxosc" ? (
                            <FluxOscBrandTitle />
                          ) : (
                            item.title
                          )}
                        </span>
                        <p className="placeholder_sub">
                          {item.placeholderSub ||
                            "Gameplay & Blender viewport screenshots coming soon"}
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="showcase_badges">
                    <span className="badge_category">{item.category}</span>
                    {item.status && <span className="badge_status">{item.status}</span>}
                  </div>
                </div>

                <div className="showcase_body d-flex flex-column flex-grow-1">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2 flex-wrap">
                    <h3 className="showcase_title mb-0">
                      {item.placeholderType === "eventhorizon" ? (
                        <EventHorizonBrandTitle />
                      ) : item.placeholderType === "astralvortex" ? (
                        <AstralVortexBrandTitle />
                      ) : item.placeholderType === "predatordub" ? (
                        <PredatorDubBrandTitle />
                      ) : item.placeholderType === "fluxosc" ? (
                        <FluxOscBrandTitle />
                      ) : (
                        item.title
                      )}
                    </h3>
                    <div className="d-flex align-items-center flex-wrap gap-2">
                      {item.video && (
                        <button
                          type="button"
                          className="showcase_sound_btn"
                          onClick={() => setActiveVideoItem(item)}
                        >
                          Watch Gameplay ⤢
                        </button>
                      )}
                      {item.internalLink && (
                        <Link
                          to={item.internalLink}
                          className="showcase_sound_btn"
                        >
                          {item.internalLabel || "Explore →"}
                        </Link>
                      )}
                      {item.vortexPresetId && (
                        <Link
                          to={`/sound-lab/astral-vortex?preset=${item.vortexPresetId}`}
                          className="showcase_sound_btn"
                        >
                          ASTRAL VORTEX FO-3 ↗
                        </Link>
                      )}
                      {item.soundPresetId && (
                        <Link
                          to={`/sound-lab/flux-centauri?preset=${item.soundPresetId}`}
                          className="showcase_sound_btn"
                        >
                          FLUX CENTAURI FO-1 ↗
                        </Link>
                      )}
                      {item.docLink && (
                        <a
                          href={item.docLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="showcase_repo_btn"
                        >
                          {item.docLabel || "Technical Guide ↗"}
                        </a>
                      )}
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="showcase_repo_btn"
                        >
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="showcase_desc flex-grow-1">{item.description}</p>

                  {item.tags && item.tags.length > 0 && (
                    <div className="showcase_tags mt-3">
                      {item.tags.map((tag, idx) => (
                        <span key={idx} className="showcase_tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </Col>
          ))}
        </Row>

        {activeVideoItem && (
          <div
            className="portfolio_video_lightbox"
            onClick={() => setActiveVideoItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeVideoItem.title} Gameplay Video`}
          >
            <div
              className="portfolio_video_modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="portfolio_video_modal_hdr">
                <div>
                  <span className="portfolio_video_modal_sub">
                    {activeVideoItem.codeLabel || activeVideoItem.category}
                  </span>
                  <h4 className="portfolio_video_modal_title mb-0">
                    {activeVideoItem.title}
                  </h4>
                </div>
                <div className="d-flex align-items-center flex-wrap gap-3">
                  <label
                    className="d-flex align-items-center gap-2 mb-0"
                    style={{
                      fontSize: "0.72rem",
                      letterSpacing: "0.08em",
                      color: "#38bdf8",
                      textTransform: "uppercase",
                    }}
                    title="Master Volume (locks Gameplay SFX & Astral Soundscape in calibrated balance)"
                  >
                    <span>
                      Volume ({Math.round(masterMixVol * 100)}%)
                    </span>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={masterMixVol}
                      onChange={handleMasterVolChange}
                      style={{ width: "86px", accentColor: "#38bdf8" }}
                    />
                  </label>
                  <button
                    type="button"
                    className="portfolio_video_modal_close"
                    onClick={() => setActiveVideoItem(null)}
                    aria-label="Close gameplay video"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <video
                ref={videoModalRef}
                src={activeVideoItem.video}
                poster={activeVideoItem.poster || undefined}
                className="portfolio_video_modal_player"
                controls
                autoPlay
                loop
                playsInline
                onLoadedMetadata={(e) => {
                  const { videoGain } = computeLockedGains(
                    masterMixVol,
                    activeVideoItem
                  );
                  e.currentTarget.volume = videoGain;
                }}
                onPlay={() => {
                  if (soundscapeCtxRef.current?.state === "suspended") {
                    soundscapeCtxRef.current.resume().catch(() => {});
                  }
                  if (soundscapeAudioRef.current) {
                    soundscapeAudioRef.current.play().catch(() => {});
                  }
                }}
                onPause={() => {
                  if (soundscapeAudioRef.current) {
                    soundscapeAudioRef.current.pause();
                  }
                }}
                onVolumeChange={(e) => {
                  if (soundscapeAudioRef.current) {
                    soundscapeAudioRef.current.muted = e.currentTarget.muted;
                  }
                }}
              />
            </div>
          </div>
        )}
      </Container>
    </HelmetProvider>
  );
};
