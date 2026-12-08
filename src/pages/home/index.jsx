import React, { useState } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Typewriter from "../../components/typewriter";
import { introdata, meta } from "../../content_option";
import { Link } from "react-router-dom";

export const Home = () => {
  const [activePreview, setActivePreview] = useState(null);

  return (
    <HelmetProvider>
      <section id="home" className="home">
        <Helmet>
          <meta charSet="utf-8" />
          <title> {meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <div className="intro_sec d-block d-lg-flex align-items-center ">
          <div
            className="h_bg-image order-1 order-lg-2 h-100 "
            style={{ backgroundImage: `url(${introdata.your_img_url})` }}
          ></div>
          <div className="text order-2 order-lg-1 h-100 d-lg-flex justify-content-center">
            <div className="align-self-center ">
              <div className="intro mx-auto">
                <h2 className="mb-1x">{introdata.title}</h2>
                {introdata.subtitle && (
                  <p className="intro_umbrella mb-1">{introdata.subtitle}</p>
                )}
                <h1 className="fluidz-48 mb-1x">
                  <Typewriter
                    options={{
                      strings: [
                        introdata.animated.first,
                        introdata.animated.second,
                        introdata.animated.third,
                      ],
                      autoStart: true,
                      loop: true,
                      deleteSpeed: 10,
                    }}
                  />
                </h1>
                <p className="mb-1x">{introdata.description}</p>

                {introdata.highlights && introdata.highlights.length > 0 && (
                  <div className="home_highlights my-4">
                    <span className="highlights_label">
                      SOUND &amp; HARDWARE LAB — CLICK TO INSPECT
                    </span>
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
                            <span className="highlight_sub">{item.subtitle}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="intro_btn-action pb-5 d-flex flex-wrap gap-3">
                  <Link to="/portfolio" className="home_btn home_btn_primary">
                    <span>Explore Portfolio</span>
                    <span className="btn_arrow" aria-hidden="true">→</span>
                  </Link>
                  <Link to="/sound-lab" className="home_btn home_btn_secondary">
                    <span>Sound Lab</span>
                  </Link>
                  <Link to="/contact" className="home_btn home_btn_secondary">
                    <span>Get in Touch</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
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
                <p>{activePreview.detail}</p>
                <Link
                  to="/sound-lab"
                  className="gear_lightbox_link"
                  onClick={() => setActivePreview(null)}
                >
                  Open Interactive Sound &amp; Pedalboard Lab →
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>
    </HelmetProvider>
  );
};
