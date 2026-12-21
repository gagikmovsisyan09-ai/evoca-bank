
import { useEffect, useState } from "react";
import { getCards } from "../services/dataService";
import "./Home.css";

const defaultCards = [
    {
        title: "Քարտեր",
        description: "Ընտրիր քեզ հարմար բանկային քարտը։",
    },
    {
        title: "Ավանդներ",
        description: "Խնայիր և ավելացրու քո միջոցները։",
    },
    {
        title: "Վարկեր",
        description: "Ֆինանսական լուծումներ քո նպատակների համար։",
    },
];

function Home() {
    const [cards, setCards] = useState(defaultCards);

    useEffect(() => {
        getCards().then((data) => {
            if (data.length > 0) setCards(data);
        });
    }, []);

    return (
        <div className="home">
            <section className="hero">
                <div className="hero-content">
                    <span>EVOCABANK</span>
                    <h1>Բանկային ծառայություններ՝ նոր մակարդակով</h1>
                    <p>
                        Բացահայտիր ժամանակակից բանկային հնարավորությունները
                        և կառավարիր քո ֆինանսները հեշտությամբ։
                    </p>
                    <a href="https://www.evoca.am/hy">
                        Իմանալ ավելին
                    </a>
                </div>
            </section>

            <section className="home-services">
                <h2>Մեր ծառայությունները</h2>

                <div className="services-grid">
                    {cards.map((card, index) => (
                        <div className="service-card" key={card.id || index}>
                            <h3>{card.title}</h3>
                            <p>{card.description}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Home;
