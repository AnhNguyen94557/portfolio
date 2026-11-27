/**
 * Nguyen Quang Anh — Data Science & Data Analyst Portfolio
 * Pure Vanilla JavaScript (ES2022)
 * All content strictly extracted from Nguyen_Quang_Anh_-_CV_-_2026.pdf
 */

const CV_PDF_URL = '/assets/aistudio/Nguyen_Quang_Anh_-_CV_-_2026_995b23ef.pdf';

const TRANSLATIONS = {
  vi: {
    pageTitle: 'Nguyễn Quang Anh — Data Science & Data Analyst Portfolio',
    'nav.skills': 'Kỹ năng',
    'nav.projects': 'Dự án',
    'nav.experience': 'Kinh nghiệm',
    'nav.education': 'Học vấn',
    'nav.contact': 'Liên hệ',
    'hero.role': 'Sinh viên Khoa học dữ liệu · Ứng viên Thực tập Data Analyst',
    'hero.name': 'Nguyễn Quang Anh',
    'hero.intro':
      'Kết hợp nền tảng Toán học, tư duy chiến lược từ cờ vua và kỹ năng lập trình để phân tích các quy luật phức tạp và rút ra góc nhìn thực tiễn từ dữ liệu.',
    'hero.downloadCv': 'Tải CV (PDF)',
    'hero.previewCv': 'Xem trực tiếp CV',
    'kpi.gpa': 'GPA · THPT Chuyên ĐHSP',
    'kpi.sat': 'SAT Reasoning',
    'kpi.ielts': 'IELTS Academic',
    'kpi.reach': 'Cộng đồng HBC',
    'skills.title': 'Kỹ năng & Năng lực cốt lõi',
    'skills.subtitle':
      'Năng lực phân tích định lượng, vận hành hệ thống phần mềm và lãnh đạo chuyên môn được chứng minh trực tiếp trong hồ sơ.',
    'skills.filterAll': 'Tất cả',
    'skills.filterAnalytical': 'Phân tích',
    'skills.filterTechnical': 'Kỹ thuật',
    'skills.filterLeadership': 'Lãnh đạo & Ngôn ngữ',
    'diagram.title': 'Cấu trúc Tư duy Phân tích',
    'projects.title': 'Dự án & Sáng kiến tiêu biểu',
    'projects.subtitle':
      'Mỗi dự án được cấu trúc theo Vấn đề → Giải pháp → Kết quả kèm số liệu xác thực từ CV.',
    'projects.problemLabel': 'Vấn đề',
    'projects.solutionLabel': 'Giải pháp',
    'projects.resultLabel': 'Kết quả',
    'projects.viewDetails': 'Xem chi tiết',
    'projects.viewCv': 'Mở file CV',
    'exp.title': 'Kinh nghiệm & Hành trình',
    'exp.subtitle':
      'Lộ trình phát triển từ thành viên chuyên môn đến Trưởng ban và Cố vấn kỹ thuật tại các câu lạc bộ và giải đấu.',
    'edu.title': 'Học vấn & Giải thưởng',
    'edu.subtitle':
      'Thành tích học tập tại THPT Chuyên ĐHSP Hà Nội cùng các giải thưởng Tin học, Tiếng Anh và Cờ vua.',
    'edu.institutionType': 'Trung học Phổ thông Chuyên',
    'edu.location': 'Hà Nội',
    'edu.schoolName': 'THPT Chuyên Đại học Sư phạm Hà Nội (HNUE)',
    'edu.schoolEnglish': 'High School For Gifted Students, HNUE',
    'edu.gpaLabel': 'GPA',
    'edu.awardsHeading': 'Danh hiệu & Giải thưởng (2023 – 2026)',
    'contact.title': 'Liên hệ hợp tác & Thực tập',
    'contact.subtitle':
      'Sẵn sàng trao đổi về cơ hội thực tập Data Analyst hoặc các dự án phân tích dữ liệu.',
    'contact.emailLabel': 'Email',
    'contact.phoneLabel': 'Điện thoại',
    'contact.schoolLabel': 'Đơn vị học tập',
    'contact.copy': 'Sao chép',
    'contact.copied': 'Đã sao chép',
    'contact.formName': 'Họ và tên của bạn',
    'contact.formNamePlaceholder': 'Ví dụ: Trần Minh Quân',
    'contact.formOrg': 'Công ty / Tổ chức',
    'contact.formOrgPlaceholder': 'Ví dụ: Bộ phận Tuyển dụng',
    'contact.formSubject': 'Chủ đề',
    'contact.formSubjectPlaceholder': 'Trao đổi cơ hội thực tập Data Analyst',
    'contact.formMessage': 'Nội dung lời nhắn',
    'contact.formMessagePlaceholder': 'Nhập nội dung trao đổi hoặc lịch hẹn phỏng vấn...',
    'contact.formSubmit': 'Mở trình gửi Email',
    'contact.errName': 'Vui lòng nhập họ và tên.',
    'contact.errSubject': 'Vui lòng nhập chủ đề trao đổi.',
    'contact.errMessage': 'Vui lòng nhập nội dung lời nhắn.',
    'contact.formSuccess': 'Đang mở ứng dụng email với nội dung đã soạn sẵn.',
    'modal.highlightsTitle': 'Chi tiết công việc trong CV',
    'modal.viewTimeline': 'Xem trên Timeline',
    'footer.rights': 'Dữ liệu trích xuất trực tiếp từ CV đính kèm.',
    'footer.backToTop': 'Lên đầu trang ↑'
  },
  en: {
    pageTitle: 'Nguyen Quang Anh — Data Science & Data Analyst Portfolio',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.education': 'Education',
    'nav.contact': 'Contact',
    'hero.role': 'Data Science Student · Aspiring Data Analyst Intern',
    'hero.name': 'Nguyen Quang Anh',
    'hero.intro':
      'Combining mathematical rigor, strategic chess foresight, and programming to analyze complex patterns and derive clear, data-driven insights.',
    'hero.downloadCv': 'Download CV (PDF)',
    'hero.previewCv': 'Preview CV',
    'kpi.gpa': 'GPA · HNUE Gifted High School',
    'kpi.sat': 'SAT Reasoning',
    'kpi.ielts': 'IELTS Academic',
    'kpi.reach': 'HBC Community',
    'skills.title': 'Skills & Core Competencies',
    'skills.subtitle':
      'Analytical, technical software operations, and leadership capabilities directly documented in my CV.',
    'skills.filterAll': 'All',
    'skills.filterAnalytical': 'Analytical',
    'skills.filterTechnical': 'Technical',
    'skills.filterLeadership': 'Leadership & Language',
    'diagram.title': 'Analytical Workflow Architecture',
    'projects.title': 'Featured Projects & Initiatives',
    'projects.subtitle':
      'Each initiative structured as Problem → Solution → Result with verified figures from my CV.',
    'projects.problemLabel': 'Problem',
    'projects.solutionLabel': 'Solution',
    'projects.resultLabel': 'Result',
    'projects.viewDetails': 'View details',
    'projects.viewCv': 'Open CV PDF',
    'exp.title': 'Experience Timeline',
    'exp.subtitle':
      'Progression from Specialist Committee Member to Head of Specialist and Specialist Advisor across clubs and competitions.',
    'edu.title': 'Education & Honors',
    'edu.subtitle':
      'Academic standing at High School For Gifted Students, HNUE alongside Technology, English, and Chess awards.',
    'edu.institutionType': 'Gifted High School',
    'edu.location': 'Hanoi, Vietnam',
    'edu.schoolName': 'High School For Gifted Students, HNUE',
    'edu.schoolEnglish': 'CSP High School · Hanoi National University of Education',
    'edu.gpaLabel': 'GPA',
    'edu.awardsHeading': 'Honors & Awards (2023 – 2026)',
    'contact.title': 'Contact & Internship Inquiries',
    'contact.subtitle':
      'Open to discussing Data Analyst internship opportunities and data-driven collaboration.',
    'contact.emailLabel': 'Email',
    'contact.phoneLabel': 'Phone',
    'contact.schoolLabel': 'Institution',
    'contact.copy': 'Copy',
    'contact.copied': 'Copied',
    'contact.formName': 'Your Name',
    'contact.formNamePlaceholder': 'e.g. Tran Minh Quan',
    'contact.formOrg': 'Company / Organization',
    'contact.formOrgPlaceholder': 'e.g. Talent Acquisition',
    'contact.formSubject': 'Subject',
    'contact.formSubjectPlaceholder': 'Data Analyst Internship Opportunity',
    'contact.formMessage': 'Message',
    'contact.formMessagePlaceholder': 'Write your message or interview details...',
    'contact.formSubmit': 'Compose Email',
    'contact.errName': 'Please enter your name.',
    'contact.errSubject': 'Please enter a subject.',
    'contact.errMessage': 'Please enter a message.',
    'contact.formSuccess': 'Opening your default email client with the drafted message.',
    'modal.highlightsTitle': 'CV Highlights',
    'modal.viewTimeline': 'Jump to Timeline',
    'footer.rights': 'Content strictly sourced from the attached CV.',
    'footer.backToTop': 'Back to top ↑'
  }
};

