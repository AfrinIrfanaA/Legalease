export type QuizCategory = 'civil' | 'criminal' | 'family' | 'consumer';

export type QuizQuestion = {
  id: string;
  question: string;
  options: { id: string; text: string }[];
  correctOption: string;
  explanation: string;
};

export type QuizData = {
  category: QuizCategory;
  title: string;
  description: string;
  questions: QuizQuestion[];
};

export const quizData: QuizData[] = [
  {
    category: 'civil',
    title: 'Civil Law Basics',
    description: 'Test your knowledge of fundamental civil law concepts in India',
    questions: [
      {
        id: 'civil1',
        question: 'What is the limitation period for filing a suit for recovery of immovable property in India?',
        options: [
          { id: 'a', text: '3 years' },
          { id: 'b', text: '12 years' },
          { id: 'c', text: '30 years' },
          { id: 'd', text: '1 year' }
        ],
        correctOption: 'b',
        explanation: 'Under the Limitation Act, 1963, the limitation period for filing a suit for recovery of immovable property is 12 years from the date the right to sue first accrues.'
      },
      {
        id: 'civil2',
        question: 'What is a "decree" in civil proceedings?',
        options: [
          { id: 'a', text: 'A formal expression of any adjudication which conclusively determines the rights of the parties' },
          { id: 'b', text: 'An order passed by the government regarding civil disputes' },
          { id: 'c', text: 'A judgment that can only be passed by the Supreme Court' },
          { id: 'd', text: 'A document that outlines the procedural steps in a civil case' }
        ],
        correctOption: 'a',
        explanation: 'A decree is a formal expression of an adjudication which conclusively determines the rights of the parties with regard to all or any of the matters in controversy in the suit.'
      },
      {
        id: 'civil3',
        question: 'What legal term refers to a formal written statement by a witness under oath?',
        options: [
          { id: 'a', text: 'Testimony' },
          { id: 'b', text: 'Affidavit' },
          { id: 'c', text: 'Deposition' },
          { id: 'd', text: 'Declaration' }
        ],
        correctOption: 'b',
        explanation: 'An affidavit is a written statement confirmed by oath or affirmation, for use as evidence in court proceedings.'
      },
      {
        id: 'civil4',
        question: 'Which of the following is NOT a valid mode of service of summons in a civil suit?',
        options: [
          { id: 'a', text: 'Personal service to the defendant' },
          { id: 'b', text: 'Service by post' },
          { id: 'c', text: 'Service through social media platforms' },
          { id: 'd', text: 'Substituted service by publication in newspaper' }
        ],
        correctOption: 'c',
        explanation: 'While the Code of Civil Procedure provides for personal service, service by post, and substituted service (including publication in newspaper), service through social media platforms is not explicitly recognized as a standard method.'
      },
      {
        id: 'civil5',
        question: 'Under which section of the Civil Procedure Code can a person be added as a party to a suit?',
        options: [
          { id: 'a', text: 'Section 10' },
          { id: 'b', text: 'Section 89' },
          { id: 'c', text: 'Section 11' },
          { id: 'd', text: 'Order 1, Rule 10' }
        ],
        correctOption: 'd',
        explanation: 'Order 1, Rule 10 of the Civil Procedure Code gives courts the power to add any person as a party at any stage of the proceedings if their presence is necessary for effectively and completely adjudicating upon the issues in the suit.'
      }
    ]
  },
  {
    category: 'criminal',
    title: 'Criminal Law Fundamentals',
    description: 'Test your understanding of criminal law principles and procedures',
    questions: [
      {
        id: 'criminal1',
        question: 'What is the difference between cognizable and non-cognizable offenses?',
        options: [
          { id: 'a', text: 'Cognizable offenses are more serious than non-cognizable offenses' },
          { id: 'b', text: 'In cognizable offenses, police can arrest without warrant, while in non-cognizable offenses, they cannot' },
          { id: 'c', text: 'Cognizable offenses are tried by higher courts, while non-cognizable by lower courts' },
          { id: 'd', text: 'Cognizable offenses are bailable, while non-cognizable offenses are not' }
        ],
        correctOption: 'b',
        explanation: 'In cognizable offenses, police can arrest without a warrant and start investigation without court permission, while in non-cognizable offenses, they need a warrant to arrest and court permission to investigate.'
      },
      {
        id: 'criminal2',
        question: 'What is "mens rea" in criminal law?',
        options: [
          { id: 'a', text: 'The physical act of committing a crime' },
          { id: 'b', text: 'The guilty mind or intent behind committing a crime' },
          { id: 'c', text: 'The sentence given for a crime' },
          { id: 'd', text: 'The defense strategy in a criminal case' }
        ],
        correctOption: 'b',
        explanation: 'Mens rea refers to the mental element of a crime - the guilty mind or criminal intent. It is one of the essential elements to establish criminal liability along with actus reus (the physical act).'
      },
      {
        id: 'criminal3',
        question: 'Under Indian law, what is the maximum period for which a person can be detained in police custody?',
        options: [
          { id: 'a', text: '24 hours' },
          { id: 'b', text: '7 days' },
          { id: 'c', text: '15 days' },
          { id: 'd', text: '30 days' }
        ],
        correctOption: 'c',
        explanation: 'Under Section 167 of the CrPC, the maximum period for which a person can be remanded to police custody is 15 days in total. However, the initial period cannot exceed 15 days, and within these 15 days, police custody cannot exceed the first 15 days.'
      },
      {
        id: 'criminal4',
        question: 'What is the correct hierarchy of criminal courts in India, from lowest to highest?',
        options: [
          { id: 'a', text: 'Judicial Magistrate, Chief Judicial Magistrate, Sessions Court, High Court, Supreme Court' },
          { id: 'b', text: 'Sessions Court, Judicial Magistrate, High Court, Supreme Court' },
          { id: 'c', text: 'Judicial Magistrate, Sessions Court, Chief Judicial Magistrate, High Court, Supreme Court' },
          { id: 'd', text: 'Chief Judicial Magistrate, Judicial Magistrate, Sessions Court, High Court, Supreme Court' }
        ],
        correctOption: 'a',
        explanation: 'The correct hierarchy of criminal courts in India, from lowest to highest, is: Judicial Magistrate, Chief Judicial Magistrate, Sessions Court, High Court, and Supreme Court.'
      },
      {
        id: 'criminal5',
        question: 'What rights are granted to an arrested person under Article 22 of the Indian Constitution?',
        options: [
          { id: 'a', text: 'Right to be informed of grounds of arrest and right to legal representation' },
          { id: 'b', text: 'Right to remain silent and right to speedy trial' },
          { id: 'c', text: 'Right to be produced before a magistrate within 24 hours of arrest' },
          { id: 'd', text: 'Both A and C' }
        ],
        correctOption: 'd',
        explanation: 'Article 22 of the Indian Constitution provides that an arrested person has the right to be informed of the grounds of arrest, the right to legal representation, and the right to be produced before a magistrate within 24 hours of arrest.'
      }
    ]
  },
  {
    category: 'family',
    title: 'Family Law Quiz',
    description: 'Test your knowledge about marriage, divorce, and family law in India',
    questions: [
      {
        id: 'family1',
        question: 'Under the Hindu Marriage Act, what is the minimum age for marriage?',
        options: [
          { id: 'a', text: '18 for females and 21 for males' },
          { id: 'b', text: '18 for both males and females' },
          { id: 'c', text: '21 for both males and females' },
          { id: 'd', text: '16 for females and 18 for males' }
        ],
        correctOption: 'a',
        explanation: 'Under the Hindu Marriage Act, 1955, the minimum age for marriage is 18 years for females and 21 years for males.'
      },
      {
        id: 'family2',
        question: 'Which of the following is NOT a ground for divorce under the Hindu Marriage Act?',
        options: [
          { id: 'a', text: 'Cruelty' },
          { id: 'b', text: 'Adultery' },
          { id: 'c', text: 'Mutual consent' },
          { id: 'd', text: 'Different religious beliefs' }
        ],
        correctOption: 'd',
        explanation: 'Different religious beliefs is not a ground for divorce under the Hindu Marriage Act. The Act provides for grounds such as cruelty, adultery, desertion, conversion to another religion, mental disorder, communicable disease, presumption of death, and mutual consent.'
      },
      {
        id: 'family3',
        question: 'What is the minimum period of separation required before filing for divorce by mutual consent?',
        options: [
          { id: 'a', text: '6 months' },
          { id: 'b', text: '1 year' },
          { id: 'c', text: '2 years' },
          { id: 'd', text: '3 years' }
        ],
        correctOption: 'b',
        explanation: 'Under both the Hindu Marriage Act and the Special Marriage Act, spouses must have been living separately for at least one year before filing a petition for divorce by mutual consent.'
      },
      {
        id: 'family4',
        question: 'What is "restitution of conjugal rights" in marriage laws?',
        options: [
          { id: 'a', text: 'Right to property acquired during marriage' },
          { id: 'b', text: 'Right to have children in a marriage' },
          { id: 'c', text: 'Right to cohabitation when one spouse has withdrawn from the other without reasonable cause' },
          { id: 'd', text: 'Right to maintenance after divorce' }
        ],
        correctOption: 'c',
        explanation: 'Restitution of conjugal rights is a legal remedy that allows a spouse to seek a court order requiring the other spouse, who has withdrawn from cohabitation without reasonable cause, to resume cohabitation.'
      },
      {
        id: 'family5',
        question: 'Under Muslim personal law, which of the following forms of divorce is not available to women?',
        options: [
          { id: 'a', text: 'Khula' },
          { id: 'b', text: 'Talaq-e-Tafwiz' },
          { id: 'c', text: 'Talaq-ul-Biddat (Triple Talaq)' },
          { id: 'd', text: 'Mubarat' }
        ],
        correctOption: 'c',
        explanation: 'Talaq-ul-Biddat (Triple Talaq) is a form of divorce that was traditionally available only to Muslim men, not women. It has been declared unconstitutional by the Supreme Court of India. Women can seek divorce through Khula (by consent), Talaq-e-Tafwiz (delegated right of divorce), or Mubarat (mutual consent).'
      }
    ]
  },
  {
    category: 'consumer',
    title: 'Consumer Protection Laws',
    description: 'Test your understanding of consumer rights and protection mechanisms',
    questions: [
      {
        id: 'consumer1',
        question: 'Under the Consumer Protection Act, 2019, what is the time limit for filing a consumer complaint?',
        options: [
          { id: 'a', text: '1 year from the date of cause of action' },
          { id: 'b', text: '2 years from the date of cause of action' },
          { id: 'c', text: '3 years from the date of cause of action' },
          { id: 'd', text: 'No time limit is specified' }
        ],
        correctOption: 'b',
        explanation: 'Under the Consumer Protection Act, 2019, a consumer complaint should be filed within 2 years from the date on which the cause of action has arisen. However, the Consumer Commission may entertain a complaint after this period if sufficient cause is shown for the delay.'
      },
      {
        id: 'consumer2',
        question: 'Which of the following is NOT a right under the Consumer Protection Act?',
        options: [
          { id: 'a', text: 'Right to be protected against hazardous goods' },
          { id: 'b', text: 'Right to be informed about quality, quantity, and price of goods' },
          { id: 'c', text: 'Right to guaranteed employment' },
          { id: 'd', text: 'Right to seek redressal against unfair trade practices' }
        ],
        correctOption: 'c',
        explanation: 'The right to guaranteed employment is not a right under the Consumer Protection Act. The Act provides for rights such as protection against hazardous goods, right to information, right to choose, right to be heard, right to seek redressal, and right to consumer education.'
      },
      {
        id: 'consumer3',
        question: 'Which consumer forum has jurisdiction to entertain complaints where the value of goods or services and compensation claimed exceeds ₹1 crore but does not exceed ₹10 crores?',
        options: [
          { id: 'a', text: 'District Commission' },
          { id: 'b', text: 'State Commission' },
          { id: 'c', text: 'National Commission' },
          { id: 'd', text: 'Supreme Court' }
        ],
        correctOption: 'b',
        explanation: 'Under the Consumer Protection Act, 2019, the State Commission has jurisdiction to entertain complaints where the value of goods or services and compensation claimed exceeds ₹1 crore but does not exceed ₹10 crores.'
      },
      {
        id: 'consumer4',
        question: 'What is the meaning of "deficiency" under the Consumer Protection Act?',
        options: [
          { id: 'a', text: 'Any fault, imperfection, or shortcoming in the quality of goods' },
          { id: 'b', text: 'Any fault, imperfection, shortcoming, or inadequacy in the quality, nature, and manner of performance of services' },
          { id: 'c', text: 'Selling goods above the MRP' },
          { id: 'd', text: 'Selling goods without proper labeling' }
        ],
        correctOption: 'b',
        explanation: '"Deficiency" means any fault, imperfection, shortcoming, or inadequacy in the quality, nature, and manner of performance which is required to be maintained by or under any law or has been undertaken to be performed by a person in pursuance of a contract or otherwise in relation to any service.'
      },
      {
        id: 'consumer5',
        question: 'Which of the following is an example of an "unfair trade practice"?',
        options: [
          { id: 'a', text: 'Making false representation regarding the standard, quality, or grade of goods' },
          { id: 'b', text: 'Charging the exact MRP for a product' },
          { id: 'c', text: 'Providing after-sales service as promised' },
          { id: 'd', text: 'Displaying proper information about the product' }
        ],
        correctOption: 'a',
        explanation: 'Making a false representation regarding the standard, quality, or grade of goods is an example of an unfair trade practice. Charging MRP, providing promised services, and displaying proper information are legitimate practices.'
      }
    ]
  }
];
