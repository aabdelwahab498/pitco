import * as common from "./common";
import * as home from "./home";
import * as about from "./about";
import * as services from "./services";
import * as projects from "./projects";
import * as clients from "./clients";
import * as contact from "./contact";
import * as quote from "./quote";
import * as thankyou from "./thankyou";

const pick = <K extends "ar" | "en">(k: K) => ({
  common: common[k], home: home[k], about: about[k], services: services[k], projects: projects[k],
  clients: clients[k], contact: contact[k], quote: quote[k], thankyou: thankyou[k],
});
export const messages = { ar: pick("ar"), en: pick("en") };
