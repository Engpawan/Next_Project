import Image from "next/image";
function ChartCard() {
  return (
   <div className="flex gap-6 justify-center items-center ">
    <div>
        <Image src="/map.png" width={400} height={300}/>
    </div>
    <div>
        <Image src="/chart.png" width={400} height={380}/>
    </div>
   </div>
  );
}
export default ChartCard