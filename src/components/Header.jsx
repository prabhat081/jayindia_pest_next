"use client";

import Link from "next/link";
import Image from "next/image";

export default function Header() {
    return (
        <>
            {/* Offcanvas Menu */}
            <div className="offcanvas-menu-overlay"></div>
            <div className="offcanvas-menu-wrapper">
                <div className="offcanvas__search">
                    <span className="icon_search search-switch"></span>
                </div>
                <div className="offcanvas__logo">
                    <Link href="/">
                        <Image
                            src="/img/logo-transparent-svg.svg"
                            alt="logo"
                            width={220}
                            height={60}
                            priority
                        />
                    </Link>
                </div>
                <div id="mobile-menu-wrap"></div>
                <ul className="offcanvas__widget">
                    <li>
                        <span className="icon_map_alt"></span> PC colony, Malahi pakdi devi
                        sathan, Patna 20
                    </li>
                    <li>
                        <span className="icon_clock_alt"></span> 24/7 Support Available
                    </li>
                </ul>
                <div className="offcanvas__auth">
                    <div className="offcanvas__auth__number">
                        <span className="fa fa-phone"></span>
                        <a
                            className="text-decoration-none text-dark"
                            href="tel:+919135362558"
                        >
                            (+91) 9135362558
                        </a>
                    </div>
                    <div className="offcanvas__auth__social">
                        <a href="javascript:void(0)">
                            <i className="fa-brands fa-square-facebook"></i>
                        </a>
                        <a href="javascript:void(0)">
                            <i className="fa-brands fa-square-twitter"></i>
                        </a>
                        <a href="javascript:void(0)">
                            <i className="fa-brands fa-square-instagram"></i>
                        </a>
                        <a href="javascript:void(0)">
                            <i className="fa-brands fa-linkedin"></i>
                        </a>
                    </div>
                </div>
                <div className="offcanvas__btn">
                    <Link href="/appointment" className="primary-btn">
                        Appointment
                    </Link>
                </div>
            </div>

            {/* Header */}
            <header className="header">
                <div className="header__top">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6">
                                <ul className="header__top__widget">
                                    <li>
                                        <i className="fa-solid fa-globe"></i> &nbsp; PC colony,
                                        Malahi pakdi devi sathan, Patna 20
                                    </li>
                                    <li>
                                        <i className="fa-regular fa-clock"></i> &nbsp; 24/7 Support
                                        Available
                                    </li>
                                </ul>
                            </div>
                            <div className="col-lg-6">
                                <div className="header__top__right">
                                    <div className="header__top__right__number">
                                        <span className="fa fa-phone"></span>
                                        <a
                                            className="text-white text-decoration-none"
                                            href="tel:+919135362558"
                                        >
                                            (+91) 9135362558
                                        </a>
                                    </div>
                                    <div className="header__top__right__social">
                                        <a href="javascript:void(0)" title="Facebook">
                                            <i className="fa-brands fa-square-facebook"></i>
                                        </a>
                                        <a href="javascript:void(0)" title="Twitter">
                                            <i className="fa-brands fa-square-twitter"></i>
                                        </a>
                                        <a href="javascript:void(0)" title="Instagram">
                                            <i className="fa-brands fa-square-instagram"></i>
                                        </a>
                                        <a href="javascript:void(0)" title="LinkedIn">
                                            <i className="fa-brands fa-linkedin"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Nav */}
                <div className="container">
                    <div className="row">
                        <div className="col-lg-3">
                            <div className="header__logo">
                                <Link href="/">
                                    <Image
                                        src="/img/logo-transparent-svg.svg"
                                        alt="logo"
                                        width={220}
                                        height={60}
                                        priority
                                    />
                                </Link>
                            </div>
                        </div>
                        <div className="col-lg-9">
                            <div className="header__options">
                                <nav className="header__menu mobile-menu">
                                    <ul>
                                        <li className="active">
                                            <Link href="/">Home</Link>
                                        </li>
                                        <li>
                                            <Link href="/services">Services</Link>
                                        </li>
                                        <li>
                                            <Link href="/about">About</Link>
                                        </li>
                                        <li>
                                            <Link href="/blog">Blog</Link>
                                        </li>
                                        <li>
                                            <Link href="/contact">Contact</Link>
                                        </li>
                                    </ul>
                                </nav>
                                <div className="header__option__right">
                                    <div className="header__option__search search-switch">
                                        <i className="fa fa-search"></i>
                                    </div>
                                    <div className="header__option__btn">
                                        <Link href="/appointment" className="primary-btn">
                                            Appointment
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="canvas__open">
                        <i className="fa fa-bars"></i>
                    </div>
                </div>
            </header>
        </>
    );
}
