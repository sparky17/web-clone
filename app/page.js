import Image from "next/image";


export default function Home() {
  return (
    <>
    <img src="/images/landing1.avif" alt="Landing" className="landing1" />
    <div className="text text-4xl font-bold mb-4 mt-4">
      <h1 >AGRICULTURE DRONE</h1>
    </div> 
    <div>
    <section className="flex items-center justify-around py-20">
        <div className="container mx-auto flex flex-col md:flex-row items-center">
        
            <div className="md:w-1/2 px-4">
                <h2 className="text-4xl font-bold mb-4">ALL ABOUT DRONE</h2>
                <p className="text-gray-700 w-[400px]">
                    As a leading agriculture drone manufacturer, we specialize in crafting cutting-edge unmanned aerial vehicles tailored for precision farming. Our drones are equipped with state-of-the-art imaging and sensing technologies, empowering farmers to monitor crop health, assess field conditions, and optimize resource utilization. With a commitment to innovation and sustainability, we aim to revolutionize modern agriculture by providing efficient solutions that enhance yields, reduce environmental impact, and elevate overall farm management practices.
                </p>
            </div> 
            <div className="md:w-1/2 px-4">
                <img src="/images/landing-drone2.avif" alt="Drone Image" className="w-full h-auto rounded "/>
            </div>
        </div>
    </section>
    <div className=" w-full flex justify-center items-center p-[20px]">
    <a href="/product" className=" btn p-[14px]  bg-black text-white font-semibold rounded-full hover:bg-gray-800 transition">
                    Products →
                </a>
    </div>
    </div>
 
    </>
  );
}
