import {Link} from "react-router-dom";

const PlantCard = ( {data} ) => {

  return (
    <>
      <Link to={`/get-plant-by-id/${data._id}`}>
        <div className="bg-customBeige rounded p-4 flex flex-col">
          <div className="bg-zinc-100 rounded flex items-center justify-center">
            <img src={data.url} alt="/" className="h-[25vh]"/>
          </div>
          <h2 className="mt-4 text-l text-zinc-800 font-semibold ">{data.title}</h2>
          {/* <p className="mt-2 text-zinc-200 font-semibold">{data.contact}</p> */}
          <p className="mt-2 text-zinc-800 font-semibold text-xl">₹ {data.price}</p>
        </div>
      </Link>
    </>
  )
}

export default PlantCard