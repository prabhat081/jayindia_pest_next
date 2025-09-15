"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  const [form, setForm] = useState({
    service: "",
    name: "",
    phone: "",
    email: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState("");

  // set-bg helper — runs only in browser
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.querySelectorAll("[data-setbg]").forEach((el) => {
      const bg = el.getAttribute("data-setbg");
      if (bg) {
        el.style.backgroundImage = `url(/${bg.replace(/^\/+/, "")})`;
        el.style.backgroundSize = "cover";
        el.style.backgroundPosition = "center";
      }
    });
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setMsg("");

    try {
      // Replace this endpoint with your real backend endpoint if needed
      const res = await fetch("/api/create-appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const err = await res.text();
        throw new Error(err || "Request failed");
      }

      setMsg("Appointment requested successfully. We'll contact you soon.");
      setForm({ service: "", name: "", phone: "", email: "" });
    } catch (err) {
      console.error(err);
      setMsg("Failed to request appointment. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const services = [
    { img: "/img/services/services-1.png", title: "Cockroaches", desc: "With our team of experienced professionals, we conduct meticulous inspections to identify problem areas. Our eco-friendly treatments guarantee a safe environment for your home or business." },
    { img: "/img/services/services-2.png", title: "ANTS", desc: " Experience top-notch ant control services with our expert team. We employ cutting-edge techniques to identify ant colonies and their entry points. Your satisfaction is our commitment." },
    { img: "/img/services/services-3.png", title: "Rodents", desc: "Experience effective rodent control with our specialized services. Our skilled team swiftly identifies and eliminates infestations, ensuring a pest-free environment. Trust our expertise for tailored solutions." },
    { img: "/img/services/services-4.png", title: "Scorpion", desc: "Ensure scorpion-free surroundings with our expert control services. Our team swiftly identifies and eliminates scorpion infestations, providing a safe and secure environment. Trust us for effective solutions." },
    { img: "/img/services/services-5.png", title: "Silver Fish", desc: "Eliminate silverfish infestations with our professional control services. Our team swiftly identifies and eradicates silverfish, ensuring a pest-free environment. Trust us for effective solutions and peace of mind." },
    { img: "/img/services/services-6.png", title: "Millipedes", desc: "Combat millipede infestations with our professional control services. Our experts swiftly identify and eliminate millipedes, creating a pest-free environment. Trust us for effective solutions and lasting relief." },
    { img: "/img/services/services-7.png", title: "Spiders", desc: "Banish spiders from your space with our expert control services. Our team efficiently identifies and removes spiders, ensuring a spider-free environment. Count on us for effective solutions and peace of mind." },
    { img: "/img/services/services-8.png", title: "Centipede", desc: "Eradicate centipede infestations with our pest control services. Our skilled team identifies and eliminates centipedes, creating a pest-free environment. Trust us for effective solutions and a centipede-free home or business." },
  ];

  return (
    <>
      {/* HERO (Bootstrap Carousel) */}
      <section className="hero">
        <div id="heroCarousel" className="carousel slide hero__slider" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active hero__items set-bg" data-setbg="img/hero/hero-1.jpg">
              <div className="container">
                <div className="row">
                  <div className="col-lg-12">
                    <div className="hero__text text-center w-100">
                      <span>Jay India Pest Control</span>
                      <h2>Your Shield Against Pests</h2>
                      <p>Trusted. Experienced. Dedicated.</p>
                      <Link href="/about" className="primary-btn">Learn More</Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="carousel-item hero__items set-bg" data-setbg="img/hero/slide-2.jpg">
              <div className="container">
                <div className="row">
                  <div className="col-lg-12">
                    <div className="hero__text text-center w-100">
                      <span>Your Reliable Partner in Pest Management</span>
                      <h2>Your Satisfaction is Our Priority</h2>
                      <p>Maintaining a Pest-Free Environment for Your Home</p>
                      <Link href="/about" className="primary-btn">Learn More</Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>

      {/* FILTER / APPOINTMENT FORM */}
      <div className="filter">
        <div className="container">
          <div className="filter__form">
            <div className="row">
              <div className="col-lg-12">
                <h4>Ready To Appointment</h4>
                <form onSubmit={handleSubmit}>
                  <div className="input__list">
                    <div className="input__item input__large">
                      <select name="service" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} required>
                        <option value="" disabled>Select Service</option>
                        <option value="TERMITE CONTROL">TERMITE CONTROL</option>
                        <option value="LIZARD CONTROL">LIZARD CONTROL</option>
                        <option value="MOSQUITO CONTROL">MOSQUITO CONTROL</option>
                        <option value="ANT CONTROL">ANT CONTROL</option>
                        <option value="RAT CONTROL">RAT CONTROL</option>
                        <option value="OTHERS">OTHERS</option>
                      </select>
                    </div>

                    <div className="input__item">
                      <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                    </div>

                    <div className="input__item">
                      <input type="text" name="phone" placeholder="Your Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                    </div>

                    <div className="input__item">
                      <input type="email" name="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    </div>
                  </div>

                  <div className="input__btn">
                    <button type="submit" disabled={submitting}>{submitting ? "Submitting..." : "Appointment"}</button>
                  </div>
                </form>

                {msg && <p className="mt-2">{msg}</p>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ABOUT */}
      <section className="about spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="about__text">
                <div className="about__title">
                  <h2>Welcome to the Pest Control Services Company</h2>
                  <p>As a leading expert in Insect and Pest Control, Pest Control is dedicated to meeting the pest control needs of household, commercial and industrial customers.</p>
                </div>

                <div className="row">
                  <div className="col-lg-6">
                    <div className="about__services__item">
                      <h5>How Does It Work?</h5>
                      <p>Our proven methods ensure effective solutions for all your pest control needs.</p>
                    </div>
                  </div>

                  <div className="col-lg-6">
                    <div className="about__services__item">
                      <h5>Services We Offers</h5>
                      <ul>
                        <li><Image src="/img/icon/spider.png" alt="icon" width={18} height={18} /> Facility Management</li>
                        <li><Image src="/img/icon/spider.png" alt="icon" width={18} height={18} /> Pest control</li>
                        <li><Image src="/img/icon/spider.png" alt="icon" width={18} height={18} /> Energy management</li>
                        <li><Image src="/img/icon/spider.png" alt="icon" width={18} height={18} /> Technical maintenance</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <Link href="/about" className="primary-btn">About Us</Link>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="about__pic">
                <div className="about__pic__item about__pic__item--large">
                  <Image src="/img/about/about-1.jpg" alt="about" width={700} height={420} />
                </div>
                <div className="about__pic__item">
                  <Image src="/img/about/about-2.jpg" alt="about" width={340} height={220} />
                  <Image src="/img/about/about-3.jpg" alt="about" width={340} height={220} />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services spad">
        <div className="container">
          <div className="row d-flex justify-content-center">
            <div className="col-lg-6 text-center">
              <div className="section-title">
                <h2>Our Services</h2>
                <p>As a leading expert in Insect and Pest Control</p>
              </div>
            </div>
          </div>

          <div className="row">
            {services.map((s, i) => (
              <div key={i} className="col-lg-3 col-md-6 col-sm-6">
                <div className="services__item">
                  <div className="services__item__pic">
                    <Image src={s.img} alt={s.title} width={40} height={40} />
                  </div>
                  <h5>{s.title}</h5>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHOOSE US */}
      <section className="chooseus spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="chooseus__text">
                <h2>Why People Choose Jay India Pest Cotrol</h2>
                <p>Our clients receive guaranteed results due to our professional quality assurance policy that forms a solid ground for our high level of efficiency. We strive to work up to our own high standards by improving the tools and technology.</p>
                <Link href="/about" className="primary-btn">Read More</Link>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="chooseus__pic">
                <Image src="/img/chooseus/chooseus-pic.jpg" alt="choose" width={520} height={550} />
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="chooseus__list">
                <div className="chooseus__list__item">
                  <Image src="/img/chooseus/ci-1.png" alt="ci1" width={48} height={48} />
                  <h5>Comfortable Price</h5>
                  <p>Competitive pricing for your comfort. Get value without compromising quality.</p>
                </div>
                <div className="chooseus__list__item">
                  <Image src="/img/chooseus/ci-2.png" alt="ci2" width={48} height={48} />
                  <h5>Safe And Clean</h5>
                  <p>Effective, safe, and clean pest control. Trust us for a pest-free environment you can rely on.</p>
                </div>
                <div className="chooseus__list__item">
                  <Image src="/img/chooseus/ci-3.png" alt="ci3" width={48} height={48} />
                  <h5>Friendly Customer Service</h5>
                  <p>Experience friendly customer services that prioritize your satisfaction.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* COUNTER */}
      <div className="counter spad">
        <div className="container">
          <div className="row">
            {[{ img: "/img/counter/counter-1.png", num: 50, label: "Years Of Experience" },
            { img: "/img/counter/counter-2.png", num: 1254, label: "Satisfied Clients" },
            { img: "/img/counter/counter-3.png", num: 2000, label: "Happy Customers" },
            { img: "/img/counter/counter-4.png", num: 42, label: "Awards & Certificates" }].map((c, i) => (
              <div key={i} className="col-lg-3 col-md-6 col-sm-6">
                <div className="counter__item">
                  <div className="counter__item__pic">
                    <Image src={c.img} alt={c.label} width={80} height={80} />
                  </div>
                  <div className="counter__item__text">
                    <h2 className="c_num">{c.num}</h2><span>+</span>
                    <p>{c.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TESTIMONIAL (Bootstrap Carousel) */}
      <section className="testimonial spad" id="testimonial">
        <div className="container">
          <div className="row d-flex justify-content-center">
            <div className="col-lg-9">
              <div className="testimonial__content">
                <div className="row">
                  <div className="col-lg-6 col-md-6"><h2>Testimonials</h2></div>
                  <div className="col-lg-6 col-md-6">
                    <div className="testimonial__widget">
                      <div className="rating__number set-bg" data-setbg="img/icon/icon-1.png">4.7</div>
                      <div className="rating__text">
                        <div className="rating">
                          <i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i>
                        </div>
                        <p>3000 Rating</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div id="testimonialCarousel" className="carousel slide testimonial__slider" data-bs-ride="carousel">
                  <div className="carousel-inner">
                    <div className="carousel-item active testimonial__item">
                      <p>“Outstanding pest control service! Swift and effective solutions, friendly staff, and a pest-free home. Highly recommended for anyone in need!”</p>
                      <h6>By John Smith</h6>
                    </div>
                    <div className="carousel-item testimonial__item">
                      <p>“Exceptional pest control services! They swiftly handled my cockroach infestation with eco-friendly methods. Professional team, reliable results. Highly recommend!”</p>
                      <h6>By Jane Doe</h6>
                    </div>
                  </div>

                  <button className="carousel-control-prev" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                  </button>
                  <button className="carousel-control-next" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CALLTO */}
      <div className="callto set-bg" data-setbg="img/callto/call-bg.jpg">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 offset-lg-1">
              <div className="callto__text">
                <span>Have Any Question ?</span>
                <h2>Call Us: (+91) 9135362558</h2>
                <p>Our highly trained pest control professionals have a consistent, proven approach to addressing your unique pest problems.</p>
              </div>
            </div>
            <div className="col-lg-5 offset-lg-1">
              <div className="callto__pic">
                <Image src="/img/callto/call-pic.png" alt="call" width={420} height={360} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LATEST / BLOG */}
      <section className="latest spad">
        <div className="container">
          <div className="row d-flex justify-content-center">
            <div className="col-lg-6 text-center">
              <div className="section-title">
                <h2>Latest Blog Post</h2>
                <p>As a leading expert in Insect and Pest Control</p>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-6">
              <div className="blog__large">
                <div className="blog__large__pic">
                  <Image src="/img/latest/latest-large.jpg" alt="latest" width={700} height={420} />
                </div>
                <div className="blog__large__text">
                  <div className="blog__date"><span className="icon_calendar" /> 13 January 2020 / Climb</div>
                  <h4>Teeth are a very important aspect for the overall appearance of a person.</h4>
                  <p>The fat soluble part of the product clings to the oil and dirt as the water soluble part allows the lipophilic part to be washed away...</p>
                  <Link href="/blog">Read More</Link>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              {["latest-2.jpg", "latest-3.jpg", "latest-4.jpg"].map((l, idx) => (
                <div key={idx} className="latest__item">
                  <div className="latest__item__pic">
                    <Image src={`/img/latest/${l}`} alt={l} width={320} height={180} />
                  </div>
                  <div className="latest__item__text">
                    <div className="blog__date"><span className="icon_calendar" /> 13 January 2020 / Climb</div>
                    <h5><Link href="/blog">Here at Whistler Pest Control, we provide business owners with multiple...</Link></h5>
                    <p>The fat soluble part of the product clings to the oil and dirt as the water soluble part allows the lipophilic part to be washed away...</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH MODEL */}
      <div className="search-model">
        <div className="h-100 d-flex align-items-center justify-content-center">
          <div className="search-close-switch">+</div>
          <form className="search-model-form" onSubmit={(e) => e.preventDefault()}>
            <input type="text" id="search-input" placeholder="Search here....." />
          </form>
        </div>
      </div>
    </>
  );
}
