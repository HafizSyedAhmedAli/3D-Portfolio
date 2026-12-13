import TitleHeader from "@/components/TitleHeader";
import { certifications } from "@/constants";
import Image from "next/image";

const CertificationsSection = () => {
  return (
    <section
      id="certifications"
      className="w-full md:px-20 px-5 md:mt-40 mt-20 scroll-mt-20"
      aria-label="Certifications"
    >
      <TitleHeader sub="Credentials" title="Certifications" />

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 list-none">
        {certifications.map((cert) => (
          <li key={cert.verifyUrl}>
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Verify ${cert.title} on Credly (opens in a new tab)`}
              className="group flex h-full items-center gap-5 md:gap-6 rounded-2xl border border-white/10 bg-black-100 p-5 md:p-6 transition-colors duration-300 hover:border-emerald-400 focus-visible:border-emerald-400 focus-visible:outline-none"
            >
              <Image
                src={cert.img}
                alt={`${cert.title} badge`}
                width={112}
                height={112}
                className="size-20 md:size-28 shrink-0 rounded-lg"
              />
              <div className="min-w-0">
                <p className="text-emerald-400 font-mono text-xs tracking-widest uppercase mb-2">
                  {cert.issuer}
                </p>
                <h3 className="text-lg md:text-xl font-bold text-white mb-1">
                  {cert.title}
                </h3>
                <p className="text-white/60 text-sm mb-3">{cert.type}</p>
                <span className="text-xs font-medium text-white/40 group-hover:text-emerald-400 transition-colors duration-300">
                  Verify on Credly ↗
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default CertificationsSection;
