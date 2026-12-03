import { Fragment, StrictMode, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "./fonts.css";
import { BoutonReponse, BulleAsk, BulleAnswer, ButtonNext, CDS, Onboarding } from "./cds";

type Message = { de: "ask" | "answer"; texte: string };
type Suivant = (reponse?: string) => void;
type Etape = { messages: string[]; footer: (suivant: Suivant) => ReactNode };

// pas de navigator.vibrate sur iPhone
const vibre = "vibrate" in navigator;

const ETAPES: Etape[] = [
  {
    messages: [
      "Coucou ! 👋 Durant le spectacle, on te confiera un téléphone. Ce téléphone, ce sera moi : la Clé des songes.",
      "En attendant, tu peux t'entraîner ici, sur ton propre téléphone.",
      "Pour me répondre et voir la suite, appuie en bas de l'écran. Je t'attends ! 👇",
    ],
    footer: (suivant) => <BoutonReponse texte="Coucou !" onClick={() => suivant("Coucou !")} />,
  },
  {
    messages: [
      "Je te parlerai par message, comme celui-ci.",
      vibre
        ? "Et à chaque nouveau message, le téléphone vibrera. Le tien vient de vibrer, tu l'as senti ? 📳"
        : "Et à chaque nouveau message, le téléphone vibrera. 📳",
    ],
    footer: (suivant) => {
      const texte = vibre ? "Oui, je l'ai senti vibrer" : "D'accord";
      return <BoutonReponse texte={texte} onClick={() => suivant(texte)} />;
    },
  },
  {
    messages: ["Parfois, je te demanderai juste d'appuyer sur ce bouton rond pour continuer. Essaie !"],
    footer: (suivant) => <ButtonNext onClick={() => suivant("👍")} />,
  },
  {
    messages: [
      "Pendant le spectacle, garde-moi toujours autour du cou. Inutile de me fixer : regarde-moi seulement quand je vibre.",
      "À très vite au Motel. Fais de beaux rêves 🌙",
    ],
    footer: () => <ButtonNext emoji="↺" onClick={() => location.reload()} />,
  },
];

function Scenario() {
  const [commence, setCommence] = useState(false);
  return commence ? <Chat /> : <Onboarding heure="03:33" date="mer. 25 nov." onStart={() => setCommence(true)} />;
}

function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [etape, setEtape] = useState(0);
  const [ecrit, setEcrit] = useState(true);

  useEffect(() => {
    const textes = ETAPES[etape].messages;
    const timers: number[] = [];
    textes.forEach((texte, i) => {
      const delai = 600 + i * 1200;
      timers.push(
        setTimeout(() => {
          setMessages((m) => [...m, { de: "ask", texte }]);
          if (i === textes.length - 1) setEcrit(false);
          navigator.vibrate?.([200, 100, 200]);
        }, delai),
      );
    });
    return () => timers.forEach(clearTimeout);
  }, [etape]);

  const suivant: Suivant = (reponse) => {
    if (reponse) setMessages((m) => [...m, { de: "answer", texte: reponse }]);
    setEcrit(true);
    setEtape((e) => Math.min(e + 1, ETAPES.length - 1));
  };

  return (
    <CDS ecrit={ecrit} canal={1} footer={!ecrit && <Fragment key={etape}>{ETAPES[etape].footer(suivant)}</Fragment>}>
      {messages.map((m, i) =>
        m.de === "ask" ? <BulleAsk key={i} texte={m.texte} /> : <BulleAnswer key={i} texte={m.texte} />,
      )}
    </CDS>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Scenario />
  </StrictMode>,
);