const SKILLS_DATA = [
  {
    category: 'analytical',
    catLabel: { vi: 'Định lượng', en: 'Quantitative' },
    title: { vi: 'Phân tích Định lượng & Mô hình hóa', en: 'Quantitative Analysis & Systematic Modeling' },
    desc: {
      vi: 'Chuyển hóa dữ liệu phức tạp thành thông tin thực tiễn; mô hình hóa có hệ thống để dự báo kết quả (SAT Math 790/800, GPA 9.2).',
      en: 'Converting complex data into practical intelligence; systematic modeling to forecast outcomes (SAT Math 790/800, GPA 9.2).'
    }
  },
  {
    category: 'analytical',
    catLabel: { vi: 'Mẫu hình', en: 'Pattern Logic' },
    title: { vi: 'Nhận diện Mẫu hình & Tổng hợp Logic', en: 'Pattern Recognition & Logical Synthesis' },
    desc: {
      vi: 'Phân rã hệ thống (tàn cuộc cờ vua, thuật toán Rubik) và ứng dụng chứng minh toán học nhiều bước để tìm lời giải tối ưu.',
      en: 'Deconstructing systems (chess endgames, speedcubing algorithms) and applying multi-step math proofs to uncover efficiencies.'
    }
  },
  {
    category: 'analytical',
    catLabel: { vi: 'Hiệu suất', en: 'Performance' },
    title: { vi: 'Phân tích Sai số & Tối ưu Chiến lược', en: 'Loss Analysis & Strategic Refinement' },
    desc: {
      vi: '3 năm phân tích các ván thua của thành viên CLB cờ vua, điều chỉnh chiến lược giúp đội vượt qua đối thủ hạng cao hơn.',
      en: '3 years analyzing club members’ losses and refining strategies to overcome plateaus against higher-rated opponents.'
    }
  },
  {
    category: 'technical',
    catLabel: { vi: 'Lập trình', en: 'Programming' },
    title: { vi: 'Lập trình & Tư duy Thuật toán', en: 'Technical Coding & Logical Reasoning' },
    desc: {
      vi: 'Hoàn thành khóa lập trình Samsung Innovation Campus (12/2023 – 5/2024) và đạt Giải Khuyến khích Công nghệ — Tin học Trẻ Hà Nội 2023.',
      en: 'Completed Samsung Innovation Campus programming course (12/2023 – 5/2024); Consolation Prize in Technology at Hanoi Youth Informatics 2023.'
    }
  },
  {
    category: 'technical',
    catLabel: { vi: 'Phần mềm', en: 'Software Ops' },
    title: { vi: 'Quản lý Phần mềm Ghép cặp & Chấm điểm', en: 'Pairing & Digital Scoring Software' },
    desc: {
      vi: 'Điều hành phần mềm ghép cặp cho 2 giải cờ vua thường niên (HYCT, HTFC) và hệ thống chấm điểm số tại CSP Sports Festival.',
      en: 'Managed pairing software for two annual Hanoi chess tournaments (HYCT, HTFC) and digital scoring systems at CSP Sports Festival.'
    }
  },
  {
    category: 'technical',
    catLabel: { vi: 'Tự động hóa', en: 'Automation' },
    title: { vi: 'Cấu trúc Dữ liệu & Chuẩn bị Kỹ thuật', en: 'Data Structures & Technical Setup' },
    desc: {
      vi: 'Thiết lập tạo scramble chính xác cho 4 giải Rubik (CSP Open, WCA Hanoi Winter...) và nghiên cứu ứng dụng AI tự động hóa quy luật.',
      en: 'Managed accurate scramble generation across 4 Rubik competitions (CSP Open, WCA Hanoi Winter...) and AI-assisted pattern automation.'
    }
  },
  {
    category: 'leadership',
    catLabel: { vi: 'Lãnh đạo', en: 'Leadership' },
    title: { vi: 'Lập kế hoạch & Kiểm soát Chất lượng', en: 'Strategic Planning & Quality Control' },
    desc: {
      vi: 'Trưởng ban Chuyên môn Hội Bàn Cờ: xây dựng kế hoạch hành động, đào tạo hàng tuần và cố vấn ban điều hành kế nhiệm.',
      en: 'Head of Specialist at Hoi Ban Co: designed strategy action plans, ran weekly member training quality control, and mentored the board.'
    }
  },
  {
    category: 'leadership',
    catLabel: { vi: 'Đào tạo', en: 'Coaching' },
    title: { vi: 'Đơn giản hóa Khái niệm Kỹ thuật', en: 'Simplifying Technical Concepts' },
    desc: {
      vi: 'Huấn luyện đội ngũ trọng tài sử dụng hệ thống chấm điểm số và chia sẻ tài liệu chuyên môn cho thành viên CLB.',
      en: 'Trained member referees on competition rules and digital scoring systems, and curated technical resources for club members.'
    }
  },
  {
    category: 'leadership',
    catLabel: { vi: 'Song ngữ', en: 'Bilingual' },
    title: { vi: 'Tiếng Anh (IELTS 7.5) & Phát triển Cộng đồng', en: 'English (IELTS 7.5) & Outreach' },
    desc: {
      vi: 'Giải Khuyến khích Tiếng Anh HSG Chuyên ĐHSP 2025; kết nối sinh viên, học sinh đưa fanpage Hội Bàn Cờ đạt 5,000+ người theo dõi.',
      en: 'Consolation Prize in English (HNUE 2025); expanded inter-school outreach to reach 5,000+ followers on Hoi Ban Co fanpage.'
    }
  }
];

