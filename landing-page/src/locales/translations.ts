export type Language = 'vi' | 'en';

export interface Translations {
  nav: {
    features: string;
    howItWorks: string;
    comparison: string;
    pricing: string;
    signIn: string;
    getStarted: string;
  };
  hero: {
    badge: string;
    headlinePart1: string;
    headlinePart2: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    noCardRequired: string;
    promptPlaceholder: string;
    promptTabCafe: string;
    promptTabSaaS: string;
    promptTabStudio: string;
    promptCafeText: string;
    promptSaaSText: string;
    promptStudioText: string;
    promptTabSushi: string;
    promptTabTea: string;
    promptTabChicken: string;
    promptSushiText: string;
    promptTeaText: string;
    promptChickenText: string;
    staticPreviewNotice: string;
    canvasLivePreview: string;
    clickToEditBadge: string;
  };
  comparison: {
    sectionTag: string;
    title: string;
    subtitle: string;
    traditionalTitle: string;
    traditionalSubtitle: string;
    skipliTitle: string;
    skipliSubtitle: string;
    point1Traditional: string;
    point1Skipli: string;
    point2Traditional: string;
    point2Skipli: string;
    point3Traditional: string;
    point3Skipli: string;
    point4Traditional: string;
    point4Skipli: string;
  };
  features: {
    sectionTag: string;
    title: string;
    subtitle: string;
    f1Title: string;
    f1Desc: string;
    f1Tag: string;
    f2Title: string;
    f2Desc: string;
    f2Tag: string;
    f3Title: string;
    f3Desc: string;
    f3Tag: string;
    f4Title: string;
    f4Desc: string;
    f4Tag: string;
  };
  workflow: {
    sectionTag: string;
    title: string;
    subtitle: string;
    step1Num: string;
    step1Title: string;
    step1Desc: string;
    step2Num: string;
    step2Title: string;
    step2Desc: string;
    step3Num: string;
    step3Title: string;
    step3Desc: string;
    step4Num: string;
    step4Title: string;
    step4Desc: string;
  };
  pricing: {
    sectionTag: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    guarantee: string;
    starterPlan: {
      badge: string;
      name: string;
      price: string;
      suffix: string;
      credits: string;
      unitPrice?: string;
      desc: string;
      features: string[];
      cta: string;
      isPopular?: boolean;
    };
    creatorPlan: {
      badge: string;
      name: string;
      price: string;
      suffix: string;
      credits: string;
      unitPrice?: string;
      desc: string;
      features: string[];
      cta: string;
      isPopular?: boolean;
    };
    proPlan: {
      badge: string;
      name: string;
      price: string;
      suffix: string;
      credits: string;
      unitPrice?: string;
      desc: string;
      features: string[];
      cta: string;
      isPopular?: boolean;
    };
    // Legacy fields for backward compatibility
    cardBadge: string;
    planName: string;
    planPrice: string;
    planSuffix: string;
    planPeriod: string;
    planDesc: string;
    feature1: string;
    feature2: string;
    feature3: string;
    feature4: string;
    feature5: string;
    cta: string;
  };
  finalCta: {
    title: string;
    subtitle: string;
    button: string;
    footnote: string;
  };
  footer: {
    tagline: string;
    product: string;
    documentation: string;
    terms: string;
    privacy: string;
    rights: string;
  };
  modal: {
    title: string;
    placeholderNote: string;
    close: string;
  };
}

