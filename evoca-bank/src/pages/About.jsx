
import { useEffect, useState } from "react";
import { getHistory } from "../services/dataService";
import "./About.css";

const defaultHistory = [
    {
        title: "Մեր պատմությունը",
        description: "Evocabank-ը զարգացնում է ժամանակակից բանկային ծառայությունները։",
    },
];

function About() {
    const [history, setHistory] = useState(defaultHistory);

    useEffect(() => {
        getHistory().then((data) => {
            if (data.length > 0) setHistory(data);
        });
    }, []);

    return (
        <div className="about">
            <section className="about-banner">
                <h1>Մեր մասին</h1>
                <p>Ծանոթացիր Evocabank-ի պատմությանը և գործունեությանը։</p>
            </section>

            <section className="about-content">
                {history.map((item, index) => (
                    <article key={item.id || index} className="history-card">
                        <h2>{item.title}</h2>
                        <p>{item.description}</p>
                    </article>
                ))}
            </section>
        </div>
    );
}

export default About;
