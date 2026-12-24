# Tracy Doan | Data Scientist · Analytics Engineer
Portfolio 2027 — updated 23/12/2026

## Portfolio + Technical Blog

- `index.html`: concise bilingual homepage with an original animated data visualization, topic navigation and motion controls.
- `portfolio.html?view=portfolio`: filterable projects, professional case evidence and role tracks.
- `portfolio.html?view=about`: introduction, skills, experience, education, roadmap, UK gallery and contact links.
- `portfolio.html?view=notes`: short technical notes preserved from the previous homepage.
- `landing.css` and `landing.js`: responsive landing-page styling and accessible pause control.
- `case-study.html?project=<slug>`: shareable case-study pages for all 11 existing projects.
- `blog.html`: searchable, filterable technical journal, with six bilingual articles (including a compact Product Analytics & Experimentation guide). Direct article URLs use `blog.html?article=<slug>`.
- `portfolio-content.js`: project metadata, existing translations and article content; edit this file to add or revise existing articles; `product-series.js` contains the one compact bilingual Product Analytics guide and `product-series.css` its visuals. The guide is linked from `blog.html?article=product-analytics`; former lesson URLs resolve to the consolidated page. Examples are synthetic educational illustrations; code is independent of production systems.
- `products.html`: applied AI prototypes and a digital resource roadmap (no checkout or paid products yet).
- `learning.html`: English/IELTS goals, learning journal, Data & AI development and UK journey.
- `hub.js`: shared bilingual controls for Products and Learning.
- `editorial.css` and `reader.js`: responsive styling, theme and language switching, project and article reader.

All portfolio metrics retain their synthetic-data or research-prototype limitations. Existing CV, repository links, work history, and image files are retained. No new dependency or server required.

---


