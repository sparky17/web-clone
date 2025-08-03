import './accesoies.css'
export default function Page() {
    return (

    <div className="container" style={{ padding: '2rem', fontFamily: 'sans-serif' }}> 
     <div className="w-full flex justify-center p-8 m-4">
        <h1 className="text-6xl font-bold">Accessories</h1>
      </div> 
      <div className="grid grid-cols-1 sm:grid-cols-2 mx-auto mt-8  pb-[10px]">
        {[
          { name: 'Moter', img: '/images/ac1.avif' },
          { name: 'Propeller', img: '/images/ac2.avif' },
          { name: 'Y Type Dual Spraying Nozzles', img: '/images/ac3.avif' },
          { name: 'I Type Spraying Nozzles', img: '/images/ac4.avif' },
          { name: 'GPS', img: '/images/ac5.avif' },
          { name: 'Landing Gear', img: '/images/ac6.avif' },
          { name: 'Tank', img: '/images/ac7.avif' },
          { name: 'Battery', img: '/images/ac8.avif' },
        ].map((acc, index) => (
          <div key={index} className=" justify-center width-[450px]">
            <img
              src={acc.img}
              alt={acc.name}
              className=" flex rounded justify-center "
              style={{
                width: '416px',
                height: '240px',
                margin:'0 25%',
                objectFit: 'cover',
                background: 'rgb(146 138 234)',
              }}
            />
            <div className='flex w-full justify-center mb-[10px]  pb-[10px] '>
            <h3 className=" mt-2 justify-center text-2xl font-bold" style={ {margin:'0 25%'}}>{acc.name}</h3>
            </div>
          </div>
        ))}
      </div>

    </div>
    );
  }
  