import { ShuffleIcon } from "lucide-react"

const Shuffle = ({size}) => {
  return (
    <div>
        <ShuffleIcon className="text-neutral-500 hover:scale-105 hover:text-white transition duration-200 cursor-pointer" size={size} />
    </div>
  )
}

export default Shuffle