const PROJECTS_DATA = [
  {
    id: 'hbc',
    index: '01',
    timelineAnchor: 'exp-hbc',
    category: { vi: 'Dự án học đường · Cờ vua & Board Game', en: 'School Project · Chess & Board Games' },
    period: '8/2023 – Present',
    title: {
      vi: 'Hội Bàn Cờ (HBC) & Giải đấu HYCT / HTFC',
      en: 'Hoi Ban Co (HBC) & HYCT / HTFC Tournaments'
    },
    problem: {
      vi: 'CLB cần chuẩn hóa chất lượng đào tạo thành viên và vận hành phần mềm ghép cặp chính xác cho hai giải đấu mở rộng cấp thành phố.',
      en: 'The club needed standardized weekly training quality control and reliable pairing software operations for two city-wide tournaments.'
    },
    solution: {
      vi: 'Lập kế hoạch chiến lược chuyên môn, tổ chức tập huấn hàng tuần, trực tiếp quản lý phần mềm ghép cặp và mở rộng kết nối liên trường.',
      en: 'Designed the specialist action plan, ran weekly training, managed tournament pairing software, and scaled inter-school student outreach.'
    },
    result: {
      vi: 'Điều hành 2 giải đấu thường niên (HYCT & HTFC), huấn luyện 3 năm và phát triển fanpage đạt 5,000+ người theo dõi.',
      en: 'Operated 2 annual tournaments (HYCT & HTFC), coached for 3 years, and grew fanpage reach to 5,000+ followers.'
    },
    highlights: {
      vi: [
        '2023 (Thành viên Ban Chuyên môn): Hỗ trợ đào tạo kỹ thuật, chia sẻ học liệu và đánh giá ứng viên đội tuyển.',
        '2024 (Trưởng ban Chuyên môn): Lập kế hoạch hành động chiến lược, kiểm soát chất lượng qua tập huấn hàng tuần và điều hành phần mềm ghép cặp tại hai giải HYCT & HTFC.',
        '2025 (Cố vấn Chuyên môn): Kết nối học sinh, sinh viên đạt 5,000+ người theo dõi trên fanpage Facebook và cố vấn chuyển giao ban điều hành.'
      ],
      en: [
        '2023 (Specialist Committee Member): Assisted technical training, curated learning resources, and evaluated candidates for representative teams.',
        '2024 (Head of Specialist): Built specialist strategy action plans, controlled member quality via weekly training, and managed pairing software for HYCT and HTFC.',
        '2025 (Specialist Advisor): Built inter-school relationships reaching 5,000+ Facebook fanpage followers and mentored the executive board.'
      ]
    }
  },
  {
    id: 'c3',
    index: '02',
    timelineAnchor: 'exp-c3',
    category: { vi: 'Dự án học sinh · Vận hành kỹ thuật', en: 'Student-Led Project · Technical Ops' },
    period: '9/2024 – 6/2025',
    title: {
      vi: 'CSP Cubing Club (C3) — Vận hành Giải Rubik',
      en: 'CSP Cubing Club (C3) — Hanoi Rubik Ops'
    },
    problem: {
      vi: 'Các giải đấu speedcubing tại Hà Nội đòi hỏi độ chính xác tuyệt đối ở khâu tạo mã tráo (scramble) và thiết lập thiết bị thi đấu.',
      en: 'Speedcubing competitions across Hanoi require zero-error scramble generation and standardized, competition-ready equipment setup.'
    },
    solution: {
      vi: 'Điều phối công tác chuẩn bị kỹ thuật, kiểm soát quy trình tạo scramble chuẩn xác, bố trí thiết bị và tổ chức gắn kết thành viên.',
      en: 'Managed technical preparations focusing on accurate scramble generation, equipment readiness, and community bonding sessions.'
    },
    result: {
      vi: 'Hoàn thành vận hành kỹ thuật chuẩn xác cho 4 giải Rubik tại Hà Nội (CSP Open, WCA Hanoi Winter...) trong 10 tháng.',
      en: 'Executed accurate technical preparations across 4 Rubik competitions in Hanoi (CSP Open, WCA Hanoi Winter...) over 10 months.'
    },
    highlights: {
      vi: [
        'Quản lý chuẩn bị kỹ thuật cho 4 giải đấu Rubik tại Hà Nội bao gồm CSP Open và WCA Hanoi Winter.',
        'Đảm bảo quy trình tạo mã tráo (scramble generation) chính xác và thiết bị thi đấu đạt chuẩn.',
        'Tổ chức các hoạt động gắn kết cộng đồng thành viên yêu thích tư duy logic và tốc độ.'
      ],
      en: [
        'Managed technical preparations for 4 Rubik competitions across Hanoi (CSP Open, WCA Hanoi Winter...).',
        'Focused on accurate scramble generation and competition-ready equipment setup.',
        'Facilitated club bonding activities and social gatherings to strengthen the cubing community.'
      ]
    }
  },
  {
    id: 'sports',
    index: '03',
    timelineAnchor: 'exp-sports',
    category: { vi: 'Tổ chức giải đấu · Chấm điểm số', en: 'Tournament Systems · Digital Scoring' },
    period: '3/2025 – 1/2026',
    title: {
      vi: 'CSP Sports Festival — Phần mềm Đa môn thể thao',
      en: 'CSP Sports Festival — Multi-Sport Scoring'
    },
    problem: {
      vi: 'Hội thao liên cấp cần phần mềm điều phối thống nhất cho nhiều bộ môn và đội ngũ trọng tài thành thạo chấm điểm điện tử.',
      en: 'Inter-school tournaments required unified scheduling software across multiple sports and referees trained on digital scoring.'
    },
    solution: {
      vi: 'Cố vấn tổ chức giải đấu, trực tiếp quản lý phần mềm thi đấu và đào tạo đội ngũ trọng tài thành viên về luật và hệ thống số.',
      en: 'Guided tournament operations, managed multi-sport software, and trained member referees on competition rules and digital scoring systems.'
    },
    result: {
      vi: 'Vận hành đồng bộ 4 bộ môn (cờ vua, rubik, cầu lông, bóng bàn) trên hệ thống chấm điểm số cho 2 trường học.',
      en: 'Operated unified software and digital scoring across 4 sports (chess, cubing, badminton, table tennis) for 2 schools.'
    },
    highlights: {
      vi: [
        'Hướng dẫn tổ chức giải đấu cho Trường THCS HEMS và THPT Chuyên ĐHSP.',
        'Quản lý phần mềm thi đấu ở 4 bộ môn: cờ vua, rubik, cầu lông và bóng bàn.',
        'Điều phối và đào tạo đội ngũ trọng tài thành viên về luật thi đấu và hệ thống chấm điểm điện tử.'
      ],
      en: [
        'Guided tournament organization for HEMS Secondary School and CSP High School.',
        'Managed competition software across chess, cubing, badminton, and table tennis.',
        'Coordinated and trained member referees in competition rules and digital scoring systems for fair play.'
      ]
    }
  },
  {
    id: 'sic',
    index: '04',
    timelineAnchor: 'exp-sic',
    category: { vi: 'Đào tạo lập trình · Tư duy logic', en: 'Programming Course · Logical Coding' },
    period: '12/2023 – 5/2024',
    title: {
      vi: 'Samsung Innovation Campus — Lộ trình Lập trình',
      en: 'Samsung Innovation Campus — Programming'
    },
    problem: {
      vi: 'Cần chuyển hóa nền tảng tư duy toán học sang năng lực viết mã và giải quyết vấn đề kỹ thuật bài bản.',
      en: 'Needed to translate strong mathematical reasoning into structured technical coding proficiency.'
    },
    solution: {
      vi: 'Theo học và hoàn thành các nhiệm vụ lập trình trực tuyến thông qua chương trình Tin học tại trường với yêu cầu suy luận logic nghiêm ngặt.',
      en: 'Completed the online programming curriculum through school IT lessons, executing coding tasks requiring rigorous logical reasoning.'
    },
    result: {
      vi: 'Hoàn thành chương trình 6 tháng (12/2023 – 5/2024), song hành cùng 1 Giải Khuyến khích Công nghệ (Tin học Trẻ Hà Nội 2023).',
      en: 'Completed the 6-month curriculum (12/2023 – 5/2024), complementing 1 Consolation Prize in Technology (Hanoi Youth Informatics 2023).'
    },
    highlights: {
      vi: [
        'Hoàn thành khóa học lập trình trực tuyến kéo dài 6 tháng thông qua chương trình Tin học tại trường.',
        'Thực hiện các bài tập lập trình đòi hỏi suy luận logic nghiêm ngặt và kỹ năng viết mã chuẩn xác.',
        'Bổ trợ cùng thành tích Giải Khuyến khích môn Công nghệ — Hội thi Tin học Trẻ TP Hà Nội 2023.'
      ],
      en: [
        'Completed the 6-month online programming course through school IT lessons.',
        'Executed coding assignments demanding rigorous logical reasoning and technical proficiency.',
        'Complements the Consolation Prize in Technology at Hanoi Youth Informatics Contest 2023.'
      ]
    }
  }
];

