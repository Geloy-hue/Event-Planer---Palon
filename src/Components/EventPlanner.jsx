import React from 'react';
import './EventPlanner.css';

const EventPlanner = () => {

    const handleSubmit = (event) => {
        event.preventDefault();

        const form = event.target;
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const eventName = form.event.value.trim();
        const message = form.message.value.trim();

        if (name && email && eventName && message) {
            alert("Send successfully!");
            form.reset();
        } else {
            alert("Send failed! Please fill in all fields.");
        }
    };

    return (
        <div className="event-planner-container">

            <header>
                <h1>Welcome to Event Planner</h1>
            </header>

            <section className="description">
                <p>
                    We help you plan and organize memorable events with ease.
                    From personal celebrations to corporate gatherings, we make
                    every event special and stress-free.
                </p>

                <button
                    className="get-started-button"
                    onClick={() => {
                        document.querySelector('.events_categories').scrollIntoView({
                            behavior: 'smooth'
                        });
                    }}
                >
                    Get Started
                </button>
            </section>

            <section className="events_categories">
                <ul>
                    <h1>Personal Events</h1>
                    <li>Birthday Parties</li>
                    <li>Weddings</li>
                    <li>Anniversaries</li>
                    <li>Graduation Parties</li>
                </ul>

                <ul>
                    <h1>Corporate Events</h1>
                    <li>Business Meetings</li>
                    <li>Conferences</li>
                    <li>Team Building</li>
                    <li>Company Parties</li>
                </ul>
            </section>

            <section className="features">
                <h1>Our Features</h1>

                <ul>
                    <li>Event Planning and Organization</li>
                    <li>Venue Selection Assistance</li>
                    <li>Guest List Management</li>
                    <li>Budget Planning</li>
                    <li>Professional Event Coordination</li>
                </ul>
            </section>

            <section className="testimonials">
                <h1>What Our Clients Say</h1>

                <div className="testimonial">
                    <p>
                        "Event Planner made organizing my wedding so easy and stress-free!"
                    </p>
                    <h2>- Maria</h2>
                </div>

                <div className="testimonial">
                    <p>
                        "The team helped us organize a successful company event."
                    </p>
                    <h2>- John</h2>
                </div>
            </section>

            <section className="contact">
                <h2>Contact Us</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                    />

                    <input
                        type="text"
                        name="event"
                        placeholder="Your Event"
                    />

                    <textarea
                        name="message"
                        placeholder="Your Message"
                    ></textarea>

                    <button type="submit" className="submit-button">
                        Send Message
                    </button>

                </form>
            </section>

        </div>
    );
};

export default EventPlanner;