import { useEffect, useState } from "react";
import { getNews } from "../services/dataService";
import "./News.css";

function News() {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getNews()
            .then(setNews)
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="news">
            <section className="news-banner">
                <h1>Նորություններ</h1>
                <p>Իմացիր Evocabank-ի վերջին նորությունները։</p>
            </section>

            <section className="news-content">
                {loading ? (
                    <p>Բեռնվում է...</p>
                ) : news.length === 0 ? (
                    <p>Այս պահին նորություններ չկան։</p>
                ) : (
                    <div className="news-grid">
                        {news.map((item) => (
                            <article className="news-card" key={item.id}>
                                {item.image && (
                                    <img src={item.image} alt={item.title} />
                                )}

                                <div>
                                    <span>{item.date}</span>
                                    <h2>{item.title}</h2>
                                    <p>{item.description}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default News;
