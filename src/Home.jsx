import React, { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import NewsItem from "./NewsItem";

export default function Home(props) {
  let [articles, setArticles] = useState([]);
  let [totalResults, setTotalResults] = useState(0);
  let [page, setPage] = useState(1);

  // GNews API Free Tier Integration (No CORS/Vercel blocks)
  const API_KEY = "YOUR_GNEWS_API_KEY"; // Replace with your GNews API key

  async function getAPIData() {
    setPage(1);
    let query = props.search ? props.search : props.q;
    let url = `https://gnews.io/api/v4/search?q=${query}&lang=${props.language || "en"}&max=12&page=1&apikey=${API_KEY}`;

    try {
      let response = await fetch(url);
      let data = await response.json();

      if (data.articles) {
        setArticles(data.articles);
        setTotalResults(data.totalArticles || 50);
      }
    } catch (error) {
      console.error("Error fetching news:", error);
    }
  }

  async function fetchData() {
    let nextPage = page + 1;
    let query = props.search ? props.search : props.q;
    let url = `https://gnews.io/api/v4/search?q=${query}&lang=${props.language || "en"}&max=12&page=${nextPage}&apikey=${API_KEY}`;

    try {
      let response = await fetch(url);
      let data = await response.json();

      if (data.articles) {
        setArticles((prevArticles) => [...prevArticles, ...data.articles]);
        setPage(nextPage);
      }
    } catch (error) {
      console.error("Error fetching more news:", error);
    }
  }

  useEffect(() => {
    getAPIData();
  }, [props]);

  return (
    <div className="max-w-[100rem] mx-auto px-4 sm:px-6 lg:px-8 py-4">
      {/* Category/Search Header Banner */}
      <h5 className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white text-center py-3 my-3 text-lg md:text-xl font-bold tracking-wide rounded-xl shadow-lg capitalize border border-purple-800/40">
        {props.search ? props.search : props.q} News Articles
      </h5>

      <InfiniteScroll
        dataLength={articles.length}
        next={fetchData}
        hasMore={articles.length < totalResults}
        loader={
          <div className="flex justify-center items-center my-10">
            <div className="w-10 h-10 border-4 border-lime-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {articles.map((item, index) => {
            return (
              <NewsItem
                key={index}
                source={item.source?.name}
                title={item.title}
                description={item.description}
                url={item.url}
                pic={item.image}
                date={item.publishedAt}
              />
            );
          })}
        </div>
      </InfiniteScroll>
    </div>
  );
}