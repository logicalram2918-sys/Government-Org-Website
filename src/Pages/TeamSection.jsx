import React from 'react';

const teamMembers = [
  {
    name: 'CA (Dr.) Ketan Jogalekar',
    designation: 'Vice President Bridge Business Chambers, Member Africa Study Centre, Member ICCS',
    image: 'https://example.com/ketan-jogalekar.png',
  },
  {
    name: 'CA Anagha Jagade',
    designation: 'VP - Markets & Markets, IIM Calcutta',
    image: 'https://example.com/anagha-jagade.png',
  },
  {
    name: 'CA Parag Pathak',
    designation: 'Partner - Prakash Pathak & Co.',
    image: 'https://example.com/parag-pathak.png',
  },
  {
    name: 'CA Atharva Navsarikar',
    designation: 'Ex-KPMG, CFA (L1), Founder - CA Samvad, Member - Finance Committee - HSSF',
    image: 'https://example.com/atharva-navsarikar.png',
  },
];

const TeamSection = () => {
  return (
    <div className="bg-[#1A1A4F] text-white py-12 px-6 text-center">
      <div className="flex flex-col md:flex-row items-center justify-center mb-10">
        <img
          src="https://your-logo-link.com/arthsawad.png"
          alt="Arth Sanwad Logo"
          className="w-28 h-28 md:mr-6"
        />
        <h2 className="text-3xl md:text-4xl font-bold uppercase mt-4 md:mt-0">
          Our Team <span className="bg-white text-black px-2 py-1 rounded">Members</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-4 md:px-20">
        {teamMembers.map((member, index) => (
          <div key={index} className="bg-white text-black p-4 rounded-xl shadow-lg">
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg font-bold">{member.name}</h3>
            <p className="text-sm mt-2">{member.designation}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamSection;
