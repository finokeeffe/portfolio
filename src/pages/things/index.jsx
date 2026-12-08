import React, { useState } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { meta } from "../../content_option";

import envBlockoutImg from "../../assets/images/Animation_Environment_Blockout_1.png";
import creatureRetopoImg from "../../assets/images/Entity_Creature_Retopology.png";
import creatureTextureImg from "../../assets/images/Entity_Creature_Texturing.png";
import greekPillarImg from "../../assets/images/Greek_Temple_Pillar.png";

import "../portfolio/style.css";
import "../home/style.css";

const THINGS_ITEMS = [
  {
    title: "Entity Creature — Quad Retopology",
    category: "Character Pipeline • Maya",
    status: "Wireframe Topology",
    img: creatureRetopoImg,
    description:
      "Clean, animation-ready quad retopology in Autodesk Maya. Edge loops are structured around the shoulders, torso, limbs, and facial contours to support clean skeletal rigging and deformation.",
    tags: ["Autodesk Maya", "Quad Retopology", "Edge Flow", "Character Modeling"],
  },
  {
    title: "Entity Creature — 4K UV & PBR Texturing",
    category: "Character Pipeline • Substance 3D",
    status: "4096×4096 Texture Set",
    img: creatureTextureImg,
    description:
      "Side-by-side 3D material viewport and 2D UV map in Adobe Substance 3D Painter. Built with layered procedural fills, rust weathering, and hand-painted dark feature masks across a 4K texture set.",
    tags: [
      "Substance 3D Painter",
      "4K UV Unwrapping",
      "PBR Materials",
      "Layered Texturing",
    ],
  },
  {
    title: "High-Poly Fluted Greek Temple Pillar",
    category: "3D Environment Art • Blender",
    status: "Sub-D & Crease Study",
    img: greekPillarImg,
    description:
      "High-poly architectural column modeled in Blender Edit Mode. Uses precision edge creasing (highlighted in magenta) and clean quad fluting as part of a modular temple kit (foundation, pillars, inner building, and roof).",
    tags: [
      "Blender 3D",
      "Hard-Surface & Architecture",
      "Edge Creasing",
      "Modular Environment",
    ],
  },
  {
    title: "Animation Environment — Workshop Blockout",
    category: "3D Scene Layout • Blender",
    status: "Wireframe Scene Assembly",
    img: envBlockoutImg,
    description:
      "Full wireframe scene blockout in Blender featuring timber framing, roof trusses, boolean window cutters, and interior props (workbench, articulated lamp, ladder, shelves, and bucket) organized into clean scene collections.",
    tags: [
      "Blender 3D",
      "Environment Blockout",
      "Boolean Workflow",
      "Scene Hierarchy",
    ],
  },
];

export const ThingsPage = () => {
  const [activeLightbox, setActiveLightbox] = useState(null);

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> 3D &amp; Design Lab | {meta.title} </title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <Row className="mb-4 mt-3 pt-md-3 align-items-end">
          <Col lg="8">
            <h1 className="display-4 mb-3">3D &amp; Design Lab</h1>
            <p className="portfolio_lead mb-0">
              Behind-the-scenes viewport captures, 3D environment blockouts,
              character retopology, and 4K PBR texture work across{" "}
              <strong>Blender</strong>, <strong>Autodesk Maya</strong>, and{" "}
              <strong>Substance 3D Painter</strong>. Click any image to inspect full
              screen.
            </p>
          </Col>
          <Col lg="4" className="text-lg-end mt-3 mt-lg-0">
            <Link to="/portfolio" className="showcase_repo_btn d-inline-block">
              ← Back to Portfolio
            </Link>
          </Col>
        </Row>
        <hr className="t_border my-4 ml-0 text-left" />

        <Row className="g-4 mb-5">
          {THINGS_ITEMS.map((item) => (
            <Col lg="6" key={item.title} className="d-flex">
              <article className="showcase_card w-100 d-flex flex-column">
                <div
                  className="showcase_media"
                  style={{ cursor: "zoom-in" }}
                  onClick={() => setActiveLightbox(item)}
                  title="Click to inspect full-resolution viewport screenshot"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="showcase_img"
                  />
                  <div className="showcase_badges">
                    <span className="badge_category">{item.category}</span>
                    <span className="badge_status">{item.status}</span>
                  </div>
                </div>

                <div className="showcase_body d-flex flex-column flex-grow-1">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2 flex-wrap">
                    <h3 className="showcase_title mb-0">{item.title}</h3>
                    <button
                      type="button"
                      className="showcase_repo_btn"
                      onClick={() => setActiveLightbox(item)}
                    >
                      Inspect Fullscreen ⤢
                    </button>
                  </div>
                  <p className="showcase_desc flex-grow-1">{item.description}</p>

                  <div className="showcase_tags mt-3">
                    {item.tags.map((tag, idx) => (
                      <span key={idx} className="showcase_tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Col>
          ))}
        </Row>

        {activeLightbox && (
          <div
            className="gear_lightbox"
            onClick={() => setActiveLightbox(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="gear_lightbox_content"
              style={{ maxWidth: "1040px" }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="gear_lightbox_close"
                onClick={() => setActiveLightbox(null)}
                aria-label="Close preview"
              >
                ✕
              </button>
              <img
                src={activeLightbox.img}
                alt={activeLightbox.title}
                className="gear_lightbox_img"
                style={{ maxHeight: "68vh", objectFit: "contain", background: "#08090c" }}
              />
              <div className="gear_lightbox_info">
                <span className="gear_lightbox_sub">{activeLightbox.category}</span>
                <h4>{activeLightbox.title}</h4>
                <p className="mb-0">{activeLightbox.description}</p>
              </div>
            </div>
          </div>
        )}
      </Container>
    </HelmetProvider>
  );
};
