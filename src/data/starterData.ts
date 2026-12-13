import {Chapter, Lesson, QuizQuestion} from '../types/notebook';
import {QUESTIONS_CHUONG_1} from './questionsChuong1';
import {QUESTIONS_CHUONG_2} from './questionsChuong2';
import {QUESTIONS_CHUONG_3} from './questionsChuong3';
import {QUESTIONS_CHUONG_4} from './questionsChuong4';
import {QUESTIONS_CHUONG_5} from './questionsChuong5';
import {QUESTIONS_CHUONG_6} from './questionsChuong6';

const NOW = Date.now();

export const STARTER_CHAPTERS: Chapter[] = [
  {
    id: 'ch-1',
    title: 'Chương I. Ứng dụng đạo hàm để khảo sát hàm số',
    order: 1,
    description: 'Tính đơn điệu, cực trị, GTLN - GTNN, đường tiệm cận, khảo sát hàm số và ứng dụng thực tế.',
  },
  {
    id: 'ch-2',
    title: 'Chương II. Vectơ và hệ trục tọa độ trong không gian',
    order: 2,
    description: 'Vectơ trong không gian, hệ trục tọa độ Oxyz và biểu thức tọa độ các phép toán vectơ.',
  },
  {
    id: 'ch-3',
    title: 'Chương III. Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm',
    order: 3,
    description: 'Khoảng biến thiên, khoảng tứ phân vị, phương sai và độ lệch chuẩn mẫu số liệu ghép nhóm.',
  },
  {
    id: 'ch-4',
    title: 'Chương IV. Nguyên hàm và Tích phân',
    order: 4,
    description: 'Nguyên hàm, tích phân và ứng dụng hình học tính diện tích, thể tích.',
  },
  {
    id: 'ch-5',
    title: 'Chương V. Phương pháp tọa độ trong không gian',
    order: 5,
    description: 'Phương trình mặt phẳng, phương trình đường thẳng và phương trình mặt cầu.',
  },
  {
    id: 'ch-6',
    title: 'Chương VI. Xác suất có điều kiện',
    order: 6,
    description: 'Xác suất có điều kiện, công thức xác suất toàn phần và công thức Bayes.',
  },
];

