import React, { useState, useRef } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { dataportfolio, meta } from "../../content_option";
import { SoundLab } from "../../components/soundlab";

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

function TiltCard({ children }) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({});

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4.5;
    const rotateY = ((x - centerX) / centerX) * 4.5;

    setTiltStyle({
      transform: `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`,
      "--spot-x": `${x}px`,
      "--spot-y": `${y}px`,
      "--spot-opacity": 1,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: "perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)",
      "--spot-opacity": 0,
    });
  };

  return (
    <article
      ref={cardRef}
      className="showcase_card w-100 d-flex flex-column"
      style={tiltStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="card_spotlight" />
      {children}
    </article>
  );
}

export const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const soundLabRef = useRef(null);

  const filteredItems = dataportfolio.filter((item) =>
    matchesCategory(item, activeFilter)
  );

  const handleAuditionSound = (presetId) => {
    soundLabRef.current?.auditionPreset(presetId);
    const labEl = document.getElementById("sound-lab");
    if (labEl) {
      labEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Creative Lab &amp; Portfolio | {meta.title} </title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-4 mt-3 pt-md-3">
          <Col lg="9">
            <h1 className="display-4 mb-3">Games, 3D &amp; Sound Lab</h1>
            <p className="portfolio_lead">
              A showcase of my game projects (<strong>Astral Anomalies</strong>,{" "}
              <strong>Beyond The Dunes</strong>, and <strong>Climate Impact Arcade</strong>
              ) alongside my <strong>Blender 3D pipeline</strong> and{" "}
              <strong>custom guitar &amp; hardware synth sound design</strong>.
            </p>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>

        {/* Interactive Web Audio Synth & Pedalboard Signal Chain Lab */}
        <SoundLab ref={soundLabRef} />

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
          <span className="tilt_hint d-none d-md-inline">
            ✦ Hover cards for 3D perspective &amp; spotlight
          </span>
        </div>

        <Row className="g-4 mb-5">
          {filteredItems.map((item) => (
            <Col lg="6" key={item.title} className="d-flex">
              <TiltCard>
                <div className="showcase_media">
                  {item.img ? (
                    <img src={item.img} alt={item.title} className="showcase_img" />
                  ) : (
                    <div
                      className={`showcase_placeholder placeholder_${
                        item.placeholderType || "gamedev"
                      }`}
                    >
                      <div className="wireframe_grid"></div>
                      <div className="placeholder_inner">
                        <span className="placeholder_code">
                          {item.codeLabel || "GAME & 3D LAB"}
                        </span>
                        <span className="placeholder_icon">{item.title}</span>
                        <p className="placeholder_sub">
                          Gameplay &amp; Blender viewport screenshots coming soon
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
                    <h3 className="showcase_title mb-0">{item.title}</h3>
                    <div className="d-flex align-items-center gap-2">
                      {item.soundPresetId && (
                        <button
                          type="button"
                          className="showcase_sound_btn"
                          onClick={() => handleAuditionSound(item.soundPresetId)}
                        >
                          🔊 Play {item.soundFile}
                        </button>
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
              </TiltCard>
            </Col>
          ))}
        </Row>
      </Container>
    </HelmetProvider>
  );
};