const EXPERIENCE_DATA = [
  {
    id: 'exp-hbc',
    role: { vi: 'Trưởng ban Chuyên môn (Head of Specialist)', en: 'Head of Specialist' },
    org: { vi: 'Hội Bàn Cờ (HBC) · THPT Chuyên ĐHSP Hà Nội', en: 'Hoi Ban Co (HBC) · CSP High School' },
    period: '8/2023 – PRESENT',
    summary: {
      vi: 'Dự án câu lạc bộ cờ vua và board game tại THPT Chuyên ĐHSP Hà Nội, nơi rèn luyện tư duy chiến thuật và độ chính xác trong phân tích.',
      en: 'A school project at CSP High School dedicated to board game and chess enthusiasts, cultivating tactical foresight and analytical precision.'
    },
    substeps: [
      {
        title: { vi: '2025 — Cố vấn Chuyên môn (Specialist Advisor)', en: '2025 — Specialist Advisor' },
        text: {
          vi: 'Xây dựng mạng lưới kết nối với học sinh, sinh viên, đưa fanpage Facebook đạt 5,000+ người theo dõi; cố vấn chiến lược cho ban điều hành về vận hành CLB và tổ chức giải đấu.',
          en: 'Built relationships with high school and college students, reaching 5,000+ followers on the Facebook fanpage; provided strategic mentorship to the executive board.'
        }
      },
      {
        title: { vi: '2024 — Trưởng ban Chuyên môn (Head of Specialist)', en: '2024 — Head of Specialist' },
        text: {
          vi: 'Hoạch định hoạt động ban chuyên môn và kế hoạch chiến lược của CLB; kiểm soát chất lượng thành viên tuyển mới qua tập huấn hàng tuần; trực tiếp điều hành phần mềm ghép cặp cho hai giải cờ vua thường niên tại Hà Nội (HYCT và HTFC).',
          en: 'Planned specialist department activities and club strategy action plan; controlled recruited member quality via weekly training; led software management for pairings in HYCT and HTFC tournaments across Hanoi.'
        }
      },
      {
        title: { vi: '2023 — Thành viên Ban Chuyên môn (Specialist Committee Member)', en: '2023 — Specialist Committee Member' },
        text: {
          vi: 'Hỗ trợ đào tạo kỹ thuật, chia sẻ tài liệu học tập chọn lọc và đánh giá ứng viên tuyển chọn đội tuyển đại diện CLB tham gia giải đấu.',
          en: 'Assisted technical training, shared curated learning resources, and supported candidate evaluation for the club’s representative tournament team.'
        }
      }
    ]
  },
  {
    id: 'exp-sports',
    role: { vi: 'Cố vấn Chuyên môn (Specialist Advisor)', en: 'Specialist Advisor' },
    org: { vi: 'CSP Sports Festival · THCS HEMS & THPT Chuyên ĐHSP', en: 'CSP Sports Festival · HEMS & CSP High School' },
    period: '3/2025 – 1/2026',
    bullets: {
      vi: [
        'Hướng dẫn tổ chức giải đấu cho Trường THCS HEMS và THPT Chuyên ĐHSP, quản lý phần mềm thi đấu ở các bộ môn cờ vua, rubik, cầu lông và bóng bàn.',
        'Điều phối và đào tạo đội ngũ trọng tài thành viên về luật thi đấu và hệ thống chấm điểm điện tử, đảm bảo tính công bằng và chuyên nghiệp.'
      ],
      en: [
        'Guided tournament organization for HEMS Secondary School and CSP High School, managing software for chess, cubing, badminton, and table tennis.',
        'Coordinated and trained a team of member referees in competition rules and digital scoring systems, ensuring fair play and professional execution.'
      ]
    }
  },
  {
    id: 'exp-c3',
    role: { vi: 'Thành viên Ban Chuyên môn (Specialist Committee Member)', en: 'Specialist Committee Member' },
    org: { vi: 'CSP Cubing Club (C3) · THPT Chuyên ĐHSP Hà Nội', en: 'CSP Cubing Club (C3) · CSP High School' },
    period: '9/2024 – 6/2025',
    bullets: {
      vi: [
        'Tổ chức các hoạt động gắn kết và giao lưu cho cộng đồng học sinh yêu thích Rubik tại THPT Chuyên ĐHSP.',
        'Quản lý công tác chuẩn bị kỹ thuật cho 4 giải đấu Rubik tại Hà Nội (CSP Open, WCA Hanoi Winter...), tập trung vào độ chính xác khi tạo scramble và thiết lập thiết bị thi đấu.'
      ],
      en: [
        'Facilitated club bonding activities and social gatherings, connecting members through a shared passion for speedcubing.',
        'Managed technical preparations for 4 Rubik competitions across Hanoi (CSP Open, WCA Hanoi Winter...), focusing on accurate scramble generation and competition-ready equipment setup.'
      ]
    }
  },
  {
    id: 'exp-sic',
    role: { vi: 'Học viên (Trainee)', en: 'Samsung Innovation Campus Trainee' },
    org: { vi: 'Samsung Innovation Campus', en: 'Samsung Innovation Campus' },
    period: '12/2023 – 5/2024',
    bullets: {
      vi: [
        'Hoàn thành khóa học lập trình trực tuyến thông qua các tiết Tin học tại trường, thực hiện thành công các nhiệm vụ đòi hỏi tư duy logic chặt chẽ và năng lực lập trình kỹ thuật.'
      ],
      en: [
        'Completed an online programming course through school IT lessons, successfully executing tasks demanding rigorous logical reasoning and technical coding proficiency.'
      ]
    }
  }
];

