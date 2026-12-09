# AI_LOG – Nhật ký sử dụng AI

> Mức AI của bài này: Mức 3 (AI cộng tác – áp dụng cho thực hành và bài tập về nhà buổi 5–7; đồ án cá nhân theo đề cương PHY10615).
> Khai báo trung thực không bị trừ điểm. Không khai báo = vi phạm liêm chính học thuật.

| Ngày | Công cụ | Việc nhờ AI | Prompt (tóm tắt) | Kết quả dùng thế nào | Mình đã kiểm chứng / sửa gì | Commit/PR |
|---|---|---|---|---|---|---|
| 2026-12-09 | Antigravity | Xác định tech stack bắt buộc từ đề cương và khởi tạo project Next.js | Đọc `DeCuong_PHY10615_PhatTrienUngDungWeb_2026.pdf`, khởi tạo Next.js (App Router, TypeScript, Tailwind CSS, ESLint), cài `lucide-react` và tạo `AI_LOG.md` | Dùng cấu hình khởi tạo từ `create-next-app` và thêm `lucide-react`, `.gitignore` cho file PDF đề cương | Kiểm tra `package.json`, chạy `npm run lint` và `npm run build` để xác nhận dự án biên dịch sạch | `0eeef33` (`main`) |
| 2026-12-09 | Antigravity | Hướng dẫn quy trình Git Task 0.1 (tách nhánh tính năng) | Bắt đầu thực hiện Task 0.1 theo đúng quy tắc AI Mức 3 | Tự chạy lệnh `git checkout -b feature/nextjs-migration` và cập nhật `AI_LOG.md` | Kiểm tra `git status`, `git branch -a` và đối chiếu nhánh `main` trên GitHub | *(cập nhật sau khi commit)* |

## Tự đánh giá

- **Phần mình tự thực hiện:** Quản lý kho GitHub, tách nhánh `feature/nextjs-migration`, đối chiếu nội dung đề cương và kiểm tra chạy thử trên máy/Vercel.
- **Phần AI hỗ trợ và mức độ hiểu:** Hỗ trợ rà soát yêu cầu kỹ thuật từ đề cương, chạy lệnh khởi tạo khung Next.js App Router + TypeScript + Tailwind CSS và hướng dẫn quy trình nhánh Git/Pull Request.
