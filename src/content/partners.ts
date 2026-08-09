/**
 * Partner profiles, verbatim from /resource/Partners.aspx.
 * "Honarary Positions" is the live site's own spelling and is preserved.
 */

export type Partner = {
  name: string;
  qualification: string;
  honorary?: string;
  email: string;
  /** Initials used for the editorial monogram. */
  monogram: string;
};

export const partnersIntro = {
  heading: "Our Partners",
  body: "Our dedicated team comprises of competent people with extensive knowledge and experience. Our professionalism and expertise helps us to service our clients to their satisfaction.",
} as const;

export const partnerGroups: { title: string; partners: Partner[] }[] = [
  {
    title: "Founder Partner",
    partners: [
      {
        name: "SRI. S.CHANDRASEKARAN",
        qualification: "B.Com., FCA",
        honorary:
          "Treasurer, Kartik Fine Arts and Trustee, Kartik Art Festival Trust",
        email: "sekaran@sandv.in",
        monogram: "SC",
      },
      {
        name: "SRI. P.R.VENKATESWARAN",
        qualification: "B.Sc., FCA., DISA(ICAI)",
        honorary:
          "Past Chairman, Theagaraya Chetty Educational Insitutions Managing Committee.",
        email: "venkatesh@sandv.in",
        monogram: "PV",
      },
    ],
  },
  {
    title: "Partner",
    partners: [
      {
        name: "SRI B.GANESH",
        qualification: "MFM., FCA., DISA(ICAI)., Dip IFRS",
        email: "ganesh@sandv.in",
        monogram: "BG",
      },
      {
        name: "SRI P.V.DINESH",
        qualification: "B.Com., FCA., CISA",
        email: "dinesh@sandv.in",
        monogram: "PD",
      },
    ],
  },
];