const AWARDS_DATA = [
  {
    year: '2026',
    title: { vi: 'Giải Nhì Cá nhân môn Cờ vua', en: 'Second Individual Prize in Chess' },
    org: {
      vi: 'Giải Cờ vua Mở rộng Đại học Quốc gia Hà Nội lần thứ 1',
      en: '1st Vietnam National University Open Tournament 2026'
    }
  },
  {
    year: '2025',
    title: { vi: 'Giải Nhì Đồng đội môn Cờ vua', en: 'Second Teams Prize in Chess' },
    org: {
      vi: 'Giải Cờ vua Mở rộng Đại học Y Hà Nội lần thứ 5',
      en: '5th Hanoi Medical University Open Tournament 2025'
    }
  },
  {
    year: '2025',
    title: { vi: 'Giải Khuyến khích môn Tiếng Anh', en: 'Consolation Prize in English' },
    org: {
      vi: 'Kỳ thi Chọn Học sinh Giỏi THPT Chuyên ĐHSP Hà Nội',
      en: 'HNUE Gifted Student Selection Exam 2025'
    }
  },
  {
    year: '2023',
    title: { vi: 'Giải Nhất Cá nhân và Đồng đội môn Cờ vua', en: 'First Individual and Teams Prize in Chess' },
    org: {
      vi: 'Giải Cờ vua Quận Ba Đình 2023',
      en: 'Ba Dinh District Tournament 2023'
    }
  },
  {
    year: '2023',
    title: { vi: 'Giải Khuyến khích môn Công nghệ', en: 'Consolation Prize in Technology' },
    org: {
      vi: 'Hội thi Tin học Trẻ Thành phố Hà Nội 2023',
      en: 'Hanoi Youth Informatics Contest 2023'
    }
  }
];

