import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { useSearchParams, Link } from "react-router-dom";
import { meta, introdata } from "../../content_option";
import { SoundLab } from "../../components/soundlab";

export const SoundLabPage = () => {
  const [searchParams] = useSearchParams();
  const presetParam = searchParams.get("preset");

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

        <div className="mb-5">
          <SoundLab initialPresetId={presetParam} />
        </div>

        {introdata.highlights && introdata.highlights.length > 0 && (
          <Row className="g-4 mb-5">
            {introdata.highlights.map((gear, idx) => (
              <Col lg="6" key={idx} className="d-flex">
                <article className="showcase_card w-100 d-flex flex-column">
                  <div className="showcase_media">
                    <img
                      src={gear.img}
                      alt={gear.title}
                      className="showcase_img"
                    />
                    <div className="showcase_badges">
                      <span className="badge_category">{gear.subtitle}</span>
                      <span className="badge_status">Physical Hardware</span>
                    </div>
                  </div>
                  <div className="showcase_body">
                    <h3 className="showcase_title mb-2">{gear.title}</h3>
                    <p className="showcase_desc mb-0">{gear.detail}</p>
                  </div>
                </article>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </HelmetProvider>
  );
};
