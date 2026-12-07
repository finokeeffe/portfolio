import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { dataportfolio, meta } from "../../content_option";

export const Portfolio = () => {
  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Creative Lab & Portfolio | {meta.title} </title>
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

        <Row className="g-4 mb-5">
          {dataportfolio.map((item, i) => (
            <Col lg="6" key={i} className="d-flex">
              <article className="showcase_card w-100 d-flex flex-column">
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
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <h3 className="showcase_title mb-0">{item.title}</h3>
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
      </Container>
    </HelmetProvider>
  );
};
