/* Original bilingual learning series. Illustrative data only. */
PORTFOLIO.articles.push(...[
  {
    "slug": "product-foundations",
    "project": 3,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "Product Analytics: from evidence to decisions",
      "Product Analytics: từ bằng chứng đến quyết định"
    ],
    "intro": [
      "How to connect user actions with product priorities.",
      "Kết nối hành vi với ưu tiên sản phẩm."
    ],
    "level": "Foundation",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "A subscription app wants more customers to reach their first meaningful outcome—not simply open the app.",
          "Ứng dụng subscription muốn người dùng đạt giá trị đầu tiên, không chỉ mở app."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Define a decision, an eligible population, a behavior and a metric window. Distinguish descriptive evidence from causal impact.",
          "Xác định quyết định, nhóm đủ điều kiện, hành vi và cửa sổ đo. Phân biệt mô tả với tác động nhân quả."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "If 300 of 500 eligible users complete a first task within seven days, activation is 60%. Investigate the remaining 200 before proposing a change.",
          "Nếu 300/500 người đủ điều kiện hoàn tất tác vụ đầu trong 7 ngày, activation là 60%. Tìm hiểu 200 người còn lại trước khi đề xuất."
        ]
      ]
    ],
    "flow": [
      [
        "Question",
        "Data contract",
        "Evidence",
        "Decision"
      ],
      [
        "Câu hỏi",
        "Hợp đồng dữ liệu",
        "Bằng chứng",
        "Quyết định"
      ]
    ],
    "seriesIndex": 1
  },
  {
    "slug": "product-lifecycle",
    "project": 3,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "The product analytics decision loop",
      "Vòng lặp quyết định Product Analytics"
    ],
    "intro": [
      "A repeatable process from question to follow-up.",
      "Quy trình lặp từ câu hỏi đến theo dõi."
    ],
    "level": "Foundation",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "A product manager suspects onboarding is slowing conversion. The decision is whether to simplify the setup flow.",
          "PM nghi ngờ onboarding làm chậm chuyển đổi; cần quyết định có đơn giản hóa quy trình không."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Write the hypothesis, audit instrumentation, diagnose segments, prioritize a change, randomize where feasible, and monitor after rollout.",
          "Viết giả thuyết, kiểm tra tracking, chẩn đoán phân khúc, ưu tiên thay đổi, ngẫu nhiên hóa khi khả thi và theo dõi sau rollout."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "A decline in conversion after release could be due to traffic composition or seasonality. Use concurrent controls rather than assume the release caused it.",
          "Conversion giảm sau release có thể do cơ cấu traffic hoặc mùa vụ. Dùng nhóm đối chứng đồng thời thay vì quy kết cho release."
        ]
      ]
    ],
    "flow": [
      [
        "Define",
        "Instrument",
        "Diagnose",
        "Experiment",
        "Monitor"
      ],
      [
        "Định nghĩa",
        "Tracking",
        "Chẩn đoán",
        "Thử nghiệm",
        "Theo dõi"
      ]
    ],
    "seriesIndex": 2
  },
  {
    "slug": "product-event-model",
    "project": 3,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "Events, identities and session modeling",
      "Event, định danh và mô hình session"
    ],
    "intro": [
      "Build a reliable event grain before aggregating.",
      "Xây grain event tin cậy trước khi tổng hợp."
    ],
    "level": "Foundation",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "Each event should capture a timestamp, event identifier, type, pseudonymous user key and relevant context. Anonymous users need a documented identity strategy.",
          "Mỗi event cần thời điểm, mã event, loại, khóa người dùng giả danh và ngữ cảnh. Người dùng ẩn danh cần quy tắc định danh."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Deduplicate event IDs, standardize UTC and business dates, document session rules and avoid silently merging devices. A session timeout is a design choice.",
          "Loại trùng event ID, chuẩn hóa UTC và ngày nghiệp vụ, ghi quy tắc session, không tự động gộp thiết bị. Session timeout là lựa chọn thiết kế."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "One customer can view an item three times in one session: event count = 3, unique viewers = 1, sessions = 1. These are different measures.",
          "Một khách xem sản phẩm 3 lần trong một phiên: số event = 3, người xem = 1, phiên = 1. Ba chỉ số khác nhau."
        ]
      ]
    ],
    "flow": [
      [
        "User",
        "Session",
        "Event",
        "Properties"
      ],
      [
        "User",
        "Phiên",
        "Event",
        "Thuộc tính"
      ]
    ],
    "code": "-- SQLite: distinguish events, users and sessions\nWITH events(user_id, session_id, event_id) AS (\n  VALUES ('u1','s1','e1'), ('u1','s1','e2'), ('u1','s1','e3')\n)\nSELECT COUNT(DISTINCT event_id) AS events,\n       COUNT(DISTINCT user_id) AS users,\n       COUNT(DISTINCT session_id) AS sessions\nFROM events;",
    "seriesIndex": 3
  },
  {
    "slug": "product-tracking-plan",
    "project": 3,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "Designing an event tracking contract",
      "Thiết kế tracking contract"
    ],
    "intro": [
      "Make analytics requirements testable before release.",
      "Biến yêu cầu analytics thành tiêu chí kiểm thử trước release."
    ],
    "level": "Applied",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "For a checkout feature, the team needs to distinguish an attempted payment from a confirmed order.",
          "Với checkout, cần phân biệt lần thử thanh toán và đơn xác nhận."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Specify trigger, owner, required properties, type, uniqueness and QA criteria. Use a server-confirmed order event for revenue and idempotent deduplication by order ID. Avoid personal identifiers in payloads.",
          "Ghi trigger, owner, property bắt buộc, kiểu, tính duy nhất và tiêu chí QA. Dùng event đơn xác nhận phía server, dedup theo order ID. Tránh thông tin nhận diện cá nhân."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "Proposed events: checkout_started (cart_id, currency), payment_failed (error_category), order_confirmed (order_id, amount, currency). Validate duplicate callbacks and missing fields.",
          "Event đề xuất: checkout_started (cart_id, currency), payment_failed (error_category), order_confirmed (order_id, amount, currency). Kiểm thử callback trùng và trường thiếu."
        ]
      ]
    ],
    "flow": [
      [
        "Business goal",
        "Tracking spec",
        "QA",
        "Release",
        "Monitor"
      ],
      [
        "Mục tiêu",
        "Đặc tả",
        "QA",
        "Release",
        "Theo dõi"
      ]
    ],
    "seriesIndex": 4
  },
  {
    "slug": "product-north-star",
    "project": 3,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "North Star metrics and driver trees",
      "North Star Metric và cây KPI"
    ],
    "intro": [
      "Choose value-oriented metrics, not vanity totals.",
      "Chọn chỉ số phản ánh giá trị, không chạy theo số đẹp."
    ],
    "level": "Applied",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "A grocery marketplace wants frequent, successfully fulfilled orders without sacrificing reliability.",
          "Marketplace hàng tiêu dùng muốn tăng đơn hoàn tất thường xuyên mà không giảm độ tin cậy."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Candidate North Star: weekly customers with at least one fulfilled order. Supporting levers include active shoppers, purchase conversion and fulfillment rate; protect margin and complaints.",
          "North Star đề xuất: khách có ít nhất một đơn giao thành công mỗi tuần. Đòn bẩy gồm khách hoạt động, conversion, tỷ lệ giao; bảo vệ margin và khiếu nại."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "A campaign can raise traffic yet lower order quality. Check driver metrics by segment and compare fulfillment and gross profit before scaling.",
          "Chiến dịch có thể tăng traffic nhưng giảm chất lượng đơn. Xem driver theo phân khúc và kiểm tra fulfillment, lợi nhuận gộp trước khi mở rộng."
        ]
      ]
    ],
    "flow": [
      [
        "Eligible shoppers",
        "Purchase",
        "Fulfillment",
        "Weekly fulfilled buyers"
      ],
      [
        "Khách đủ điều kiện",
        "Mua",
        "Giao thành công",
        "Khách nhận hàng tuần"
      ]
    ],
    "seriesIndex": 5
  },
  {
    "slug": "product-user-lifecycle",
    "project": 3,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "Acquisition, activation and sustainable engagement",
      "Acquisition, activation và engagement bền vững"
    ],
    "intro": [
      "Map metrics to the user lifecycle.",
      "Gắn KPI với hành trình người dùng."
    ],
    "level": "Applied",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "A learning app acquires installs but needs learners to finish their first lesson and return.",
          "App học tập có lượt cài nhưng cần người học hoàn tất bài đầu và quay lại."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Measure acquisition by new eligible users, activation by first meaningful event within a fixed window, engagement by active users completing defined actions, retention by cohort return. Add referral and revenue where relevant.",
          "Đo acquisition bằng người mới đủ điều kiện, activation bằng hành vi giá trị đầu trong cửa sổ cố định, engagement bằng người hoạt động có hành vi định nghĩa, retention theo cohort. Thêm referral và revenue khi phù hợp."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "If installs rise but seven-day activation falls, segment by acquisition source and device; avoid optimizing installs alone.",
          "Nếu cài đặt tăng nhưng activation 7 ngày giảm, tách theo nguồn và thiết bị; tránh chỉ tối ưu lượt cài."
        ]
      ]
    ],
    "flow": [
      [
        "Acquisition",
        "Activation",
        "Engagement",
        "Retention"
      ],
      [
        "Thu hút",
        "Kích hoạt",
        "Tương tác",
        "Giữ chân"
      ]
    ],
    "seriesIndex": 6
  },
  {
    "slug": "product-ordered-funnel",
    "project": 3,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "Ordered conversion funnels with SQL",
      "Phân tích funnel có thứ tự bằng SQL"
    ],
    "intro": [
      "Diagnose friction with a consistent denominator.",
      "Chẩn đoán điểm nghẽn với mẫu số nhất quán."
    ],
    "level": "Applied",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "For a retail app, measure a closed seven-day funnel from product view to cart and purchase.",
          "Với app bán lẻ, đo funnel đóng 7 ngày từ xem sản phẩm đến thêm giỏ và mua."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Count distinct eligible users who complete each step after the previous step within the same window. Separate overall conversion from conditional step conversion.",
          "Đếm người duy nhất hoàn thành bước sau bước trước trong cùng cửa sổ. Tách conversion toàn funnel và conversion có điều kiện từng bước."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "Example: 1,200 viewers, 480 cart users, 192 purchasers. Step rates 40% and 40%; overall 16%. Investigate volume lost and feasibility, not percentages alone.",
          "Ví dụ: 1.200 người xem, 480 thêm giỏ, 192 mua. Tỷ lệ từng bước 40%, 40%; tổng 16%. Xem cả lượng mất và khả năng cải thiện."
        ]
      ]
    ],
    "code": "-- SQLite: ordered funnel, within 7 days of first view\nWITH events(user_id, event_name, t) AS (\n VALUES ('u1','view',0), ('u1','cart',1), ('u1','purchase',2),\n        ('u2','view',0), ('u2','purchase',1), ('u2','cart',2),\n        ('u3','view',0), ('u3','cart',8)\n), v AS (\n SELECT user_id, MIN(t) AS view_t FROM events\n WHERE event_name='view' GROUP BY user_id\n), c AS (\n SELECT v.user_id, v.view_t, MIN(e.t) AS cart_t\n FROM v JOIN events e USING(user_id)\n WHERE e.event_name='cart' AND e.t>v.view_t AND e.t<=v.view_t+7\n GROUP BY v.user_id,v.view_t\n), p AS (\n SELECT c.user_id FROM c JOIN events e USING(user_id)\n WHERE e.event_name='purchase' AND e.t>c.cart_t AND e.t<=c.view_t+7\n GROUP BY c.user_id\n)\nSELECT (SELECT COUNT(*) FROM v) AS viewers,\n       (SELECT COUNT(*) FROM c) AS carts,\n       (SELECT COUNT(*) FROM p) AS purchasers;",
    "chart": {
      "label": [
        [
          "Product views",
          "Cart",
          "Purchase"
        ],
        [
          "Xem sản phẩm",
          "Thêm giỏ",
          "Mua"
        ]
      ],
      "values": [
        1200,
        480,
        192
      ],
      "unit": ""
    },
    "seriesIndex": 7
  },
  {
    "slug": "product-cohort-retention",
    "project": 3,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "Cohort retention and observation windows",
      "Cohort retention và cửa sổ quan sát"
    ],
    "intro": [
      "Compare cohorts at the same age.",
      "So sánh cohort cùng độ tuổi."
    ],
    "level": "Applied",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "An app sees lower apparent D30 retention for recently acquired users. Some have not yet reached day 30.",
          "App có D30 thấp ở nhóm mới; một số người chưa đủ 30 ngày quan sát."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Define exact-day retention as distinct cohort members with a qualifying event on day N divided by initial cohort size. Exclude immature cohorts; do not convert unobserved cells to zero.",
          "Dùng retention chính xác ngày N = người trong cohort có event đạt chuẩn ngày N / số ban đầu. Loại cohort chưa trưởng thành; không biến chưa quan sát thành 0."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "For 400 mature signups, 100 return on day 7: D7 = 25%. A cohort with only four days of history has no observed D7 yet.",
          "400 đăng ký đủ thời gian, 100 quay lại ngày 7: D7 = 25%. Cohort mới có 4 ngày lịch sử chưa quan sát được D7."
        ]
      ]
    ],
    "code": "-- SQLite: exact D7; only mature users\nWITH users(id, signup_day) AS (VALUES ('a',0),('b',0),('c',8)),\nactivity(id, day) AS (VALUES ('a',7),('b',6),('c',9)),\neligible AS (SELECT * FROM users WHERE signup_day+7<=10)\nSELECT COUNT(DISTINCT CASE WHEN a.day=e.signup_day+7\n                           THEN e.id END)*1.0\n       / NULLIF(COUNT(DISTINCT e.id),0) AS d7\nFROM eligible e LEFT JOIN activity a USING(id);",
    "chart": {
      "label": [
        [
          "D0",
          "D7"
        ],
        [
          "D0",
          "D7"
        ]
      ],
      "values": [
        100,
        25
      ],
      "unit": "%"
    },
    "seriesIndex": 8
  },
  {
    "slug": "product-behavior-segments",
    "project": 5,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "Behavioral segmentation for action",
      "Phân khúc hành vi để hành động"
    ],
    "intro": [
      "Turn distinct user patterns into testable strategies.",
      "Biến mẫu hành vi thành chiến lược kiểm chứng được."
    ],
    "level": "Applied",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "A commerce team needs separate campaigns for new customers, repeat buyers and dormant customers.",
          "Đội commerce cần chiến dịch riêng cho khách mới, mua lại và ngừng hoạt động."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Use a fixed as-of date, pre-period history, explicit priority for overlapping segments and holdout evaluation. Avoid future-derived labels for targeting.",
          "Dùng ngày as-of, lịch sử trước kỳ, thứ tự ưu tiên nhóm trùng và holdout. Không dùng nhãn từ tương lai để nhắm mục tiêu."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "Example order: new within 14 days, then dormant no purchase in 90 days, then repeat with 3+ orders in 90 days, otherwise occasional. Test offers rather than assume response.",
          "Ví dụ ưu tiên: mới trong 14 ngày, rồi không mua 90 ngày, rồi mua lại ≥3 đơn/90 ngày, còn lại mua thỉnh thoảng. Thử nghiệm ưu đãi thay vì mặc định phản hồi."
        ]
      ]
    ],
    "code": "-- SQLite: mutually exclusive lifecycle rules\nWITH customers(id, age_days, days_since_purchase, orders90) AS (\n VALUES ('a',5,100,0), ('b',120,100,0), ('c',100,4,4), ('d',80,20,1)\n)\nSELECT id, CASE\n WHEN age_days<=14 THEN 'New'\n WHEN days_since_purchase>=90 THEN 'Dormant'\n WHEN orders90>=3 THEN 'Repeat'\n ELSE 'Occasional' END AS segment\nFROM customers;",
    "seriesIndex": 9
  },
  {
    "slug": "product-experimentation",
    "project": 4,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "Experimentation and causal questions",
      "Experimentation và câu hỏi nhân quả"
    ],
    "intro": [
      "Separate observed associations from incremental effects.",
      "Tách tương quan quan sát khỏi tác động gia tăng."
    ],
    "level": "Applied",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "Customers who use a wishlist appear to buy more. They may already have higher purchase intent.",
          "Khách dùng wishlist dường như mua nhiều hơn, có thể do vốn có ý định mua cao."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Randomly assign eligible users to a feature offer or control. Analyze intention-to-treat based on assignment; report exposure and adoption separately.",
          "Phân ngẫu nhiên người đủ điều kiện vào nhóm được cung cấp tính năng hoặc đối chứng. Phân tích ITT theo nhóm được phân; báo exposure và adoption riêng."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "Comparing users who chose the feature against non-users does not eliminate selection bias. Compare randomized groups under the prespecified analysis.",
          "So sánh người tự chọn tính năng với người không dùng không loại selection bias. So sánh nhóm ngẫu nhiên theo kế hoạch định trước."
        ]
      ]
    ],
    "flow": [
      [
        "Eligible users",
        "Random assignment",
        "Compare assigned groups",
        "Decision"
      ],
      [
        "User đủ điều kiện",
        "Phân nhóm ngẫu nhiên",
        "So sánh nhóm phân",
        "Quyết định"
      ]
    ],
    "seriesIndex": 10
  },
  {
    "slug": "product-ab-design",
    "project": 4,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "Designing decision-ready A/B tests",
      "Thiết kế A/B test phục vụ quyết định"
    ],
    "intro": [
      "Define success and safety before launch.",
      "Định nghĩa thành công và an toàn trước khi chạy."
    ],
    "level": "Experimentation",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "Hypothesis: showing delivery estimates earlier reduces uncertainty and improves checkout completion.",
          "Giả thuyết: hiện dự kiến giao hàng sớm giảm bất định, tăng hoàn tất checkout."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Randomize by stable user key; primary metric = purchase within seven days per assigned eligible user. Prespecify MDE, duration, analysis and guardrail margins for refund, error and contribution profit.",
          "Randomize theo khóa user ổn định; KPI chính = mua trong 7 ngày trên user đủ điều kiện được phân. Định trước MDE, thời gian, phân tích và ngưỡng guardrail hoàn tiền, lỗi, contribution."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "Rollout only if quality checks pass, improvement is practically meaningful, and guardrails satisfy predefined criteria. Otherwise revise or collect evidence according to the plan.",
          "Chỉ rollout khi kiểm tra chất lượng đạt, cải thiện có ý nghĩa thực tế và guardrail đạt tiêu chí định trước. Nếu không, chỉnh hoặc thu thập theo kế hoạch."
        ]
      ]
    ],
    "flow": [
      [
        "Hypothesis",
        "Metrics + guardrails",
        "Randomize",
        "Analyze",
        "Release decision"
      ],
      [
        "Giả thuyết",
        "KPI + guardrail",
        "Phân ngẫu nhiên",
        "Phân tích",
        "Quyết định"
      ]
    ],
    "seriesIndex": 11
  },
  {
    "slug": "product-sample-size",
    "project": 4,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "Randomization, power and sample size",
      "Ngẫu nhiên hóa, power và cỡ mẫu"
    ],
    "intro": [
      "Plan experiment precision before collecting outcomes.",
      "Lập kế hoạch độ chính xác trước khi thu kết quả."
    ],
    "level": "Experimentation",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "A team expects a checkout feature to improve purchase probability from 8% to 10%.",
          "Đội kỳ vọng tính năng checkout tăng xác suất mua từ 8% lên 10%."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Choose a two-sided alpha of 5%, power 80%, equal allocation and an absolute MDE of 2 percentage points. The sample-size approximation assumes independent binary outcomes; clustered tests need adjustments.",
          "Chọn alpha hai phía 5%, power 80%, chia đều, MDE tuyệt đối 2 điểm %. Công thức xấp xỉ giả định kết quả nhị phân độc lập; cluster cần điều chỉnh."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "The normal approximation gives about 3,213 users per group (round up); allow for eligibility and measurement loss and full business cycles. Verify with a power tool before launch.",
          "Xấp xỉ chuẩn cần khoảng 3.213 người mỗi nhóm (làm tròn lên); dự phòng eligibility, thiếu đo lường và chu kỳ kinh doanh. Kiểm tra công cụ power trước khi chạy."
        ]
      ]
    ],
    "code": "# Python standard library: normal approximation\nfrom math import sqrt, ceil\nfrom statistics import NormalDist\nz = NormalDist().inv_cdf\np0, p1 = .08, .10\np = (p0+p1)/2\nn = ((z(.975)*sqrt(2*p*(1-p)) +\n      z(.8)*sqrt(p0*(1-p0)+p1*(1-p1))) / (p1-p0))**2\nprint(ceil(n))  # 3213 per group",
    "seriesIndex": 12
  },
  {
    "slug": "product-statistical-inference",
    "project": 4,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "Interpreting lift, confidence intervals and p-values",
      "Diễn giải lift, khoảng tin cậy và p-value"
    ],
    "intro": [
      "Statistical significance is not a release decision.",
      "Ý nghĩa thống kê không đồng nghĩa quyết định release."
    ],
    "level": "Experimentation",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "Consider 360 purchases among 4,000 control users and 420 among 4,000 variant users.",
          "Ví dụ 360 lượt mua/4.000 user control và 420/4.000 user variant."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Estimate absolute lift B−A and relative lift (B−A)/A. A p-value is the probability, under the null and test assumptions, of a statistic at least as extreme as observed. A frequentist 95% interval comes from a procedure with 95% long-run coverage.",
          "Ước lượng lift tuyệt đối B−A và tương đối (B−A)/A. P-value là xác suất dưới H0 và giả định kiểm định để thống kê ít nhất cực đoan như quan sát. CI tần suất 95% là quy trình có độ bao phủ dài hạn 95%."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "Rates 9% and 10.5% imply +1.5 pp (+16.7% relative); approximate 95% CI about +0.2 to +2.8 pp. Check meaningful lift and guardrails before action.",
          "Tỷ lệ 9% và 10,5% cho +1,5 điểm % (+16,7% tương đối); CI 95% xấp xỉ +0,2 đến +2,8 điểm %. Kiểm tra lift thực tế và guardrail trước khi hành động."
        ]
      ]
    ],
    "code": "# Python: unpooled Wald interval; independent users\nfrom math import sqrt\nfrom statistics import NormalDist\na,b = 360/4000,420/4000\nlift = b-a\nse = sqrt(a*(1-a)/4000+b*(1-b)/4000)\nz = NormalDist().inv_cdf(.975)\nprint(lift, lift-z*se, lift+z*se)",
    "seriesIndex": 13
  },
  {
    "slug": "product-false-positives",
    "project": 4,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "False discoveries, peeking and experiment integrity",
      "False positive, peeking và tính toàn vẹn thử nghiệm"
    ],
    "intro": [
      "Protect decisions against repeated looks and multiple comparisons.",
      "Bảo vệ quyết định khỏi xem lặp và so sánh nhiều lần."
    ],
    "level": "Experimentation",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "An analyst tests ten unrelated null hypotheses at 5% and highlights the smallest p-value.",
          "Analyst kiểm định 10 giả thuyết không độc lập với nhau về mặt nội dung, ở mức 5%, rồi chọn p-value nhỏ nhất."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "With independent true nulls, probability of at least one false rejection is 1−0.95^10 ≈ 40.1%. Prespecify primary metrics; use Holm for family-wise error where appropriate. Check sample ratio mismatch before inference.",
          "Nếu 10 H0 đúng và kiểm định độc lập, xác suất ít nhất một bác bỏ sai là 1−0,95^10 ≈ 40,1%. Định trước KPI chính; dùng Holm để kiểm soát FWER khi phù hợp. Kiểm tra SRM trước suy luận."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "Avoid stopping a fixed-horizon test just because p falls below 0.05. Monitoring safety is different from repeatedly testing efficacy without correction.",
          "Không dừng test fixed-horizon chỉ vì p xuống dưới 0,05. Giám sát an toàn khác với kiểm định hiệu quả lặp không hiệu chỉnh."
        ]
      ]
    ],
    "code": "# Python: independent tests, all nulls true\nfor m in [1, 10, 20, 50]:\n    print(m, round(1-(1-.05)**m, 4))",
    "seriesIndex": 14
  },
  {
    "slug": "product-advanced-designs",
    "project": 4,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "Factorial and sequential experimentation",
      "Thử nghiệm factorial và sequential"
    ],
    "intro": [
      "Choose a design that matches the question and traffic.",
      "Chọn thiết kế phù hợp câu hỏi và traffic."
    ],
    "level": "Experimentation",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "Two changes—delivery estimate and payment layout—might interact. The team also needs a safe early-stopping option.",
          "Hai thay đổi—ước tính giao hàng và giao diện thanh toán—có thể tương tác. Đội cũng muốn dừng sớm hợp lệ."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "A 2×2 factorial design estimates main effects and interaction using randomized cells. Sequential monitoring is a separate design dimension; use predefined looks and appropriate boundaries, not ordinary p-values at every look.",
          "Thiết kế factorial 2×2 ước lượng main effect và interaction bằng các ô ngẫu nhiên. Sequential là chiều thiết kế riêng; dùng mốc và biên định trước, không dùng p-value thường mỗi lần xem."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "Four cells can compare no change, estimate only, layout only, both. Plan power for the interaction if it drives the decision; document stopping rules before assignment.",
          "Bốn ô: không đổi, chỉ estimate, chỉ layout, cả hai. Lập power cho interaction nếu quan trọng; ghi quy tắc dừng trước phân nhóm."
        ]
      ]
    ],
    "seriesIndex": 15
  },
  {
    "slug": "product-feature-adoption",
    "project": 3,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "Feature adoption and durable usage",
      "Feature adoption và sử dụng bền vững"
    ],
    "intro": [
      "Measure discovery, first value and repeated use.",
      "Đo khám phá, giá trị đầu và dùng lặp."
    ],
    "level": "Experimentation",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "A new saved-basket feature is available to a defined eligible population.",
          "Tính năng lưu giỏ hàng mới có nhóm người đủ điều kiện xác định."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Define exposure rate, trial rate and repeat adoption over a fixed window with clear denominators. Measure the impact on purchase or task completion separately from uptake.",
          "Định nghĩa exposure, trial và repeat adoption theo cửa sổ cố định và mẫu số rõ. Đo tác động mua hàng hay hoàn tất tác vụ tách khỏi mức sử dụng."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "Of 1,000 eligible users, 600 see the feature, 240 try it, and 90 use it twice within 14 days: exposure 60%, trial among exposed 40%, repeat adoption among eligible 9%.",
          "Trong 1.000 user đủ điều kiện, 600 thấy, 240 thử, 90 dùng hai lần/14 ngày: exposure 60%, trial trên nhóm thấy 40%, repeat adoption trên eligible 9%."
        ]
      ]
    ],
    "flow": [
      [
        "Eligible",
        "Exposed",
        "Trial",
        "Repeat"
      ],
      [
        "Đủ điều kiện",
        "Đã thấy",
        "Thử",
        "Dùng lặp"
      ]
    ],
    "chart": {
      "label": [
        [
          "Eligible",
          "Exposed",
          "Trial",
          "Repeat"
        ],
        [
          "Đủ điều kiện",
          "Đã thấy",
          "Thử",
          "Dùng lặp"
        ]
      ],
      "values": [
        1000,
        600,
        240,
        90
      ],
      "unit": ""
    },
    "seriesIndex": 16
  },
  {
    "slug": "product-checkout-case",
    "project": 6,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "Case study: simplifying e-commerce checkout",
      "Case study: đơn giản hóa checkout thương mại điện tử"
    ],
    "intro": [
      "A synthetic case where a conversion win may not be a business win.",
      "Case giả lập: thắng conversion chưa chắc thắng kinh doanh."
    ],
    "level": "Case & architecture",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "Two equal randomized groups each have 5,000 assigned users. The variant simplifies checkout and adds a free-delivery incentive.",
          "Hai nhóm ngẫu nhiên bằng nhau, mỗi nhóm 5.000 user. Variant đơn giản hóa checkout và thêm ưu đãi giao hàng."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Control: 400 purchases, contribution $2,500 total. Variant: 470 purchases, contribution $2,150 total. Conversion +1.4 pp, contribution per assigned user $0.50 vs $0.43. This bundled intervention does not identify which component caused an effect.",
          "Control: 400 lượt mua, contribution $2.500. Variant: 470 lượt mua, contribution $2.150. Conversion +1,4 điểm %, contribution mỗi user $0,50 so với $0,43. Can thiệp gộp không xác định thành phần nào tạo tác động."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "Do not recommend unconditional rollout. Estimate uncertainty for conversion and contribution using user-level outcomes, inspect refunds and errors, then design a follow-up separating checkout from the incentive.",
          "Không khuyến nghị rollout vô điều kiện. Ước lượng bất định conversion và contribution bằng dữ liệu user, kiểm tra hoàn tiền và lỗi, rồi thiết kế test tách checkout khỏi ưu đãi."
        ]
      ]
    ],
    "code": "# Python: hypothetical aggregate outcomes\nn=5000\nfor name, purchases, contribution in [('A',400,2500),('B',470,2150)]:\n    print(name, purchases/n, contribution/n)",
    "chart": {
      "label": [
        [
          "Control conversion",
          "Variant conversion"
        ],
        [
          "Conversion đối chứng",
          "Conversion variant"
        ]
      ],
      "values": [
        8,
        9.4
      ],
      "unit": "%"
    },
    "seriesIndex": 17
  },
  {
    "slug": "product-analytics-stack",
    "project": 3,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "An event-to-decision analytics architecture",
      "Kiến trúc analytics từ event đến quyết định"
    ],
    "intro": [
      "Understand tool roles without relying on vendor feature claims.",
      "Hiểu vai trò công cụ thay vì phụ thuộc quảng cáo tính năng."
    ],
    "level": "Case & architecture",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "A web/mobile retailer needs behavioral data alongside validated orders and finance totals.",
          "Retailer web/mobile cần dữ liệu hành vi kết hợp đơn và tổng tài chính đã kiểm chứng."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Possible stack: web/app instrumentation, GA4 or an event analytics platform such as Mixpanel/Amplitude, BigQuery or Redshift, SQL transformations, quality checks and Power BI. Platform capabilities vary; verify documentation for actual implementation.",
          "Stack gợi ý: tracking web/app, GA4 hoặc nền tảng event như Mixpanel/Amplitude, BigQuery hoặc Redshift, SQL transformation, kiểm tra chất lượng và Power BI. Tính năng thay đổi; xem tài liệu chính thức khi triển khai."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "Use event platforms for exploratory paths and warehouse facts for reconciled finance KPIs. Document ownership, retention, consent and access controls.",
          "Dùng nền tảng event cho khám phá hành trình, fact warehouse cho KPI tài chính đối soát. Ghi owner, lưu trữ, consent và phân quyền."
        ]
      ]
    ],
    "flow": [
      [
        "Web / app",
        "Event collector",
        "Warehouse",
        "Validated marts",
        "BI / decisions"
      ],
      [
        "Web / app",
        "Thu event",
        "Kho dữ liệu",
        "Mart kiểm chứng",
        "BI / quyết định"
      ]
    ],
    "seriesIndex": 18
  },
  {
    "slug": "product-enterprise-data-product",
    "project": 9,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "Enterprise data products: adoption meets P&L",
      "Data Product doanh nghiệp: adoption và P&L"
    ],
    "intro": [
      "Evaluate an internal analytics tool as a product.",
      "Đánh giá công cụ analytics nội bộ như sản phẩm."
    ],
    "level": "Case & architecture",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "A retail group creates a stock exception dashboard for store and category managers. Does it help them act faster and improve stock efficiency?",
          "Tập đoàn bán lẻ tạo dashboard cảnh báo tồn kho cho quản lý cửa hàng và ngành hàng. Công cụ có giúp hành động nhanh và cải thiện hiệu quả tồn không?"
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Define eligible managers, weekly meaningful dashboard use, verified exception resolutions, median time to resolution, freshness, gross margin and stockout rate. Reconcile financial metrics and monitor data quality.",
          "Định nghĩa quản lý đủ điều kiện, sử dụng dashboard có ý nghĩa hàng tuần, xử lý ngoại lệ đã xác nhận, thời gian xử lý trung vị, freshness, margin và stockout. Đối soát số tài chính, giám sát chất lượng."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "Example pilot: 40 of 80 eligible managers review actionable exceptions weekly (50%). Compare matched or randomized store clusters where feasible; do not infer P&L impact from adoption alone.",
          "Pilot minh họa: 40/80 quản lý đủ điều kiện xem ngoại lệ có thể hành động hàng tuần (50%). So sánh cụm cửa hàng ghép cặp hoặc ngẫu nhiên nếu khả thi; không suy ra P&L chỉ từ adoption."
        ]
      ]
    ],
    "flow": [
      [
        "Finance + inventory",
        "Reconciled mart",
        "Exception tool",
        "Manager action",
        "Outcome review"
      ],
      [
        "Tài chính + tồn",
        "Mart đối soát",
        "Công cụ cảnh báo",
        "Quản lý xử lý",
        "Đánh giá kết quả"
      ]
    ],
    "seriesIndex": 19
  },
  {
    "slug": "product-metric-cheatsheet",
    "project": 3,
    "topic": [
      "Product Analytics & Experimentation",
      "Product Analytics & Thử nghiệm"
    ],
    "img": null,
    "title": [
      "Product analytics metric contracts",
      "Cheat sheet: hợp đồng định nghĩa KPI"
    ],
    "intro": [
      "A compact reference for reproducible product decisions.",
      "Tài liệu tra cứu KPI có thể tái lập."
    ],
    "level": "Reference",
    "parts": [
      [
        [
          "Business context",
          "Bối cảnh nghiệp vụ"
        ],
        [
          "Different teams may report different conversion values because their eligibility, windows or grain differ.",
          "Các đội có conversion khác nhau do eligibility, cửa sổ hoặc grain khác nhau."
        ]
      ],
      [
        [
          "Method and measurement",
          "Phương pháp và đo lường"
        ],
        [
          "Write each metric with owner, numerator, denominator, eligible cohort, time zone, window, deduplication, source and quality checks. DAU counts distinct qualifying active users daily; D7 retention counts mature cohort members active exactly on day seven.",
          "Ghi KPI với owner, tử số, mẫu số, cohort đủ điều kiện, múi giờ, cửa sổ, dedup, nguồn, quality checks. DAU đếm user hoạt động đủ chuẩn mỗi ngày; D7 đếm người cohort trưởng thành có hoạt động đúng ngày 7."
        ]
      ],
      [
        [
          "Illustrative example and decision",
          "Ví dụ minh họa và quyết định"
        ],
        [
          "Before presenting lift, distinguish percentage points from relative percentage; before presenting LTV, distinguish observed revenue from a forecast; before claiming impact, evaluate causal evidence.",
          "Trước khi báo lift, phân biệt điểm % và % tương đối; trước khi báo LTV, tách revenue quan sát và forecast; trước khi khẳng định tác động, đánh giá bằng chứng nhân quả."
        ]
      ]
    ],
    "seriesIndex": 20
  }
]);
