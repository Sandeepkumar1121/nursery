import { useEffect, useState } from 'react';
import axios from 'axios';
import PlantCard from '../PlantCard/PlantCard';
import Loader from '../Loader/Loader';

function AllProducts() {
  const [Data, setData] = useState(null); // Start with `null` or an empty array

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axios.get('http://localhost:1000/api/v1/get-all-plants');
        setData(response.data.data); // Assuming the response structure contains `data`
      } catch (error) {
        console.error('Error fetching all plants:', error);
      }
    };
    fetch();
  }, []);
  return (
    <div className="bg-amber-50 h-auto px-10 py-6">
        <h4 className="text-emerald-700 text-3xl font-semibold">All Plants</h4>
        <div className="my-8 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {!Data && 
        <div className="flex col-span-full items-center justify-center my-8">
          <Loader />
        </div>
        }
          {Data && (
            Data.map((item, i) => (
              <div key={i} className="">
                <PlantCard data={item} />
              </div>
            ))
          )}
        </div>
    </div>
  )
}

export default AllProducts