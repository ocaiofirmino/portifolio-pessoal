import { motion } from "framer-motion";
import { profile } from "../data/content";

const facts = [
  { label: "Local", value: profile.location },
  { label: "Formação", value: "Análise e Desenvolvimento de Sistemas — UNISUAM (cursando)" },
  { label: "Foco", value: "Suporte N1 e atendimento ao usuário" },
  { label: "Ambiente", value: "Windows e Linux" },
];

export default function About() {
  return (
    <section id="sobre" className="max-w-5xl mx-auto px-6 py-24">
      <div className="grid md:grid-cols-[1.2fr_1fr] gap-14">
        <div>
          <span className="font-mono text-sm text-accent">01 · sobre</span>
          <h2 className="font-display text-3xl sm:text-4xl mt-3 text-ink leading-snug">
            Do atendimento ao suporte de TI.
          </h2>
          <div className="mt-6 space-y-4 text-ink-dim leading-relaxed">
            <p>
              No SAC da Venancio, registro o que aconteceu, encaminho cada ocorrência para
              o setor responsável e acompanho a tratativa. Na Pés e Patas, também orientei
              colegas no uso do sistema de vendas e apoiei a resolução de problemas de loja.
            </p>
            <p>
              Quero levar essa experiência para o suporte de primeiro nível: entender o problema
              do usuário, registrar o contexto com clareza e saber o que resolver ou encaminhar.
              Estudo ADS e complemento essa formação com prática em Windows e Linux e um curso de
              montagem e manutenção de computadores.
            </p>
          </div>
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="font-mono text-sm border-t border-line self-start"
        >
          {facts.map((f) => (
            <div key={f.label} className="flex justify-between gap-4 py-4 border-b border-line">
              <dt className="text-ink-faint">{f.label}</dt>
              <dd className="text-ink text-right">{f.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