export const translations: Record<Language, Translations> = {
  vi: {
    nav: {
      features: 'Tính năng',
      howItWorks: 'Quy trình',
      comparison: 'So sánh',
      pricing: 'Trải nghiệm',
      signIn: 'Đăng nhập',
      getStarted: 'Bắt đầu miễn phí',
    },
    hero: {
      badge: 'Công cụ dựng website với trí tuệ nhân tạo',
      headlinePart1: 'Hiện thực hóa ý tưởng website',
      headlinePart2: 'chỉ từ những mô tả tự nhiên',
      subheadline:
        'Hỗ trợ bạn phác thảo, xây dựng và tinh chỉnh giao diện trực quan theo nhu cầu thực tế. Không cần thiết lập phức tạp, tối ưu hóa thời gian và làm chủ mã nguồn.',
      ctaPrimary: 'Trải nghiệm với 20 credits',
      ctaSecondary: 'Xem video giới thiệu',
      noCardRequired: 'Không yêu cầu thẻ tín dụng • Bắt đầu ngay sau khi đăng ký',
      promptPlaceholder: 'Mô tả ý tưởng trang web bạn muốn tạo...',
      promptTabCafe: 'Quán cà phê',
      promptTabSaaS: 'Phần mềm',
      promptTabStudio: 'Studio ảnh',
      promptCafeText: 'Tạo trang web cho tiệm cà phê rang thủ công với danh mục thức uống và khu vực đặt bàn.',
      promptSaaSText: 'Tạo trang giới thiệu giải pháp quản lý công việc với bảng tính năng và biểu giá minh bạch.',
      promptStudioText: 'Tạo trang danh mục tác phẩm cho studio nhiếp ảnh với phong cách tối giản và form liên hệ.',
      promptTabSushi: 'Sango Sushi',
      promptTabTea: 'Nom Nom Tea',
      promptTabChicken: 'ATL Chicken',
      promptSushiText: 'Thiết kế website ẩm thực Nhật Bản cho Sango Sushi với menu sushi tươi sống, quầy Omakase và giờ phục vụ.',
      promptTeaText: 'Tạo website hiện đại cho quán trà sữa và ăn vặt Nom Nom với danh mục topping, đồ uống đặc trưng và địa chỉ.',
      promptChickenText: 'Xây dựng website cho quán gà rán giòn ATL Chicken House với combo gia đình, nước sốt đặc biệt và số điện thoại giao hàng.',
      staticPreviewNotice: 'Bản xem trước tĩnh • Cuộn chuột để xem toàn bộ website',
      canvasLivePreview: 'Khu vực xem trước trực quan',
      clickToEditBadge: 'Nhấp chuột vào để chỉnh sửa nội dung',
    },
    comparison: {
      sectionTag: 'Góc nhìn thực tế',
      title: 'Tối ưu hóa quy trình xây dựng website',
      subtitle:
        'Thay vì mất nhiều thời gian trao đổi qua lại giữa bản thảo và lập trình, bạn có thể kiểm chứng ý tưởng trực tiếp ngay trên màn hình.',
      traditionalTitle: 'Cách làm truyền thống',
      traditionalSubtitle: 'Nhiều bước trung gian và tốn thời gian',
      skipliTitle: 'Với Skipli Canvas',
      skipliSubtitle: 'Rút ngắn thời gian, tập trung vào ý tưởng',
      point1Traditional: 'Mất nhiều ngày để dựng khung trang sơ khởi từ tài liệu thiết kế.',
      point1Skipli: 'Khởi tạo bố cục trang hoàn chỉnh nhanh chóng từ câu mô tả ý tưởng.',
      point2Traditional: 'Thay đổi tiêu đề, màu sắc hoặc hình ảnh phải can thiệp trực tiếp vào mã nguồn.',
      point2Skipli: 'Nhấp đúp chuột vào bất kỳ đoạn chữ nào trên giao diện để sửa trực tiếp.',
      point3Traditional: 'Khó kiểm tra giao diện trên điện thoại và máy tính bảng trong lúc đang dựng.',
      point3Skipli: 'Xem trước lập tức trên các chế độ màn hình khác nhau trong cùng một không gian làm việc.',
      point4Traditional: 'Bị ràng buộc vào nền tảng đóng hoặc tốn phí duy trì mã nguồn định kỳ.',
      point4Skipli: 'Xuất toàn bộ mã nguồn HTML và CSS sạch, sẵn sàng triển khai trên hosting của bạn.',
    },
    features: {
      sectionTag: 'Bộ Công Cụ Trực Quan',
      title: 'Kiểm soát từng chi tiết trực tiếp trên màn hình',
      subtitle: 'Mỗi tính năng được thiết kế thực tế để bạn chỉnh sửa giao diện nhanh chóng mà không cần kiến thức lập trình phức tạp.',
      f1Title: 'Click-to-Edit & Toolbar Nổi',
      f1Desc: 'Nhấp đúp vào bất kỳ dòng tiêu đề hoặc đoạn văn nào trên website để sửa chữ tức thì với thanh công cụ định dạng nổi.',
      f1Tag: 'In-line Editing',
      f2Title: 'Trình Thay Ảnh Thông Minh & Đổi Thứ Tự Thẻ',
      f2Desc: 'Click vào ảnh để tải ảnh mới từ máy tính hoặc dùng Unsplash. Kéo thả và đổi trật tự các khối menu, dịch vụ nhẹ nhàng.',
      f2Tag: 'Smart Media',
      f3Title: 'Điều Hướng Phân Đoạn & Xem Code Nhanh',
      f3Desc: 'Mở Drawer điều hướng để chuyển nhanh đến các phần Hero, Menu, Footer và xem mã nguồn HTML/Tailwind tương ứng.',
      f3Tag: 'Section Navigator',
      f4Title: 'Lịch Sử Phiên Bản & Hoàn Tác Đa Tầng',
      f4Desc: 'Hệ thống tự động lưu từng mốc prompt và chỉnh sửa. Dễ dàng Undo/Redo hoặc khôi phục lại phiên bản ưng ý bất cứ lúc nào.',
      f4Tag: 'Time-Machine History',
    },
    workflow: {
      sectionTag: 'Quy Trình 4 Bước Đơn Giản',
      title: 'Từ câu lệnh sơ khai đến trang web sẵn sàng sử dụng',
      subtitle: 'Một quy trình trực quan, rõ ràng giúp bạn chủ động xây dựng trang web hoàn chỉnh trong vài phút.',
      step1Num: '01',
      step1Title: 'Mô tả ý tưởng & phong cách',
      step1Desc: 'Nhập ngành nghề, màu sắc chủ đạo và các mục mong muốn bằng ngôn ngữ tự nhiên. Trợ lý AI phân tích và lên khung ngay.',
      step2Num: '02',
      step2Title: 'Xem trước thời gian thực (Live Preview)',
      step2Desc: 'Giao diện hiển thị trực tiếp bên cạnh khung chat. Kiểm tra tức thì độ hiển thị chuẩn xác trên máy tính và điện thoại.',
      step3Num: '03',
      step3Title: 'Tinh chỉnh trực quan bằng mắt',
      step3Desc: 'Nhấp chuột sửa trực tiếp văn bản, thay thế hình ảnh từ máy tính hoặc đổi vị trí các khối nội dung theo ý bạn.',
      step4Num: '04',
      step4Title: 'Tải trọn bộ mã nguồn sạch HTML',
      step4Desc: 'Xuất file mã nguồn HTML & Tailwind CSS chuẩn, hoàn toàn độc lập và sẵn sàng để bạn đưa lên bất kỳ hosting nào.',
    },
    pricing: {
      sectionTag: 'Bảng Giá Minh Bạch',
      title: 'Khám phá các gói tín dụng linh hoạt',
      subtitle: 'Thanh toán 1 lần duy nhất qua cổng bảo mật Stripe • Không phí duy trì định kỳ • Credits vĩnh viễn không bao giờ hết hạn.',
      disclaimer: 'Mã hóa SSL 256-bit • Đạt chuẩn bảo mật quốc tế PCI-DSS Level 1 • Powered by Stripe',
      guarantee: 'Cam kết hoàn 100% credit: Khi dừng tạo web giữa chừng, credit hold được hoàn trả ngay lập tức.',
      starterPlan: {
        badge: 'Trải Nghiệm Miễn Phí',
        name: 'Starter Trial',
        price: '$0',
        suffix: '/ dùng thử',
        credits: '20 Credits ban đầu',
        desc: 'Tặng ngay 20 credits miễn phí khi tạo tài khoản để bạn khám phá toàn bộ tính năng tạo web bằng AI.',
        features: [
          '20 Credits sử dụng ngay sau khi đăng ký',
          'Chỉnh sửa chữ & bố cục thủ công 100% miễn phí',
          'Xem trước trực tiếp trên Desktop, Tablet & Mobile',
          'Lịch sử phiên bản & hoàn tác mốc 1 chạm',
          'Xuất trọn bộ mã nguồn HTML/Tailwind độc lập'
        ],
        cta: 'Đăng ký nhận 20 credits',
        isPopular: false,
      },
      creatorPlan: {
        badge: 'Phổ Biến Nhất',
        name: 'Creator Pack',
        price: '$9.99',
        suffix: '/ nạp 1 lần',
        credits: '+100 Credits',
        unitPrice: '~$0.100/credit',
        desc: 'Gói nạp lý tưởng cho freelancers và cá nhân sáng tạo nội dung cần dựng landing page và website chuyên nghiệp.',
        features: [
          'Tạo ~100 lần website hoặc tinh chỉnh prompt',
          'Xuất mã nguồn HTML/CSS/Tailwind độc lập',
          'Xem trước trực tiếp Presigned URL bảo mật',
          'Credits vĩnh viễn (Không bao giờ hết hạn)',
          'Không phí ẩn, không tự động gia hạn định kỳ'
        ],
        cta: 'Nạp gói $9.99',
        isPopular: false,
      },
      proPlan: {
        badge: 'Tối Ưu Nhất • Tiết Kiệm 17%',
        name: 'Pro Studio',
        price: '$24.99',
        suffix: '/ nạp 1 lần',
        credits: '+300 Credits',
        unitPrice: '~$0.083/credit',
        desc: 'Gói dung lượng cao dành cho agency, studio thiết kế và doanh nghiệp có nhu cầu dựng web liên tục.',
        features: [
          'Tạo ~300 lần website hoặc tinh chỉnh prompt',
          'Xuất mã nguồn HTML/CSS/Tailwind độc lập',
          'Xem trước trực tiếp Presigned URL bảo mật',
          'Credits vĩnh viễn (Không bao giờ hết hạn)',
          'Ưu tiên tốc độ xử lý & hàng chờ AI cao cấp'
        ],
        cta: 'Nạp gói $24.99',
        isPopular: true,
      },
      // Legacy fields
      cardBadge: 'Dành cho người dùng mới',
      planName: 'Gói Trải Nghiệm',
      planPrice: '0đ',
      planSuffix: '/ khởi đầu',
      planPeriod: '20 Credits ban đầu',
      planDesc: 'Đầy đủ tính năng cốt lõi để bạn khám phá và tạo trang web thử nghiệm hoàn chỉnh.',
      feature1: '20 Credits dùng thử ngay sau khi hoàn tất đăng ký',
      feature2: 'Chỉnh sửa chữ và bố cục thủ công hoàn toàn miễn phí',
      feature3: 'Xem trước trên màn hình máy tính và thiết bị di động',
      feature4: 'Quản lý lịch sử phiên bản và khôi phục khi cần',
      feature5: 'Tải về mã nguồn trang web đã tạo',
      cta: 'Đăng ký nhận 20 credits',
    },
    finalCta: {
      title: 'Bắt đầu xây dựng website của bạn ngay hôm nay',
      subtitle: 'Đăng ký tài khoản trong vài phút và tự mình trải nghiệm quy trình tạo trang web linh hoạt.',
      button: 'Tạo tài khoản dùng thử',
      footnote: 'Miễn phí 20 credits ban đầu • Không cần thẻ tín dụng',
    },
    footer: {
      tagline: 'Không gian làm việc và khởi tạo trang web thông minh.',
      product: 'Sản phẩm',
      documentation: 'Hướng dẫn',
      terms: 'Điều khoản sử dụng',
      privacy: 'Chính sách bảo mật',
      rights: 'Bản quyền thuộc về Skipli Canvas. Đã đăng ký bản quyền.',
    },
    modal: {
      title: 'Video giới thiệu Skipli Canvas',
      placeholderNote: 'Video giới thiệu chi tiết sẽ sớm được cập nhật tại đây. Bạn có thể đăng ký tài khoản để trải nghiệm trực tiếp ngay bây giờ.',
      close: 'Đóng',
    },
  },
  en: {
    nav: {
      features: 'Features',
      howItWorks: 'How It Works',
      comparison: 'Comparison',
      pricing: 'Trial',
      signIn: 'Sign In',
      getStarted: 'Get Started Free',
    },
    hero: {
      badge: 'AI-assisted visual website canvas',
      headlinePart1: 'Bring your website ideas to life',
      headlinePart2: 'from simple natural prompts',
      subheadline:
        'Draft, structure, and visually refine production-ready web interfaces. Save hours of manual setup while keeping total control over your code.',
      ctaPrimary: 'Start with 20 trial credits',
      ctaSecondary: 'Watch preview demo',
      noCardRequired: 'No credit card required • Available immediately after sign up',
      promptPlaceholder: 'Describe the website you want to build...',
      promptTabCafe: 'Coffee Shop',
      promptTabSaaS: 'Software SaaS',
      promptTabStudio: 'Photo Studio',
      promptCafeText: 'Build a landing page for an artisan coffee roastery with drink menu and table reservation.',
      promptSaaSText: 'Build a product page for a team task management tool with clear pricing and feature tiers.',
      promptStudioText: 'Build a clean portfolio page for a photography studio with a photo grid and contact inquiry.',
      promptTabSushi: 'Sango Sushi',
      promptTabTea: 'Nom Nom Tea',
      promptTabChicken: 'ATL Chicken',
      promptSushiText: 'Design a premium Japanese restaurant website for Sango Sushi with fresh nigiri, Omakase bar menu, and hours.',
      promptTeaText: 'Create a vibrant website for Nom Nom Tea & Bites showcasing boba drinks, street snacks, and store locator.',
      promptChickenText: 'Build a fast-casual site for ATL Chicken House featuring crispy chicken combos, signature sauces, and ordering.',
      staticPreviewNotice: 'Static Preview Mode • Scroll to explore full restaurant website',
      canvasLivePreview: 'Live Visual Canvas Preview',
      clickToEditBadge: 'Click any text on canvas to edit directly',
    },
    comparison: {
      sectionTag: 'Practical Perspective',
      title: 'Optimizing your website creation workflow',
      subtitle:
        'Instead of spending days going back and forth between design drafts and code, test your ideas directly on a live canvas.',
      traditionalTitle: 'Traditional Approach',
      traditionalSubtitle: 'Multiple handoffs and time-consuming cycles',
      skipliTitle: 'With Skipli Canvas',
      skipliSubtitle: 'Shorter iterations, focused on your ideas',
      point1Traditional: 'Takes days to draft the initial layout from scratch.',
      point1Skipli: 'Generate a well-structured page layout quickly from your prompt.',
      point2Traditional: 'Changing copy or simple styles requires code adjustments and developer reviews.',
      point2Skipli: 'Double-click any heading or paragraph on the canvas to edit copy directly.',
      point3Traditional: 'Challenging to preview mobile and desktop versions simultaneously during drafting.',
      point3Skipli: 'Switch seamlessly between desktop, tablet, and mobile views in one workspace.',
      point4Traditional: 'Locked into proprietary site builders with recurring platform lock-in fees.',
      point4Skipli: 'Export clean HTML and Tailwind CSS ready to deploy on any host of your choice.',
    },
    features: {
      sectionTag: 'Visual Editing Suite',
      title: 'Full direct control over every pixel on screen',
      subtitle: 'Engineered for practical real-world iteration: edit copy, swap media, and fine-tune layout with zero developer bottleneck.',
      f1Title: 'Click-to-Edit & Floating Toolbar',
      f1Desc: 'Double-click any heading or paragraph on the live page to edit copy in real time with the floating formatting palette.',
      f1Tag: 'In-line Editing',
      f2Title: 'Smart Image Replacer & Card Reorder',
      f2Desc: 'Click any image to upload assets from your desktop or browse Unsplash. Reorder pricing and service cards with simple arrows.',
      f2Tag: 'Smart Media',
      f3Title: 'Section Navigator & Instant Code Inspector',
      f3Desc: 'Open the section drawer to quickly jump between Hero, Menu, and Footer blocks while inspecting clean HTML and Tailwind markup.',
      f3Tag: 'Section Navigator',
      f4Title: 'Time-Machine History & Multi-turn Rollback',
      f4Desc: 'Every prompt adjustment is tracked sequentially. Undo, redo, or roll back to any earlier milestone with 0 risk of losing work.',
      f4Tag: 'Time-Machine History',
    },
    workflow: {
      sectionTag: '4-Step Streamlined Flow',
      title: 'From plain natural prompt to deployable code',
      subtitle: 'A transparent, reliable process that empowers you to launch production-grade pages in minutes.',
      step1Num: '01',
      step1Title: 'Describe your vision',
      step1Desc: 'Type your business context, preferred color palette, and desired structure using conversational natural language.',
      step2Num: '02',
      step2Title: 'Live interactive preview',
      step2Desc: 'Your website renders side-by-side with the chat canvas. Verify responsive layouts on desktop and mobile in real time.',
      step3Num: '03',
      step3Title: 'Visual fine-tuning',
      step3Desc: 'Double-click to rewrite headings, swap brand photos directly from your computer, and adjust component hierarchy visually.',
      step4Num: '04',
      step4Title: 'Export clean HTML package',
      step4Desc: 'Download clean, independent HTML and Tailwind CSS files ready for instant deployment on any web hosting provider.',
    },
    pricing: {
      sectionTag: 'Transparent Pricing',
      title: 'Choose the perfect plan for your creative workflow',
      subtitle: 'One-time payment via Stripe • No recurring monthly subscriptions • Credits never expire.',
      disclaimer: '256-bit SSL Encryption • PCI-DSS Level 1 Certified Secure Payments • Powered by Stripe',
      guarantee: '100% Credit Refund Guarantee: Cancel anytime during generation for an immediate full credit refund.',
      starterPlan: {
        badge: 'Free Trial',
        name: 'Starter Trial',
        price: '$0',
        suffix: '/ starter',
        credits: '20 Initial Credits',
        desc: 'Free 20 trial credits granted immediately upon sign up so you can explore full AI website generation.',
        features: [
          '20 Credits credited immediately upon account sign up',
          'Manual text & visual editing is 100% credit-free',
          'Interactive desktop, tablet, and mobile previews',
          'Full version history and instant rollback',
          'Full export access to your generated HTML code'
        ],
        cta: 'Claim 20 Free Credits',
        isPopular: false,
      },
      creatorPlan: {
        badge: 'Most Popular',
        name: 'Creator Pack',
        price: '$9.99',
        suffix: '/ one-time',
        credits: '+100 Credits',
        unitPrice: '~$0.100/credit',
        desc: 'Built for freelancers and creators building landing pages and websites with high velocity.',
        features: [
          'Generate ~100 websites or prompt refinements',
          'Export standalone HTML/CSS/Tailwind source code',
          'Instant live preview via secure presigned URL',
          'Permanent credits (Never expire, no monthly fee)',
          'No recurring charges, pay as you go'
        ],
        cta: 'Get Creator Pack $9.99',
        isPopular: false,
      },
      proPlan: {
        badge: 'Best Value • Save 17%',
        name: 'Pro Studio',
        price: '$24.99',
        suffix: '/ one-time',
        credits: '+300 Credits',
        unitPrice: '~$0.083/credit',
        desc: 'High-volume AI web generation pack for agencies, design studios, and growing businesses.',
        features: [
          'Generate ~300 websites or prompt refinements',
          'Export standalone HTML/CSS/Tailwind source code',
          'Instant live preview via secure presigned URL',
          'Permanent credits (Never expire, no monthly fee)',
          'Priority AI rendering & high-speed generation queue'
        ],
        cta: 'Get Pro Studio $24.99',
        isPopular: true,
      },
      // Legacy fields
      cardBadge: 'For New Users',
      planName: 'Starter Experience',
      planPrice: '$0',
      planSuffix: '/ starter',
      planPeriod: '20 Initial Credits',
      planDesc: 'Includes all core capabilities so you can create and explore a complete test website.',
      feature1: '20 Credits credited immediately upon account sign up',
      feature2: 'Manual text and layout editing is 100% credit-free',
      feature3: 'Interactive desktop, tablet, and mobile previews',
      feature4: 'Full version history and instant rollback',
      feature5: 'Full export access to your generated code',
      cta: 'Register to claim 20 credits',
    },
    finalCta: {
      title: 'Start shaping your website today',
      subtitle: 'Create your account in minutes and experience a responsive, visual approach to web building.',
      button: 'Create Free Account',
      footnote: 'Includes 20 starter credits • No credit card required',
    },
    footer: {
      tagline: 'A focused, intelligent workspace for visual website creation.',
      product: 'Product',
      documentation: 'Documentation',
      terms: 'Terms of Service',
      privacy: 'Privacy Policy',
      rights: 'All rights reserved. Skipli Canvas.',
    },
    modal: {
      title: 'Skipli Canvas Preview Demo',
      placeholderNote: 'A comprehensive walkthrough video will be available here soon. You can sign up now to explore the live experience directly.',
      close: 'Close',
    },
  },
};