export const STARTER_LESSONS: Lesson[] = [
  {
    id: 'ls-1-don-dieu',
    chapterId: 'ch-1',
    title: 'Bài 1. Tính đơn điệu và Cực trị của hàm số',
    sourceFileName: 'Tài liệu mẫu hệ thống',
    personalNote: 'Nhớ kiểm tra điều kiện xác định trước khi lập bảng biến thiên. Hàm phân thức bậc 1/bậc 1 không có cực trị!',
    mastered: false,
    bookmarked: true,
    createdAt: NOW - 86400000 * 3,
    updatedAt: NOW - 86400000 * 3,
    contentHtml: `
      <h2>1. Định lý về tính đơn điệu</h2>
      <p>Cho hàm số $y = f(x)$ có đạo hàm trên khoảng $K$:</p>
      <ul>
        <li>Nếu $f'(x) > 0$ với mọi $x \\in K$ thì hàm số <strong>đồng biến</strong> trên $K$.</li>
        <li>Nếu $f'(x) < 0$ với mọi $x \\in K$ thì hàm số <strong>nghịch biến</strong> trên $K$.</li>
        <li><strong>Mở rộng:</strong> Nếu $f'(x) \\ge 0$ (hoặc $f'(x) \\le 0$) với mọi $x \\in K$ và dấu bằng chỉ xảy ra tại một số hữu hạn điểm thuộc $K$ thì hàm số đồng biến (hoặc nghịch biến) trên $K$.</li>
      </ul>
      <blockquote>
        <strong>Lưu ý bài toán chứa tham số $m$:</strong> Hàm số bậc ba $y = ax^3 + bx^2 + cx + d$ ($a \\neq 0$) đồng biến trên $\\mathbb{R}$ khi và chỉ khi $a > 0$ và $\\Delta_{y'} = b^2 - 3ac \\le 0$.
      </blockquote>
      <h2>2. Quy tắc tìm cực trị</h2>
      <p>Điểm $x_0$ là điểm cực trị của hàm số nếu $f'(x)$ đổi dấu khi đi qua $x_0$:</p>
      <table>
        <thead>
          <tr>
            <th>Dấu của $f'(x)$ qua $x_0$</th>
            <th>Kết luận</th>
            <th>Tên gọi</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Đổi từ $+$ sang $-$</td>
            <td>$x_0$ là điểm cực đại</td>
            <td>$y_{\\text{CĐ}} = f(x_0)$ là giá trị cực đại</td>
          </tr>
          <tr>
            <td>Đổi từ $-$ sang $+$</td>
            <td>$x_0$ là điểm cực tiểu</td>
            <td>$y_{\\text{CT}} = f(x_0)$ là giá trị cực tiểu</td>
          </tr>
        </tbody>
      </table>
      <h3>Dấu hiệu nhận biết nhanh bằng đạo hàm cấp hai</h3>
      <p>Nếu $f'(x_0) = 0$ và $f''(x_0) \\neq 0$ thì:</p>
      <ul>
        <li>$f''(x_0) < 0 \\Rightarrow x_0$ là điểm <strong>cực đại</strong>.</li>
        <li>$f''(x_0) > 0 \\Rightarrow x_0$ là điểm <strong>cực tiểu</strong>.</li>
      </ul>
    `,
  },
  {
    id: 'ls-1-tiem-can',
    chapterId: 'ch-1',
    title: 'Bài 2. Giá trị lớn nhất, nhỏ nhất và Tiệm cận',
    sourceFileName: 'Tài liệu mẫu hệ thống',
    personalNote: 'Đừng quên hàm hữu tỷ bậc 2 trên bậc 1 có tiệm cận xiên y = ax + b.',
    mastered: false,
    bookmarked: false,
    createdAt: NOW - 86400000 * 2,
    updatedAt: NOW - 86400000 * 2,
    contentHtml: `
      <h2>1. Tìm GTLN - GTNN trên đoạn $[a; b]$</h2>
      <p>Cho hàm số $y = f(x)$ liên tục trên đoạn $[a; b]$:</p>
      <ol>
        <li>Tìm các điểm $x_1, x_2, \\dots, x_n \\in (a; b)$ tại đó $f'(x) = 0$ hoặc $f'(x)$ không xác định.</li>
        <li>Tính các giá trị $f(a), f(b), f(x_1), \\dots, f(x_n)$.</li>
        <li>So sánh các giá trị trên: số lớn nhất là $\\max_{[a;b]} f(x)$, số nhỏ nhất là $\\min_{[a;b]} f(x)$.</li>
      </ol>
      <h2>2. Ba loại đường tiệm cận</h2>
      <ul>
        <li><strong>Tiệm cận đứng:</strong> Đường thẳng $x = x_0$ nếu ít nhất một trong các giới hạn $\\lim_{x \\to x_0^+} f(x)$ hoặc $\\lim_{x \\to x_0^-} f(x)$ bằng $\\pm\\infty$.</li>
        <li><strong>Tiệm cận ngang:</strong> Đường thẳng $y = y_0$ nếu $\\lim_{x \\to +\\infty} f(x) = y_0$ hoặc $\\lim_{x \\to -\\infty} f(x) = y_0$.</li>
        <li><strong>Tiệm cận xiên:</strong> Đường thẳng $y = ax + b$ ($a \\neq 0$) nếu $\\lim_{x \\to +\\infty} [f(x) - (ax+b)] = 0$ (hoặc $x \\to -\\infty$).</li>
      </ul>
    `,
  },
  {
    id: 'ls-2-nguyen-ham',
    chapterId: 'ch-4',
    title: 'Bài 1. Bảng nguyên hàm & Ứng dụng Tích phân',
    sourceFileName: 'Tài liệu mẫu hệ thống',
    personalNote: 'Khi tính diện tích hình phẳng luôn phải đặt dấu giá trị tuyệt đối trong tích phân!',
    mastered: false,
    bookmarked: false,
    createdAt: NOW - 86400000 * 2,
    updatedAt: NOW - 86400000 * 2,
    contentHtml: `
      <h2>1. Bảng nguyên hàm thường gặp</h2>
      <table>
        <thead>
          <tr>
            <th>Hàm số $f(x)$</th>
            <th>Nguyên hàm $\\int f(x)\\,dx$</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>$x^\\alpha$ ($\\alpha \\neq -1$)</td>
            <td>$\\dfrac{x^{\\alpha + 1}}{\\alpha + 1} + C$</td>
          </tr>
          <tr>
            <td>$\\dfrac{1}{x}$</td>
            <td>$\\ln|x| + C$</td>
          </tr>
          <tr>
            <td>$e^x$</td>
            <td>$e^x + C$</td>
          </tr>
          <tr>
            <td>$a^x$ ($0 < a \\neq 1$)</td>
            <td>$\\dfrac{a^x}{\\ln a} + C$</td>
          </tr>
          <tr>
            <td>$\\sin x$</td>
            <td>$-\\cos x + C$</td>
          </tr>
          <tr>
            <td>$\\cos x$</td>
            <td>$\\sin x + C$</td>
          </tr>
        </tbody>
      </table>
      <h2>2. Ứng dụng tích phân tính diện tích và thể tích</h2>
      <p><strong>Diện tích hình phẳng</strong> giới hạn bởi đồ thị $y = f(x)$, $y = g(x)$ và hai đường thẳng $x = a$, $x = b$:</p>
      $$S = \\int_a^b |f(x) - g(x)|\\,dx$$
      <p><strong>Thể tích khối tròn xoay</strong> tạo thành khi quay hình phẳng giới hạn bởi $y = f(x)$, trục $Ox$, $x = a$, $x = b$ quanh trục $Ox$:</p>
      $$V = \\pi \\int_a^b [f(x)]^2\\,dx$$
    `,
  },
  {
    id: 'ls-3-oxyz',
    chapterId: 'ch-5',
    title: 'Bài 1. Mặt phẳng và Đường thẳng trong Oxyz',
    sourceFileName: 'Tài liệu mẫu hệ thống',
    personalNote: 'Khoảng cách từ điểm M đến mặt phẳng (P): dùng trị tuyệt đối trên tử, căn tổng bình phương ở mẫu.',
    mastered: false,
    bookmarked: false,
    createdAt: NOW - 86400000,
    updatedAt: NOW - 86400000,
    contentHtml: `
      <h2>1. Phương trình mặt phẳng</h2>
      <p>Mặt phẳng $(P)$ đi qua điểm $M_0(x_0; y_0; z_0)$ và có vectơ pháp tuyến $\\vec{n} = (A; B; C)$ ($\vec{n} \\neq \\vec{0}$) có phương trình tổng quát:</p>
      $$A(x - x_0) + B(y - y_0) + C(z - z_0) = 0 \\iff Ax + By + Cz + D = 0$$
      <p><strong>Khoảng cách</strong> từ điểm $M(x_M; y_M; z_M)$ đến mặt phẳng $(P)$:</p>
      $$d(M, (P)) = \\frac{|Ax_M + By_M + Cz_M + D|}{\\sqrt{A^2 + B^2 + C^2}}$$
      <h2>2. Phương trình đường thẳng</h2>
      <p>Đường thẳng $\\Delta$ đi qua $M_0(x_0; y_0; z_0)$ và có vectơ chỉ phương $\\vec{u} = (a; b; c)$ có phương trình tham số:</p>
      $$\\begin{cases} x = x_0 + at \\\\ y = y_0 + bt \\\\ z = z_0 + ct \\end{cases} \\quad (t \\in \\mathbb{R})$$
    `,
  },
  {
    id: 'ls-4-xac-suat',
    chapterId: 'ch-6',
    title: 'Bài 1. Xác suất có điều kiện và Công thức Bayes',
    sourceFileName: 'Tài liệu mẫu hệ thống',
    personalNote: 'Vẽ sơ đồ cây giúp tránh nhầm lẫn xác suất P(A|B) với P(B|A).',
    mastered: false,
    bookmarked: false,
    createdAt: NOW - 3600000 * 12,
    updatedAt: NOW - 3600000 * 12,
    contentHtml: `
      <h2>1. Xác suất có điều kiện</h2>
      <p>Với hai biến cố $A$ và $B$ ($P(B) > 0$), xác suất của biến cố $A$ với điều kiện biến cố $B$ đã xảy ra được kí hiệu là $P(A \\mid B)$:</p>
      $$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$$
      <p>Từ đó suy ra <strong>quy tắc nhân xác suất:</strong> $P(A \\cap B) = P(B) \\cdot P(A \\mid B)$.</p>
      <h2>2. Công thức xác suất toàn phần và Bayes</h2>
      <p>Với $0 < P(A) < 1$, ta có:</p>
      $$P(B) = P(A) \\cdot P(B \\mid A) + P(\\overline{A}) \\cdot P(B \\mid \\overline{A})$$
      <p><strong>Công thức Bayes</strong> (khi $P(B) > 0$):</p>
      $$P(A \\mid B) = \\frac{P(A) \\cdot P(B \\mid A)}{P(B)}$$
    `,
  },
];

export const STARTER_QUESTIONS: QuizQuestion[] = [
  ...QUESTIONS_CHUONG_1,
  ...QUESTIONS_CHUONG_2,
  ...QUESTIONS_CHUONG_3,
  ...QUESTIONS_CHUONG_4,
  ...QUESTIONS_CHUONG_5,
  ...QUESTIONS_CHUONG_6,
];