[Download Data Scientist CV (PDF)](Tracy_Doan_Resume.pdf) · [Live portfolio](https://thodoan0208.github.io/) · [CareAssist AI V1.5](https://github.com/thodoan0208/healthcare-nlp-ml-research)

CareAssist AI V1.5 is featured first: 96.15% classification accuracy and 95.77% macro F1 on 26 synthetic cases; Recall@3 100% on 16 administrative queries. These are synthetic research results, not clinical validation. The public CV omits the personal telephone number.

Thiết kế riêng Ocean Blue (Deep Navy · Cobalt · Sky Blue), menu ngang và phần giới thiệu bản thân, nội dung EN/VI, dark/light, tìm kiếm, project filter, case-study detail, CV PDF, blog và lộ trình 2026–2030. Website tĩnh: không cần npm, framework, server, database hoặc API key.

## 1. Xem thử
1. Giải nén ZIP, mở index.html bằng Chrome/Edge.
2. Mặc định EN và Light; lưu Dark/Light theo lựa chọn. Nhấn VI để chuyển sang tiếng Việt, nút mặt trời để bật Light Mode. Trình duyệt lưu lựa chọn.
3. Kiểm tra menu, xem Project, chọn bộ lọc, đọc case study, nút tìm kiếm, tải CV và in CV.
4. Kiểm tra nội dung CV, tên trường, mốc năm làm việc và link LinkedIn trước khi đăng. CV tải xuống là bản công khai tiếng Anh; Print Resume hiển thị nội dung theo ngôn ngữ đang chọn.
5. Avatar TD được dùng vì chưa nhận ảnh chân dung của bạn.

## 2. Cập nhật repository đã có
Không cần tạo repository mới. Repository hiện tại: https://github.com/thodoan0208/thodoan0208.github.io
Đã xác nhận trước đó repository public có index.html và README.md, nhánh main. Chưa xác nhận Pages đang hoạt động.

### Cách an toàn: tạo nhánh backup
1. Mở repository > Code. Chọn nút nhánh main, nhập backup-before-v3 > Create branch từ main.
2. Chọn lại main. Nếu muốn thử trước khi public, tạo nhánh portfolio-v3 từ main và chỉ merge sau khi review.
3. Chọn Add file > Upload files, kéo các file giải nén vào thư mục gốc:
   - index.html
   - Tracy_Doan_Resume.pdf
   - README.md
   - .nojekyll
   Không upload nguyên ZIP, không tạo thư mục lồng portfolio_v3.
4. Nếu không thấy .nojekyll: GitHub Add file > Create new file, đặt tên .nojekyll, để trống hoặc thêm một dòng, rồi commit.
5. Commit message: "Update portfolio to V3 — bilingual resume and projects".
6. Nếu làm trên nhánh portfolio-v3, mở pull request vào main, review thay đổi và merge khi sẵn sàng. Nếu cần quay lại, dùng lịch sử commit hoặc nhánh backup. Không xóa các file cũ không liên quan.

## 3. Bật hoặc kiểm tra GitHub Pages
1. Vào Settings > Pages.
2. Build and deployment > Source: Deploy from a branch > main > /(root) > Save.
3. Nếu Pages đã dùng main/root, không cần chỉnh lại.
4. Tab Actions: kiểm tra workflow triển khai kết thúc thành công.
5. Settings > Pages > Visit site. URL dự kiến: https://thodoan0208.github.io/
6. Mở trình duyệt ẩn danh và điện thoại, kiểm tra EN/VI, tải CV, GitHub/LinkedIn, giao diện. Nếu 404: kiểm tra nhánh main, index.html ở root, Pages source và Actions.

## 4. Gắn website với LinkedIn và CV
Chỉ sau khi site hoạt động: LinkedIn Profile > Add profile section > Featured > Add a link. Title: Tracy Doan | Data Scientist & Analytics Engineer. Dán URL website. Có thể thêm vào Contact info và CV.

## 5. Cách bảo trì
- index.html chứa CSS, JS và dữ liệu dự án. DATA = nội dung EN; projectsVI, casesVI, notesVI = bản dịch VI tương ứng theo thứ tự. JOBS, ROAD và en/vi dictionaries là kinh nghiệm, roadmap và nhãn.
- Khi sửa một dự án, sửa cả EN/VI cùng thứ tự. Chỉ ghi "Completed" hoặc số liệu khi có bằng chứng; dùng trạng thái "In progress" nếu chưa xong.
- Thêm ảnh thật: upload portrait.jpg mà bạn có quyền sử dụng vào root. Trong index.html, thay <div class="avatar" id="avatar">TD</div> bằng <img class="avatar" id="avatar" src="portrait.jpg" alt="Tracy Doan">. Giữ ảnh dưới 1 MB nếu có thể.
- Link LinkedIn lấy từ hồ sơ trước đó, cần xác minh. Cập nhật ở hero, contact và print resume nếu sai.
- CV PDF tiếng Anh được liên kết trực tiếp từ Tracy_Doan_Resume.pdf; khi mở HTML local phải giữ PDF cùng thư mục. Cập nhật JOBS/summary đồng thời.
- Không đăng dữ liệu, dashboard, mã nguồn nội bộ, thông tin khách hàng, payslip hay thông tin cá nhân không muốn công khai.

## Evidence & limitations
Seven repository metadata and READMEs were checked on 16 Dec 2026; all describe synthetic data. The current M5-named repository describes a synthetic retail forecasting case. An older academic chatbot dissertation is presented as academic research without an inaccessible repository link. Reported tests and model outcomes have not been independently rerun. Work experience is based on the supplied profile/CV, not independently employer-verified. Role labels in the headline are positioning, not a claim of having held a Data Scientist title. The roadmap is aspirational. The website uses an initials avatar and conceptual project graphics, not photos or actual business charts. Code/logic tests passed; full visual browser testing is unavailable in this execution environment. The 21 December update replaces the public CV and refreshes CareAssist V1.5 project details; public Pages deployment should be verified separately.
