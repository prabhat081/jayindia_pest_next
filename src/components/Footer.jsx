"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__content">
                <div className="container">
                    <div className="row">
                        {/* About */}
                        <div className="col-lg-3 col-md-6 col-sm-6">
                            <div className="footer__about">
                                <div className="footer__logo">
                                    <Link href="/">
                                        <Image
                                            src="/img/logo.svg"
                                            alt="logo"
                                            width={220}
                                            height={60}
                                            priority
                                        />
                                    </Link>
                                </div>
                                <p>
                                    JayIndia Pest Control is a leading pest management company
                                    dedicated to providing efficient and effective solutions for
                                    pest-related issues.
                                </p>
                                <h5>
                                    <Image
                                        src="/img/icon/phone.png"
                                        alt="phone"
                                        width={20}
                                        height={20}
                                    />{" "}
                                    <a className="text-white number" href="tel:+919135362558">
                                        (+91) 9135362558
                                    </a>
                                </h5>
                                <Link href="/appointment" className="primary-btn">
                                    Request An Appointment
                                </Link>
                            </div>
                        </div>

                        {/* Useful Links */}
                        <div className="col-lg-3 col-md-6 col-sm-6">
                            <div className="footer__widget">
                                <h5>Useful Links</h5>
                                <ul>
                                    <li>
                                        <Link href="/about">About Us</Link>
                                    </li>
                                    <li>
                                        <Link href="/contact">Contact Us</Link>
                                    </li>
                                    <li>
                                        <a href="javascript:void(0)">Terms &amp; Conditions</a>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Services */}
                        <div className="col-lg-3 col-md-6 col-sm-6">
                            <div className="footer__widget">
                                <h5>Our Services</h5>
                                <ul>
                                    <li>
                                        <a href="javascript:void(0)">Termite control</a>
                                    </li>
                                    <li>
                                        <a href="javascript:void(0)">Lizard control</a>
                                    </li>
                                    <li>
                                        <a href="javascript:void(0)">Mosquito control</a>
                                    </li>
                                    <li>
                                        <a href="javascript:void(0)">Ant control</a>
                                    </li>
                                    <li>
                                        <a href="javascript:void(0)">Rat control</a>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Contact */}
                        <div className="col-lg-3 col-md-6 col-sm-6">
                            <div className="footer__widget">
                                <h5>Contact Us</h5>
                                <p>Address: PC colony, Malahi pakdi devi sathan, Patna 20</p>
                                <ul className="footer__widget__address">
                                    <li>support@jayindiapestcontrol.com</li>
                                    <li>Working Hours: 24/7 Support available</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="footer__copyright">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4 text-white">
                            © 2023 - All Rights Reserved <strong>jayindiapestcontrol.</strong>
                        </div>
                        <div className="col-md-4">
                            © 2023 - All Rights Reserved <strong>jayindiapestcontrol.</strong>
                        </div>
                        <div className="col-md-4 text-white">
                            Powered by{" "}
                            <a
                                href="https://prabhatwebtechnologies.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <strong>Prabhat Web Technologies</strong>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
