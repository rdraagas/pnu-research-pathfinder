export interface ResearchResource {
  name: string;
  description: string;
  url: string;
}

export const researchResources: ResearchResource[] = [
  {
    name: "PNU Library OPAC",
    description:
      "Search the PNU library catalog for books, journals, and other library materials.",
    url: "https://opac.pnu.edu.ph/common/servlet/presenthomeform.do?l2m=Home&tm=Home",
  },
  {
    name: "Philippine e-Journals",
    description:
      "Search academic journals and research publications from the Philippines.",
    url: "https://ejournals.ph/",
  },
  {
    name: "ProQuest",
    description:
      "Search academic literature and research databases across multiple disciplines.",
    url: "https://www.proquest.com/",
  },
  {
    name: "Emerald",
    description:
      "Explore academic journals, books, and research across multiple subject areas.",
    url: "https://www.emerald.com/"
  },
  {
    name: "Cambridge Journals",
    description:
      "Find peer-reviewed academic journals across a wide range of disciplines.",
    url: "https://www.cambridge.org/core/journals"
  },
  {
    name: "Taylor & Francis",
    description:
      "Search academic journals and research publications across many disciplines.",
    url: "https://www.tandfonline.com/"
  },
  {
    name: "Gale Virtual Reference Library",
    description:
      "Access electronic reference books and research materials.",
    url: "https://go.gale.com/ps/start.do?p=GVRL"
  },
];