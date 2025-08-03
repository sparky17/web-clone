// pages/about.js
import './about.css'
export default function AboutPage() {
  return (
    <div className="container" style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
    <section className="about-us">
      <h1 className="text-4xl font-extrabold">About Us</h1>
      <div className='text-xl'>

      <p>

          Skylink Aero is a leading drone manufacturer in India, specializing in creating innovative drone solutions for the agriculture and industrial sectors. Our mission is to provide high-quality, advanced drone technology to transform the way these industries operate in India.
      </p>
    <p>
          With a team of experts in drone engineering and manufacturing, we are dedicated to delivering the best drones on the market in India. Our focus on research and development ensures that our drones are at the forefront of technology and offer optimal performance, reliability, and versatility.
      </p>
      <p>
          Our agriculture drones are designed to increase efficiency and accuracy in crop management and yield analysis, while our industrial drones are engineered to improve safety and productivity in inspections, surveying, and mapping.
      </p>
      </div>
    </section>
  
    <section className="mission-vision">
      <div className="mission-vision__item">
        <h2 className="text-3xl font-extrabold">Mission</h2>
        <p className="text-xl">
          At Skylink Aero, our mission is to provide our clients in India with
          the best drone technology and customer service. We believe in the
          power of drone technology to transform industries and improve the
          world we live in.
        </p>
      </div>
      <div className="mission-vision__item">
        <h2 className="text-3xl font-extrabold">Vision</h2>
        <p className="text-xl">
          Our vision is to be the leading drone manufacturer in India,
          providing clients with the best drone solutions for the agriculture
          and industrial sectors.
        </p>
      </div>
    </section>
  
    <section className="team">
      <h2 className="text-4xl font-extrabold">OUR TEAM</h2>
      <div className="flex flex-wrap justify-around">
        {[
          { name: 'Mr. Mahendra Jain', role: 'Chairman', img: '/images/man.jpg' },
          { name: 'Mr. Parth Jain', role: 'CEO (Chief Executive Officer)', img: '/images/man.jpg' },
          { name: 'Mr. Chandrasekaran', role: 'COO (Chief Operating Officer)', img: '/images/man.jpg' },
          { name: 'Mr. Jay', role: 'Aeronautical Engineer', img: '/images/man.jpg' },
          { name: 'Mr. S. Balaji', role: 'Mechanical Engineer', img: '/images/man.jpg' },
          { name: 'Mr. Harishkannan K', role: 'Aeronautical Engineer', img: '/images/man.jpg' },
          { name: 'Mr. Vikas', role: 'DevOps Engineer', img: '/images/man.jpg' },
        ].map((member, index) => (
          <div className='flex justify-center w-[30%]'>
          <div key={index} className="team__member " style={{ margin: '1rem 0' }}>
            <img
              src={member.img}
              alt={member.name}
              className="team__member-img"
              style={{ width: '214px', height: '209px', objectFit: 'cover' }}
            />
            <h3 className="team__member-name">{member.name}</h3>
            <p className="team__member-role">{member.role}</p>
          </div>
          </div>
        ))}
      </div>
    </section>
  
    <section className="partner">
      <h2 className="text-4xl font-extrabold">Our Partners</h2>
      <div className="flex justify-center">
        <img src="/images/partner1.avif" alt="Partner 1" className="partner__logo" style={{ width: '134px', height:'114px' }} />
        <img src="/images/partner2.avif" alt="Partner 1" className="partner__logo" style={{ width: '134px', height:'114px' }} />
        <img src="/images/partner3.avif" alt="Partner 1" className="partner__logo" style={{ width: '134px', height:'114px' }} />
        <img src="/images/partner4.avif" alt="Partner 1" className="partner__logo" style={{ width: '134px', height:'114px' }} />
 
      </div>
    </section>
  </div>
  
  );
}
