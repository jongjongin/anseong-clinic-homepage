export const guideLanguages = [
  { code: "en", label: "English", htmlLang: "en", ogLocale: "en_US" },
  { code: "zh", label: "中文", htmlLang: "zh-CN", ogLocale: "zh_CN" },
  { code: "vi", label: "Tiếng Việt", htmlLang: "vi", ogLocale: "vi_VN" },
  { code: "th", label: "ไทย", htmlLang: "th", ogLocale: "th_TH" },
  { code: "ru", label: "Русский", htmlLang: "ru", ogLocale: "ru_RU" },
  { code: "uz", label: "Oʻzbekcha", htmlLang: "uz", ogLocale: "uz_UZ" },
  { code: "ja", label: "日本語", htmlLang: "ja", ogLocale: "ja_JP" },
] as const;

export type GuideLanguageInfo = (typeof guideLanguages)[number];
export type GuideLangCode = GuideLanguageInfo["code"];

export const KOREAN_CLINIC_NAME = "안성경희365한의원";
export const KOREAN_ADDRESS =
  "경기도 안성시 남파로 103 203호, 204호 (구 영천냉면 자리)";

export const GUIDE_ALTERNATES_LANGUAGES: Record<string, string> = {
  ko: "/",
  en: "/en",
  "zh-CN": "/zh",
  vi: "/vi",
  th: "/th",
  ru: "/ru",
  uz: "/uz",
  ja: "/ja",
  "x-default": "/",
};

export function isGuideLangCode(code: string): code is GuideLangCode {
  return guideLanguages.some((lang) => lang.code === code);
}

export function getGuideLanguageInfo(
  code: string,
): GuideLanguageInfo | undefined {
  return guideLanguages.find((lang) => lang.code === code);
}

export function getGuideLanguageFromPath(
  pathname: string | null,
): GuideLanguageInfo | undefined {
  if (!pathname) return undefined;
  const trimmed = pathname.replace(/\/+$/, "");
  const segment = trimmed.startsWith("/") ? trimmed.slice(1) : trimmed;
  if (!segment || segment.includes("/")) return undefined;
  return getGuideLanguageInfo(segment);
}

export function isGuidePath(pathname: string | null): boolean {
  return Boolean(getGuideLanguageFromPath(pathname));
}

export type GuideServiceItem = {
  slug: string;
  title: string;
  description: string;
};

export type GuideDoctorItem = {
  slug: string;
  name: string;
  title: string;
  summary: string;
};

export type GuideContent = {
  code: GuideLangCode;
  label: string;
  htmlLang: string;
  ogLocale: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  badge365: string;
  clinicName: string;
  intro: string;
  languageNote: string;
  sections: {
    hours: string;
    location: string;
    inquiry: string;
    services: string;
    doctors: string;
    notice: string;
  };
  hours: {
    weekdayLabel: string;
    weekdayTime: string;
    weekdayNote: string;
    weekendLabel: string;
    weekendTime: string;
    weekendNote: string;
    holidayNote: string;
  };
  location: {
    addressLabel: string;
    addressLocalized: string;
    koreanAddressLabel: string;
    phoneLabel: string;
    parkingLabel: string;
    parking: string;
    naverMapLabel: string;
    kakaoMapLabel: string;
  };
  inquiry: {
    description: string;
    callButton: string;
    kakaoButton: string;
  };
  servicesNote: string;
  serviceLinkLabel: string;
  services: GuideServiceItem[];
  doctorLinkLabel: string;
  doctors: GuideDoctorItem[];
  notice: string;
  backToKoreanHome: string;
};

