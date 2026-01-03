import { snapaiCustomFetch } from "@/utils/customFetch"
import type { NewsResponse } from "@/utils/types"
import { useLoaderData } from "react-router-dom"
import { CardsGrid, Overview, Title } from "@/components"
const newsParams = {
  news_site_exclude: "SpacePolicyOnline.com",
  limit: 20,
  ordering: "published_at",
}

export const newsPageLoader = async (): Promise<NewsResponse | null> => {
  try {
    const response = await snapaiCustomFetch.get<NewsResponse>("", {
      params: newsParams,
    })
    return response.data
  } catch (error) {
    console.error(error)
    return null
  }
}

const News = () => {
  const data = useLoaderData() as NewsResponse | null;
  const {results}=data;
  console.log(results);

  return  <section className="section">
    <Title text="All news"/>
    <Overview objects={data}/>
    <CardsGrid objects={results} mode="news-page"/>
  </section>
}

export default News
