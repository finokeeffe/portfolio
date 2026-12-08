import React, { useState } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { useSearchParams, Link } from "react-router-dom";
import { meta, introdata } from "../../content_option";
import { SoundLab } from "../../components/soundlab";
import { ToolkitMatrix } from "../../components/toolkit";
import "../home/style.css";

export const SoundLabPage = () => {
  const [searchParams] = useSearchParams();
  const presetParam = searchParams.get("preset");
  const [activePreview, setActivePreview] = useState(null);
  const [showHardwareRig, setShowHardwareRig] = useState(false);
  const [showToolkitRack, setShowToolkitRack] = useState(false);

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Sound &amp; Pedalboard Lab | {meta.title} </title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <Row className="mb-4 mt-3 pt-md-3 align-items-end">
          <Col lg="8">
            <h1 className="display-4 mb-3">Sound &amp; Pedalboard Lab</h1>
            <p className="portfolio_lead mb-0">
              An interactive Web Audio console inspired by my{" "}
              <strong>Sonicware Liven Evoke</strong> synthesizer and{" "}
              <strong>custom parallel-routed guitar pedalboard</strong>. Select a game
              audio sample below and turn the rotary pots to sculpt the filter,
              resonance, pitch, overdrive, tape delay, and ambient wash in real time.
            </p>
          </Col>
          <Col lg="4" className="text-lg-end mt-3 mt-lg-0">
            <Link to="/portfolio" className="showcase_repo_btn d-inline-block">
              ← Back to Portfolio
            </Link>
          </Col>
        </Row>
        <hr className="t_border my-4 ml-0 text-left" />

        {/* Main Interactive Synthesizer Console + Collapsible 01 Signal Path */}
        <SoundLab initialPresetId={presetParam} />

        {/* Collapsible Drawer 02: Physical Hardware Rig Photos */}
        {introdata.highlights && introdata.highlights.length > 0 && (
          <div className="soundlab_drawer mb-3">
            <button
              type="button"
              className="rack_collapse_header"
              onClick={() => setShowHardwareRig((prev) => !prev)}
              aria-expanded={showHardwareRig}
            >
              <div>
                <span className="soundlab_eyebrow mb-0">
                  02 // PHYSICAL SOUND &amp; HARDWARE RIG (PEDALBOARD &amp; LIVEN EVOKE)
                </span>
              </div>
              <span className="rack_toggle_indicator">
                {showHardwareRig ? "Collapse −" : "Expand Hardware Photos +"}
              </span>
            </button>

            {showHardwareRig && (
              <div className="mt-3">
                <div className="highlights_grid">
                  {introdata.highlights.map((item, idx) => (
                    <button
                      type="button"
                      key={idx}
                      className="highlight_card"
                      onClick={() => setActivePreview(item)}
                    >
                      <div className="highlight_thumb_wrap">
                        <img
                          src={item.img}
                          alt={item.title}
                          className="highlight_thumb"
                        />
                      </div>
                      <div className="highlight_meta">
                        <span className="highlight_title">{item.title}</span>
                        <span className="highlight_sub">
                          {item.subtitle} — Click to enlarge
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Collapsible Drawer 03: Studio Rack & Software Plugins */}
        <div className="soundlab_drawer mb-5">
          <button
            type="button"
            className="rack_collapse_header"
            onClick={() => setShowToolkitRack((prev) => !prev)}
            aria-expanded={showToolkitRack}
          >
            <div>
              <span className="soundlab_eyebrow mb-0">
                03 // STUDIO RACK, FAVOURITE SYNTHS &amp; PLUGINS (LOGIC PRO, ALCHEMY, VITAL, STRUDEL)
              </span>
            </div>
            <span className="rack_toggle_indicator">
              {showToolkitRack ? "Collapse −" : "Expand Studio Rack +"}
            </span>
          </button>

          {showToolkitRack && (
            <div className="mt-3">
              <ToolkitMatrix defaultFilter="all" />
            </div>
          )}
        </div>

        {activePreview && (
          <div
            className="gear_lightbox"
            onClick={() => setActivePreview(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="gear_lightbox_content"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="gear_lightbox_close"
                onClick={() => setActivePreview(null)}
                aria-label="Close preview"
              >
                ✕
              </button>
              <img
                src={activePreview.img}
                alt={activePreview.title}
                className="gear_lightbox_img"
              />
              <div className="gear_lightbox_info">
                <span className="gear_lightbox_sub">{activePreview.subtitle}</span>
                <h4>{activePreview.title}</h4>
                <p className="mb-0">{activePreview.detail}</p>
              </div>
            </div>
          </div>
        )}
      </Container>
    </HelmetProvider>
  );
};
