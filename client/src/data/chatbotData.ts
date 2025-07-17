export type ChatbotResponse = {
  answer: string;
  acts?: string[];
  relatedQuestions?: string[];
  sources?: { name: string; url: string }[];
  timestamp?: string;
};

export type ChatbotData = {
  question: string;
  keywords: string[];
  response: ChatbotResponse;
};

// Helper function to generate timestamp
const generateTimestamp = (): string => {
  return new Date().toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
};

export const chatbotData: ChatbotData[] = [
  {
    question: "How do I register a property in Delhi?",
    keywords: ["property", "registration", "delhi", "register", "sale deed", "sub-registrar", "stamp duty", "property transfer", "immovable property", "property documents", "real estate", "registry", "property papers"],
    response: {
      answer: "To register a property in Delhi, follow these steps:\n\n1. Prepare the sale deed and get it stamped\n2. Visit the Sub-Registrar's office in the area where the property is located\n3. Submit the sale deed along with two passport-sized photographs of buyer and seller\n4. Provide address and identity proof of both parties\n5. Pay the registration fee (typically 1% of the property value)\n6. Get the document registered and obtain the receipt\n\nNote that as per the Registration Act, 1908, registration of property documents is mandatory for all immovable property transactions valued at ₹100 or more.",
      acts: ["Registration Act, 1908", "Transfer of Property Act, 1882", "Delhi Stamp Act, 2007"],
      relatedQuestions: [
        "What are the stamp duty rates in Delhi?",
        "How long does property registration take in Delhi?",
        "What documents are required for property registration?",
        "Can property registration be done online in Delhi?"
      ],
      sources: [
        { name: "Delhi Revenue Department", url: "https://revenue.delhi.gov.in" },
        { name: "Ministry of Housing and Urban Affairs", url: "https://mohua.gov.in" },
        { name: "Delhi Sub-Registrar Office", url: "https://delhi.gov.in/sub-registrar-offices" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What are the grounds for divorce in India?",
    keywords: ["divorce", "grounds", "marriage", "separation", "legal separation", "mutual consent", "matrimonial dispute", "family court", "judicial separation", "conjugal rights", "maintenance", "alimony", "matrimonial relief", "marriage dissolution", "marriage counseling"],
    response: {
      answer: "In India, divorce can be sought on the following grounds under the Hindu Marriage Act and Special Marriage Act:\n\n1. Cruelty (physical or mental)\n2. Adultery\n3. Desertion for a continuous period of at least 2 years\n4. Conversion to another religion\n5. Unsoundness of mind or mental disorder\n6. Communicable venereal disease\n7. Renunciation of the world\n8. Presumption of death (missing for at least 7 years)\n9. Mutual consent (requires one year of separation)\n10. No resumption of cohabitation after a decree of judicial separation\n11. Failure to comply with a decree of restitution of conjugal rights\n\nFor Muslims, divorce grounds are governed by the Dissolution of Muslim Marriages Act, which includes similar grounds along with additional religion-specific provisions.",
      acts: ["Hindu Marriage Act, 1955", "Special Marriage Act, 1954", "Dissolution of Muslim Marriages Act, 1939", "Indian Divorce Act, 1869"],
      relatedQuestions: [
        "How long does divorce take in India?",
        "What is mutual consent divorce?",
        "How is alimony calculated in India?",
        "What is the 498A law in divorce cases?",
        "Can divorce be denied if one spouse doesn't consent?"
      ],
      sources: [
        { name: "Supreme Court of India", url: "https://main.sci.gov.in" },
        { name: "Family Court Resources", url: "https://districts.ecourts.gov.in/family-courts" },
        { name: "Legal Services Authority", url: "https://nalsa.gov.in" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What is the process for filing an FIR?",
    keywords: ["FIR", "police", "complaint", "criminal", "first information report", "police station", "crime report", "cognizable offense", "investigation", "criminal procedure", "law enforcement", "legal complaint", "crime reporting", "police jurisdiction", "criminal case", "zero FIR"],
    response: {
      answer: "To file a First Information Report (FIR) in India:\n\n1. Visit the police station that has jurisdiction over the area where the crime occurred\n2. Narrate the incident to the officer in charge, who will record it in writing\n3. Read the FIR carefully before signing it, ensuring all details are correct\n4. Collect a free copy of the FIR, which is your right under Section 154 of CrPC\n5. Note the FIR number for future reference\n\nIf the police refuse to register an FIR, you can:\n\n1. Approach the Superintendent of Police or other higher authorities\n2. File a complaint with the Judicial Magistrate under Section 156(3) of CrPC\n3. File a complaint on the official online portal of the respective state police\n\nRemember that under Section 154 of CrPC, police officers are legally bound to register an FIR if the information discloses a cognizable offense.",
      acts: ["Code of Criminal Procedure, 1973 (Sections 154, 156, 157)", "Indian Penal Code, 1860", "Police Act, 1861"],
      relatedQuestions: [
        "Can I file an FIR online?",
        "What happens after filing an FIR?",
        "Can an FIR be filed against an unknown person?",
        "What is the difference between an FIR and a police complaint?",
        "Can an FIR be cancelled once filed?"
      ],
      sources: [
        { name: "National Crime Records Bureau", url: "https://ncrb.gov.in" },
        { name: "Ministry of Home Affairs", url: "https://mha.gov.in" },
        { name: "National Police Portal", url: "https://digitalpolice.gov.in" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What are the rights of a tenant in India?",
    keywords: ["tenant", "rent", "rental", "rented", "rights", "landlord", "lease agreement", "rental contract", "security deposit", "eviction", "notice period", "rental property", "tenancy", "rental laws", "lease", "paying guest", "maintenance", "house rent", "apartment rent", "tenant protection"],
    response: {
      answer: "Tenants in India have the following rights, although they may vary slightly by state:\n\n1. Right to receive a proper rent receipt\n2. Right to basic amenities like water, electricity, and sanitation\n3. Right to peaceful possession without interference from the landlord\n4. Right to proper notice period before eviction (typically 30-90 days)\n5. Right to recover security deposit upon vacating the premises\n6. Right to essential repairs and maintenance\n7. Right to not be evicted without due process of law\n8. Right to privacy and protection against illegal entry by the landlord\n9. Right to receive a copy of the rental agreement\n10. Right to challenge unfair rent increases in rent control areas\n\nThese rights are primarily governed by the Transfer of Property Act, 1882 and various state-specific Rent Control Acts. The new Model Tenancy Act, 2021 (if adopted by states) provides additional protections including written agreements, limited security deposits, and dispute resolution mechanisms.",
      acts: ["Transfer of Property Act, 1882", "Model Tenancy Act, 2021", "State-specific Rent Control Acts"],
      relatedQuestions: [
        "How can a landlord legally evict a tenant?",
        "Is a rental agreement mandatory?",
        "Can a landlord increase rent during the lease period?",
        "What is the maximum security deposit allowed by law?",
        "What is the notice period for vacating a rented property?"
      ],
      sources: [
        { name: "Ministry of Housing and Urban Affairs", url: "https://mohua.gov.in" },
        { name: "State Rental Housing Authority", url: "https://housing.gov.in" },
        { name: "Legal Services Authority", url: "https://nalsa.gov.in/services/legal-aid/advice" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What is the procedure for filing a consumer complaint?",
    keywords: ["consumer", "complaint", "consumer court", "consumer forum", "consumer protection", "consumer rights", "defective product", "deficient service", "consumer dispute", "NCDRC", "consumer redressal", "product complaint", "service complaint", "consumer grievance", "consumer case", "unfair trade practice", "misleading advertisement", "online shopping complaint"],
    response: {
      answer: "To file a consumer complaint in India:\n\n1. First approach the business/service provider with your grievance\n2. If unsatisfied, draft a formal consumer complaint including your details, the issue, evidence, and relief sought\n3. File the complaint at the appropriate consumer forum based on the value of goods/services:\n   - District Commission: Up to ₹1 crore\n   - State Commission: ₹1 crore to ₹10 crores\n   - National Commission: Above ₹10 crores\n4. Pay the nominal filing fee based on the compensation amount claimed\n5. Attend hearings as scheduled and present your case\n\nAs per the Consumer Protection Act, 2019, complaints can be filed within 2 years from the date of cause of action. E-filing facility is now available through the CONFONET portal. The complaint can be filed by the consumer, any recognized consumer association, multiple consumers with the same interest, or the government.",
      acts: ["Consumer Protection Act, 2019", "Consumer Protection Rules, 2020", "E-Commerce Rules, 2020"],
      relatedQuestions: [
        "What is the time limit for filing a consumer complaint?",
        "Can I file a consumer complaint without a lawyer?",
        "How long does it take to resolve a consumer dispute?",
        "What compensation can I claim in a consumer complaint?",
        "Can I file a consumer complaint against online shopping platforms?"
      ],
      sources: [
        { name: "National Consumer Disputes Redressal Commission", url: "https://ncdrc.nic.in" },
        { name: "National Consumer Helpline", url: "https://consumerhelpline.gov.in" },
        { name: "E-Daakhil Portal", url: "https://edaakhil.nic.in" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What are my rights if I'm arrested?",
    keywords: ["arrest", "arrested", "detention", "rights", "police custody", "bail", "criminal procedure", "legal rights", "law enforcement", "judicial custody", "Miranda rights", "legal representation", "accused rights", "criminal defense", "habeas corpus", "remand", "unlawful detention", "legal counsel"],
    response: {
      answer: "If you are arrested in India, you have the following fundamental rights:\n\n1. Right to know the grounds of arrest (Section 50 of CrPC)\n2. Right to be produced before a magistrate within 24 hours of arrest (Article 22 of Constitution)\n3. Right to consult and be defended by a lawyer of your choice\n4. Right to inform a relative or friend about your arrest\n5. Right to free legal aid if you cannot afford a lawyer\n6. Right to remain silent and not be compelled to be a witness against yourself (Article 20(3) of Constitution)\n7. Right to medical examination by a doctor\n8. Right to be treated with dignity and not be subjected to torture or inhumane treatment\n9. Right to bail (depending on the offense)\n10. Right to meet family members during custody\n\nThese rights are enshrined in the Constitution of India and various Supreme Court judgments, particularly the landmark D.K. Basu v. State of West Bengal case which established guidelines for arrests and detentions.",
      acts: ["Constitution of India (Articles 20, 21, 22)", "Code of Criminal Procedure, 1973 (Sections 41, 50, 56, 57)", "D.K. Basu Guidelines by Supreme Court", "Legal Services Authorities Act, 1987"],
      relatedQuestions: [
        "Can police arrest without a warrant?",
        "What is anticipatory bail?",
        "What is habeas corpus?",
        "What is the maximum period of police custody?",
        "Can a minor be arrested in India?"
      ],
      sources: [
        { name: "Supreme Court of India", url: "https://main.sci.gov.in" },
        { name: "National Human Rights Commission", url: "https://nhrc.nic.in" },
        { name: "Commonwealth Human Rights Initiative", url: "https://humanrightsinitiative.org" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "How do I draft a will?",
    keywords: ["will", "testament", "inheritance", "property distribution", "legal heir", "probate", "executor", "testator", "succession", "estate planning", "bequeath", "witness", "bequest", "will registration", "codicil", "last will", "assets division", "will validity", "intestate", "legal succession"],
    response: {
      answer: "To draft a legally valid will in India:\n\n1. Start with a clear declaration that this is your last will and testament\n2. Include your personal details (name, address, age)\n3. Clearly identify all beneficiaries with their full names and relationships to you\n4. Describe all properties and assets in detail\n5. Clearly specify who gets what property/asset\n6. Appoint an executor who will carry out your wishes\n7. Date and sign the will in the presence of at least two witnesses\n8. Have the witnesses sign with their names and addresses\n9. Consider registering the will (optional but recommended)\n\nImportant legal aspects:\n- A will can be written on plain paper in your own handwriting\n- No stamp paper is required\n- Registration is not mandatory but advisable\n- You must be of sound mind and not under coercion\n- You can change or revoke your will any time during your lifetime\n- Special considerations apply for Muslims under Islamic law\n\nConsult with a legal expert, especially for complex estates or family situations.",
      acts: ["Indian Succession Act, 1925", "Hindu Succession Act, 1956", "Muslim Personal Law (Shariat) Application Act, 1937", "Indian Registration Act, 1908"],
      relatedQuestions: [
        "Is registration of a will mandatory?",
        "Can I change my will later?",
        "Who can be a witness to a will?",
        "What happens if I die without a will?",
        "Can a will be challenged in court?"
      ],
      sources: [
        { name: "Law Commission of India", url: "https://lawcommissionofindia.nic.in" },
        { name: "Ministry of Law and Justice", url: "https://lawmin.gov.in" },
        { name: "High Court Legal Services", url: "https://districts.ecourts.gov.in" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What are the different types of property ownership?",
    keywords: ["property ownership", "types of ownership", "property title", "property rights", "real estate", "land ownership", "freehold", "leasehold", "joint property", "property deed", "title deed", "ancestral property", "self-acquired property", "co-ownership", "property inheritance", "apartment ownership", "land title", "property possession", "co-operative society", "HUF property"],
    response: {
      answer: "In India, the main types of property ownership are:\n\n1. Freehold Ownership: Complete ownership rights with no restrictions on usage, transfer, or inheritance\n\n2. Leasehold Ownership: Temporary right to use property for a specific period based on a lease agreement\n\n3. Co-operative Society Ownership: Members own shares in a society rather than directly owning property units\n\n4. Condominium/Apartment Ownership: Exclusive ownership of an apartment unit plus undivided joint ownership of common areas\n\n5. Joint Ownership: Multiple owners hold property rights together, which can be:\n   - Joint Tenancy: Equal ownership with right of survivorship\n   - Tenancy in Common: Ownership in defined shares without survivorship rights\n\n6. Hindu Undivided Family (HUF) Property: Ancestral property held by the Karta on behalf of family members\n\n7. Trust Property: Held by trustees for the benefit of others\n\n8. Waqf Property: Muslim religious endowment with specific legal regulations\n\nEach type has different legal implications regarding transferability, taxation, inheritance, and regulatory compliance.",
      acts: ["Transfer of Property Act, 1882", "Registration Act, 1908", "Co-operative Societies Act", "Apartment Ownership Act", "Hindu Succession Act, 1956", "Waqf Act, 1995"],
      relatedQuestions: [
        "What is the difference between freehold and leasehold property?",
        "How is ancestral property divided?",
        "What are the rights of co-owners of property?",
        "How do I convert leasehold property to freehold?",
        "Can NRIs own property in India?"
      ],
      sources: [
        { name: "Ministry of Housing and Urban Affairs", url: "https://mohua.gov.in" },
        { name: "Real Estate Regulatory Authority", url: "https://rera.gov.in" },
        { name: "National Housing Bank", url: "https://nhb.org.in" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What are the laws regarding child custody in India?",
    keywords: ["child", "custody", "divorce", "guardianship", "child welfare", "parental rights", "family court", "child support", "visitation rights", "legal guardian", "joint custody", "sole custody", "custody battle", "minor custody", "parenting plan", "custody agreement", "non-custodial parent", "custodial parent", "child's best interest", "custody hearing"],
    response: {
      answer: "Child custody laws in India prioritize the welfare of the child above all else. Key aspects include:\n\n1. Types of Custody:\n   - Physical Custody: Where the child resides\n   - Legal Custody: Decision-making authority for the child\n   - Joint Custody: Shared responsibilities between parents\n   - Sole Custody: One parent has primary custody\n\n2. Factors Courts Consider:\n   - Child's age and gender\n   - Child's preferences (if old enough to express)\n   - Parents' ability to provide care and education\n   - Parents' character and behavior\n   - Continuity of care and established living arrangements\n   - Ability to maintain relationship with extended family\n\n3. Legal Framework by Religion:\n   - Hindu Law: Under Hindu Minority and Guardianship Act, 1956\n   - Muslim Law: Under Shariat principles with father as natural guardian\n   - Christian/Parsi Law: Under Guardians and Wards Act, 1890\n\n4. Recent Judicial Trends:\n   - Increasing preference for joint custody arrangements\n   - Recognition of grandparents' and other relatives' rights\n   - Acknowledgment of mothers' custodial rights\n   - Focus on child's holistic development rather than rigid legal principles",
      acts: ["Guardians and Wards Act, 1890", "Hindu Minority and Guardianship Act, 1956", "Muslim Personal Law", "Juvenile Justice (Care and Protection of Children) Act, 2015"],
      relatedQuestions: [
        "Can grandparents get custody of grandchildren?",
        "How is child support determined in India?",
        "Can I get custody if I live in another country?",
        "At what age can a child decide which parent to live with?",
        "How can I modify a custody arrangement?"
      ],
      sources: [
        { name: "Family Court Resources", url: "https://districts.ecourts.gov.in/family-courts" },
        { name: "Supreme Court of India Judgments", url: "https://main.sci.gov.in/judgments" },
        { name: "National Commission for Protection of Child Rights", url: "https://ncpcr.gov.in" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What is the difference between IPC and CrPC?",
    keywords: ["IPC", "CrPC", "criminal law", "code", "procedure", "penal code", "criminal procedure", "Indian Penal Code", "Code of Criminal Procedure", "substantive law", "procedural law", "criminal offense", "criminal trial", "legal procedure", "criminal justice", "prosecution", "investigation", "arrest procedure", "criminal courts", "bail provisions"],
    response: {
      answer: "The Indian Penal Code (IPC) and Code of Criminal Procedure (CrPC) differ in the following ways:\n\n1. Purpose:\n   - IPC: Defines crimes and prescribes punishments (substantive law)\n   - CrPC: Outlines the procedure for investigation, trial, and punishment (procedural law)\n\n2. Content:\n   - IPC: Contains definitions of offenses like murder, theft, assault, etc., and their penalties\n   - CrPC: Contains procedures for FIR registration, arrest, bail, trial, appeal, execution of sentences, etc.\n\n3. Enactment:\n   - IPC: Enacted in 1860 during British rule\n   - CrPC: Current version enacted in 1973, replacing the 1898 code\n\n4. Structure:\n   - IPC: Divided into 23 chapters with 511 sections\n   - CrPC: Divided into 37 chapters with 484 sections\n\n5. Application:\n   - IPC: Applies to all offenses committed within India\n   - CrPC: Applies to the procedure for administering the IPC and other criminal laws\n\nSimply put, IPC tells us what acts are crimes and their punishments, while CrPC tells us how to investigate these crimes, conduct trials, and execute punishments.",
      acts: ["Indian Penal Code, 1860", "Code of Criminal Procedure, 1973", "Evidence Act, 1872", "Constitution of India"],
      relatedQuestions: [
        "What are cognizable and non-cognizable offenses?",
        "What is the difference between bailable and non-bailable offenses?",
        "What are summons and warrant cases?",
        "What is the difference between FIR and Zero FIR?",
        "What are sessions trials and summary trials?"
      ],
      sources: [
        { name: "Ministry of Law and Justice", url: "https://lawmin.gov.in" },
        { name: "Legal Services Authority", url: "https://nalsa.gov.in" },
        { name: "National Judicial Academy", url: "https://nja.gov.in" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What is Section 138 of Negotiable Instruments Act?",
    keywords: ["cheque bounce", "section 138", "negotiable instruments", "dishonored cheque", "bank cheque", "cheque dishonor", "cheque payment", "criminal liability", "insufficient funds", "banking offense", "financial instrument", "drawer", "payee", "promissory note", "legal notice", "cheque return", "dishonored payment", "banking law", "financial crime", "monetary transaction"],
    response: {
      answer: "Section 138 of the Negotiable Instruments Act, 1881 deals with dishonor of cheques for insufficiency of funds. Key aspects include:\n\n1. Offense Elements:\n   - Drawing a cheque for payment\n   - Dishonor of the cheque due to insufficient funds\n   - Failure by the drawer to make payment within 15 days of receiving the demand notice\n\n2. Legal Process:\n   - The payee must send a written demand notice within 30 days of receiving dishonor information\n   - If payment isn't made within 15 days of notice receipt, a complaint can be filed\n   - Complaint must be filed within one month of the notice period expiry\n\n3. Penalties:\n   - Imprisonment up to two years, or\n   - Fine up to twice the cheque amount, or\n   - Both\n\n4. Recent Amendments and Judgments:\n   - Complaints can be filed at the place where the payee maintains the account\n   - Courts can direct interim compensation (up to 20% of cheque amount)\n   - Option for compounding the offense is available\n\nThe Negotiable Instruments (Amendment) Act, 2018 introduced provisions for interim compensation and specified the place of jurisdiction for filing cases to streamline the process and reduce delays.",
      acts: ["Negotiable Instruments Act, 1881", "Negotiable Instruments (Amendment) Act, 2018", "Banking Regulation Act, 1949"],
      relatedQuestions: [
        "What is the time limit for filing a cheque bounce case?",
        "Can a cheque bounce case be settled out of court?",
        "What happens if a post-dated cheque bounces?",
        "Can criminal charges be filed for cheque bounce?",
        "How to defend a cheque bounce case?"
      ],
      sources: [
        { name: "Reserve Bank of India", url: "https://www.rbi.org.in" },
        { name: "Ministry of Law and Justice", url: "https://lawmin.gov.in" },
        { name: "Indian Courts", url: "https://ecourts.gov.in" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What is the procedure for obtaining a driving license in India?",
    keywords: ["driving license", "driver's license", "DL", "RTO", "learner's license", "motor vehicle", "driving permit", "driver testing", "traffic rules", "road safety", "license renewal", "transport department", "vehicle license", "permanent license", "driving test", "commercial license", "motor vehicles act", "driver qualification", "license validity", "transport authority"],
    response: {
      answer: "The procedure for obtaining a driving license in India involves these steps:\n\n1. Learner's License (LL):\n   - Apply online through Sarathi portal or visit RTO\n   - Submit Form 2 with required documents (proof of age, address, identity, medical certificate)\n   - Pay the fee (approximately ₹200)\n   - Pass a basic knowledge test of traffic rules and signs\n   - Receive Learner's License valid for 6 months\n\n2. Practice Period:\n   - Practice driving for at least 30 days before applying for permanent license\n   - Must drive with a licensed driver when using LL\n\n3. Permanent Driving License:\n   - Apply online or visit RTO after 30 days but before LL expires\n   - Submit Form 4 with required documents\n   - Pay the fee (approximately ₹300-600 depending on license type)\n   - Pass the practical driving test\n   - Collect your driving license\n\n4. Key Rules:\n   - Minimum age: 16 years for below 50cc vehicles, 18 years for others\n   - Commercial vehicle license: Minimum age 20 years\n   - License validity: 20 years or until age 50, whichever is earlier\n   - After 50 years of age, renewal every 5 years\n\nThe Motor Vehicles (Amendment) Act, 2019 has increased penalties for driving without license and introduced provisions for online services and automation of license issuance.",
      acts: ["Motor Vehicles Act, 1988", "Motor Vehicles (Amendment) Act, 2019", "Central Motor Vehicles Rules, 1989"],
      relatedQuestions: [
        "How to renew a driving license in India?",
        "What is the difference between LMV and MCWG license?",
        "Can I convert my foreign driving license to Indian license?",
        "How to get an international driving permit in India?",
        "What documents are required for a commercial driving license?"
      ],
      sources: [
        { name: "Ministry of Road Transport & Highways", url: "https://morth.nic.in" },
        { name: "Parivahan Sewa Portal", url: "https://parivahan.gov.in" },
        { name: "Sarathi Portal", url: "https://sarathi.parivahan.gov.in" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What are my rights as an employee in India?",
    keywords: ["employee rights", "labor laws", "workplace", "employment", "workers rights", "job security", "salary", "working hours", "leave", "termination", "retirement benefits", "maternity benefits", "workplace harassment", "overtime", "minimum wage", "industrial dispute", "gratuity", "provident fund", "ESI", "resignation"],
    response: {
      answer: "As an employee in India, you have the following key rights protected by various labor laws:\n\n1. Working Hours and Leave:\n   - Maximum 48 working hours per week\n   - At least one day off per week\n   - Annual leave with wages after working 240 days in a year\n   - 12 casual/sick leaves and 12 earned/privilege leaves annually\n   - Maternity leave of 26 weeks for the first two children\n   - Paternity leave (in certain organizations and states)\n\n2. Wages and Benefits:\n   - Timely payment of wages\n   - Equal pay for equal work regardless of gender\n   - Minimum wage as per state regulations\n   - Overtime payment at double the regular rate\n   - Provident Fund and gratuity benefits\n   - ESI (medical insurance) benefits if applicable\n\n3. Workplace Rights:\n   - Safe and healthy working conditions\n   - Protection against sexual harassment (POSH Act)\n   - Protection against discrimination based on religion, race, caste, sex, etc.\n   - Right to form or join trade unions\n   - Protection against unfair dismissal\n   - Proper notice period or payment in lieu\n\n4. Social Security:\n   - Employees' Provident Fund (EPF)\n   - Employees' State Insurance (ESI)\n   - Gratuity after 5 years of continuous service\n   - Compensation for work-related injuries or occupational diseases\n\nThe new Labour Codes (when fully implemented) will further consolidate and modernize these rights.",
      acts: [
        "Factories Act, 1948", 
        "Industrial Disputes Act, 1947", 
        "Payment of Wages Act, 1936", 
        "Minimum Wages Act, 1948", 
        "Equal Remuneration Act, 1976", 
        "Maternity Benefit Act, 1961", 
        "Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013",
        "Labour Codes (Code on Wages, 2019; Code on Social Security, 2020; etc.)"
      ],
      relatedQuestions: [
        "What is gratuity and when am I eligible for it?",
        "What constitutes sexual harassment at the workplace?",
        "How much overtime pay am I entitled to?",
        "What is the proper procedure for resignation?",
        "How can I file a complaint against my employer?"
      ],
      sources: [
        { name: "Ministry of Labour and Employment", url: "https://labour.gov.in" },
        { name: "Employees' Provident Fund Organisation", url: "https://epfindia.gov.in" },
        { name: "Employees' State Insurance Corporation", url: "https://esic.nic.in" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "How to file an RTI application?",
    keywords: ["RTI", "right to information", "RTI application", "information request", "public authority", "government information", "transparency", "RTI Act", "first appeal", "central information commission", "public information officer", "PIO", "disclosure", "government documents", "RTI fee", "RTI online", "RTI reply", "information commissioner", "government records", "official documents"],
    response: {
      answer: "To file an RTI (Right to Information) application in India, follow these steps:\n\n1. Identify the Public Authority: Determine which government department or public authority holds the information you seek\n\n2. Prepare the Application:\n   - Write your application in English, Hindi, or local official language\n   - Clearly specify the information requested\n   - Keep questions specific and limited in number\n   - Include your full name and contact details\n\n3. Pay the Fee:\n   - ₹10 for central government departments\n   - State government fees vary (usually ₹10-50)\n   - Payment methods: Cash, postal order, demand draft, or online payment\n   - BPL cardholders are exempt from fees\n\n4. Submit the Application:\n   - In person at the relevant office\n   - By post to the Public Information Officer (PIO)\n   - Online via RTI Portal (for central government)\n   - Through RTI NGOs or Common Service Centers\n\n5. Track and Follow-up:\n   - Keep a copy and acknowledgment receipt\n   - Expect response within 30 days (48 hours for life/liberty matters)\n   - File first appeal if no response or unsatisfactory response\n\nThe RTI Act, 2005 empowers citizens to seek information from public authorities, promoting transparency and accountability in governance.",
      acts: ["Right to Information Act, 2005", "RTI Rules, 2012", "RTI (Amendment) Act, 2019"],
      relatedQuestions: [
        "What information is exempt from RTI?",
        "How to file a first appeal under RTI?",
        "Can RTI be filed against private companies?",
        "What is the penalty for not providing information under RTI?",
        "How to check status of RTI application?"
      ],
      sources: [
        { name: "Department of Personnel & Training", url: "https://dopt.gov.in" },
        { name: "Central Information Commission", url: "https://cic.gov.in" },
        { name: "RTI Online Portal", url: "https://rtionline.gov.in" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What are the tax slabs in India?",
    keywords: ["tax", "income tax", "tax slabs", "tax rates", "tax brackets", "new tax regime", "old tax regime", "income tax return", "tax filing", "tax deduction", "tax exemption", "direct tax", "income tax calculation", "tax saving", "taxable income", "ITR", "tax rebate", "tax assessment", "standard deduction", "tax payment"],
    response: {
      answer: "Income tax slabs in India for FY 2023-24 (AY 2024-25) are as follows:\n\n1. New Tax Regime (Default option):\n   - Up to ₹3 lakh: Nil\n   - ₹3-6 lakh: 5%\n   - ₹6-9 lakh: 10%\n   - ₹9-12 lakh: 15%\n   - ₹12-15 lakh: 20%\n   - Above ₹15 lakh: 30%\n   - Standard deduction of ₹50,000 is available\n   - No major exemptions like HRA, 80C, etc.\n\n2. Old Tax Regime (Optional):\n   - Up to ₹2.5 lakh: Nil\n   - ₹2.5-5 lakh: 5%\n   - ₹5-10 lakh: 20%\n   - Above ₹10 lakh: 30%\n   - Various exemptions and deductions are available (Sec 80C, 80D, HRA, etc.)\n\n3. Additional provisions for both regimes:\n   - Rebate u/s 87A: Tax rebate of up to ₹25,000 for income up to ₹7 lakh (new regime)\n   - Surcharge: 10-37% for income above ₹50 lakh\n   - Health & Education Cess: 4% on income tax amount\n\n4. Senior citizens (60-80 years) and super senior citizens (above 80 years) have higher basic exemption limits in the old regime.\n\nTaxpayers can choose either regime that results in lower tax liability. The Income Tax Department's website offers a tax calculator to compare both regimes.",
      acts: ["Income Tax Act, 1961", "Finance Act, 2023", "Income Tax Rules, 1962"],
      relatedQuestions: [
        "Which tax regime should I choose?",
        "What are the deductions available under Section 80C?",
        "How to calculate income tax on salary?",
        "What is the last date for filing ITR?",
        "How to claim HRA exemption?"
      ],
      sources: [
        { name: "Income Tax Department", url: "https://incometaxindia.gov.in" },
        { name: "Ministry of Finance", url: "https://finmin.nic.in" },
        { name: "Income Tax Calculator", url: "https://incometaxindia.gov.in/Pages/tools/tax-calculator.aspx" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What is the GST rate in India?",
    keywords: ["GST", "goods and services tax", "GST rates", "GST slabs", "input tax credit", "CGST", "SGST", "IGST", "GST exemption", "GST registration", "GST filing", "GST return", "GST invoice", "tax reform", "indirect tax", "GST council", "HSN code", "GST payment", "GST compliance", "taxable supply"],
    response: {
      answer: "GST (Goods and Services Tax) in India has the following rate structure:\n\n1. Main Rate Slabs:\n   - 0% (Exempt): Essential goods like fresh fruits, vegetables, milk, etc.\n   - 5%: Items of mass consumption (packaged food, clothing below ₹1000, etc.)\n   - 12%: Standard rate for processed food, computers, smartphones, etc.\n   - 18%: Standard rate for most goods and services\n   - 28%: Luxury items, sin goods (high-end cars, tobacco, etc.)\n\n2. Special Rates:\n   - 3% for gold, silver, and semi-precious stones\n   - 1.5% for cut and polished diamonds\n   - 0.25% for rough precious and semi-precious stones\n\n3. Cess: Additional compensation cess (1% to 290%) on certain luxury and sin goods\n\n4. Components of GST:\n   - CGST (Central GST): Collected by the central government\n   - SGST/UTGST (State/Union Territory GST): Collected by state/UT government\n   - IGST (Integrated GST): On inter-state transactions\n\n5. Special schemes:\n   - Composition scheme for small businesses\n   - Special provisions for e-commerce operators\n\nThe GST Council periodically reviews and revises the rates. For specific items, the official GST rate finder or HSN code classification should be consulted.",
      acts: ["Central Goods and Services Tax Act, 2017", "Integrated Goods and Services Tax Act, 2017", "State Goods and Services Tax Acts"],
      relatedQuestions: [
        "How to register for GST?",
        "What is input tax credit in GST?",
        "What is the GST filing process?",
        "What is the threshold limit for GST registration?",
        "What are HSN codes in GST?"
      ],
      sources: [
        { name: "GST Council", url: "https://gstcouncil.gov.in" },
        { name: "GST Portal", url: "https://www.gst.gov.in" },
        { name: "CBIC GST Rate Finder", url: "https://cbic-gst.gov.in/gst-goods-services-rates.html" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What are my rights during a house search by police?",
    keywords: ["police search", "house search", "search warrant", "search and seizure", "raid", "police raid", "home search", "police entry", "search rights", "legal search", "illegal search", "warrant", "police procedure", "residence search", "property search", "police investigation", "search protocol", "criminal procedure", "evidence collection", "search authorization"],
    response: {
      answer: "During a house search by police in India, you have the following rights:\n\n1. Warrant Requirement:\n   - Police typically need a search warrant issued by a magistrate\n   - Exceptions exist for emergency situations, reasonable suspicion, or pursuit of suspects\n\n2. During the Search:\n   - Right to see and verify the search warrant\n   - Right to be present during the search\n   - Right to have witnesses present (two or more independent witnesses)\n   - Right to know the purpose of the search\n   - Right to dignity and respect (no unnecessary force or damage)\n   - Right to refuse entry if police lack proper authorization\n\n3. Documentation Rights:\n   - Right to a detailed list (panchnama) of all items seized\n   - Right to sign the seizure list and receive a copy\n   - Right to record the search (video/audio) if it doesn't obstruct police work\n\n4. Women's Special Rights:\n   - Police cannot search a woman except by another woman officer\n   - No male police officer can enter a place where a woman is staying if she doesn't appear in public\n\n5. Legal Remedies:\n   - Right to legal representation\n   - Right to file a complaint for illegal/improper search\n   - Right to challenge the validity of search and seizure in court\n\nThese rights are protected under the Code of Criminal Procedure and various Supreme Court judgments.",
      acts: ["Code of Criminal Procedure, 1973 (Sections 47, 93, 94, 165, 166)", "Indian Evidence Act, 1872", "Constitution of India (Article 21)"],
      relatedQuestions: [
        "Can police search without a warrant?",
        "What should I do if police conduct an illegal search?",
        "Can I refuse entry to police without a warrant?",
        "What time can police conduct house searches?",
        "How to verify if a search warrant is genuine?"
      ],
      sources: [
        { name: "Supreme Court of India", url: "https://main.sci.gov.in" },
        { name: "National Human Rights Commission", url: "https://nhrc.nic.in" },
        { name: "Bureau of Police Research and Development", url: "https://bprd.nic.in" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What is anticipatory bail?",
    keywords: ["anticipatory bail", "bail", "arrest", "section 438", "criminal procedure", "pre-arrest bail", "bail application", "judicial custody", "preventive bail", "crpc", "court protection", "bail order", "bail bond", "criminal law", "custody", "arrest protection", "advance bail", "bail petition", "bail conditions", "court order"],
    response: {
      answer: "Anticipatory bail is a provision under Section 438 of the Code of Criminal Procedure that allows a person to seek bail in anticipation of arrest on accusation of having committed a non-bailable offense. Key points about anticipatory bail:\n\n1. Purpose and Nature:\n   - Provides protection against potential arrest\n   - Can be applied for before or after FIR is filed but before actual arrest\n   - Available for non-bailable offenses only\n   - Discretionary relief granted by Sessions Court or High Court\n\n2. Application Process:\n   - File application at Sessions Court or High Court\n   - Must specify nature of offense and basis for believing arrest is imminent\n   - Court typically issues notice to public prosecutor/police before deciding\n   - Interim protection may be granted pending final decision\n\n3. Considerations by Court:\n   - Nature and gravity of accusations\n   - Applicant's background and possibility of fleeing\n   - Possibility of tampering with evidence or witnesses\n   - Public interest and rights of the complainant\n\n4. Effect of Grant:\n   - If granted, prevents arrest unless bail order is violated\n   - Court may impose conditions on the accused\n   - Can be granted for a limited period or indefinitely\n   - Does not affect investigation process\n\n5. Landmark Judgments:\n   - Shri Gurbaksh Singh Sibbia vs State of Punjab (1980)\n   - Sushila Aggarwal vs State (NCT of Delhi) (2020)\n\nAnticipatory bail is a crucial safeguard against arbitrary arrests and harassment.",
      acts: ["Code of Criminal Procedure, 1973 (Section 438)", "Constitution of India (Article 21)"],
      relatedQuestions: [
        "What is the difference between regular bail and anticipatory bail?",
        "Can anticipatory bail be cancelled?",
        "What conditions can be imposed in anticipatory bail?",
        "Is anticipatory bail available for all offenses?",
        "How long is anticipatory bail valid?"
      ],
      sources: [
        { name: "Supreme Court of India", url: "https://main.sci.gov.in" },
        { name: "High Courts of India", url: "https://highcourtsofindia.nic.in" },
        { name: "Indian Kanoon", url: "https://indiankanoon.org" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What is the difference between a will and a gift deed?",
    keywords: ["will", "gift deed", "inheritance", "property transfer", "testamentary", "estate planning", "property gift", "legal heir", "property document", "succession", "transfer of property", "inter vivos", "legal instrument", "testament", "property rights", "ownership transfer", "property conveyance", "donation deed", "registration", "stamp duty"],
    response: {
      answer: "A Will and a Gift Deed differ in several key aspects:\n\n1. Timing of Transfer:\n   - Will: Takes effect only after the death of the testator (person making the will)\n   - Gift Deed: Takes immediate effect during the lifetime of the donor\n\n2. Transfer of Ownership:\n   - Will: Does not transfer ownership until death; testator retains full rights till death\n   - Gift Deed: Immediately transfers ownership; donor loses all rights over the property\n\n3. Revocability:\n   - Will: Can be revoked or modified any number of times during the testator's lifetime\n   - Gift Deed: Cannot be revoked once executed, except under specific circumstances like fraud\n\n4. Registration Requirements:\n   - Will: Registration is optional (though recommended)\n   - Gift Deed: Registration is mandatory for immovable property under Section 123 of the Transfer of Property Act\n\n5. Acceptance:\n   - Will: No acceptance required by beneficiaries during testator's lifetime\n   - Gift Deed: Must be accepted by the donee during the donor's lifetime\n\n6. Witnesses:\n   - Will: Requires at least two witnesses\n   - Gift Deed: Requires two witnesses for registration but their signatures are not mandatory on the deed itself\n\n7. Stamp Duty:\n   - Will: Nominal stamp duty\n   - Gift Deed: Substantial stamp duty as per state laws (typically 5-10% of property value)\n\n8. Legal Challenges:\n   - Will: More susceptible to legal challenges after death\n   - Gift Deed: Less likely to face challenges if properly executed and registered",
      acts: ["Indian Succession Act, 1925", "Transfer of Property Act, 1882", "Registration Act, 1908", "Indian Stamp Act, 1899"],
      relatedQuestions: [
        "What are the tax implications of a gift deed?",
        "Can a gift deed be cancelled?",
        "Is stamp duty required for a will?",
        "Can I gift ancestral property?",
        "What happens if a will is not registered?"
      ],
      sources: [
        { name: "Law Commission of India", url: "https://lawcommissionofindia.nic.in" },
        { name: "Registration Department", url: "https://igrs.maharashtra.gov.in" },
        { name: "Income Tax Department", url: "https://incometaxindia.gov.in" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What is defamation under Indian law?",
    keywords: ["defamation", "libel", "slander", "criminal defamation", "civil defamation", "defamatory statement", "reputation damage", "IPC 499", "IPC 500", "freedom of speech", "defamation suit", "defamation case", "character assassination", "false statement", "reputation harm", "media defamation", "defamation damages", "press freedom", "truth defense", "fair comment"],
    response: {
      answer: "Defamation under Indian law refers to the act of damaging someone's reputation by making false statements. It is both a civil and criminal offense, characterized by:\n\n1. Types of Defamation:\n   - Civil Defamation: Tort law action seeking damages for reputation harm\n   - Criminal Defamation: Offense under Sections 499 and 500 of the Indian Penal Code\n\n2. Essential Elements:\n   - Publication: The defamatory statement must be communicated to third parties\n   - Identification: The statement must identify or be reasonably understood to refer to the plaintiff\n   - Defamatory Content: Must tend to lower the plaintiff's reputation in the eyes of right-thinking members of society\n   - Falsity: The statement must be false\n   - Injury: Must cause harm to reputation\n\n3. Criminal Defamation (Section 499 IPC):\n   - Punishable with imprisonment up to 2 years, fine, or both (Section 500)\n   - Requires criminal intent (mens rea)\n   - Prosecuted through criminal complaint before magistrate\n\n4. Defenses Against Defamation:\n   - Truth for public good\n   - Fair comment on public matters\n   - Privileged communication\n   - Fair and accurate reporting of public proceedings\n\n5. Recent Developments:\n   - Constitutional validity of criminal defamation upheld in Subramanian Swamy v. Union of India (2016)\n   - Courts increasingly balancing freedom of speech with protection of reputation\n\nNote that online defamation is also covered under the same principles, with additional provisions under the Information Technology Act.",
      acts: ["Indian Penal Code, 1860 (Sections 499, 500)", "Constitution of India (Article 19(1)(a), 19(2))", "Information Technology Act, 2000"],
      relatedQuestions: [
        "What is the difference between civil and criminal defamation?",
        "How to file a defamation case in India?",
        "What damages can be claimed in defamation cases?",
        "Is criticism considered defamation?",
        "How does defamation apply to social media posts?"
      ],
      sources: [
        { name: "Supreme Court of India", url: "https://main.sci.gov.in" },
        { name: "Press Council of India", url: "https://presscouncil.nic.in" },
        { name: "Bar Council of India", url: "https://barcouncilofindia.org" }
      ],
      timestamp: generateTimestamp()
    }
  },
  {
    question: "What is an FIR and how to file it?",
    keywords: ["FIR", "First Information Report", "police complaint", "criminal complaint", "file FIR", "lodge FIR", "police station", "crime report", "victim", "complainant", "criminal case", "police action", "cognizable offense", "non-cognizable", "zero FIR", "investigation", "crime reporting", "police duty", "FIR copy", "police jurisdiction"],
    response: {
      answer: "An FIR (First Information Report) is an official document recording information about a cognizable offense. It sets the criminal justice process in motion.\n\n1. Nature of FIR:\n   - First information of a cognizable offense given to police\n   - Documented under Section 154 of CrPC\n   - Basis for police investigation\n   - Must be signed by the complainant\n\n2. Filing Procedure:\n   - Visit the police station with jurisdiction where the crime occurred\n   - Narrate the incident in detail to the officer in charge\n   - Police will record your statement verbatim\n   - Review the written FIR thoroughly before signing\n   - Obtain a free copy of the FIR (your legal right)\n\n3. Information to Include:\n   - Your personal details (name, address, contact info)\n   - Date, time, and place of the incident\n   - Details of the incident in chronological order\n   - Description of suspects/accused (if known)\n   - Names and addresses of witnesses (if any)\n   - Details of any evidence or items stolen/damaged\n\n4. Alternative Options:\n   - Zero FIR: Can be filed at any police station regardless of jurisdiction\n   - Online FIR: Available in some states for specific offenses\n   - Written Complaint: Submit a written complaint if police refuse to record FIR\n   - Approach Senior Officers: If local police refuse to register FIR\n   - Judicial Magistrate: File a complaint under Section 156(3) of CrPC\n\n5. Important Rights:\n   - Right to receive free copy of FIR\n   - Right to file FIR in any language\n   - Right to have FIR read back to you\n   - Right to know the FIR number",
      acts: ["Code of Criminal Procedure, 1973 (Section 154, 156)", "Supreme Court guidelines in Lalita Kumari v. Govt. of UP (2013)"],
      relatedQuestions: [
        "What is the difference between FIR and police complaint?",
        "Can an FIR be filed online?",
        "What happens after filing an FIR?",
        "Can an FIR be filed anonymously?",
        "What is a Zero FIR?"
      ],
      sources: [
        { name: "National Crime Records Bureau", url: "https://ncrb.gov.in" },
        { name: "Ministry of Home Affairs", url: "https://mha.gov.in" },
        { name: "Supreme Court of India", url: "https://main.sci.gov.in" }
      ],
      timestamp: generateTimestamp()
    }
  }
];