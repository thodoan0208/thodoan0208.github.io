/* Compact original bilingual learning guide; illustrative examples only. */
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
    "A compact learning handbook: product thinking, measurement, growth diagnosis, experimentation and responsible AI.",
    "Sổ tay ôn tập ngắn: tư duy sản phẩm, đo lường, chẩn đoán tăng trưởng, thử nghiệm và AI có kiểm soát."
  ],
  "parts": [
    [
      [
        "1. Product thinking & analyst workflow",
        "1. Tư duy sản phẩm & quy trình"
      ],
      [
        "Understand the user need, business goal and decision owner before writing SQL. Define success, form a testable hypothesis, validate data, diagnose behavior, recommend an action and measure the outcome. Before/after comparisons alone do not establish causality.",
        "Hiểu nhu cầu người dùng, mục tiêu kinh doanh và người ra quyết định trước khi viết SQL. Xác định tiêu chí thành công → giả thuyết → kiểm tra dữ liệu → phân tích → đề xuất → đo tác động. So sánh trước/sau chưa chứng minh quan hệ nhân quả."
      ]
    ],
    [
      [
        "2. Event tracking & data quality",
        "2. Event tracking & chất lượng dữ liệu"
      ],
      [
        "Grain: users = one row/user; events = one row/event; sessions = one row/session; transactions = one row/order or payment (define which). Specify event name, trigger, ID, timestamp and properties. Example: lesson_started → lesson_completed (lesson_id, device, duration). Validate duplicate IDs, missing fields, identity, time zone and backend revenue. Aggregate facts separately; avoid many-to-many fan-out.",
        "Grain: users = 1 dòng/user; events = 1 dòng/event; sessions = 1 dòng/phiên; transactions = 1 dòng/đơn hoặc thanh toán (quy định rõ). Tracking plan gồm tên event, điều kiện ghi, ID, timestamp và property. Ví dụ: lesson_started → lesson_completed (lesson_id, device, duration). Kiểm tra trùng ID, thiếu trường, định danh, múi giờ, đối soát doanh thu. Tổng hợp fact riêng trước khi JOIN để tránh nhân bản."
      ]
    ],
    [
      [
        "3. North Star, AARRR & KPI formulas",
        "3. North Star, AARRR & công thức KPI"
      ],
      [
        "EdTech North Star: weekly unique learners completing a lesson. AARRR: acquisition → activation → retention → referral → revenue; engagement is an additional diagnostic. Activation = mature new users completing a first lesson within 7 days / all mature new users. Growth = (current − prior)/prior; undefined when prior is zero. DAU/MAU uses unique active users with a consistent activity definition. ARPU = revenue / eligible users in the period; CAC = acquisition cost / new customers. Guardrails: refunds, margin, errors.",
        "North Star EdTech: số người học hoàn thành bài mỗi tuần. AARRR: thu hút → kích hoạt → giữ chân → giới thiệu → doanh thu; engagement giúp chẩn đoán. Activation = user mới đủ 7 ngày quan sát đã hoàn thành bài đầu trong 7 ngày / tổng user mới đủ 7 ngày. Growth = (kỳ này − kỳ trước)/kỳ trước; không xác định khi kỳ trước bằng 0. DAU/MAU dùng user hoạt động duy nhất theo cùng định nghĩa. ARPU = doanh thu / user đủ điều kiện trong kỳ; CAC = chi phí thu hút / khách mới. Guardrail: hoàn tiền, margin, lỗi."
      ]
    ],
    [
      [
        "4. Funnel, retention & feature adoption",
        "4. Funnel, retention & feature adoption"
      ],
      [
        "Use ordered user-level events within a specified window. Step conversion = next/previous; drop-off = 1 − conversion; total = last/first. Exact D7 retention = mature signup-cohort members active on day 7 / initial mature members. Leave immature cohorts blank. Feature adoption = eligible users performing the defined feature action / all eligible users in the same period. Segment by device, channel, lifecycle; define churn explicitly and distinguish correlation from causality.",
        "Funnel dùng event đúng thứ tự theo user và cửa sổ thời gian. Conversion từng bước = bước sau/bước trước; drop-off = 1 − conversion; tổng = cuối/đầu. D7 chính xác = user cohort đủ thời gian quan sát hoạt động đúng ngày 7 / tổng user đầu cohort đủ thời gian. Cohort chưa đủ ngày để trống. Adoption = user đủ điều kiện đã dùng tính năng theo định nghĩa / tổng user đủ điều kiện cùng kỳ. Tách device, kênh, vòng đời; định nghĩa churn rõ và phân biệt tương quan với nhân quả."
      ]
    ],
    [
      [
        "5. A/B testing & uplift",
        "5. A/B testing & uplift"
      ],
      [
        "Prespecify hypothesis, randomization unit, primary metric, guardrails, MDE, sample size and stopping rule. With an 8% baseline, +2 pp MDE, 5% two-sided alpha and 80% power, normal approximation requires about 3,213 users/arm. Check SRM, analyze all assigned users (ITT), report effect and confidence interval. Control multiple tests (e.g. Holm); never stop on an uncorrected p-value. Factorial and sequential designs require planned inference. Uplift models need independent holdout validation.",
        "Định trước giả thuyết, đơn vị chia ngẫu nhiên, KPI chính, guardrail, MDE, cỡ mẫu và quy tắc dừng. Baseline 8%, MDE +2 điểm %, alpha hai phía 5%, power 80%: xấp xỉ chuẩn cần khoảng 3.213 user/nhóm. Kiểm tra SRM, phân tích theo nhóm được gán (ITT), báo hiệu ứng và CI. Hiệu chỉnh nhiều kiểm định (ví dụ Holm); không dừng vì p-value đẹp. Factorial/sequential cần phương pháp phù hợp. Uplift phải đánh giá bằng holdout độc lập."
      ]
    ],
    [
      [
        "6. Growth case: learning app",
        "6. Case tăng trưởng ứng dụng học"
      ],
      [
        "Synthetic example, two fully observed signup cohorts: 2,000 → 3,000 signups (+50%); first-lesson completions 800 → 960 (+20%); activation 40% → 32% (−8 pp). Cohort 1 ordered 7-day funnel: 2,000 signups → 1,200 starts → 800 completions. Investigate the largest absolute loss (800 before starting), split by device and acquisition source, check event quality, then test a simpler onboarding flow. Primary: 7-day activation; guardrails: errors and D7 retention; decide only after the planned test.",
        "Ví dụ giả lập, hai cohort đăng ký đã đủ 7 ngày: 2.000 → 3.000 đăng ký (+50%); hoàn thành bài đầu 800 → 960 (+20%); activation 40% → 32% (−8 điểm %). Funnel 7 ngày cohort 1: 2.000 đăng ký → 1.200 bắt đầu → 800 hoàn thành. Đào sâu điểm mất nhiều nhất (800 trước khi bắt đầu), tách theo thiết bị/kênh, kiểm tra tracking, rồi thử onboarding đơn giản hơn. KPI chính: activation 7 ngày; guardrail: lỗi và D7 retention; quyết định sau khi hoàn tất test."
      ]
    ],
    [
      [
        "7. Dashboard, data storytelling & AI",
        "7. Dashboard, storytelling & AI"
      ],
      [
        "Architecture: web/app/ERP → event ingestion (e.g. GA4) → BigQuery/Redshift → SQL marts + tests → Power BI → decision. Present KPI trend, funnel, cohort heatmap, segments, experiment effects and a recommendation with owner and next step. For internal data products, track actionable adoption, freshness and exception resolution. Use AI for SQL drafts, anomaly triage and feedback classification; validate counts, logic and privacy. Practice: build a tracking plan, reproduce the funnel in SQL, visualize retention, run an A/B test in Python, write one decision memo.",
        "Kiến trúc: web/app/ERP → ingestion (ví dụ GA4) → BigQuery/Redshift → SQL mart + kiểm thử → Power BI → quyết định. Dashboard gồm trend KPI, funnel, cohort heatmap, segment và hiệu ứng thử nghiệm; insight đi kèm hành động, người phụ trách và bước tiếp theo. Data Product nội bộ đo adoption có hành động, freshness và xử lý ngoại lệ. Dùng AI nháp SQL, phân loại bất thường và phản hồi; kiểm chứng số liệu, logic, quyền riêng tư. Thực hành: tracking plan → SQL funnel → biểu đồ retention → A/B test Python → memo quyết định."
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
        "Signups",
        "Lesson starts",
        "Lesson completions"
      ],
      [
        "Đăng ký",
        "Bắt đầu bài",
        "Hoàn thành bài"
      ]
    ],
    "values": [
      2000,
      1200,
      800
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
