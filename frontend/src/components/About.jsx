import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";

const About = () => {
    return (
        <>
            <section className="about" id="about">
                <div className="container">
                    <div className="banner">
                        <div className="top">
                            <h1 className="heading">ABOUT US</h1>
                            <p>The only thing we're serious about is food.</p>
                        </div>
                        <p className="mid">
                        At our restaurant, we are passionate about more than just food — we are committed to creating an unforgettable dining experience. Our focus is on fresh, locally sourced ingredients, innovative dishes, and a menu that caters to a variety of tastes and preferences. Whether you're here for a casual meal, a special occasion, or just to try something new, our team is dedicated to delivering exceptional quality in every bite.

                        </p>
                        <Link to={"/"}>
                            Explore Menu{" "}
                            <span>
                                <HiOutlineArrowRight />
                            </span>
                        </Link>
                    </div>
                    <div className="banner">
                        <img src="about.png" alt="about" />
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;