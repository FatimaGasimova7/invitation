import { motion } from "framer-motion";

const messages = [
  {
    name: "Vezok",
    message: "Be happy baby 💍💋",
  },
  {
    name: "Fidan Nəcəfova",
    message:
      "Əziz Madina xanım, bu gözəl günün hər anı sizin üçün unudulmaz olsun! Yeni qurduğunuz yuvanızdan sevgi, bərəkət və gülüş heç vaxt əskik olmasın. Bir ömür boyu əl-ələ, xoşbəxt yaşamağınızı arzu edirəm. Təbriklər!",
  },
  {
    name: "Gülşən Ayaz",
    message:
      "Mədinəm, bu gün sənin ən gözəl günündür. Arzu edirəm ki, üzündəki bu təbəssüm heç vaxt əskik olmasın. Ömür boyu əl-ələ, xoşbəxt yaşamağınızı diləyirəm.",
  },
  {
    name: "KONUL TEACHER",
    message:
      "Əzizim Mədinə və Abdulla! Sizi bu gözəl və mənalı gün münasibətilə ürəkdən təbrik edirəm! Bu günü görmək mənim üçün də çox xüsusi və sevindiricidir. Sizi tanıyan bir müəllim kimi, həyatınızın bu yeni mərhələsinə addım atdığınızı görmək qürurverici və çox xoşdur. Həyat uzun bir yoldur — bu yolda ən vacibi bir-birinizə dayaq olmaq, anlayışlı və səbirli davranmaqdır. İnanıram ki, siz bunu bacaracaqsınız. Sevginiz sizi hər zaman qoruyacaq, ən çətin anlarda belə yol göstərəcək. Qoy evinizdən sevinc, gülüş və istilik heç vaxt əskik olmasın. Bir-birinizə hər zaman hörmətlə yanaşın, kiçik anların belə qədrini bilin. Unutmayın, xoşbəxtlik böyük şeylərdə deyil, birlikdə paylaşdığınız sadə anlarda gizlidir. Sizə ürəkdən xoşbəxt, uzun və mənalı bir ailə həyatı arzulayıram. Hər zaman üzünüz gülsün, yolunuz açıq olsun. Sizi sevən müəlliminiz 🤍 KONUL TEACHER",
  },
  {
    name: "Гюнель",
    message:
      "Родная, с твоим счастливым днём! Желаю вам мира и счастья в доме. Пусть Аллах хранит ваш союз. Твоё счастье — моя радость💗🫶🏻",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const MessagesSection = () => {
  return (
    <section className="bg-[#FBFAF9] py-20 px-4 flex flex-col items-center">
    <div className="w-full max-w-3xl mx-auto text-center">
        {/* Title */}
        <h2
          className="text-[#2c2418] mb-10 "
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(28px, 5vw, 42px)",
            fontWeight: 300,
          }}
        >
          Təbriklər
        </h2>

        {/* Messages */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
className="space-y-6 text-left w-full flex flex-col items-center"        >
          {messages.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
        className="bg-[#faf7f4] w-full max-w-[512px] border border-gray-200 rounded-md p-4 sm:p-6 md:p-8 shadow-sm"
            >
              {/* Name */}
              <h3 className="text-lg md:text-xl font-semibold text-[#2a2622]">
                {item.name}
              </h3>

              {/* Message */}
              <p className="mt-3 text-[#958c83] italic leading-relaxed">
                "{item.message}"
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MessagesSection;
