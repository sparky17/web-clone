import './product.css'

export default function Page() {
  return (
    <div className="container" style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <div className="w-full flex justify-center">
        <h1 className="text-6xl font-bold">Products</h1>
      </div>

      <div className='w-full flex flex-col md:flex-row justify-around items-center gap-8 mt-10'>
        <div className="text-center">
          <img src="/images/prod1.avif" alt="Airavat-X smartwatch" className="w-72 h-auto" />
          <h2 className='text-3xl font-bold mt-4'>Airavat-X</h2>
        </div>
        <div className="text-center">
          <img src="/images/prod2.avif" alt="Airavat-X Pro smartwatch" className="w-72 h-auto" />
          <h2 className='text-3xl font-bold mt-4'>Airavat-X Pro</h2>
        </div>
      </div>

      <div className="w-full flex justify-center items-center p-8">
        <a href="/accesories" className="btn px-6 py-3 bg-black text-white font-semibold rounded-full hover:bg-gray-800 transition">
          Accessories →
        </a>
      </div>
    </div>
  );
}
