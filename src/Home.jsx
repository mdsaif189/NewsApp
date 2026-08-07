import React, { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import NewsItem from "./NewsItem";

export default function Home(props) {
  let [articles, setArticles] = useState([]);
  let [totalResults, setTotalResults] = useState(0);
  let [page, setPage] = useState("");

  const API_KEY = "pub_e4f31ea2838e4d9592d39f46a40ec584";

  async function getAPIData() {
    setPage("");
    let query = props.search ? props.search : props.q || "latest";
    let url = `https://newsdata.io/api/1/news?apikey=${API_KEY}&q=${query}&language=${props.language || "en"}`;
    
    try {
      let response = await fetch(url);
      let data = await response.json();

      if (data.results) {
        setArticles(data.results);
        setTotalResults(data.totalResults || 50);
        setPage(data.nextPage || "");
      }
    } catch (error) {
      console.error("Error fetching news:", error);
    }
  }

  async function fetchData() {
    if (!page) return;
    let query = props.search ? props.search : props.q || "latest";
    let url = `https://newsdata.io/api/1/news?apikey=${API_KEY}&q=${query}&language=${props.language || "en"}&page=${page}`;

    try {
      let response = await fetch(url);
      let data = await response.json();

      if (data.results) {
        setArticles((prevArticles) => [...prevArticles, ...data.results]);
        setPage(data.nextPage || "");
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
      <h5 className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white text-center py-3 my-3 text-lg md:text-xl font-bold tracking-wide rounded-xl shadow-lg capitalize border border-purple-800/40">
        {props.search ? props.search : props.q} News Articles
      </h5>

      <InfiniteScroll
        dataLength={articles.length}
        next={fetchData}
        hasMore={Boolean(page)}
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
                source={item.source_id}
                title={item.title}
                description={item.description}
                url={item.link}
                pic={item.image_url}
                date={item.pubDate}
              />
            );
          })}
        </div>
      </InfiniteScroll>
    </div>
  );
}