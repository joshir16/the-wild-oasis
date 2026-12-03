import { useEffect } from "react";
import { getCabins } from "../services/apiCabins";
import CabinTable from "../features/cabins/CabinTable";
import AddCabin from "../features/cabins/AddCabin";
import CabinTableOperations from "../features/cabins/CabinTableOperations";

function Cabins() {
  useEffect(function () {
    getCabins().then((data) => console.log(data));
  }, []);

  return (
    <>
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-semibold leading-snug">All cabins</h1>
        <CabinTableOperations />
      </div>
      <div className="flex flex-col gap-4">
        <CabinTable />
        <AddCabin />
      </div>
    </>
  );
}

export default Cabins;
