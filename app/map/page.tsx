import ClusterMap from "@/components/ClusterMap";
import LeafletMap from "@/components/LeafletMap";

const Page = () => {
  //   const mapWrappewrStyle = {
  //     height: "300px",
  //   };
  return (
    <div className="flex flex-col max-w-[1200px] justify-center mx-auto text-center">
      <h2 className="text-2xl pb-5"> My map</h2>
      <div>
        <LeafletMap />
        <ClusterMap />
      </div>
    </div>
  );
};

export default Page;