export const guides: Record<GuideLangCode, GuideContent> = {
  en: {
    code: "en",
    label: "English",
    htmlLang: "en",
    ogLocale: "en_US",
    metaTitle: "Anseong Kyunghee 365 Korean Medicine Clinic | Guide",
    metaDescription:
      "Visitor guide for Anseong Kyunghee 365 Korean Medicine Clinic (안성경희365한의원) in Anseong, Gyeonggi-do. Hours, address, parking, treatments, doctors, and contact.",
    eyebrow: "CLINIC GUIDE",
    badge365: "Open Weekends & Public Holidays",
    clinicName: "Anseong Kyunghee 365 Korean Medicine Clinic",
    intro:
      "At Anseong Kyunghee 365 Korean Medicine Clinic (안성경희365한의원), we look beyond the site of pain and listen to how your symptoms affect daily life before deciding on a treatment plan. We aim to minimize unnecessary treatment and explain any necessary procedures before proceeding. We see patients on weekday evenings and weekends.",
    languageNote:
      "Consultations and treatments are provided in Korean only. Opening a translation app (such as Google Translate or Papago) when you visit will help us communicate smoothly.",
    sections: {
      hours: "Clinic Hours",
      location: "Location & Parking",
      inquiry: "Inquiries & Appointments",
      services: "Treatments",
      doctors: "Medical Team",
      notice: "Visitor Notice",
    },
    hours: {
      weekdayLabel: "Weekdays (Mon–Fri)",
      weekdayTime: "09:00–20:00",
      weekdayNote: "Lunch break 13:00–14:00",
      weekendLabel: "Sat · Sun · Public Holidays",
      weekendTime: "09:00–15:00",
      weekendNote: "No lunch break",
      holidayNote:
        "Closed on the eve and day of Lunar New Year (Seollal) and Chuseok.",
    },
    location: {
      addressLabel: "Address",
      addressLocalized:
        "Rooms 203 and 204, 103 Nampa-ro, Anseong-si, Gyeonggi-do (former location of Yeongcheon Naengmyeon)",
      koreanAddressLabel: "Korean address (for taxi & map apps)",
      phoneLabel: "Phone",
      parkingLabel: "Parking",
      parking:
        "Turn at the CU convenience store—both the outdoor parking lot on the left and the underground parking garage on the right are available.",
      naverMapLabel: "Open in Naver Map",
      kakaoMapLabel: "Open in KakaoMap",
    },
    inquiry: {
      description:
        "First-time visitors are welcome. Simply let us know what symptoms are bothering you, and we will guide you from check-in through the consultation and treatment process. Please contact us by phone or KakaoTalk.",
      callButton: "Call 031-8057-0750",
      kakaoButton: "KakaoTalk Consultation",
    },
    servicesNote:
      "Each link opens the detailed Korean page for that treatment.",
    serviceLinkLabel: "View details (KR)",
    services: [
      {
        slug: "spine-joint",
        title: "Spine & Joint Care",
        description:
          "Care for recurring neck, back, shoulder, and knee pain, stiffness, and posture-related discomfort in daily life.",
      },
      {
        slug: "car-accident",
        title: "Care for Symptoms After a Traffic Accident",
        description:
          "We assess neck and lower back pain and delayed symptoms such as headaches, dizziness, numbness, and fatigue, and discuss care based on your current condition.",
      },
      {
        slug: "acupuncture-chuna",
        title: "Pharmacopuncture & Chuna Manual Therapy",
        description:
          "We assess the affected muscles, ligaments, joints, and nerves and your overall body balance before discussing a suitable combination of treatments, such as pharmacopuncture (injections of medicinal extracts into acupuncture points), Chuna manual therapy, acupotomy, thread embedding, and extracorporeal shock wave therapy.",
      },
      {
        slug: "child-growth",
        title: "Pediatric Growth Care",
        description:
          "We review children’s daily habits and overall health to support healthy growth.",
      },
      {
        slug: "diet",
        title: "Weight Management",
        description:
          "We discuss a gradual approach to weight loss based on your health and daily routine, without fasting.",
      },
      {
        slug: "tonic",
        title: "Herbal Tonic Consultation",
        description:
          "We consider your daily routine and discuss herbal tonics if you wake up feeling unrefreshed, tire easily, or recover slowly.",
      },
      {
        slug: "women-health",
        title: "Women's Health Care",
        description:
          "We consider your overall health when assessing recurring symptoms such as menstrual pain, fatigue, and circulation-related discomfort.",
      },
      {
        slug: "beauty",
        title: "Aesthetic Treatments",
        description:
          "We discuss laser options based on the type of skin lesion: Dual Toning for melasma, pigmentation, and redness, or a CO2 laser for moles, skin tags, and flat warts.",
      },
    ],
    doctorLinkLabel: "Profile (KR)",
    doctors: [
      {
        slug: "yoon-jongin",
        name: "Yoon Jong-in (윤종인)",
        title: "Doctor of Korean Medicine",
        summary: "Pain & rehabilitation-focused care",
      },
      {
        slug: "im-woosang",
        name: "Im Woo-sang (임우상)",
        title: "Doctor of Korean Medicine",
        summary: "Obesity care, Chuna manual therapy & musculoskeletal ultrasound",
      },
      {
        slug: "yoon-pilgyu",
        name: "Yoon Pil-gyu (윤필규)",
        title: "Doctor of Korean Medicine",
        summary: "Chuna manual therapy & sports care in Korean medicine",
      },
      {
        slug: "lee-dohoon",
        name: "Lee Do-hoon (이도훈)",
        title: "Doctor of Korean Medicine",
        summary: "Chuna manual therapy & spine and joint care",
      },
    ],
    notice:
      "This page summarizes key information about the clinic. The Korean website is the official reference, and clinic hours may vary, so please confirm by phone or KakaoTalk before visiting. Other pages can be viewed using Google Translate from the language menu at the bottom of the screen, and some medical terms may be translated inaccurately.",
    backToKoreanHome: "Back to Korean Home (한국어 홈으로 돌아가기)",
  },

  zh: {
    code: "zh",
    label: "中文",
    htmlLang: "zh-CN",
    ogLocale: "zh_CN",
    metaTitle: "安城庆熙365韩医院 | 就诊指南",
    metaDescription:
      "韩国京畿道安城庆熙365韩医院（안성경희365한의원）中文就诊指南：诊疗时间、地址与停车、电话与KakaoTalk咨询、诊疗项目及韩医师介绍。",
    eyebrow: "就诊指南",
    badge365: "周末及节假日接诊",
    clinicName: "安城庆熙365韩医院",
    intro:
      "安城庆熙365韩医院（안성경희365한의원）不仅关注疼痛部位，也会听取您在日常生活中遇到的不便，再确定诊疗方向。本院尽量减少不必要的治疗，并在充分说明后进行必要的治疗。平日傍晚及周末均可就诊。",
    languageNote:
      "诊疗与咨询仅提供韩语服务。来院时打开翻译应用（如 Google 翻译、Papago 等），沟通会更加顺畅。",
    sections: {
      hours: "诊疗时间",
      location: "地址与停车",
      inquiry: "咨询与预约",
      services: "诊疗项目",
      doctors: "韩医师团队",
      notice: "就诊须知",
    },
    hours: {
      weekdayLabel: "工作日（周一至周五）",
      weekdayTime: "09:00–20:00",
      weekdayNote: "午休 13:00–14:00",
      weekendLabel: "周六·周日·法定节假日",
      weekendTime: "09:00–15:00",
      weekendNote: "无午休时间",
      holidayNote: "韩国春节（Seollal）和秋夕（Chuseok）的前一天及当天休诊。",
    },
    location: {
      addressLabel: "医院地址",
      addressLocalized:
        "京畿道安城市南坡路103号 203室、204室（原永川冷面旧址）",
      koreanAddressLabel: "韩文地址（打车或地图导航用）",
      phoneLabel: "联系电话",
      parkingLabel: "停车指引",
      parking:
        "从CU便利店旁转弯进入后，左侧为地面停车场，右侧为地下停车场，两处均可使用。",
      naverMapLabel: "打开 Naver 地图",
      kakaoMapLabel: "打开 KakaoMap",
    },
    inquiry: {
      description:
        "初次来院也无需担心，只需告知我们您目前感到不适的症状，我们将为您详细引导从挂号到就诊的整个流程。欢迎通过电话或KakaoTalk咨询。",
      callButton: "拨打电话 031-8057-0750",
      kakaoButton: "KakaoTalk 在线咨询",
    },
    servicesNote: "点击各项目可前往对应的韩文详细介绍页面。",
    serviceLinkLabel: "查看详情（韩文）",
    services: [
      {
        slug: "spine-joint",
        title: "脊椎与关节诊疗",
        description:
          "针对反复发作的颈、腰、肩、膝疼痛与僵硬，以及因姿势失衡引发的日常活动不便进行诊疗。",
      },
      {
        slug: "car-accident",
        title: "交通事故后遗症诊疗",
        description:
          "不仅关注颈部与腰部疼痛，还针对事故后延迟出现的头痛、头晕、麻木、疲劳等不适，结合当前身体状况提供诊疗引导。",
      },
      {
        slug: "acupuncture-chuna",
        title: "药针·推拿诊疗",
        description:
          "评估肌肉、韧带、关节及神经的损伤情况和身体平衡后，说明适合的治疗组合，如药针（将药物提取液注入穴位）、韩式推拿（Chuna）、针刀、埋线及体外冲击波治疗。",
      },
      {
        slug: "child-growth",
        title: "儿童成长诊疗",
        description:
          "结合成长期儿童的生活习惯和身体状况提供诊疗建议，以支持健康成长。",
      },
      {
        slug: "diet",
        title: "韩方减重诊疗",
        description:
          "根据您的身体状况和日常生活规律，提供便于长期坚持且无需挨饿的减重建议。",
      },
      {
        slug: "tonic",
        title: "补药调理咨询",
        description:
          "如果您睡过一觉仍感觉没有恢复精神、容易疲劳或恢复较慢，我们会结合您的身体状况和生活规律，提供有关补益类韩药的咨询。",
      },
      {
        slug: "women-health",
        title: "女性健康诊疗",
        description:
          "结合整体身体状况，评估经期疼痛、疲劳及血液循环不畅等反复不适和身体状态变化。",
      },
      {
        slug: "beauty",
        title: "皮肤美容诊疗",
        description:
          "根据皮损类型提供诊疗建议，黄褐斑、色斑及泛红可考虑双重调色激光（Dual Toning），痣、皮赘及扁平疣可考虑二氧化碳激光。",
      },
    ],
    doctorLinkLabel: "医师简介（韩文）",
    doctors: [
      {
        slug: "yoon-jongin",
        name: "尹钟仁 (윤종인)",
        title: "韩医师",
        summary: "疼痛与康复为主的诊疗",
      },
      {
        slug: "im-woosang",
        name: "任宇相 (임우상)",
        title: "韩医师",
        summary: "肥胖诊疗、推拿及肌肉骨骼超声检查",
      },
      {
        slug: "yoon-pilgyu",
        name: "尹弼圭 (윤필규)",
        title: "韩医师",
        summary: "推拿与运动韩医学诊疗",
      },
      {
        slug: "lee-dohoon",
        name: "李道勋 (이도훈)",
        title: "韩医师",
        summary: "推拿与脊椎关节诊疗",
      },
    ],
    notice:
      "本页汇总主要就诊信息。请以韩文官网为准，诊疗时间可能调整，来院前请通过电话或 KakaoTalk 确认。其他页面可通过底部的语言菜单使用 Google 自动翻译浏览，部分医学术语的译文可能不够准确。",
    backToKoreanHome: "返回韩文首页 (한국어 홈으로 돌아가기)",
  },

  vi: {
    code: "vi",
    label: "Tiếng Việt",
    htmlLang: "vi",
    ogLocale: "vi_VN",
    metaTitle:
      "Phòng khám Y học cổ truyền Hàn Quốc Anseong Kyunghee 365 | Hướng dẫn",
    metaDescription:
      "Hướng dẫn khám bệnh tại Phòng khám Y học cổ truyền Hàn Quốc Anseong Kyunghee 365 (안성경희365한의원), Anseong, Gyeonggi-do: giờ làm việc, địa chỉ, bãi đỗ xe, dịch vụ, bác sĩ và liên hệ.",
    eyebrow: "HƯỚNG DẪN ĐẾN KHÁM",
    badge365: "Khám cả cuối tuần và ngày lễ",
    clinicName: "Phòng khám Y học cổ truyền Hàn Quốc Anseong Kyunghee 365",
    intro:
      "Tại Phòng khám Y học cổ truyền Hàn Quốc Anseong Kyunghee 365 (안성경희365한의원), chúng tôi xem xét vùng đau và lắng nghe những khó khăn của bạn trong sinh hoạt hằng ngày để xác định hướng điều trị. Chúng tôi hạn chế các can thiệp không cần thiết và giải thích rõ những phương pháp cần thực hiện trước khi tiến hành. Phòng khám tiếp nhận bệnh nhân cả vào buổi tối các ngày trong tuần và vào cuối tuần.",
    languageNote:
      "Việc thăm khám và tư vấn chỉ được thực hiện bằng tiếng Hàn. Nếu bạn mở sẵn ứng dụng dịch thuật (như Google Dịch, Papago, v.v.) khi đến khám, việc trao đổi sẽ thuận tiện hơn.",
    sections: {
      hours: "Giờ làm việc",
      location: "Địa chỉ & Bãi đỗ xe",
      inquiry: "Liên hệ & Đặt lịch",
      services: "Danh mục điều trị",
      doctors: "Đội ngũ bác sĩ",
      notice: "Lưu ý khi đến khám",
    },
    hours: {
      weekdayLabel: "Ngày thường (Thứ 2–Thứ 6)",
      weekdayTime: "09:00–20:00",
      weekdayNote: "Nghỉ trưa 13:00–14:00",
      weekendLabel: "Thứ 7 · Chủ nhật · Ngày lễ",
      weekendTime: "09:00–15:00",
      weekendNote: "Không nghỉ trưa",
      holidayNote:
        "Phòng khám nghỉ vào ngày liền trước và ngày chính lễ của Tết Nguyên đán (Seollal) và Tết Trung thu (Chuseok) của Hàn Quốc.",
    },
    location: {
      addressLabel: "Địa chỉ",
      addressLocalized:
        "Phòng 203 & 204, 103 Nampa-ro, TP. Anseong, tỉnh Gyeonggi (vị trí quán Yeongcheon Naengmyeon cũ)",
      koreanAddressLabel: "Địa chỉ tiếng Hàn (dùng cho taxi và bản đồ)",
      phoneLabel: "Điện thoại",
      parkingLabel: "Bãi đỗ xe",
      parking:
        "Rẽ ở cửa hàng tiện lợi CU, bạn có thể đỗ xe ở bãi ngoài trời bên trái hoặc bãi ngầm bên phải.",
      naverMapLabel: "Mở Naver Map",
      kakaoMapLabel: "Mở KakaoMap",
    },
    inquiry: {
      description:
        "Ngay cả khi bạn đến khám lần đầu, chỉ cần cho chúng tôi biết những triệu chứng đang gây khó chịu, phòng khám sẽ hướng dẫn chi tiết từ bước tiếp nhận đến quy trình thăm khám. Vui lòng liên hệ qua điện thoại hoặc KakaoTalk.",
      callButton: "Gọi điện 031-8057-0750",
      kakaoButton: "Tư vấn qua KakaoTalk",
    },
    servicesNote:
      "Mỗi mục sẽ dẫn đến trang thông tin chi tiết bằng tiếng Hàn.",
    serviceLinkLabel: "Xem chi tiết (tiếng Hàn)",
    services: [
      {
        slug: "spine-joint",
        title: "Điều trị cột sống & khớp",
        description:
          "Chăm sóc các cơn đau và căng cứng tái diễn ở cổ, lưng, vai, đầu gối cùng sự mất cân bằng tư thế gây bất tiện trong sinh hoạt.",
      },
      {
        slug: "car-accident",
        title: "Điều trị di chứng tai nạn giao thông",
        description:
          "Chúng tôi đánh giá tình trạng hiện tại và tư vấn hướng chăm sóc cho cả đau cổ, đau thắt lưng lẫn các triệu chứng xuất hiện muộn như đau đầu, chóng mặt, tê bì và mệt mỏi.",
      },
      {
        slug: "acupuncture-chuna",
        title: "Thủy châm và nắn chỉnh bằng tay Chuna",
        description:
          "Sau khi đánh giá tình trạng cơ, dây chằng, khớp, dây thần kinh và sự cân bằng của cơ thể, chúng tôi tư vấn phối hợp các phương pháp phù hợp như thủy châm (tiêm dịch chiết dược liệu vào huyệt), nắn chỉnh bằng tay Chuna, châm dao, cấy chỉ và sóng xung kích ngoài cơ thể.",
      },
      {
        slug: "child-growth",
        title: "Thăm khám về tăng trưởng ở trẻ em",
        description:
          "Chúng tôi xem xét thói quen sinh hoạt và thể trạng của trẻ trong độ tuổi phát triển để hỗ trợ trẻ tăng trưởng khỏe mạnh.",
      },
      {
        slug: "diet",
        title: "Quản lý cân nặng",
        description:
          "Chúng tôi tư vấn cách giảm cân phù hợp với thể trạng và nếp sinh hoạt để bạn có thể duy trì lâu dài mà không phải nhịn ăn.",
      },
      {
        slug: "tonic",
        title: "Tư vấn thuốc bổ thảo dược",
        description:
          "Chúng tôi xem xét nếp sinh hoạt và tư vấn về thuốc bổ từ dược liệu khi bạn ngủ dậy vẫn thấy mệt, dễ kiệt sức hoặc hồi phục chậm.",
      },
      {
        slug: "women-health",
        title: "Chăm sóc sức khỏe phụ nữ",
        description:
          "Chúng tôi đánh giá sức khỏe tổng thể cùng những khó chịu tái diễn như đau bụng kinh, mệt mỏi và các vấn đề về tuần hoàn.",
      },
      {
        slug: "beauty",
        title: "Chăm sóc da & thẩm mỹ",
        description:
          "Chúng tôi tư vấn theo từng loại tổn thương da: laser Dual Toning cho nám, đốm sắc tố và da ửng đỏ, hoặc laser CO2 cho nốt ruồi, u mềm treo và mụn cóc phẳng.",
      },
    ],
    doctorLinkLabel: "Hồ sơ bác sĩ (tiếng Hàn)",
    doctors: [
      {
        slug: "yoon-jongin",
        name: "Yoon Jong-in (윤종인)",
        title: "Bác sĩ Y học cổ truyền Hàn Quốc",
        summary: "Tập trung vào điều trị đau và phục hồi chức năng",
      },
      {
        slug: "im-woosang",
        name: "Im Woo-sang (임우상)",
        title: "Bác sĩ Y học cổ truyền Hàn Quốc",
        summary: "Điều trị béo phì, nắn chỉnh Chuna và siêu âm cơ xương khớp",
      },
      {
        slug: "yoon-pilgyu",
        name: "Yoon Pil-gyu (윤필규)",
        title: "Bác sĩ Y học cổ truyền Hàn Quốc",
        summary: "Nắn chỉnh Chuna và chăm sóc thể thao theo y học cổ truyền Hàn Quốc",
      },
      {
        slug: "lee-dohoon",
        name: "Lee Do-hoon (이도훈)",
        title: "Bác sĩ Y học cổ truyền Hàn Quốc",
        summary: "Nắn chỉnh Chuna và điều trị cột sống, khớp",
      },
    ],
    notice:
      "Trang này tóm tắt các thông tin chính về phòng khám. Vui lòng lấy trang web tiếng Hàn làm nguồn tham khảo chính thức và xác nhận giờ khám qua điện thoại hoặc KakaoTalk trước khi đến vì lịch có thể thay đổi. Bạn có thể dùng Google Dịch trong menu ngôn ngữ ở cuối trang để xem các trang khác, nhưng một số thuật ngữ y khoa có thể được dịch chưa chính xác.",
    backToKoreanHome: "Quay lại trang chủ tiếng Hàn (한국어 홈으로 돌아가기)",
  },

  th: {
    code: "th",
    label: "ไทย",
    htmlLang: "th",
    ogLocale: "th_TH",
    metaTitle: "คลินิกแพทย์แผนเกาหลี อันซอง คยองฮี 365 | คู่มือการเข้ารับบริการ",
    metaDescription:
      "คู่มือผู้มารับบริการ คลินิกแพทย์แผนเกาหลี อันซอง คยองฮี 365 (안성경희365한의원) เมืองอันซอง จังหวัดคยองกี เวลาทำการ ที่ตั้ง ที่จอดรถ รายการตรวจ ทีมแพทย์ และช่องทางติดต่อ",
    eyebrow: "คู่มือการเข้ารับบริการ",
    badge365: "เปิดตรวจวันเสาร์ อาทิตย์ และวันหยุดนักขัตฤกษ์",
    clinicName: "คลินิกแพทย์แผนเกาหลี อันซอง คยองฮี 365",
    intro:
      "คลินิกแพทย์แผนเกาหลี อันซอง คยองฮี 365 (안성경희365한의원) ตรวจบริเวณที่ปวดและรับฟังว่าอาการส่งผลต่อการใช้ชีวิตประจำวันอย่างไร เพื่อกำหนดแนวทางการรักษา ทางคลินิกพยายามลดการรักษาที่ไม่จำเป็นและอธิบายวิธีรักษาที่จำเป็นให้เข้าใจก่อนเริ่มรักษา คลินิกเปิดตรวจทั้งช่วงเย็นวันธรรมดาและวันหยุดสุดสัปดาห์",
    languageNote:
      "การตรวจรักษาและให้คำปรึกษาให้บริการเป็นภาษาเกาหลีเท่านั้น หากเปิดแอปแปลภาษา (เช่น Google แปลภาษา หรือ Papago) มาด้วยเมื่อเข้ารับบริการ จะช่วยให้สื่อสารได้สะดวกยิ่งขึ้น",
    sections: {
      hours: "เวลาทำการ",
      location: "ที่ตั้งและที่จอดรถ",
      inquiry: "สอบถามและนัดหมาย",
      services: "รายการตรวจรักษา",
      doctors: "ทีมแพทย์",
      notice: "ข้อควรทราบก่อนเข้ารับบริการ",
    },
    hours: {
      weekdayLabel: "วันธรรมดา (จันทร์–ศุกร์)",
      weekdayTime: "09:00–20:00",
      weekdayNote: "พักกลางวัน 13:00–14:00",
      weekendLabel: "เสาร์ · อาทิตย์ · วันหยุดนักขัตฤกษ์",
      weekendTime: "09:00–15:00",
      weekendNote: "ไม่พักกลางวัน",
      holidayNote:
        "คลินิกปิดในวันก่อนและวันเทศกาลซอลลัล (วันขึ้นปีใหม่ตามปฏิทินจันทรคติของเกาหลี) และเทศกาลชูซอก",
    },
    location: {
      addressLabel: "ที่อยู่",
      addressLocalized:
        "ห้อง 203 และ 204 เลขที่ 103 ถนนนัมพาโร เมืองอันซอง จังหวัดคยองกี (เดิมคือร้านยองชอนแนงมยอน)",
      koreanAddressLabel: "ที่อยู่ภาษาเกาหลี (สำหรับแท็กซี่และแอปแผนที่)",
      phoneLabel: "โทรศัพท์",
      parkingLabel: "ที่จอดรถ",
      parking:
        "เลี้ยวตรงร้านสะดวกซื้อ CU จะมีทั้งลานจอดรถกลางแจ้งด้านซ้ายและลานจอดรถใต้ดินด้านขวา ซึ่งสามารถใช้งานได้ทั้งสองแห่ง",
      naverMapLabel: "เปิดใน Naver Map",
      kakaoMapLabel: "เปิดใน KakaoMap",
    },
    inquiry: {
      description:
        "ผู้ที่มาเป็นครั้งแรกสามารถแจ้งอาการที่ไม่สบายตัวได้เลย ทางคลินิกจะแนะนำตั้งแต่ขั้นตอนการลงทะเบียนไปจนถึงขั้นตอนการตรวจรักษา กรุณาติดต่อสอบถามทางโทรศัพท์หรือ KakaoTalk",
      callButton: "โทรศัพท์ 031-8057-0750",
      kakaoButton: "สอบถามทาง KakaoTalk",
    },
    servicesNote: "ลิงก์แต่ละรายการจะเปิดหน้ารายละเอียดภาษาเกาหลี",
    serviceLinkLabel: "ดูรายละเอียด (ภาษาเกาหลี)",
    services: [
      {
        slug: "spine-joint",
        title: "การดูแลกระดูกสันหลังและข้อต่อ",
        description:
          "ดูแลอาการปวดตึงที่คอ หลัง ไหล่ และหัวเข่าที่เป็นซ้ำ รวมถึงความไม่สมดุลของท่าทางที่รบกวนการใช้ชีวิตประจำวัน",
      },
      {
        slug: "car-accident",
        title: "การดูแลอาการหลังอุบัติเหตุทางจราจร",
        description:
          "ประเมินอาการปวดคอและปวดหลังส่วนล่าง รวมถึงอาการที่อาจเกิดขึ้นภายหลัง เช่น ปวดศีรษะ เวียนศีรษะ ชา และอ่อนเพลีย เพื่อแนะนำการดูแลตามสภาพร่างกายในขณะนั้น",
      },
      {
        slug: "acupuncture-chuna",
        title: "การฉีดสารสกัดเข้าจุดฝังเข็มและการรักษาด้วยมือแบบชูนา",
        description:
          "หลังประเมินการบาดเจ็บของกล้ามเนื้อ เอ็นยึดข้อ ข้อต่อ และเส้นประสาท รวมถึงสมดุลของร่างกาย แพทย์จะแนะนำวิธีรักษาที่เหมาะสมร่วมกัน เช่น การฉีดสารสกัดจากตัวยาเข้าจุดฝังเข็ม การรักษาด้วยมือแบบชูนา การใช้เข็มมีด การฝังไหมในจุดฝังเข็ม และการรักษาด้วยคลื่นกระแทกจากภายนอกร่างกาย",
      },
      {
        slug: "child-growth",
        title: "การดูแลการเจริญเติบโตของเด็ก",
        description:
          "ประเมินพฤติกรรมการใช้ชีวิตและสภาพร่างกายโดยรวมของเด็กวัยเจริญเติบโต เพื่อส่งเสริมการเติบโตอย่างเหมาะสม",
      },
      {
        slug: "diet",
        title: "การดูแลและควบคุมน้ำหนัก",
        description:
          "แนะนำแนวทางลดน้ำหนักที่ทำต่อเนื่องได้ตามสภาพร่างกายและวิถีชีวิต โดยไม่ต้องอดอาหาร",
      },
      {
        slug: "tonic",
        title: "ปรึกษายาสมุนไพรบำรุงร่างกาย",
        description:
          "ให้คำปรึกษาเรื่องยาสมุนไพรบำรุงร่างกายสำหรับผู้ที่นอนแล้วไม่สดชื่น เหนื่อยง่าย หรือฟื้นตัวช้า โดยพิจารณาควบคู่กับวิถีชีวิตประจำวัน",
      },
      {
        slug: "women-health",
        title: "การดูแลสุขภาพสตรี",
        description:
          "ประเมินอาการที่เกิดซ้ำ เช่น ปวดประจำเดือน อ่อนเพลีย และอาการเกี่ยวกับการไหลเวียนเลือด ควบคู่กับสภาพร่างกายโดยรวม",
      },
      {
        slug: "beauty",
        title: "การดูแลผิวพรรณและความงาม",
        description:
          "แนะนำเลเซอร์ตามชนิดของรอยโรค โดยใช้ Dual Toning สำหรับฝ้า จุดด่างดำ และรอยแดง หรือเลเซอร์ CO2 สำหรับไฝ ติ่งเนื้อ และหูดแบน",
      },
    ],
    doctorLinkLabel: "ประวัติแพทย์ (ภาษาเกาหลี)",
    doctors: [
      {
        slug: "yoon-jongin",
        name: "ยุน จงอิน (Yoon Jong-in · 윤종인)",
        title: "แพทย์แผนเกาหลี",
        summary: "เน้นดูแลอาการปวดและฟื้นฟูสมรรถภาพ",
      },
      {
        slug: "im-woosang",
        name: "อิม อูซัง (Im Woo-sang · 임우상)",
        title: "แพทย์แผนเกาหลี",
        summary:
          "ดูแลภาวะอ้วน รักษาด้วยมือแบบชูนา และตรวจอัลตราซาวนด์ระบบกล้ามเนื้อและกระดูก",
      },
      {
        slug: "yoon-pilgyu",
        name: "ยุน พิลกยู (Yoon Pil-gyu · 윤필규)",
        title: "แพทย์แผนเกาหลี",
        summary: "การรักษาด้วยมือแบบชูนาและการดูแลด้านกีฬาตามแนวทางแพทย์แผนเกาหลี",
      },
      {
        slug: "lee-dohoon",
        name: "อี โดฮุน (Lee Do-hoon · 이도훈)",
        title: "แพทย์แผนเกาหลี",
        summary: "การรักษาด้วยมือแบบชูนาและการดูแลกระดูกสันหลังและข้อต่อ",
      },
    ],
    notice:
      "หน้านี้สรุปข้อมูลสำคัญของคลินิก โปรดยึดข้อมูลจากเว็บไซต์ภาษาเกาหลีเป็นหลักและยืนยันเวลาทำการทางโทรศัพท์หรือ KakaoTalk ก่อนเดินทางมา เนื่องจากเวลาอาจเปลี่ยนแปลงได้ สำหรับหน้าอื่น ๆ สามารถใช้ Google แปลภาษาได้จากเมนูภาษาด้านล่างของหน้าจอ ทั้งนี้คำแปลศัพท์ทางการแพทย์บางคำอาจคลาดเคลื่อน",
    backToKoreanHome: "กลับสู่หน้าหลักภาษาเกาหลี (한국어 홈으로 돌아가기)",
  },

  ru: {
    code: "ru",
    label: "Русский",
    htmlLang: "ru",
    ogLocale: "ru_RU",
    metaTitle:
      "Клиника корейской медицины Ансон Кёнхи 365 | Информация для пациентов",
    metaDescription:
      "Справочная страница клиники корейской медицины Ансон Кёнхи 365 (안성경희365한의원) в Ансоне, провинция Кёнгидо: часы работы, адрес, парковка, направления лечения, врачи и контакты.",
    eyebrow: "ПАМЯТКА ПАЦИЕНТУ",
    badge365: "Приём в выходные и праздничные дни",
    clinicName: "Клиника корейской медицины Ансон Кёнхи 365",
    intro:
      "В клинике корейской медицины Ансон Кёнхи 365 (안성경희365한의원) мы осматриваем болезненную область и выясняем, что беспокоит вас в повседневной жизни, чтобы подобрать лечение. Мы стараемся избегать лишних процедур и заранее объясняем, какие процедуры нужны. Мы принимаем пациентов по вечерам в будни и в выходные.",
    languageNote:
      "Приём и консультации проводятся только на корейском языке. Если вы откроете приложение-переводчик (например, Google Переводчик или Papago) во время визита, нам будет удобнее общаться.",
    sections: {
      hours: "Часы работы",
      location: "Адрес и парковка",
      inquiry: "Консультация и запись",
      services: "Направления лечения",
      doctors: "Наши врачи",
      notice: "Важная информация",
    },
    hours: {
      weekdayLabel: "Будни (Пн–Пт)",
      weekdayTime: "09:00–20:00",
      weekdayNote: "Обеденный перерыв 13:00–14:00",
      weekendLabel: "Сб · Вс · Гос. праздники",
      weekendTime: "09:00–15:00",
      weekendNote: "Без перерыва на обед",
      holidayNote:
        "Клиника закрыта накануне и в сам день праздников Соллаль (Лунный Новый год) и Чхусок.",
    },
    location: {
      addressLabel: "Адрес",
      addressLocalized:
        "Провинция Кёнгидо, г. Ансон, ул. Нампа-ро, д. 103, помещения 203 и 204 (на месте бывшего ресторана «Ёнчхон нэнмён»)",
      koreanAddressLabel: "Адрес на корейском языке (для такси и навигатора)",
      phoneLabel: "Телефон",
      parkingLabel: "Парковка",
      parking:
        "Поверните у магазина CU: слева будет наземная парковка, справа — подземная, можно воспользоваться любой из них.",
      naverMapLabel: "Открыть в Naver Map",
      kakaoMapLabel: "Открыть в KakaoMap",
    },
    inquiry: {
      description:
        "Даже если вы обращаетесь к нам впервые, просто расскажите о беспокоящих симптомах — мы подскажем всё от регистрации до порядка приёма. Пожалуйста, свяжитесь с нами по телефону или через KakaoTalk.",
      callButton: "Позвонить 031-8057-0750",
      kakaoButton: "Написать в KakaoTalk",
    },
    servicesNote:
      "Каждая ссылка открывает подробную страницу на корейском языке.",
    serviceLinkLabel: "Подробнее (на корейском)",
    services: [
      {
        slug: "spine-joint",
        title: "Лечение позвоночника и суставов",
        description:
          "Помощь при повторяющихся болях и скованности в шее, пояснице, плечах и коленях, а также при нарушениях осанки, мешающих повседневной жизни.",
      },
      {
        slug: "car-accident",
        title: "Лечение симптомов после ДТП",
        description:
          "Мы оцениваем боль в шее и пояснице, а также симптомы, которые могут появиться спустя время после ДТП, включая головную боль, головокружение, онемение и усталость, и обсуждаем дальнейшее лечение с учётом вашего состояния.",
      },
      {
        slug: "acupuncture-chuna",
        title: "Фармакопунктура и мануальная терапия Чуна",
        description:
          "После оценки состояния мышц, связок, суставов и нервов, а также общего баланса тела мы обсуждаем подходящее сочетание процедур: фармакопунктуру (введение лекарственных экстрактов в акупунктурные точки), мануальную терапию Чуна, иглонож, имплантацию нитей в акупунктурные точки и экстракорпоральную ударно-волновую терапию.",
      },
      {
        slug: "child-growth",
        title: "Детский рост и развитие",
        description:
          "Мы оцениваем повседневные привычки и общее состояние ребёнка, чтобы поддержать здоровый рост.",
      },
      {
        slug: "diet",
        title: "Коррекция веса",
        description:
          "Мы обсуждаем, как постепенно снижать вес без голодания, с учётом вашего состояния и привычного распорядка дня.",
      },
      {
        slug: "tonic",
        title: "Консультация по тонизирующим травяным препаратам",
        description:
          "Если сон не приносит бодрости, вы быстро устаёте или медленно восстанавливаетесь, мы учитываем ваш распорядок дня и консультируем по тонизирующим растительным препаратам.",
      },
      {
        slug: "women-health",
        title: "Женское здоровье",
        description:
          "Мы оцениваем общее состояние организма при повторяющихся симптомах, таких как менструальная боль, утомляемость и дискомфорт, связанный с кровообращением.",
      },
      {
        slug: "beauty",
        title: "Эстетические процедуры",
        description:
          "Мы подбираем лазерную процедуру по типу поражения кожи: Dual Toning при мелазме, пигментных пятнах и покраснении или CO2-лазер для родинок, мягких фибром кожи и плоских бородавок.",
      },
    ],
    doctorLinkLabel: "О враче (на корейском)",
    doctors: [
      {
        slug: "yoon-jongin",
        name: "Юн Чон Ин (Yoon Jong-in · 윤종인)",
        title: "Врач корейской медицины",
        summary: "Лечение боли и реабилитация",
      },
      {
        slug: "im-woosang",
        name: "Им У Сан (Im Woo-sang · 임우상)",
        title: "Врач корейской медицины",
        summary:
          "Лечение ожирения, мануальная терапия Чуна и УЗИ опорно-двигательного аппарата",
      },
      {
        slug: "yoon-pilgyu",
        name: "Юн Пхиль Гю (Yoon Pil-gyu · 윤필규)",
        title: "Врач корейской медицины",
        summary: "Мануальная терапия Чуна и спортивное направление корейской медицины",
      },
      {
        slug: "lee-dohoon",
        name: "Ли До Хун (Lee Do-hoon · 이도훈)",
        title: "Врач корейской медицины",
        summary: "Мануальная терапия Чуна, лечение позвоночника и суставов",
      },
    ],
    notice:
      "На этой странице собраны основные сведения о клинике. Сверяйтесь с корейской версией сайта и уточняйте часы приёма по телефону или в KakaoTalk перед визитом, поскольку расписание может меняться. Другие страницы можно просмотреть с помощью Google Переводчика, выбрав язык внизу экрана, при этом некоторые медицинские термины могут быть переведены неточно.",
    backToKoreanHome: "На главную страницу на корейском (한국어 홈으로 돌아가기)",
  },

  uz: {
    code: "uz",
    label: "Oʻzbekcha",
    htmlLang: "uz",
    ogLocale: "uz_UZ",
    metaTitle: "Anseong Kyunghee 365 Koreya tibbiyoti klinikasi | Maʼlumotnoma",
    metaDescription:
      "Gyeonggi-do, Anseong shahridagi Anseong Kyunghee 365 Koreya tibbiyoti klinikasi (안성경희365한의원) haqida asosiy maʼlumotlar: ish vaqti, manzil, avtoturargoh, yoʻnalishlar, shifokorlar va aloqa.",
    eyebrow: "KLINIKA HAQIDA MAʼLUMOT",
    badge365: "Dam olish va bayram kunlari ham qabul",
    clinicName: "Anseong Kyunghee 365 Koreya tibbiyoti klinikasi",
    intro:
      "Anseong Kyunghee 365 Koreya tibbiyoti klinikasida (안성경희365한의원) ogʻriq sezilgan joyni tekshiramiz va kundalik hayotda nimalar sizga noqulaylik tugʻdirayotganini tinglab, davolash yoʻnalishini belgilaymiz. Keraksiz muolajalarni kamaytirishga intilamiz va zarur muolajalarni boshlashdan oldin ularni batafsil tushuntiramiz. Ish kunlari kechqurun va dam olish kunlari ham bemorlarni qabul qilamiz.",
    languageNote:
      "Qabul va maslahatlar faqat koreys tilida olib boriladi. Kelganingizda tarjima ilovasini (masalan, Google Tarjimon yoki Papago) ochib qoʻysangiz, muloqot qilish ancha qulay boʻladi.",
    sections: {
      hours: "Qabul vaqti",
      location: "Manzil va avtoturargoh",
      inquiry: "Murojaat va yozilish",
      services: "Davolash yoʻnalishlari",
      doctors: "Shifokorlar jamoasi",
      notice: "Tashrif buyuruvchilar uchun eslatma",
    },
    hours: {
      weekdayLabel: "Ish kunlari (dushanba–juma)",
      weekdayTime: "09:00–20:00",
      weekdayNote: "Tushlik tanaffusi 13:00–14:00",
      weekendLabel: "Shanba · Yakshanba · Bayram kunlari",
      weekendTime: "09:00–15:00",
      weekendNote: "Tushlik tanaffusisiz",
      holidayNote:
        "Klinika Seollal (Koreya oy taqvimidagi Yangi yil) va Chuseok bayramlarining har birida bayramdan bir kun oldin ham, bayram kuni ham yopiq boʻladi.",
    },
    location: {
      addressLabel: "Manzil",
      addressLocalized:
        "Gyeonggi viloyati, Anseong shahri, Nampa-ro koʻchasi, 103-uy, 203- va 204-xonalar (sobiq Yeongcheon Naengmyeon restorani oʻrnida)",
      koreanAddressLabel: "Koreyscha manzil (taksi va xarita ilovalari uchun)",
      phoneLabel: "Telefon",
      parkingLabel: "Avtoturargoh",
      parking:
        "CU doʻkoni yonidan burilganingizda chap tomonda yerusti, oʻng tomonda esa yerosti avtoturargohi bor — ikkalasidan ham foydalanishingiz mumkin.",
      naverMapLabel: "Naver Map ilovasida ochish",
      kakaoMapLabel: "KakaoMap ilovasida ochish",
    },
    inquiry: {
      description:
        "Birinchi marta kelayotgan boʻlsangiz ham, bezovta qilayotgan belgilaringizni aytsangiz, roʻyxatdan oʻtishdan tortib qabul jarayonigacha barchasini tushuntirib beramiz. Telefon yoki KakaoTalk orqali murojaat qiling.",
      callButton: "Qoʻngʻiroq qilish 031-8057-0750",
      kakaoButton: "KakaoTalk orqali maslahat",
    },
    servicesNote:
      "Har bir havola koreys tilidagi batafsil maʼlumot sahifasini ochadi.",
    serviceLinkLabel: "Batafsil (koreys tilida)",
    services: [
      {
        slug: "spine-joint",
        title: "Umurtqa va boʻgʻimlar davosi",
        description:
          "Boʻyin, bel, yelka va tizzadagi takroriy ogʻriq, qotishish hamda qomat muvozanati buzilishi bilan bogʻliq kundalik noqulayliklar uchun qabul.",
      },
      {
        slug: "car-accident",
        title: "Yoʻl-transport hodisasidan keyingi alomatlar boʻyicha qabul",
        description:
          "Boʻyin va bel ogʻrigʻini, shuningdek, hodisadan keyin kechroq paydo boʻlishi mumkin boʻlgan bosh ogʻrigʻi, bosh aylanishi, uvishish va charchoqni baholab, hozirgi holatingizga mos davolash yoʻnalishini tushuntiramiz.",
      },
      {
        slug: "acupuncture-chuna",
        title: "Akupunktura nuqtalariga dori yuborish va Chuna manual terapiyasi",
        description:
          "Mushaklar, boylamlar, boʻgʻimlar va nervlarning holati hamda tana muvozanatini baholagach, akupunktura nuqtalariga dori ekstraktini yuborish, Chuna manual terapiyasi, pichoqsimon igna bilan muolaja, akupunktura nuqtalariga ip joylashtirish va tanadan tashqari zarba toʻlqinlari bilan davolash kabi usullarni qanday birlashtirish mumkinligini tushuntiramiz.",
      },
      {
        slug: "child-growth",
        title: "Bolalarning oʻsishi boʻyicha qabul",
        description:
          "Bolaning sogʻlom oʻsishini qoʻllab-quvvatlash uchun uning kundalik odatlari va umumiy holatini baholaymiz.",
      },
      {
        slug: "diet",
        title: "Vaznni boshqarish",
        description:
          "Sogʻligʻingiz va kundalik turmush tarzingizga mos, och qolmasdan uzoq muddat davom ettira oladigan vazn kamaytirish yoʻlini tavsiya qilamiz.",
      },
      {
        slug: "tonic",
        title: "Quvvatlantiruvchi oʻsimlik preparatlari boʻyicha maslahat",
        description:
          "Uyqudan keyin ham tetik boʻlmasangiz, tez charchasangiz yoki sekin tiklansangiz, kun tartibingizni hisobga olib, quvvatlantiruvchi oʻsimlik preparatlari boʻyicha maslahat beramiz.",
      },
      {
        slug: "women-health",
        title: "Ayollar salomatligi",
        description:
          "Hayz ogʻrigʻi, charchoq va qon aylanishi bilan bogʻliq noqulayliklar kabi takroriy alomatlarni umumiy sogʻligʻingiz bilan birga baholaymiz.",
      },
      {
        slug: "beauty",
        title: "Teri va estetik parvarish",
        description:
          "Teri oʻzgarishining turiga qarab lazer muolajasini tavsiya qilamiz: melazma, pigment dogʻlari va qizarish uchun Dual Toning, xol, teridagi osilma oʻsimtalar va yassi soʻgallar uchun CO2 lazeri.",
      },
    ],
    doctorLinkLabel: "Shifokor haqida (koreys tilida)",
    doctors: [
      {
        slug: "yoon-jongin",
        name: "Yoon Jong-in (윤종인)",
        title: "Koreya anʼanaviy tibbiyoti shifokori",
        summary: "Ogʻriq va reabilitatsiyaga yoʻnaltirilgan qabul",
      },
      {
        slug: "im-woosang",
        name: "Im Woo-sang (임우상)",
        title: "Koreya anʼanaviy tibbiyoti shifokori",
        summary:
          "Semizlikni davolash, Chuna manual terapiyasi va tayanch-harakat tizimining ultratovush tekshiruvi",
      },
      {
        slug: "yoon-pilgyu",
        name: "Yoon Pil-gyu (윤필규)",
        title: "Koreya anʼanaviy tibbiyoti shifokori",
        summary: "Chuna manual terapiyasi va Koreya anʼanaviy tibbiyotida sport yoʻnalishi",
      },
      {
        slug: "lee-dohoon",
        name: "Lee Do-hoon (이도훈)",
        title: "Koreya anʼanaviy tibbiyoti shifokori",
        summary: "Chuna manual terapiyasi hamda umurtqa va boʻgʻimlarni davolash",
      },
    ],
    notice:
      "Bu sahifada klinika haqidagi asosiy maʼlumotlar jamlangan. Rasmiy maʼlumot uchun koreys tilidagi saytga qarang va qabul vaqti oʻzgarishi mumkinligi sababli kelishdan oldin telefon yoki KakaoTalk orqali aniqlashtiring. Boshqa sahifalarni ekran pastidagi til menyusidan Google Tarjimon orqali koʻrishingiz mumkin, ammo ayrim tibbiy atamalar noaniq tarjima qilinishi mumkin.",
    backToKoreanHome: "Koreyscha bosh sahifaga qaytish (한국어 홈으로 돌아가기)",
  },

  ja: {
    code: "ja",
    label: "日本語",
    htmlLang: "ja",
    ogLocale: "ja_JP",
    metaTitle: "安城慶熙365韓医院 | ご利用案内",
    metaDescription:
      "韓国・京畿道安城市の安城慶熙365韓医院（안성경희365한의원）の日本語ご案内ページ。診療時間・アクセス・駐車場・診療科目・韓医師紹介・お問い合わせ先をご確認いただけます。",
    eyebrow: "ご来院案内",
    badge365: "土日・祝日も診療",
    clinicName: "安城慶熙365韓医院",
    intro:
      "安城慶熙365韓医院（안성경희365한의원）では、痛みのある部位を確認し、日常生活でどのようなことにお困りかを伺ったうえで、治療方針を決めます。不要な治療はできるだけ控え、必要な治療は十分にご説明してから行います。平日の夕方や週末も診療しております。",
    languageNote:
      "診療・ご相談は韓国語のみでの対応となります。ご来院時に翻訳アプリ（Google翻訳、Papagoなど）を開いてお越しいただくと、スムーズにやり取りいただけます。",
    sections: {
      hours: "診療時間",
      location: "アクセス・駐車場",
      inquiry: "お問い合わせ・ご予約",
      services: "診療科目",
      doctors: "韓医師紹介",
      notice: "ご来院前のご案内",
    },
    hours: {
      weekdayLabel: "平日（月〜金）",
      weekdayTime: "09:00–20:00",
      weekdayNote: "昼休み 13:00–14:00",
      weekendLabel: "土・日・祝日",
      weekendTime: "09:00–15:00",
      weekendNote: "昼休みなし",
      holidayNote:
        "旧正月（ソルラル）および秋夕（チュソク）の前日と当日は休診いたします。",
    },
    location: {
      addressLabel: "住所",
      addressLocalized:
        "京畿道 安城市 南坡路103 203号室・204号室（旧・ヨンチョン冷麺の店舗跡）",
      koreanAddressLabel: "韓国語住所（タクシー・地図アプリ用）",
      phoneLabel: "電話番号",
      parkingLabel: "駐車場",
      parking:
        "CUコンビニエンスストアの角を曲がると、左手に地上駐車場、右手に地下駐車場があり、どちらもご利用いただけます。",
      naverMapLabel: "Naverマップを開く",
      kakaoMapLabel: "カカオマップを開く",
    },
    inquiry: {
      description:
        "初めてご来院の方も、つらい症状やお困りの点をお伝えいただければ、受付から診療の流れまで丁寧にご案内いたします。お電話またはKakaoTalkよりお問い合わせください。",
      callButton: "電話をかける 031-8057-0750",
      kakaoButton: "KakaoTalkで相談する",
    },
    servicesNote: "各項目をクリックすると韓国語の詳細ページが開きます。",
    serviceLinkLabel: "詳細を見る（韓国語）",
    services: [
      {
        slug: "spine-joint",
        title: "脊椎・関節診療",
        description:
          "首・腰・肩・膝の繰り返す痛みやこわばり、姿勢の崩れによる日常の動かしにくさに対応する診療です。",
      },
      {
        slug: "car-accident",
        title: "交通事故後遺症診療",
        description:
          "首や腰の痛みだけでなく、事故から時間をおいて現れる頭痛・めまい・しびれ・倦怠感まで、現在の体調に合わせてご案内します。",
      },
      {
        slug: "acupuncture-chuna",
        title: "薬鍼・Chuna（チュナ・推拿）診療",
        description:
          "筋肉・靱帯・関節・神経の損傷の状態と体のバランスを確認し、診察後に薬鍼（薬剤の抽出液を経穴に注入する治療）、Chuna（チュナ・推拿）、鍼刀、埋線鍼、体外衝撃波治療などの適切な組み合わせをご案内します。",
      },
      {
        slug: "child-growth",
        title: "お子さまの成長に関する診療",
        description:
          "成長期のお子さまの生活習慣や体調を確認し、健やかな成長を支援します。",
      },
      {
        slug: "diet",
        title: "ダイエット診療",
        description:
          "体調や生活リズムに合わせ、空腹を我慢せずに続けられる減量方法をご提案します。",
      },
      {
        slug: "tonic",
        title: "補薬（韓方薬）診療",
        description:
          "寝ても疲れが取れにくい、体力が落ちた、回復が遅いといった状態を生活リズムとともに確認し、必要な補薬のご相談を承ります。",
      },
      {
        slug: "women-health",
        title: "女性疾患診療",
        description:
          "月経痛・疲労感・血行に関する不調など、繰り返す症状や体調の変化について、全身の状態を踏まえて診察します。",
      },
      {
        slug: "beauty",
        title: "美容診療",
        description:
          "肝斑・色素斑・赤みにはデュアルトーニング、ほくろ・スキンタッグ・扁平疣贅にはCO2レーザーと、病変の種類に応じて施術をご案内します。",
      },
    ],
    doctorLinkLabel: "医師紹介（韓国語）",
    doctors: [
      {
        slug: "yoon-jongin",
        name: "ユン・ジョンイン（Yoon Jong-in · 윤종인）",
        title: "韓医師",
        summary: "痛み・リハビリ中心の診療",
      },
      {
        slug: "im-woosang",
        name: "イム・ウサン（Im Woo-sang · 임우상）",
        title: "韓医師",
        summary: "肥満の診療・チュナ（推拿）・筋骨格系の超音波検査",
      },
      {
        slug: "yoon-pilgyu",
        name: "ユン・ピルギュ（Yoon Pil-gyu · 윤필규）",
        title: "韓医師",
        summary: "チュナ（推拿）・スポーツ韓医学の診療",
      },
      {
        slug: "lee-dohoon",
        name: "イ・ドフン（Lee Do-hoon · 이도훈）",
        title: "韓医師",
        summary: "チュナ（推拿）・脊椎と関節の診療",
      },
    ],
    notice:
      "このページでは、当院の主な情報をご案内しています。正式な情報は韓国語サイトをご参照いただき、診療時間が変更になる場合がございますので、ご来院前にお電話またはKakaoTalkでご確認ください。他のページは画面下部の言語メニューからGoogleの自動翻訳でご覧いただけますが、一部の医学用語が正確に訳されない場合があります。",
    backToKoreanHome: "韓国語ホームへ戻る (한국어 홈으로 돌아가기)",
  },
};
