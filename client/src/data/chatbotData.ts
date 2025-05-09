export type ChatbotResponse = {
  answer: string;
  acts?: string[];
  relatedQuestions?: string[];
  sources?: { name: string; url: string }[];
};

export type ChatbotData = {
  question: string;
  keywords: string[];
  response: ChatbotResponse;
};

export const chatbotData: ChatbotData[] = [
  {
    question: "How do I register a property in Delhi?",
    keywords: ["property", "registration", "delhi", "register"],
    response: {
      answer: "To register a property in Delhi, follow these steps:\n\n1. Prepare the sale deed and get it stamped\n2. Visit the Sub-Registrar's office in the area where the property is located\n3. Submit the sale deed along with two passport-sized photographs of buyer and seller\n4. Provide address and identity proof of both parties\n5. Pay the registration fee (typically 1% of the property value)\n6. Get the document registered and obtain the receipt",
      acts: ["Registration Act, 1908", "Transfer of Property Act, 1882"],
      relatedQuestions: [
        "What are the stamp duty rates in Delhi?",
        "How long does property registration take in Delhi?",
        "What documents are required for property registration?"
      ],
      sources: [
        { name: "Delhi Revenue Department", url: "#" },
        { name: "Ministry of Housing and Urban Affairs", url: "#" }
      ]
    }
  },
  {
    question: "What are the grounds for divorce in India?",
    keywords: ["divorce", "grounds", "marriage"],
    response: {
      answer: "In India, divorce can be sought on the following grounds under the Hindu Marriage Act and Special Marriage Act:\n\n1. Cruelty (physical or mental)\n2. Adultery\n3. Desertion for a continuous period of at least 2 years\n4. Conversion to another religion\n5. Unsoundness of mind or mental disorder\n6. Communicable venereal disease\n7. Renunciation of the world\n8. Presumption of death (missing for at least 7 years)\n9. Mutual consent (requires one year of separation)\n10. No resumption of cohabitation after a decree of judicial separation\n\nMuslims, Christians, Parsis, and Jews are governed by their personal laws which may have different grounds.",
      acts: ["Hindu Marriage Act, 1955", "Special Marriage Act, 1954", "Dissolution of Muslim Marriages Act, 1939"],
      relatedQuestions: [
        "How long does divorce take in India?",
        "What is mutual consent divorce?",
        "How is alimony calculated in India?"
      ],
      sources: [
        { name: "Supreme Court of India", url: "#" },
        { name: "Family Court Resources", url: "#" }
      ]
    }
  },
  {
    question: "What is the process for filing an FIR?",
    keywords: ["FIR", "police", "complaint", "criminal"],
    response: {
      answer: "To file a First Information Report (FIR) in India:\n\n1. Visit the police station that has jurisdiction over the area where the crime occurred\n2. Narrate the incident to the officer in charge, who will record it in writing\n3. Read the FIR carefully before signing it, ensuring all details are correct\n4. Collect a free copy of the FIR, which is your right under Section 154 of CrPC\n5. Note the FIR number for future reference\n\nIf the police refuse to register an FIR, you can:\n- Approach the Superintendent of Police with a written complaint\n- File a complaint before the Judicial Magistrate under Section 156(3) of CrPC\n- File a complaint on the CCTNS (Crime and Criminal Tracking Network System) online portal",
      acts: ["Code of Criminal Procedure, 1973", "Indian Penal Code, 1860"],
      relatedQuestions: [
        "Can I file an FIR online?",
        "What happens after filing an FIR?",
        "Can an FIR be filed against an unknown person?"
      ],
      sources: [
        { name: "National Crime Records Bureau", url: "#" },
        { name: "Ministry of Home Affairs", url: "#" }
      ]
    }
  },
  {
    question: "What are the rights of a tenant in India?",
    keywords: ["tenant", "rent", "rental", "rented", "rights"],
    response: {
      answer: "Tenants in India have the following rights, although they may vary slightly by state:\n\n1. Right to receive a proper rent receipt\n2. Right to basic amenities like water, electricity, and sanitation\n3. Right to peaceful possession without interference from the landlord\n4. Right to proper notice period before eviction (typically 30-90 days)\n5. Right to recover security deposit upon vacating the premises\n6. Right to essential repairs and maintenance\n7. Right to written documentation (rent agreement)\n8. Protection against arbitrary rent increases (in states with Rent Control Acts)\n\nRental laws in India are primarily state subjects, so specific rights can vary based on local legislation.",
      acts: ["Transfer of Property Act, 1882", "State-specific Rent Control Acts"],
      relatedQuestions: [
        "How can a landlord legally evict a tenant?",
        "Is a rental agreement mandatory?",
        "Can a landlord increase rent during the lease period?"
      ],
      sources: [
        { name: "Ministry of Housing and Urban Affairs", url: "#" },
        { name: "State Rental Housing Authority", url: "#" }
      ]
    }
  },
  {
    question: "What is the procedure for filing a consumer complaint?",
    keywords: ["consumer", "complaint", "consumer court", "consumer forum"],
    response: {
      answer: "To file a consumer complaint in India:\n\n1. First approach the business/service provider with your grievance\n2. If unsatisfied, draft a formal consumer complaint including your details, the issue, evidence, and relief sought\n3. File the complaint at the appropriate consumer forum based on the value of goods/services:\n   - District Commission: Up to ₹1 crore\n   - State Commission: ₹1 crore to ₹10 crores\n   - National Commission: Above ₹10 crores\n4. Pay the required nominal fee (varies based on claim amount)\n5. Attend hearings as scheduled by the consumer forum\n\nYou can also file complaints online through the National Consumer Helpline or e-daakhil portal.",
      acts: ["Consumer Protection Act, 2019"],
      relatedQuestions: [
        "What is the time limit for filing a consumer complaint?",
        "Can I file a consumer complaint without a lawyer?",
        "How long does it take to resolve a consumer dispute?"
      ],
      sources: [
        { name: "National Consumer Disputes Redressal Commission", url: "#" },
        { name: "National Consumer Helpline", url: "#" }
      ]
    }
  },
  {
    question: "What are my rights if I'm arrested?",
    keywords: ["arrest", "arrested", "detention", "rights", "police custody"],
    response: {
      answer: "If you are arrested in India, you have the following fundamental rights:\n\n1. Right to know the grounds of arrest (Section 50 of CrPC)\n2. Right to be produced before a magistrate within 24 hours of arrest (Article 22 of Constitution)\n3. Right to consult and be defended by a lawyer of your choice\n4. Right to inform a relative or friend about your arrest\n5. Right to free legal aid if you cannot afford a lawyer\n6. Right to remain silent and not be compelled to be a witness against yourself\n7. Right to medical examination in case of injuries\n8. Right against custodial violence or torture\n9. Right to bail (depending on the nature of the offense)\n10. Right to humane treatment in custody",
      acts: ["Constitution of India (Articles 20, 21, 22)", "Code of Criminal Procedure, 1973", "D.K. Basu Guidelines by Supreme Court"],
      relatedQuestions: [
        "Can police arrest without a warrant?",
        "What is anticipatory bail?",
        "What is habeas corpus?"
      ],
      sources: [
        { name: "Supreme Court of India", url: "#" },
        { name: "National Human Rights Commission", url: "#" }
      ]
    }
  },
  {
    question: "How do I draft a will?",
    keywords: ["will", "testament", "inheritance", "property distribution"],
    response: {
      answer: "To draft a legally valid will in India:\n\n1. Start with a clear declaration that this is your last will and testament\n2. Include your personal details (name, address, age)\n3. Clearly identify all beneficiaries with their full names and relationships to you\n4. Describe all properties and assets in detail\n5. Clearly specify who gets what property/asset\n6. Appoint an executor who will carry out your wishes\n7. Date and sign the will in the presence of at least two witnesses\n8. Have the witnesses sign as well (witnesses should not be beneficiaries)\n9. Consider registering the will (optional but recommended)\n\nIt's advisable to consult a lawyer to ensure your will meets all legal requirements and is free from ambiguities.",
      acts: ["Indian Succession Act, 1925", "Hindu Succession Act, 1956", "Muslim Personal Law (Shariat) Application Act, 1937"],
      relatedQuestions: [
        "Is registration of a will mandatory?",
        "Can I change my will later?",
        "Who can be a witness to a will?"
      ],
      sources: [
        { name: "Law Commission of India", url: "#" },
        { name: "Ministry of Law and Justice", url: "#" }
      ]
    }
  },
  {
    question: "What are the different types of property ownership?",
    keywords: ["property ownership", "types of ownership", "property title"],
    response: {
      answer: "In India, the main types of property ownership are:\n\n1. Freehold Ownership: Complete ownership rights with no restrictions on usage, transfer, or inheritance\n\n2. Leasehold Ownership: Temporary right to use property for a specific period based on a lease agreement\n\n3. Co-operative Society Ownership: Members own shares in a society rather than directly owning property units\n\n4. Condominium/Apartment Ownership: Exclusive ownership of an apartment unit plus undivided ownership share in common areas\n\n5. Joint Ownership: Multiple people owning property together, which can be:\n   - Joint Tenancy (with right of survivorship)\n   - Tenancy in Common (with defined shares)\n\n6. Hindu Undivided Family Property: Ancestral property owned collectively by all members of an HUF",
      acts: ["Transfer of Property Act, 1882", "Registration Act, 1908", "Co-operative Societies Act"],
      relatedQuestions: [
        "What is the difference between freehold and leasehold property?",
        "How is ancestral property divided?",
        "What are the rights of co-owners of property?"
      ],
      sources: [
        { name: "Ministry of Housing and Urban Affairs", url: "#" },
        { name: "Real Estate Regulatory Authority", url: "#" }
      ]
    }
  },
  {
    question: "What are the laws regarding child custody in India?",
    keywords: ["child", "custody", "divorce", "guardianship"],
    response: {
      answer: "Child custody laws in India prioritize the welfare of the child above all else. Key aspects include:\n\n1. Types of Custody:\n   - Physical Custody: Where the child resides\n   - Legal Custody: Decision-making authority for the child\n   - Joint Custody: Shared responsibilities between parents\n   - Sole Custody: One parent has primary custody\n\n2. Factors Courts Consider:\n   - Child's age and gender\n   - Child's preferences (if old enough to express)\n   - Parents' ability to provide care\n   - Parents' character and behavior\n   - Continuity and stability in the child's life\n   - Parents' willingness to support the child's relationship with the other parent\n\n3. General Principles:\n   - For children under 5, custody is generally given to the mother (Tender Years Doctrine)\n   - Siblings are usually kept together\n   - Non-custodial parents have visitation rights\n\nCustody arrangements can be modified if circumstances change significantly.",
      acts: ["Guardians and Wards Act, 1890", "Hindu Minority and Guardianship Act, 1956", "Muslim Personal Law"],
      relatedQuestions: [
        "Can grandparents get custody of grandchildren?",
        "How is child support determined in India?",
        "Can I get custody if I live in another country?"
      ],
      sources: [
        { name: "Family Court Resources", url: "#" },
        { name: "Supreme Court of India Judgments", url: "#" }
      ]
    }
  },
  {
    question: "What is the difference between IPC and CrPC?",
    keywords: ["IPC", "CrPC", "criminal law", "code", "procedure"],
    response: {
      answer: "The Indian Penal Code (IPC) and Code of Criminal Procedure (CrPC) differ in the following ways:\n\n1. Purpose:\n   - IPC: Defines crimes and prescribes punishments (substantive law)\n   - CrPC: Outlines the procedure for investigation, trial, and punishment (procedural law)\n\n2. Content:\n   - IPC: Contains definitions of offenses like murder, theft, assault, etc., and their penalties\n   - CrPC: Contains procedures for FIR registration, arrest, bail, trial, appeal, etc.\n\n3. Function:\n   - IPC: Answers 'what is the crime and what is the punishment'\n   - CrPC: Answers 'how to investigate, prosecute, and try the accused'\n\n4. Enactment:\n   - IPC: Enacted in 1860\n   - CrPC: Current version enacted in 1973 (replacing the old 1898 code)\n\nSimply put, IPC tells what acts are criminal, while CrPC explains how to deal with those crimes procedurally.",
      acts: ["Indian Penal Code, 1860", "Code of Criminal Procedure, 1973"],
      relatedQuestions: [
        "What are cognizable and non-cognizable offenses?",
        "What is the difference between bailable and non-bailable offenses?",
        "What are summons and warrant cases?"
      ],
      sources: [
        { name: "Ministry of Law and Justice", url: "#" },
        { name: "Legal Services Authority", url: "#" }
      ]
    }
  }
];