const state = {
  lang: 'vi',
  theme: 'light',
  skillFilter: 'all',
  lastFocusedElement: null
};

function getSavedPref(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function savePref(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* ignore storage restrictions */
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function applyStaticTranslations() {
  const dict = TRANSLATIONS[state.lang];
  document.documentElement.lang = state.lang;
  document.title = dict.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key && dict[key]) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    const isMatch = btn.getAttribute('data-lang-btn') === state.lang;
    btn.classList.toggle('is-active', isMatch);
    btn.setAttribute('aria-pressed', String(isMatch));
  });
}

function renderSkills() {
  const ledger = document.getElementById('skillsLedger');
  if (!ledger) return;

  const filtered =
    state.skillFilter === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((item) => item.category === state.skillFilter);

  ledger.innerHTML = '';
  filtered.forEach((skill) => {
    const row = document.createElement('article');
    row.className = 'skill-row';

    const cat = document.createElement('span');
    cat.className = 'skill-cat';
    cat.textContent = skill.catLabel[state.lang];

    const body = document.createElement('div');
    const title = document.createElement('h3');
    title.className = 'skill-title';
    title.textContent = skill.title[state.lang];

    const desc = document.createElement('p');
    desc.className = 'skill-desc';
    desc.textContent = skill.desc[state.lang];

    body.append(title, desc);
    row.append(cat, body);
    ledger.appendChild(row);
  });
}

