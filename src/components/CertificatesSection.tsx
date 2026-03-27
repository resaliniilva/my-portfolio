import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function CertificatesSection() {
const [selectedImage, setSelectedImage] = useState(null);

const myCertificates = [
    {
    id: 1,
    title: "PORA XIV",
    issuer: "Provincial Championship",
    image: "/sertif1.jpg",
    },
    {
    id: 2,
    title: "PIALA PANDAM IM",
    issuer: "Regency Championship",
    image: "/sertif2.jpg",
    },
    {
    id: 3,
    title: "BANDA TAEKWONDO CHAMPIONSHIP",
    issuer: "Regency Championship",
    image: "/sertif3.jpg",
    },
    {
    id: 4,
    title: "ACEH CHALLENGE",
    issuer: "Regency Champion",
    image: "/sertif4.jpg",
    },
];

return (
    <section id="certificates" className="py-20 bg-black text-white px-4">
    
      {/* Header */}
    <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
        Certificates
        </h2>
        <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
    </div>

      {/* Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">

        {myCertificates.map((cert, index) => (
        <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden shadow-lg cursor-pointer"
            onClick={() => setSelectedImage(cert.image)}
        >
            <img
            src={cert.image}
            alt={cert.title}
            className="w-full h-48 object-cover"
            />

            <div className="p-4">
            <h3 className="text-lg font-semibold">{cert.title}</h3>
            <p className="text-gray-400 text-sm">{cert.issuer}</p>
            </div>
        </motion.div>
        ))}

    </div>

      {/* Modal Preview */}
    {selectedImage && (
        <div 
        className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
        onClick={() => setSelectedImage(null)}
        >
        <motion.img
            src={selectedImage}
            alt="Preview"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-[90%] max-h-[90%] rounded-xl shadow-xl"
        />
        </div>
    )}

    </section>
);
}