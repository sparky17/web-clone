import './styles.css'
export default function Page() {
    return <>
     <div className="container" style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
        <div className="flex flex-col items-center justify-center min-h-[60vh] bg-gray-100 px-6 py-12 text-center">
      {/* Header */}
      <h1 className="text-[40px] font-bold mb-6">
      Careers at <span className="font-semibold">Skylink Aero</span><br />
      </h1>

      {/* Subtitle */}
      <p className="text-lg max-w-2xl mb-8">
        
        We are a team of designers, inventors, creators and innovators,<br />
        but above all we are a team of dreamers.
      </p>

      {/* Upload Button */}
      <label className="btn bg-black text-white px-6 py-3 rounded-md cursor-pointer hover:bg-gray-800 transition">
        Upload Resume
        <input
          type="file"
          className="hidden"
        />
      </label>
    </div>

      </div></>
  }
  