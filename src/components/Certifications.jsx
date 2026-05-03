function Certifications() {

  const certifications = [

    {
      title:"Java",
      issuer:"IIT Bombay"
    },

    {
      title:"Network Addressing and Basic Troubleshooting",
      issuer:"Cisco Networking Academy"
    },

    {
      title:"MongoDB Basics",
      issuer:"MongoDB"
    }

  ];

  return (
    <section className="section">

      <h2>Certifications</h2>

      <div className="cert-grid">

        {certifications.map((cert,index)=>(

          <div className="cert-card" key={index}>

            <h3>{cert.title}</h3>

            <p>{cert.issuer}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Certifications;