function createPsrBlock(label, text, isResult = false) {
  const wrap = document.createElement('div');
  const labelEl = document.createElement('span');
  labelEl.className = 'psr-label';
  labelEl.textContent = label;

  const textEl = document.createElement('p');
  textEl.className = isResult ? 'psr-text-result' : 'psr-text';
  textEl.textContent = text;

  wrap.append(labelEl, textEl);
  return wrap;
}

function renderProjects() {
  const list = document.getElementById('projectsList');
  if (!list) return;
  const dict = TRANSLATIONS[state.lang];

  list.innerHTML = '';
  PROJECTS_DATA.forEach((proj) => {
    const row = document.createElement('article');
    row.className = 'case-row';

    // Col 1: Identity & Meta
    const idCol = document.createElement('div');
    const idTag = document.createElement('p');
    idTag.className = 'case-id tabular-nums';
    idTag.textContent = `${proj.index} · ${proj.period}`;

    const title = document.createElement('h3');
    title.className = 'case-title';
    title.textContent = proj.title[state.lang];

    const meta = document.createElement('p');
    meta.className = 'case-meta';
    meta.textContent = proj.category[state.lang];

    idCol.append(idTag, title, meta);

    // Col 2: Problem -> Solution
    const psCol = document.createElement('div');
    psCol.className = 'case-ps';
    psCol.append(
      createPsrBlock(dict['projects.problemLabel'], proj.problem[state.lang]),
      createPsrBlock(dict['projects.solutionLabel'], proj.solution[state.lang])
    );

    // Col 3: Result + Actions
    const outCol = document.createElement('div');
    outCol.className = 'case-outcome-col';
    outCol.appendChild(createPsrBlock(dict['projects.resultLabel'], proj.result[state.lang], true));

    const actions = document.createElement('div');
    actions.className = 'case-actions';

    const detailBtn = document.createElement('button');
    detailBtn.type = 'button';
    detailBtn.className = 'inline-link';
    detailBtn.textContent = `${dict['projects.viewDetails']} →`;
    detailBtn.addEventListener('click', () => openProjectModal(proj));

    const cvLink = document.createElement('a');
    cvLink.href = CV_PDF_URL;
    cvLink.download = 'Nguyen_Quang_Anh_CV_2026.pdf';
    cvLink.className = 'inline-link inline-link-muted';
    cvLink.textContent = dict['projects.viewCv'];

    actions.append(detailBtn, cvLink);
    outCol.appendChild(actions);

    row.append(idCol, psCol, outCol);
    list.appendChild(row);
  });
}

function renderExperience() {
  const container = document.getElementById('experienceTimeline');
  if (!container) return;

  container.innerHTML = '';
  EXPERIENCE_DATA.forEach((exp) => {
    const entry = document.createElement('article');
    entry.className = 'timeline-entry';
    entry.id = exp.id;

    const period = document.createElement('div');
    period.className = 'timeline-period tabular-nums';
    period.textContent = exp.period;

    const body = document.createElement('div');

    const role = document.createElement('h3');
    role.className = 'timeline-role';
    role.textContent = exp.role[state.lang];

    const org = document.createElement('p');
    org.className = 'timeline-org';
    org.textContent = exp.org[state.lang];

    body.append(role, org);

    if (exp.summary) {
      const summary = document.createElement('p');
      summary.className = 'timeline-substep-text';
      summary.textContent = exp.summary[state.lang];
      body.appendChild(summary);
    }

    if (exp.substeps) {
      const subWrap = document.createElement('div');
      subWrap.className = 'timeline-substeps';
      exp.substeps.forEach((sub) => {
        const block = document.createElement('div');
        const subTitle = document.createElement('h4');
        subTitle.className = 'timeline-substep-title';
        subTitle.textContent = sub.title[state.lang];
        const subText = document.createElement('p');
        subText.className = 'timeline-substep-text';
        subText.textContent = sub.text[state.lang];
        block.append(subTitle, subText);
        subWrap.appendChild(block);
      });
      body.appendChild(subWrap);
    }

    if (exp.bullets) {
      const ul = document.createElement('ul');
      ul.className = 'timeline-bullets';
      exp.bullets[state.lang].forEach((b) => {
        const li = document.createElement('li');
        li.textContent = b;
        ul.appendChild(li);
      });
      body.appendChild(ul);
    }

    entry.append(period, body);
    container.appendChild(entry);
  });
}

