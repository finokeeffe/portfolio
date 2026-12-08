import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Typewriter from "../../components/typewriter";
import { introdata, meta } from "../../content_option";
import { Link } from "react-router-dom";

export const Home = () => {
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
                <p className="mb-4">{introdata.description}</p>

                <div className="intro_btn-action pb-5 d-flex flex-wrap gap-2">
                  <Link to="/portfolio" className="home_btn home_btn_primary">
                    <span>Portfolio</span>
                    <span className="btn_arrow" aria-hidden="true">→</span>
                  </Link>
                  <Link to="/design-lab" className="home_btn home_btn_secondary">
                    <span>3D &amp; Design Lab</span>
                  </Link>
                  <Link to="/sound-lab" className="home_btn home_btn_secondary">
                    <span>Sound Lab</span>
                  </Link>
                  <Link to="/contact" className="home_btn home_btn_secondary">
                    <span>Contact</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </HelmetProvider>
  );
};
