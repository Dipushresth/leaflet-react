import ClusterMap from "@/components/ClusterMap";
import LeafletMap from "@/components/LeafletMap";
import { locationProps } from "@/types";

const Page = () => {
  //   const mapWrappewrStyle = {
  //     height: "300px",
  //   };
  const locations: locationProps[] = [
    { id: "1", name: "Kathmandu", position: [27.7172, 85.324] },
    { id: "2", name: "Pokhara", position: [28.2096, 83.9856] },
    { id: "3", name: "Chitwan", position: [27.6843, 84.43] },
  ];
  return (
    <div className="flex flex-col max-w-[1200px] justify-center mx-auto text-center">
      <h2 className="text-2xl pb-5"> My map</h2>
      <div>
        <LeafletMap
          locations={locations}
          center={[28.3949, 84.124]}
          zoom={7}
          style={{ height: "400px", width: "100%" }}
        />
        <ClusterMap />
      </div>
    </div>
  );
};

export default Page;
