import { useTranslation } from "@/components/LanguageProvider";
import { BoardScene, IntakeScene, MoneyScene } from "@/components/sections/HomeScenes";

const OfferSection = () => {
  const { lang } = useTranslation();
  const en = lang === "en";

  const steps = en
    ? [
        {
          title: "Clients request the work",
          description:
            "They open your shop, say what they need, and send it. The request becomes a job, not a text left sitting on your phone.",
          Scene: IntakeScene,
        },
        {
          title: "You run it from the board",
          description:
            "The owner board shows what is new, what is scheduled, and what is waiting. You move the job. The same job stays in front of you until it is done.",
          Scene: BoardScene,
        },
        {
          title: "You see what got paid",
          description:
            "When the job is finished and paid, it stays marked paid. You can see the money without digging through messages or paper.",
          Scene: MoneyScene,
        },
      ]
    : [
        {
          title: "Los clientes piden el trabajo",
          description:
            "Abren su taller, dicen qué necesitan y lo envían. El pedido se vuelve un trabajo, no un mensaje que se queda en su teléfono.",
          Scene: IntakeScene,
        },
        {
          title: "Usted lo corre desde el tablero",
          description:
            "El tablero de dueño muestra lo nuevo, lo agendado y lo que está en espera. Usted mueve el trabajo. El mismo trabajo queda a la vista hasta que termina.",
          Scene: BoardScene,
        },
        {
          title: "Usted ve lo que se cobró",
          description:
            "Cuando el trabajo termina y se cobra, queda marcado como pagado. Ve el dinero sin rebuscar en mensajes o papeles.",
          Scene: MoneyScene,
        },
      ];

  return (
    <section
      id="offer"
      className="relative scroll-mt-28 px-6 py-20 md:py-28"
      aria-labelledby="offer-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="offer-heading"
          className="text-center font-display text-4xl font-extrabold uppercase leading-[1.05] tracking-[0.02em] text-white md:text-5xl"
        >
          {en ? (
            "From request to paid."
          ) : (
            <>
              <span className="block">Del pedido</span>
              <span className="block">al cobro.</span>
            </>
          )}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-zinc-300 md:text-lg">
          {en
            ? "The client asks for the job. You run it on the board. Paid means the job is done and the money is on the record."
            : "El cliente pide el trabajo. Usted lo corre en el tablero. Cobrado significa que el trabajo terminó y el dinero quedó registrado."}
        </p>

        <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          {steps.map((step) => (
            <li
              key={step.title}
              className="flex flex-col items-center border border-white/15 bg-white/[0.03] px-5 py-8 text-center md:px-6"
            >
              <div className="flex h-[196px] w-full items-center justify-center">
                <div className="origin-center scale-[1.7]">
                  <step.Scene active />
                </div>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-3 max-w-xs text-base leading-relaxed text-zinc-300">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default OfferSection;
