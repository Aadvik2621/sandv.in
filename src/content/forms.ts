/**
 * Form definitions transcribed field-for-field from the live site's
 * Career and Query sheets. Labels, required markers, option lists and
 * helper text are verbatim — including "Query Submitted Sucessfully...".
 */

export type FieldType =
  | "text"
  | "email"
  | "tel"
  | "date"
  | "url"
  | "file"
  | "select"
  | "radio"
  | "textarea";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  placeholder?: string;
  /** Span 2 columns on the desktop grid. */
  wide?: boolean;
};

/* ---------------------------------------------------------------
   CAREERS — /resource/Career.aspx
   --------------------------------------------------------------- */

export const careerIntro = {
  cta: "Join the Team",
  body: "We nurture and cultivate a sense of pride in the work and create team leaders. Your growth chart will be governed by well-defined transparent policies of the firm. Apply via the form given below and meet us for face to face interview.",
} as const;

export const careerFields: Field[] = [
  { name: "firstName", label: "First name", type: "text", required: true },
  { name: "lastName", label: "Last name", type: "text", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "mobile", label: "Mobile No", type: "tel", required: true },
  {
    name: "gender",
    label: "Gender",
    type: "select",
    required: true,
    options: ["Select..", "Male", "Female"],
  },
  {
    name: "position",
    label: "Position you are applying for",
    type: "text",
  },
  {
    name: "dob",
    label: "Date Of Birth (DD/MM/YYYY)",
    type: "date",
    required: true,
  },
  { name: "qualification", label: "Highest Qualification", type: "text" },
  { name: "portfolio", label: "Portfolio website", type: "url" },
  {
    name: "resume",
    label: "Upload Resume",
    type: "file",
    required: true,
    placeholder: "( Max size 1 mb )",
  },
  {
    name: "lastCompany",
    label: "Last company you worked for",
    type: "text",
    wide: true,
  },
  {
    name: "comments",
    label: "Reference / Comments / Questions",
    type: "textarea",
    wide: true,
  },
];

export const careerExperience = {
  label: "Years Of Experience",
  yearLabel: "Year",
  monthLabel: "Month",
  yearPlaceholder: "Select Year",
  monthPlaceholder: "Select Month",
} as const;

/* ---------------------------------------------------------------
   QUERY — /NewThemeQuerysheet.aspx
   --------------------------------------------------------------- */

export const querySheet = {
  heading: "Query Sheet",
  successMessage: "Query Submitted Sucessfully...",
} as const;

export const querySubjects = [
  "Select a subject",
  "Income Tax",
  "Audit",
  "Service Tax",
  "Company Law",
  "Excise Duty",
  "Customs",
  "Wealth Tax",
  "Sales Tax/Value Added Tax",
  "FEMA",
  "RBI",
  "Labour Law",
  "Others",
];

export const queryFields: Field[] = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "designation", label: "Designation", type: "text" },
  { name: "organization", label: "Organization", type: "text" },
  { name: "officeAddress", label: "Office Address", type: "text", wide: true },
  { name: "city", label: "City", type: "text", required: true },
  { name: "email", label: "E-mail address", type: "email", required: true },
  { name: "telephone", label: "Telephone No.", type: "tel" },
  { name: "mobile", label: "Mobile", type: "tel", required: true },
  {
    name: "updates",
    label: "Other professional updates",
    type: "radio",
    required: true,
    options: ["Yes", "No"],
    wide: true,
  },
  {
    name: "subject",
    label: "Subject of Query",
    type: "select",
    required: true,
    options: querySubjects,
    wide: true,
  },
  { name: "query", label: "Query", type: "textarea", required: true, wide: true },
];
