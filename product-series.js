/* Compact original bilingual guide; illustrative examples only. */
PORTFOLIO.articles.push({
  "slug": "product-analytics",
  "project": 3,
  "topic": [
    "Product Analytics & Experimentation",
    "Product Analytics & Thử nghiệm"
  ],
  "img": null,
  "title": [
    "Product Analytics & Experimentation",
    "Product Analytics & Experimentation"
  ],
  "intro": [
    "A concise practical guide to product metrics, user behavior, experimentation and data products.",
    "Tổng hợp ngắn gọn KPI sản phẩm, hành vi người dùng, thử nghiệm và Data Product."
  ],
  "parts": [
    [
      [
        "Product analytics & event tracking",
        "Product analytics & tracking"
      ],
      [
        "Start with a decision. Define the user, event, timestamp, session and properties; agree on a tracking contract with Engineering. Validate duplicate IDs, required fields and time zones before measuring. Example: view_item → add_to_cart → purchase; confirm revenue using an order ID from the backend.",
        "Bắt đầu từ quyết định nghiệp vụ. Xác định user, event, timestamp, session, property; thống nhất tracking contract với Engineering. Kiểm tra trùng ID, trường bắt buộc và múi giờ trước khi đo. Ví dụ: view_item → add_to_cart → purchase; xác nhận doanh thu bằng order ID từ backend."
      ]
    ],
    [
      [
        "Product metrics & growth",
        "KPI sản phẩm & tăng trưởng"
      ],
      [
        "Choose a North Star that reflects delivered value, e.g. weekly customers with fulfilled orders. Use acquisition, activation, engagement, retention, referral and revenue to diagnose drivers. Feature adoption = eligible users completing a defined feature action / all eligible users within the same window. Track margin and refund rates as guardrails.",
        "Chọn North Star phản ánh giá trị thực, ví dụ khách nhận đơn thành công mỗi tuần. Dùng acquisition, activation, engagement, retention, referral và revenue để tìm đòn bẩy. Feature adoption = user đủ điều kiện thực hiện hành vi tính năng / tổng user đủ điều kiện trong cùng cửa sổ. Theo dõi margin và hoàn tiền."
      ]
    ],
    [
      [
        "Funnel, cohort & segmentation",
        "Funnel, cohort & phân khúc"
      ],
      [
        "For a closed, ordered funnel: 1,200 viewers → 480 cart users → 192 buyers. Step conversion = next / previous; overall conversion = 16%. Exact D7 retention = mature cohort members active on day 7 / eligible initial members. Segment by device, channel or lifecycle; do not treat a missing observation window as zero retention.",
        "Funnel đóng, đúng thứ tự: 1.200 người xem → 480 thêm giỏ → 192 mua. Conversion từng bước = bước sau / bước trước; conversion tổng = 16%. D7 chính xác = thành viên cohort đủ thời gian hoạt động đúng ngày 7 / thành viên ban đầu đủ điều kiện. Tách theo thiết bị, kênh hoặc vòng đời; không gán cohort chưa đủ thời gian bằng 0."
      ]
    ],
    [
      [
        "Experiment design & statistics",
        "Thiết kế A/B test & thống kê"
      ],
      [
        "Prespecify hypothesis, randomization unit, primary metric, guardrails, MDE, sample size and stopping rules. For 8% baseline and +2 percentage-point MDE, equal allocation, 5% two-sided alpha and 80% power, the normal approximation requires 3,213 users per group. Check sample ratio mismatch (SRM), use intention-to-treat and report effect sizes with confidence intervals. Avoid uncorrected peeking and multiple tests; factorial or sequential designs need appropriate methods.",
        "Định trước giả thuyết, đơn vị randomization, KPI chính, guardrail, MDE, cỡ mẫu và quy tắc dừng. Baseline 8%, MDE +2 điểm %, chia đều, alpha hai phía 5%, power 80%: xấp xỉ chuẩn cần 3.213 user mỗi nhóm. Kiểm tra SRM, phân tích intention-to-treat và báo effect size kèm CI. Tránh peeking và nhiều kiểm định không hiệu chỉnh; factorial/sequential cần phương pháp phù hợp."
      ]
    ],
    [
      [
        "Case study: checkout improvement",
        "Case study: cải thiện checkout"
      ],
      [
        "Illustrative randomized comparison: 5,000 assigned users per group. Control: 400 purchases (8%), $0.50 contribution/user; variant: 470 (9.4%), $0.43/user. Conversion improves by 1.4 pp (+17.5% relative), but contribution declines. Do not launch unconditionally: investigate discount costs, uncertainty, refunds and payment errors. Adoption alone is not proof of incremental impact.",
        "So sánh ngẫu nhiên minh họa: 5.000 user mỗi nhóm. Control: 400 lượt mua (8%), contribution $0,50/user; variant: 470 (9,4%), $0,43/user. Conversion tăng 1,4 điểm % (+17,5% tương đối), nhưng contribution giảm. Không rollout vô điều kiện: kiểm tra chi phí ưu đãi, bất định, hoàn tiền và lỗi thanh toán. Adoption không chứng minh tác động gia tăng."
      ]
    ],
    [
      [
        "Enterprise data products & analytics stack",
        "Data Product doanh nghiệp & kiến trúc"
      ],
      [
        "For internal stock or P&L dashboards, measure eligible managers using actionable insights, exception resolution time, data freshness, inventory efficiency and gross margin. Reconcile finance metrics and validate impact separately. Typical architecture: web/app or ERP events → GA4/event platform or ingestion → BigQuery/Redshift → validated SQL marts → Power BI → monitored decisions.",
        "Với dashboard tồn kho hoặc P&L nội bộ, đo quản lý đủ điều kiện sử dụng insight hành động được, thời gian xử lý ngoại lệ, freshness, hiệu quả tồn kho và margin. Đối soát số tài chính và kiểm chứng tác động riêng. Kiến trúc gợi ý: event web/app hoặc ERP → GA4/nền tảng event hoặc ingestion → BigQuery/Redshift → SQL mart kiểm chứng → Power BI → theo dõi quyết định."
      ]
    ]
  ],
  "flow": [
    [
      "Business question",
      "Track events",
      "Analyze metrics",
      "Experiment",
      "Decide & monitor"
    ],
    [
      "Câu hỏi",
      "Tracking",
      "Phân tích KPI",
      "Thử nghiệm",
      "Quyết định & theo dõi"
    ]
  ],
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
  "compactProduct": true,
  "aliases": [
    "product-foundations",
    "product-lifecycle",
    "product-event-model",
    "product-tracking-plan",
    "product-north-star",
    "product-user-lifecycle",
    "product-ordered-funnel",
    "product-cohort-retention",
    "product-behavior-segments",
    "product-experimentation",
    "product-ab-design",
    "product-sample-size",
    "product-statistical-inference",
    "product-false-positives",
    "product-advanced-designs",
    "product-feature-adoption",
    "product-checkout-case",
    "product-analytics-stack",
    "product-enterprise-data-product",
    "product-metric-cheatsheet"
  ],
  "examples": [
    {
      "title": [
        "Ordered funnel — SQL",
        "Funnel đúng thứ tự — SQL"
      ],
      "code": "-- SQLite: ordered funnel, within 7 days of first view\nWITH events(user_id, event_name, t) AS (\n VALUES ('u1','view',0), ('u1','cart',1), ('u1','purchase',2),\n        ('u2','view',0), ('u2','purchase',1), ('u2','cart',2),\n        ('u3','view',0), ('u3','cart',8)\n), v AS (\n SELECT user_id, MIN(t) AS view_t FROM events\n WHERE event_name='view' GROUP BY user_id\n), c AS (\n SELECT v.user_id, v.view_t, MIN(e.t) AS cart_t\n FROM v JOIN events e USING(user_id)\n WHERE e.event_name='cart' AND e.t>v.view_t AND e.t<=v.view_t+7\n GROUP BY v.user_id,v.view_t\n), p AS (\n SELECT c.user_id FROM c JOIN events e USING(user_id)\n WHERE e.event_name='purchase' AND e.t>c.cart_t AND e.t<=c.view_t+7\n GROUP BY c.user_id\n)\nSELECT (SELECT COUNT(*) FROM v) AS viewers,\n       (SELECT COUNT(*) FROM c) AS carts,\n       (SELECT COUNT(*) FROM p) AS purchasers;"
    },
    {
      "title": [
        "Confidence interval — Python",
        "Khoảng tin cậy — Python"
      ],
      "code": "# Python: unpooled Wald interval; independent users\nfrom math import sqrt\nfrom statistics import NormalDist\na,b = 360/4000,420/4000\nlift = b-a\nse = sqrt(a*(1-a)/4000+b*(1-b)/4000)\nz = NormalDist().inv_cdf(.975)\nprint(lift, lift-z*se, lift+z*se)"
    }
  ]
});
