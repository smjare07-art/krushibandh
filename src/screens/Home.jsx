import React from "react";
import "./Home.css";

import heroBanner from "../assets/hero-banner.png";
import farmerAnalytics from "../assets/farmer-analytics.png";
import statsChart from "../assets/stats-chart.png";


function Home() {
  return (
    <main className="home-page">
      {/* ================= TOP BG ================= */}
      <div className="top-bg">
        <div className="container">

          {/* ================= HERO ================= */}
          <section className="hero-section">
            <img src={heroBanner} alt="hero" className="hero-image" />

            <div className="slider-dots">
              <span className="dot active" />
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
            </div>
          </section>

          {/* ================= TRUST ================= */}
          <section className="trust-section">
            <div className="trust-left">
              <h1>
                Building strong trust <br />
                among every <br />
                farmer
              </h1>

              <p className="trust-desc">
                Our main aim is to increase the farmer’s economic and financial
                profit (income). <br />
                Suitable plan for farmers. <br />
                Company and farmer relationship.
              </p>

              <button className="read-more-btn">Read more</button>
            </div>

            <div className="trust-right">
              <button className="primary-pill">Sell crop</button>
              <button className="primary-pill">Group</button>
            </div>
          </section>

          {/* ================= ENERGY ================= */}
          <section className="energy-section">
            <div className="energy-left">
              <img
                src={farmerAnalytics}
                alt="analytics"
                className="energy-image"
              />
            </div>

            <div className="energy-right">
              <h2>
                Giving people <br />
                energy and trust
              </h2>

              <p className="energy-text">
                At every step of farming, from planting seeds to processing
                crops, using pesticides, and getting advice on crops.
              </p>

              <p className="energy-text">
                We make sure that the farmer and the company are open with each
                other. We provide modern technology services to farmers in a
                simple and accessible way.
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* ================= WE FOCUS ON ================= */}
      <section className="focus-section">
        <h2 className="focus-title">
          we focus on
          <span className="focus-underline"></span>
        </h2>

        <div className="chart-box">
              <img src={statsChart} alt="chart" />
            </div>
      </section>

      {/* ================= TESTIMONIAL ================= */}
      <section className="testimonial-wrapper">
        <div className="container">
          <h2 className="testimonial-heading">
            what farmer tell about <br />
            krishiband
          </h2>

          <div className="testimonial-content">
            <div className="quote-card active">
              <h3>“Now we get direct buyers without middlemen”</h3>
              <p>
                Krishibandh has helped us connect directly with companies.
                Earlier we had to depend on traders, but now we get fair rates
                and clear information about demand.
              </p>
              <span>— Farmer, Sangli</span>
            </div>

            <div className="quote-card">
              <h3>“Now we get direct buyers without middlemen”</h3>
              <p>
                Ramesh Shinde – Islampur, Sangli <br />
                Before Krishibandh, we depended on middlemen. Now, I talk
                directly with companies. The transparency and trust feel very
                good.
              </p>
            </div>

            
          </div>
        </div>
      </section>

      {/* ================= BOTTOM STRIP ================= */}
      <div className="bottom-strip"></div>
    </main>
  );
}

export default Home;
