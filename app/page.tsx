import Hero from "./components/home/Hero";
import Categories from "./components/home/Categories";
import FeaturedPosts from "./components/home/FeaturedPosts";
import LatestPosts from "./components/home/LatestPosts";
import FinancialTools from "./components/home/FinancialTools";
import RecommendedProducts from "./components/home/RecommendedProducts";
import Newsletter from "./components/home/Newsletter";

import { getFeaturedPosts, getLatestPosts } from "@/lib/blog";

export default function Home() {
  const featuredPosts = getFeaturedPosts(3);

  const latestPosts = getLatestPosts(6);

  return (
    <main>
      <Hero />

      <Categories />

      <FeaturedPosts posts={featuredPosts} />

      <LatestPosts posts={latestPosts} limit={6} />

      <FinancialTools />

      <RecommendedProducts />

      <Newsletter />
    </main>
  );
}