function renderAwards() {
  const list = document.getElementById('awardsList');
  if (!list) return;

  list.innerHTML = '';
  AWARDS_DATA.forEach((award) => {
    const li = document.createElement('li');
    li.className = 'award-row';

    const year = document.createElement('span');
    year.className = 'award-year tabular-nums';
    year.textContent = award.year;

    const title = document.createElement('p');
    title.className = 'award-title';
    title.textContent = award.title[state.lang];

    const org = document.createElement('p');
    org.className = 'award-org';
    org.textContent = award.org[state.lang];

    li.append(year, title, org);
    list.appendChild(li);
  });
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  state.lastFocusedElement = document.activeElement;
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  const closeBtn = modal.querySelector('.modal-close-btn');
  if (closeBtn instanceof HTMLElement) {
    closeBtn.focus();
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  if (state.lastFocusedElement instanceof HTMLElement) {
    state.lastFocusedElement.focus();
  }
}

function openProjectModal(proj) {
  const metaEl = document.getElementById('projectModalMeta');
  const titleEl = document.getElementById('projectModalTitle');
  const problemEl = document.getElementById('projectModalProblem');
  const solutionEl = document.getElementById('projectModalSolution');
  const outcomeEl = document.getElementById('projectModalOutcome');
  const highlightsEl = document.getElementById('projectModalHighlights');
  const timelineLink = document.getElementById('projectModalTimelineLink');

  if (metaEl) metaEl.textContent = `${proj.category[state.lang]} · ${proj.period}`;
  if (titleEl) titleEl.textContent = proj.title[state.lang];
  if (problemEl) problemEl.textContent = proj.problem[state.lang];
  if (solutionEl) solutionEl.textContent = proj.solution[state.lang];
  if (outcomeEl) outcomeEl.textContent = proj.result[state.lang];

  if (highlightsEl) {
    highlightsEl.innerHTML = '';
    proj.highlights[state.lang].forEach((line) => {
      const li = document.createElement('li');
      li.textContent = line;
      highlightsEl.appendChild(li);
    });
  }

  if (timelineLink) {
    timelineLink.setAttribute('href', `#${proj.timelineAnchor}`);
    timelineLink.onclick = () => closeModal('projectModal');
  }

  openModal('projectModal');
}

function setTheme(theme) {
  state.theme = theme;
  document.documentElement.classList.toggle('dark', theme === 'dark');
  savePref('nqa-theme', theme);
}

function setLanguage(lang) {
  state.lang = lang;
  savePref('nqa-lang', lang);
  applyStaticTranslations();
  renderSkills();
  renderProjects();
  renderExperience();
  renderAwards();
}

function initActiveNavObserver() {
  if (!('IntersectionObserver' in window)) return;
  const navLinks = document.querySelectorAll('.nav-link[data-nav]');
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('data-nav') === id);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  ['about', 'skills', 'projects', 'experience', 'education'].forEach((id) => {
    const sec = document.getElementById(id);
    if (sec) sectionObserver.observe(sec);
  });
}

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);
  if (input) {
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }
  if (errorEl) {
    errorEl.textContent = message || '';
  }
}

function bindEvents() {
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang-btn');
      if (lang === 'vi' || lang === 'en') {
        setLanguage(lang);
      }
    });
  });

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setTheme(state.theme === 'dark' ? 'light' : 'dark');
    });
  });

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      mobileBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('[data-skill-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-skill-filter') || 'all';
      state.skillFilter = filter;
      document.querySelectorAll('[data-skill-filter]').forEach((tab) => {
        const active = tab === btn;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      renderSkills();
    });
  });

  const openCvBtn = document.getElementById('openCvPreviewBtn');
  if (openCvBtn) {
    openCvBtn.addEventListener('click', () => openModal('cvModal'));
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-close-modal');
      if (id) closeModal(id);
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop && backdrop.id) {
        closeModal(backdrop.id);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal('projectModal');
      closeModal('cvModal');
    }
  });

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy') || '';
      const dict = TRANSLATIONS[state.lang];
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${dict['contact.copied']}: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  if (form) {
    ['senderName', 'senderSubject', 'senderMessage'].forEach((id) => {
      const el = document.getElementById(id);
      const errMap = {
        senderName: 'errorName',
        senderSubject: 'errorSubject',
        senderMessage: 'errorMessage'
      };
      if (el) {
        el.addEventListener('input', () => setFieldError(id, errMap[id], ''));
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const dict = TRANSLATIONS[state.lang];
      const nameInput = document.getElementById('senderName');
      const orgInput = document.getElementById('senderOrg');
      const subjectInput = document.getElementById('senderSubject');
      const msgInput = document.getElementById('senderMessage');

      const name = nameInput instanceof HTMLInputElement ? nameInput.value.trim() : '';
      const org = orgInput instanceof HTMLInputElement ? orgInput.value.trim() : '';
      const subject = subjectInput instanceof HTMLInputElement ? subjectInput.value.trim() : '';
      const message = msgInput instanceof HTMLTextAreaElement ? msgInput.value.trim() : '';

      let hasError = false;
      setFieldError('senderName', 'errorName', name ? '' : dict['contact.errName']);
      if (!name) hasError = true;

      setFieldError('senderSubject', 'errorSubject', subject ? '' : dict['contact.errSubject']);
      if (!subject) hasError = true;

      setFieldError('senderMessage', 'errorMessage', message ? '' : dict['contact.errMessage']);
      if (!message) hasError = true;

      if (hasError) {
        if (feedback) feedback.textContent = '';
        return;
      }

      const bodyLines = [`From: ${name}${org ? ` (${org})` : ''}`, '', message];
      const mailtoHref = `mailto:anhnguyenmogus7358@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

      if (feedback) feedback.textContent = dict['contact.formSuccess'];
      showToast(dict['contact.formSuccess']);
      window.location.href = mailtoHref;
    });
  }
}

function init() {
  state.theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  const savedLang = getSavedPref('nqa-lang', 'vi');
  state.lang = savedLang === 'en' ? 'en' : 'vi';

  applyStaticTranslations();
  renderSkills();
  renderProjects();
  renderExperience();
  renderAwards();
  bindEvents();
  initActiveNavObserver();
}

init();
