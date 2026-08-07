import React, { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import NewsItem from "./NewsItem";

export default function Home(props) {
  let [articles, setArticles] = useState([]);
  let [totalResults, setTotalResults] = useState(0);
  let [page, setPage] = useState(1);

  // Fetch initial articles when category/search/language changes
  async function getAPIData() {
    setPage(1); // Reset page to 1 for new queries
    let targetUrl = `https://newsapi.org/v2/everything?q=${props.search ? props.search : props.q}&pageSize=12&page=1&sortBy=publishedAt&language=${props.language}&apiKey=36014cd960f243a48470dea434a8f6c4`;

    let response = await fetch(
      `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`,
    );
    response = await response.json();

    if (response.articles) {
      setArticles(response.articles.filter((x) => x.title !== "[Removed]"));
      setTotalResults(response.totalResults);
    }
  }

  // Fetch next set of articles when scrolling down
  async function fetchData() {
    let nextPage = page + 1;
    let targetUrl = `https://newsapi.org/v2/everything?q=${props.search ? props.search : props.q}&pageSize=12&page=${nextPage}&sortBy=publishedAt&language=${props.language}&apiKey=36014cd960f243a48470dea434a8f6c4`;

    let response = await fetch(
      `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`,
    );
    response = await response.json();

    if (response.articles) {
      setArticles((prevArticles) => [
        ...prevArticles,
        ...response.articles.filter((x) => x.title !== "[Removed]"),
      ]);
      setPage(nextPage);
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
        {/* Exactly 5 cards per row on extra-large screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {articles.map((item, index) => {
            return (
              <NewsItem
                key={index}
                source={item.source.name}
                title={item.title}
                description={item.description}
                url={item.url}
                pic={item.urlToImage}
                date={item.publishedAt}
              />
            );
          })}
        </div>
      </InfiniteScroll>
    </div>
  );
}