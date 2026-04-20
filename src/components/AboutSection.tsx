import { motion } from 'motion/react';

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-warm-cream relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://picsum.photos/seed/warnik-interior/800/1000" 
                alt="Warkop NikiKula Interior" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Badge */}
            <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-2xl shadow-xl z-20">
              <p className="font-black text-2xl">EST. 2023</p>
              <p className="text-xs uppercase tracking-widest font-bold opacity-80">Purwokerto</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-bamboo-green flex items-center gap-4">
                Tentang Kami
                <div className="flex-1 h-px bg-bamboo-green opacity-20"></div>
              </h2>
            </div>
            
            <div className="space-y-4 text-earthy-brown/85 leading-relaxed text-base text-justify md:text-left">
              <p>
                Warkop NikiKula merupakan unit usaha dari <strong>Kopi Mbekayu</strong> yang secara khusus berfokus pada penjualan kopi kemasan berkualitas serta menyediakan tempat yang nyaman untuk menikmati kopi secara langsung.
              </p>
              <p>
                Kami mengusung konsep tradisional bernuansa bambu dengan dominasi warna coklat yang lembut, menciptakan suasana hangat, tenang, dan penuh keakraban. Setiap detail desain dirancang untuk menghadirkan pengalaman ngopi yang autentik dan menenangkan.
              </p>
              <p>
                Lebih dari sekadar kedai kopi, Warkop NikiKula memiliki misi mulia: mengenalkan serta menumbuhkan kecintaan generasi muda terhadap budaya Banyumas. Melalui cita rasa kopi yang khas, produk unggulan, dan suasana yang kental dengan nilai-nilai lokal, kami berupaya menjadi jembatan antara warisan budaya dan generasi penerus.
              </p>
              <p className="font-semibold text-earthy-brown">
                Kami mengundang Anda untuk datang, menikmati secangkir kopi, dan merasakan kehangatan budaya Banyumas di setiap sudut Warkop NikiKula.
              </p>
            </div>

            <div className="pt-6 grid grid-cols-2 gap-8 border-t border-earthy-brown/10">
              <div>
                <p className="text-3xl font-black text-primary">11:00</p>
                <p className="text-sm font-bold opacity-60">OPENING HOUR</p>
              </div>
              <div>
                <p className="text-3xl font-black text-secondary">01:00</p>
                <p className="text-sm font-bold opacity-60">CLOSING HOUR</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
