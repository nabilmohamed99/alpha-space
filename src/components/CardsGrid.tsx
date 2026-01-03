import type { News } from "@/utils/types"
import NewsPageCard from "./NewsPageCard"
type Props = {
  objects: News[]
  mode: string
}

const CardsGrid = ({ objects, mode }: Props): JSX.Element => {
  return (
    <div className="flex justify-center">
      <div className="grid grid-cols-1 gap-y-4 w-full max-w-6xl auto-rows-[600px] lg:auto-rows-[300px]">
        {objects.map((item, index) => (
          <NewsPageCard news={item} key={index} />
        ))}
      </div>
    </div>
  )
}


export default CardsGrid
