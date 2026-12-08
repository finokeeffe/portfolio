import React, { useState } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { useSearchParams, Link } from "react-router-dom";
import { meta } from "../../content_option";
import { SoundLab, FluxOscEmblem } from "../../components/soundlab";
import { ToolkitMatrix } from "../../components/toolkit";
import "../home/style.css";

export const SoundLabPage = () => {
  const [searchParams] = useSearchParams();
  const presetParam = searchParams.get("preset");
  const [showToolkitRack, setShowToolkitRack] = useState(false);

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> FLUX-OSC FO-1 | {meta.title} </title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <Row className="mb-4 mt-3 pt-md-3 align-items-end">
          <Col lg="8">
            <div className="d-flex align-items-center gap-3 mb-3">
              <FluxOscEmblem size={56} />
              <div>
                <h1 className="display-5 mb-0">FLUX-OSC FO-1</h1>
                <span className="flux_page_sub">
                  Sonic Sound Sculptor • Built by Fin O&apos;Keeffe
                </span>
              </div>
            </div>
            <p className="portfolio_lead mb-0">
              A browser-based sound design instrument I built using the{" "}
              <strong>Web Audio API</strong>—inspired by the{" "}
              <strong>Acoustronic Flux Oscillator</strong> on my Sonicware Liven
              Evoke and my <strong>custom guitar pedalboard</strong>. Drop any audio
              file from your computer into the unit below to sculpt it in real time
              and export the processed result as a <strong>.WAV</strong> file.
            </p>
          </Col>
          <Col lg="4" className="text-lg-end mt-3 mt-lg-0">
            <Link to="/portfolio" className="showcase_repo_btn d-inline-block">
              ← Back to Portfolio
            </Link>
          </Col>
        </Row>
        <hr className="t_border my-4 ml-0 text-left" />

        {/* Main Interactive Synthesizer Console + Collapsible 01 Signal Flow */}
        <SoundLab initialPresetId={presetParam} />

        {/* Collapsible Drawer 02: Studio Rack & Software Plugins */}
        <div className="soundlab_drawer mb-5">
          <button
            type="button"
            className="rack_collapse_header"
            onClick={() => setShowToolkitRack((prev) => !prev)}
            aria-expanded={showToolkitRack}
          >
            <div>
              <span className="soundlab_eyebrow">
                02 // DAW, FAVOURITE SYNTHS &amp; PLUGINS
              </span>
              <h3 className="soundlab_title mb-0">
                Studio Rack &amp; Technical Toolkit
              </h3>
            </div>
            <span className="rack_toggle_indicator">
              {showToolkitRack ? "Collapse −" : "Expand Studio Rack +"}
            </span>
          </button>

          {showToolkitRack && (
            <div className="mt-3">
              <ToolkitMatrix defaultFilter="all" hideHeader />
            </div>
          )}
        </div>
      </Container>
    </HelmetProvider>
  );
};
