export type TemplateField = {
  id: string;
  type: "text" | "textarea" | "select" | "date";
  label: string;
  placeholder: string;
  options?: { value: string; label: string }[];
};

export type Template = {
  id: string;
  name: string;
  description: string;
  iconBg: string;
  iconColor: string;
  fields: TemplateField[];
  content: string;
};

export const templates: Template[] = [
  {
    id: "rental-agreement",
    name: "Rental Agreement",
    description: "Standard residential lease",
    iconBg: "bg-blue-100 dark:bg-blue-900/30",
    iconColor: "text-blue-600 dark:text-blue-400",
    fields: [
      {
        id: "landlord_name",
        type: "text",
        label: "Landlord/Owner Name",
        placeholder: "Full name"
      },
      {
        id: "tenant_name",
        type: "text",
        label: "Tenant Name",
        placeholder: "Full name"
      },
      {
        id: "property_address",
        type: "textarea",
        label: "Property Address",
        placeholder: "Full property address"
      },
      {
        id: "rental_period",
        type: "select",
        label: "Rental Period (months)",
        placeholder: "Select period",
        options: [
          { value: "11", label: "11 months" },
          { value: "12", label: "12 months" },
          { value: "24", label: "24 months" },
          { value: "36", label: "36 months" }
        ]
      },
      {
        id: "monthly_rent",
        type: "text",
        label: "Monthly Rent (₹)",
        placeholder: "Amount in INR"
      },
      {
        id: "security_deposit",
        type: "text",
        label: "Security Deposit (₹)",
        placeholder: "Amount in INR"
      },
      {
        id: "start_date",
        type: "date",
        label: "Start Date",
        placeholder: "Select date"
      },
      {
        id: "property_type",
        type: "select",
        label: "Property Type",
        placeholder: "Select type",
        options: [
          { value: "apartment", label: "Apartment" },
          { value: "house", label: "House" },
          { value: "villa", label: "Villa" },
          { value: "room", label: "Room" }
        ]
      }
    ],
    content: `RENTAL AGREEMENT

THIS RENTAL AGREEMENT ("Agreement") is made and executed on {{start_date}} at ___________ between:

LANDLORD/OWNER: {{landlord_name}}, hereinafter referred to as the "LANDLORD",

AND

TENANT: {{tenant_name}}, hereinafter referred to as the "TENANT".

WHEREAS the Landlord is the rightful owner of the residential property located at {{property_address}} (the "Premises").

AND WHEREAS the Landlord has agreed to let out and the Tenant has agreed to take on rent the Premises on the terms and conditions set forth herein.

NOW THIS AGREEMENT WITNESSES AS FOLLOWS:

1. TERM OF LEASE: The lease shall be for a period of {{rental_period}} months commencing from {{start_date}} and ending on _____________.

2. RENT AND SECURITY DEPOSIT:
   a) The monthly rent shall be ₹{{monthly_rent}} payable in advance on or before the 5th day of each month.
   b) The Tenant has paid the Landlord a security deposit of ₹{{security_deposit}}, refundable at the time of vacating the premises, subject to deductions for damages, if any.

3. UTILITIES AND MAINTENANCE:
   a) The Tenant shall pay for all utilities including electricity, water, gas, and internet charges.
   b) Regular maintenance and minor repairs shall be the responsibility of the Tenant.
   c) Major structural repairs shall be the responsibility of the Landlord.

4. USE OF PREMISES:
   a) The Premises shall be used for residential purposes only.
   b) The Tenant shall not sublet the Premises without prior written consent of the Landlord.
   c) The Tenant shall not make any structural alterations to the Premises without prior written consent of the Landlord.

5. TERMINATION:
   a) Either party may terminate this Agreement by giving one month's written notice.
   b) In case of breach of any terms of the Agreement, the aggrieved party may terminate the Agreement by giving fifteen days' notice.

6. RETURN OF PREMISES:
   Upon termination of this Agreement, the Tenant shall vacate the Premises and return it in the same condition as it was at the commencement of the tenancy, subject to normal wear and tear.

7. GOVERNING LAW:
   This Agreement shall be governed by and construed in accordance with the laws of India.

IN WITNESS WHEREOF, the parties hereto have executed this Agreement on the date first above written.

__________________________
LANDLORD: {{landlord_name}}

__________________________
TENANT: {{tenant_name}}

WITNESSES:
1. __________________________
2. __________________________`
  },
  {
    id: "affidavit",
    name: "General Affidavit",
    description: "Multi-purpose legal declaration",
    iconBg: "bg-green-100 dark:bg-green-900/30",
    iconColor: "text-green-600 dark:text-green-400",
    fields: [
      {
        id: "affiant_name",
        type: "text",
        label: "Affiant Name",
        placeholder: "Your full name"
      },
      {
        id: "affiant_address",
        type: "textarea",
        label: "Affiant Address",
        placeholder: "Your complete address"
      },
      {
        id: "affiant_age",
        type: "text",
        label: "Affiant Age",
        placeholder: "Your age"
      },
      {
        id: "purpose",
        type: "select",
        label: "Purpose of Affidavit",
        placeholder: "Select purpose",
        options: [
          { value: "residence", label: "Proof of Residence" },
          { value: "income", label: "Income Declaration" },
          { value: "name", label: "Name Change" },
          { value: "identity", label: "Identity Proof" },
          { value: "other", label: "Other Purpose" }
        ]
      },
      {
        id: "statement",
        type: "textarea",
        label: "Affidavit Statement",
        placeholder: "Write your declaration statement here"
      },
      {
        id: "place",
        type: "text",
        label: "Place",
        placeholder: "Place of execution"
      },
      {
        id: "date",
        type: "date",
        label: "Date",
        placeholder: "Date of execution"
      }
    ],
    content: `AFFIDAVIT

I, {{affiant_name}}, son/daughter of _____________, aged {{affiant_age}} years, residing at {{affiant_address}}, do hereby solemnly affirm and state on oath as follows:

1. That I am the deponent of this affidavit and am fully competent to swear this affidavit.

2. That I am a citizen of India and hold valid identity and address proofs.

3. {{statement}}

4. That I make this solemn declaration conscientiously believing the same to be true and by virtue of the provisions of the Oaths Act, 1969.

5. That the contents of this affidavit are true and correct to the best of my knowledge, information, and belief. Nothing material has been concealed therefrom.

DEPONENT

VERIFICATION:

Verified at {{place}} on this {{date}} that the contents of the above affidavit are true and correct to the best of my knowledge and belief. No part of it is false and nothing material has been concealed therefrom.

DEPONENT`
  },
  {
    id: "will",
    name: "Will",
    description: "Last will and testament",
    iconBg: "bg-amber-100 dark:bg-amber-900/30",
    iconColor: "text-amber-600 dark:text-amber-400",
    fields: [
      {
        id: "testator_name",
        type: "text",
        label: "Testator Name",
        placeholder: "Your full name"
      },
      {
        id: "testator_address",
        type: "textarea",
        label: "Testator Address",
        placeholder: "Your complete address"
      },
      {
        id: "testator_age",
        type: "text",
        label: "Testator Age",
        placeholder: "Your age"
      },
      {
        id: "executor_name",
        type: "text",
        label: "Executor Name",
        placeholder: "Full name of executor"
      },
      {
        id: "executor_address",
        type: "textarea",
        label: "Executor Address",
        placeholder: "Complete address of executor"
      },
      {
        id: "executor_relation",
        type: "text",
        label: "Relation with Executor",
        placeholder: "Your relationship with executor"
      },
      {
        id: "assets_declaration",
        type: "textarea",
        label: "Assets Declaration",
        placeholder: "List and description of your assets"
      },
      {
        id: "beneficiaries",
        type: "textarea",
        label: "Beneficiaries and Bequests",
        placeholder: "Names of beneficiaries and what they will receive"
      },
      {
        id: "date",
        type: "date",
        label: "Date",
        placeholder: "Date of execution"
      },
      {
        id: "place",
        type: "text",
        label: "Place",
        placeholder: "Place of execution"
      }
    ],
    content: `LAST WILL AND TESTAMENT

I, {{testator_name}}, son/daughter of _____________, aged {{testator_age}} years, residing at {{testator_address}}, being of sound mind and memory, do hereby make, publish and declare this to be my Last Will and Testament, hereby revoking all Wills and Codicils heretofore made by me.

1. APPOINTMENT OF EXECUTOR:
   I hereby appoint {{executor_name}}, residing at {{executor_address}}, who is my {{executor_relation}}, as the Executor of this, my Last Will and Testament.

2. DECLARATION OF ASSETS:
   At the time of making this Will, I own the following assets:
   {{assets_declaration}}

3. DISPOSITION OF ASSETS:
   I hereby give, devise, and bequeath my assets as follows:
   {{beneficiaries}}

4. RESIDUARY CLAUSE:
   All the rest, residue, and remainder of my property, both real and personal, of whatever kind and wherever situated, which I may own or have the right to dispose of at the time of my death, I give, devise, and bequeath to _____________.

5. INTERPRETATION:
   If any provision of this Will is held to be invalid or unenforceable, the remainder of this Will shall nonetheless continue in full force and effect.

IN WITNESS WHEREOF, I have hereunto set my hand to this, my Last Will and Testament, which consists of ___ pages, on this {{date}} at {{place}}, in the presence of the undersigned witnesses, who witnessed and subscribed this Will at my request, and in my presence, and in the presence of each other.

__________________________
TESTATOR: {{testator_name}}

SIGNED, PUBLISHED, AND DECLARED by the above-named Testator as and for his/her Last Will and Testament, in our presence, and we, at his/her request and in his/her presence, and in the presence of each other, have hereunto subscribed our names as witnesses.

WITNESSES:
1. Name: __________________________ Signature: __________________________
   Address: ______________________________________________________________

2. Name: __________________________ Signature: __________________________
   Address: ______________________________________________________________`
  },
  {
    id: "power-of-attorney",
    name: "Power of Attorney",
    description: "Legal authorization document",
    iconBg: "bg-rose-100 dark:bg-rose-900/30",
    iconColor: "text-rose-600 dark:text-rose-400",
    fields: [
      {
        id: "principal_name",
        type: "text",
        label: "Principal Name",
        placeholder: "Your full name"
      },
      {
        id: "principal_address",
        type: "textarea",
        label: "Principal Address",
        placeholder: "Your complete address"
      },
      {
        id: "attorney_name",
        type: "text",
        label: "Attorney Name",
        placeholder: "Full name of attorney"
      },
      {
        id: "attorney_address",
        type: "textarea",
        label: "Attorney Address",
        placeholder: "Complete address of attorney"
      },
      {
        id: "attorney_relation",
        type: "text",
        label: "Relation with Attorney",
        placeholder: "Your relationship with attorney"
      },
      {
        id: "poa_type",
        type: "select",
        label: "Type of Power of Attorney",
        placeholder: "Select type",
        options: [
          { value: "general", label: "General Power of Attorney" },
          { value: "special", label: "Special Power of Attorney" },
          { value: "healthcare", label: "Healthcare Power of Attorney" },
          { value: "financial", label: "Financial Power of Attorney" }
        ]
      },
      {
        id: "powers_granted",
        type: "textarea",
        label: "Powers Granted",
        placeholder: "Specific powers being granted to the attorney"
      },
      {
        id: "effective_date",
        type: "date",
        label: "Effective Date",
        placeholder: "Date when POA becomes effective"
      },
      {
        id: "termination_date",
        type: "date",
        label: "Termination Date (if any)",
        placeholder: "Date when POA terminates (if applicable)"
      },
      {
        id: "place",
        type: "text",
        label: "Place",
        placeholder: "Place of execution"
      }
    ],
    content: `POWER OF ATTORNEY

KNOW ALL MEN BY THESE PRESENTS THAT I, {{principal_name}}, son/daughter of _____________, residing at {{principal_address}}, do hereby appoint, nominate, and constitute {{attorney_name}}, son/daughter of _____________, residing at {{attorney_address}}, who is my {{attorney_relation}}, as my true and lawful ATTORNEY to act in my name and on my behalf and to do or execute all or any of the acts or things hereinafter mentioned, that is to say:

1. TYPE OF POWER OF ATTORNEY:
   This document constitutes a {{poa_type}}.

2. EFFECTIVE DATE AND DURATION:
   This Power of Attorney shall come into effect on {{effective_date}} and shall continue until {{termination_date}} or until revoked by me, whichever is earlier.

3. POWERS GRANTED:
   I authorize my attorney to do the following acts and things on my behalf:
   {{powers_granted}}

4. RATIFICATION:
   I hereby ratify and confirm and agree to ratify and confirm whatsoever my said Attorney shall lawfully do or cause to be done by virtue of these presents.

5. REVOCATION:
   This Power of Attorney may be revoked by me at any time by executing a written revocation and delivering a copy to my Attorney and to third parties who have relied on this document.

IN WITNESS WHEREOF, I have signed this Power of Attorney on this {{effective_date}} at {{place}}.

__________________________
PRINCIPAL: {{principal_name}}

SIGNED AND DELIVERED by the within named Principal {{principal_name}} in the presence of:

WITNESSES:
1. Name: __________________________ Signature: __________________________
   Address: ______________________________________________________________

2. Name: __________________________ Signature: __________________________
   Address: ______________________________________________________________

ACCEPTED AND AGREED:

__________________________
ATTORNEY: {{attorney_name}}`
  },
  {
    id: "nda",
    name: "Non-Disclosure Agreement",
    description: "Confidentiality agreement",
    iconBg: "bg-purple-100 dark:bg-purple-900/30",
    iconColor: "text-purple-600 dark:text-purple-400",
    fields: [
      {
        id: "disclosing_party",
        type: "text",
        label: "Disclosing Party",
        placeholder: "Name of the disclosing party"
      },
      {
        id: "disclosing_address",
        type: "textarea",
        label: "Disclosing Party Address",
        placeholder: "Address of disclosing party"
      },
      {
        id: "receiving_party",
        type: "text",
        label: "Receiving Party",
        placeholder: "Name of the receiving party"
      },
      {
        id: "receiving_address",
        type: "textarea",
        label: "Receiving Party Address",
        placeholder: "Address of receiving party"
      },
      {
        id: "purpose",
        type: "textarea",
        label: "Purpose of Disclosure",
        placeholder: "Purpose for which confidential information is shared"
      },
      {
        id: "confidential_info",
        type: "textarea",
        label: "Confidential Information Description",
        placeholder: "Description of confidential information covered"
      },
      {
        id: "term",
        type: "select",
        label: "Term of Agreement (years)",
        placeholder: "Select term",
        options: [
          { value: "1", label: "1 year" },
          { value: "2", label: "2 years" },
          { value: "3", label: "3 years" },
          { value: "5", label: "5 years" }
        ]
      },
      {
        id: "effective_date",
        type: "date",
        label: "Effective Date",
        placeholder: "Date when agreement becomes effective"
      },
      {
        id: "governing_law",
        type: "text",
        label: "Governing Law",
        placeholder: "State/jurisdiction whose law governs agreement"
      }
    ],
    content: `NON-DISCLOSURE AGREEMENT

THIS NON-DISCLOSURE AGREEMENT ("Agreement") is made and entered into on {{effective_date}} by and between:

{{disclosing_party}}, having its principal place of business at {{disclosing_address}} (hereinafter referred to as the "Disclosing Party"),

AND

{{receiving_party}}, having its principal place of business at {{receiving_address}} (hereinafter referred to as the "Receiving Party").

The Disclosing Party and the Receiving Party are collectively referred to as the "Parties" and individually as a "Party".

WHEREAS, the Parties wish to explore a potential business relationship concerning {{purpose}} (the "Purpose");

AND WHEREAS, in connection with the Purpose, the Disclosing Party may disclose to the Receiving Party certain confidential and proprietary information;

NOW, THEREFORE, in consideration of the mutual covenants contained herein, the Parties agree as follows:

1. CONFIDENTIAL INFORMATION:
   "Confidential Information" means any information disclosed by the Disclosing Party to the Receiving Party, either directly or indirectly, in writing, orally or by inspection of tangible objects, including without limitation: {{confidential_info}}

2. OBLIGATIONS OF RECEIVING PARTY:
   a) The Receiving Party shall hold the Confidential Information in strict confidence and shall not disclose it to any third party without prior written consent of the Disclosing Party.
   b) The Receiving Party shall use the Confidential Information solely for the Purpose.
   c) The Receiving Party shall protect the Confidential Information with at least the same degree of care that it uses to protect its own confidential information, but no less than reasonable care.
   d) The Receiving Party shall limit access to the Confidential Information to its employees, consultants, and agents who need to know such information for the Purpose and who are bound by obligations of confidentiality at least as restrictive as those contained herein.

3. TERM AND TERMINATION:
   This Agreement shall commence on the Effective Date and shall continue for a period of {{term}} years thereafter, or until terminated by either Party with thirty (30) days' prior written notice.

4. GOVERNING LAW:
   This Agreement shall be governed by and construed in accordance with the laws of {{governing_law}}.

5. ENTIRE AGREEMENT:
   This Agreement constitutes the entire understanding between the Parties concerning the subject matter hereof and supersedes all prior discussions, agreements, and representations.

IN WITNESS WHEREOF, the Parties have executed this Agreement as of the Effective Date.

__________________________
DISCLOSING PARTY: {{disclosing_party}}
By: __________________________ (Authorized Signatory)

__________________________
RECEIVING PARTY: {{receiving_party}}
By: __________________________ (Authorized Signatory)`
  }
];
