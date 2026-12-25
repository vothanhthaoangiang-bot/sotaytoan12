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
      <h2>I. Tính đơn điệu của hàm số</h2>
      <h3>1. Định nghĩa</h3>
      <p>Giả sử $K$ là một khoảng, một đoạn hoặc một nửa khoảng và $y = f(x)$ là hàm số xác định trên $K$:</p>
      <ul>
        <li><strong>Hàm số đồng biến (tăng):</strong> Hàm số $y = f(x)$ được gọi là đồng biến trên $K$ nếu $\\forall x_1, x_2 \\in K,\\; x_1 < x_2 \\Rightarrow f(x_1) < f(x_2)$.</li>
        <li><strong>Hàm số nghịch biến (giảm):</strong> Hàm số $y = f(x)$ được gọi là nghịch biến trên $K$ nếu $\\forall x_1, x_2 \\in K,\\; x_1 < x_2 \\Rightarrow f(x_1) > f(x_2)$.</li>
      </ul>
      <blockquote>
        <strong>Dáng đồ thị:</strong> Đồ thị hàm số đồng biến trên $K$ là đường đi lên từ trái sang phải; đồ thị hàm số nghịch biến trên $K$ là đường đi xuống từ trái sang phải.
      </blockquote>
      <h3>2. Dấu của đạo hàm và tính đơn điệu</h3>
      <p>Cho hàm số $y = f(x)$ có đạo hàm trên khoảng $K$:</p>
      <ul>
        <li>Nếu $f'(x) > 0$ với mọi $x \\in K$ thì hàm số $f(x)$ <strong>đồng biến</strong> trên khoảng $K$.</li>
        <li>Nếu $f'(x) < 0$ với mọi $x \\in K$ thì hàm số $f(x)$ <strong>nghịch biến</strong> trên khoảng $K$.</li>
      </ul>
      <blockquote>
        <strong>Chú ý mở rộng:</strong>
        <ul>
          <li>Nếu $f'(x) \\ge 0$ (hoặc $f'(x) \\le 0$) với mọi $x \\in K$ và $f'(x) = 0$ chỉ tại một số hữu hạn điểm của $K$ thì hàm số $f(x)$ đồng biến (hoặc nghịch biến) trên khoảng $K$.</li>
          <li>Nếu $f'(x) = 0$ với mọi $x \\in K$ thì hàm số $f(x)$ <strong>không đổi</strong> trên khoảng $K$.</li>
          <li><strong>Bài toán chứa tham số $m$:</strong> Hàm số bậc ba $y = ax^3 + bx^2 + cx + d$ ($a \\neq 0$) đồng biến trên $\\mathbb{R}$ khi và chỉ khi $a > 0$ và $\\Delta_{y'} = b^2 - 3ac \\le 0$.</li>
        </ul>
      </blockquote>
      <h3>3. Quy tắc 4 bước xét chiều biến thiên của hàm số $y = f(x)$</h3>
      <ol>
        <li><strong>Bước 1:</strong> Tìm tập xác định của hàm số.</li>
        <li><strong>Bước 2:</strong> Tính đạo hàm $f'(x)$. Tìm các điểm $x_i$ ($i = 1, 2, \\dots$) mà tại đó đạo hàm bằng $0$ ($f'(x_i) = 0$) hoặc đạo hàm không tồn tại.</li>
        <li><strong>Bước 3:</strong> Sắp xếp các điểm $x_i$ theo thứ tự tăng dần và lập bảng biến thiên của hàm số.</li>
        <li><strong>Bước 4:</strong> Nêu kết luận về các khoảng đồng biến, nghịch biến của hàm số.</li>
      </ol>

      <h2>II. Cực trị của hàm số</h2>
      <h3>1. Phân biệt các thuật ngữ cực trị</h3>
      <ul>
        <li><strong>Điểm cực trị của hàm số ($x_0$):</strong> Là giá trị của biến số $x_0$ tại đó hàm số đạt cực đại hoặc cực tiểu.</li>
        <li><strong>Giá trị cực trị của hàm số ($y_{\\text{CĐ}}$ hoặc $y_{\\text{CT}}$):</strong> Giá trị cực đại $f(x_{\\text{CĐ}})$ hoặc giá trị cực tiểu $f(x_{\\text{CT}})$ của hàm số.</li>
        <li><strong>Điểm cực trị của đồ thị hàm số ($M(x_0; f(x_0))$):</strong> Là điểm có tọa độ gồm hoành độ $x_0$ và tung độ $f(x_0)$ trên mặt phẳng tọa độ $Oxy$.</li>
      </ul>
      <h3>2. Điều kiện đủ để hàm số có cực trị</h3>
      <p>Giả sử hàm số $y = f(x)$ liên tục trên khoảng $(a; b)$ chứa điểm $x_0$ và có đạo hàm trên các khoảng $(a; x_0)$ và $(x_0; b)$:</p>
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
            <td>$f'(x) < 0$ trên $(a; x_0)$ và $f'(x) > 0$ trên $(x_0; b)$ (âm sang dương)</td>
            <td>$x_0$ là điểm cực tiểu</td>
            <td>$y_{\\text{CT}} = f(x_0)$ là giá trị cực tiểu</td>
          </tr>
          <tr>
            <td>$f'(x) > 0$ trên $(a; x_0)$ và $f'(x) < 0$ trên $(x_0; b)$ (dương sang âm)</td>
            <td>$x_0$ là điểm cực đại</td>
            <td>$y_{\\text{CĐ}} = f(x_0)$ là giá trị cực đại</td>
          </tr>
        </tbody>
      </table>
      <p><strong>Dấu hiệu nhận biết nhanh bằng đạo hàm cấp hai:</strong> Nếu $f'(x_0) = 0$ và $f''(x_0) \\neq 0$ thì $f''(x_0) < 0 \\Rightarrow x_0$ là điểm <strong>cực đại</strong>; $f''(x_0) > 0 \\Rightarrow x_0$ là điểm <strong>cực tiểu</strong>.</p>
      <h3>3. Quy tắc 4 bước tìm cực trị của hàm số $y = f(x)$</h3>
      <ol>
        <li><strong>Bước 1:</strong> Tìm tập xác định của hàm số.</li>
        <li><strong>Bước 2:</strong> Tính đạo hàm $f'(x)$. Tìm các điểm mà tại đó $f'(x) = 0$ hoặc đạo hàm không tồn tại.</li>
        <li><strong>Bước 3:</strong> Lập bảng biến thiên của hàm số.</li>
        <li><strong>Bước 4:</strong> Từ bảng biến thiên suy ra các điểm cực trị, giá trị cực trị tương ứng của hàm số.</li>
      </ol>

      <h2>III. Mẹo và ghi chú học tốt Bài 1</h2>
      <blockquote>
        <ul>
          <li><strong>Nghiệm bội chẵn:</strong> Nếu $f'(x_0) = 0$ nhưng $f'(x)$ không đổi dấu khi đi qua $x_0$ (nghiệm bội chẵn) thì $x_0$ không phải là điểm cực trị của hàm số. <em>(Ví dụ: $y = x^3$ có $y' = 3x^2 \\ge 0$, qua $x = 0$ đạo hàm không đổi dấu nên $x = 0$ không là cực trị.)</em></li>
          <li><strong>Tập xác định gián đoạn:</strong> Đối với hàm phân thức dạng $y = \\dfrac{ax + b}{cx + d}$ ($c \\neq 0, ad - bc \\neq 0$), các khoảng đơn điệu phải kết luận riêng biệt bằng từ "và" hoặc dấu chấm phẩy ";", tuyệt đối không dùng ký hiệu $\\cup$ hay hiệu $\\setminus$.</li>
        </ul>
      </blockquote>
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
    id: 'ls-2-b6-vecto-khong-gian',
    chapterId: 'ch-2',
    title: 'Bài 6. Vectơ trong không gian',
    sourceFileName: 'Vở ghi bài Toán 12 - Chương II (KNTT)',
    personalNote: 'Góc giữa hai vectơ nằm trong [0°; 180°], nhớ dựng về chung gốc trước khi đọc góc.',
    mastered: false,
    bookmarked: false,
    createdAt: NOW - 86400000 * 2 + 1000,
    updatedAt: NOW - 86400000 * 2 + 1000,
    contentHtml: `
      <h2>I. Khái niệm vectơ trong không gian</h2>
      <h3>1. Định nghĩa vectơ và các yếu tố liên quan</h3>
      <ul>
        <li><strong>Vectơ trong không gian</strong> là một đoạn thẳng có hướng (đã chỉ rõ điểm đầu và điểm cuối). Kí hiệu: $\\overrightarrow{AB}$ (điểm đầu $A$, điểm cuối $B$) hoặc $\\vec{a}, \\vec{b}, \\vec{u}, \\vec{v}$.</li>
        <li><strong>Giá của vectơ:</strong> Đường thẳng đi qua điểm đầu và điểm cuối của vectơ được gọi là giá của vectơ đó.</li>
        <li><strong>Độ dài của vectơ:</strong> Là khoảng cách giữa điểm đầu và điểm cuối của vectơ đó. Kí hiệu: $|\\overrightarrow{AB}| = AB$; $|\\vec{a}|$.</li>
      </ul>
      <h3>2. Mối quan hệ giữa các vectơ</h3>
      <ul>
        <li><strong>Vectơ cùng phương:</strong> Hai vectơ được gọi là cùng phương nếu giá của chúng song song hoặc trùng nhau.</li>
        <li><strong>Vectơ cùng hướng / ngược hướng:</strong> Hai vectơ cùng phương thì hoặc cùng hướng, hoặc ngược hướng.</li>
        <li><strong>Hai vectơ bằng nhau:</strong> Hai vectơ $\\vec{a}$ và $\\vec{b}$ bằng nhau ($\\vec{a} = \\vec{b}$) nếu chúng <strong>cùng hướng</strong> và <strong>cùng độ dài</strong>.</li>
        <li><strong>Vectơ-không:</strong> Có điểm đầu và điểm cuối trùng nhau ($\\overrightarrow{AA} = \\vec{0}$), độ dài $|\\vec{0}| = 0$, cùng phương và cùng hướng với mọi vectơ.</li>
        <li><strong>Vectơ đối:</strong> Vectơ đối của $\\vec{a}$ (kí hiệu $-\\vec{a}$) có cùng độ dài nhưng ngược hướng với $\\vec{a}$. Ví dụ: $\\overrightarrow{BA} = -\\overrightarrow{AB}$.</li>
      </ul>

      <h2>II. Phép cộng và phép trừ vectơ trong không gian</h2>
      <h3>1. Phép cộng vectơ</h3>
      <ul>
        <li><strong>Quy tắc 3 điểm (phép cộng):</strong> Với ba điểm $A, B, C$ bất kỳ trong không gian: $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$.</li>
        <li><strong>Quy tắc hình bình hành:</strong> Nếu $ABCD$ là hình bình hành thì $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$.</li>
        <li><strong>Quy tắc hình hộp:</strong> Cho hình hộp $ABCD.A'B'C'D'$, ta có $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}$.</li>
        <li><strong>Tính chất:</strong> Giao hoán ($\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a}$), kết hợp ($(\\vec{a} + \\vec{b}) + \\vec{c} = \\vec{a} + (\\vec{b} + \\vec{c})$), cộng với vectơ-không ($\\vec{a} + \\vec{0} = \\vec{a}$).</li>
      </ul>
      <h3>2. Phép trừ vectơ</h3>
      <ul>
        <li><strong>Hiệu hai vectơ:</strong> $\\vec{a} - \\vec{b} = \\vec{a} + (-\\vec{b})$.</li>
        <li><strong>Quy tắc 3 điểm (phép trừ):</strong> Với ba điểm $O, A, B$ bất kỳ trong không gian: $\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}$.</li>
      </ul>

      <h2>III. Phép nhân vectơ với một số trong không gian</h2>
      <h3>1. Định nghĩa và tính chất</h3>
      <p>Tích số thực $k$ ($k \\neq 0$) với vectơ $\\vec{a}$ là một vectơ $k\\vec{a}$ cùng hướng với $\\vec{a}$ nếu $k > 0$, ngược hướng nếu $k < 0$; độ dài $|k\\vec{a}| = |k| \\cdot |\\vec{a}|$.</p>
      <h3>2. Điều kiện cùng phương và hệ thức trung điểm, trọng tâm</h3>
      <ul>
        <li><strong>Điều kiện cùng phương:</strong> Hai vectơ $\\vec{a}$ và $\\vec{b}$ ($\\vec{b} \\neq \\vec{0}$) cùng phương $\\iff \\exists k \\in \\mathbb{R}: \\vec{a} = k\\vec{b}$.</li>
        <li><strong>Hệ thức trung điểm:</strong> $I$ là trung điểm $AB \\iff \\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0} \\iff \\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}$ với mọi $M$.</li>
        <li><strong>Hệ thức trọng tâm tam giác:</strong> $G$ là trọng tâm $\\triangle ABC \\iff \\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0} \\iff \\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$ với mọi $M$.</li>
        <li><strong>Hệ thức trọng tâm tứ diện:</strong> $G$ là trọng tâm tứ diện $ABCD \\iff \\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\vec{0} \\iff \\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} + \\overrightarrow{MD} = 4\\overrightarrow{MG}$ với mọi $M$.</li>
      </ul>

      <h2>IV. Tích vô hướng của hai vectơ trong không gian</h2>
      <ol>
        <li><strong>Góc giữa hai vectơ:</strong> Kí hiệu $(\\vec{u}, \\vec{v})$ với $0^\\circ \\le (\\vec{u}, \\vec{v}) \\le 180^\\circ$.</li>
        <li><strong>Tích vô hướng:</strong> $\\vec{u} \\cdot \\vec{v} = |\\vec{u}| \\cdot |\\vec{v}| \\cdot \\cos(\\vec{u}, \\vec{v})$.</li>
        <li><strong>Bình phương vô hướng:</strong> $\\vec{u}^2 = |\\vec{u}|^2 \\Rightarrow |\\vec{u}| = \\sqrt{\\vec{u}^2}$.</li>
        <li><strong>Điều kiện vuông góc:</strong> $\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$ (với $\\vec{u}, \\vec{v} \\neq \\vec{0}$).</li>
      </ol>

      <h3>Mẹo và ghi chú học tốt Bài 6</h3>
      <blockquote>
        <ol>
          <li><strong>Xác định góc giữa hai vectơ:</strong> Bắt buộc dựng hai vectơ về chung gốc $O$ ($\\overrightarrow{OA} = \\vec{u},\\; \\overrightarrow{OB} = \\vec{v}$). Nếu một vectơ ngược hướng, chú ý góc bù $180^\\circ - \\alpha$.</li>
          <li><strong>Quy tắc hình hộp:</strong> Tổng $3$ vectơ cạnh chung gốc xuất phát từ một đỉnh luôn bằng vectơ đường chéo xuất phát từ chính đỉnh đó: $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}$.</li>
          <li><strong>Phân biệt góc:</strong> Góc giữa hai vectơ nằm trong $[0^\\circ; 180^\\circ]$; góc giữa hai đường thẳng chỉ nằm trong $[0^\\circ; 90^\\circ]$.</li>
        </ol>
      </blockquote>
    `,
  },
  {
    id: 'ls-2-b7-he-truc-toa-do',
    chapterId: 'ch-2',
    title: 'Bài 7. Hệ trục tọa độ trong không gian',
    sourceFileName: 'Vở ghi bài Toán 12 - Chương II (KNTT)',
    personalNote: 'Tìm hình chiếu: giữ nguyên thành phần có tên, còn lại cho bằng 0. Tìm đối xứng: giữ nguyên có tên, còn lại đổi dấu.',
    mastered: false,
    bookmarked: false,
    createdAt: NOW - 86400000 * 2 + 2000,
    updatedAt: NOW - 86400000 * 2 + 2000,
    contentHtml: `
      <h2>I. Hệ trục tọa độ $Oxyz$ và tọa độ điểm</h2>
      <h3>1. Định nghĩa hệ trục $Oxyz$</h3>
      <ul>
        <li>Gồm ba trục $Ox$ (trục hoành), $Oy$ (trục tung), $Oz$ (trục cao) đôi một vuông góc tại gốc $O$.</li>
        <li>Ba vectơ đơn vị $\\vec{i}, \\vec{j}, \\vec{k}$ trên $Ox, Oy, Oz$ thỏa mãn $|\\vec{i}| = |\\vec{j}| = |\\vec{k}| = 1$ và $\\vec{i} \\cdot \\vec{j} = \\vec{j} \\cdot \\vec{k} = \\vec{k} \\cdot \\vec{i} = 0$.</li>
        <li>Ba mặt phẳng tọa độ: $(Oxy)$ chứa $Ox, Oy$; $(Oyz)$ chứa $Oy, Oz$; $(Oxz)$ chứa $Ox, Oz$.</li>
      </ul>
      <h3>2. Tọa độ điểm trong không gian</h3>
      <ul>
        <li>$M(x; y; z) \\iff \\overrightarrow{OM} = x\\vec{i} + y\\vec{j} + z\\vec{k}$.</li>
        <li><strong>Điểm trên trục:</strong> $M \\in Ox \\Rightarrow M(x; 0; 0)$; $M \\in Oy \\Rightarrow M(0; y; 0)$; $M \\in Oz \\Rightarrow M(0; 0; z)$.</li>
        <li><strong>Điểm trên mặt phẳng tọa độ:</strong> $M \\in (Oxy) \\Rightarrow M(x; y; 0)$; $M \\in (Oyz) \\Rightarrow M(0; y; z)$; $M \\in (Oxz) \\Rightarrow M(x; 0; z)$.</li>
      </ul>

      <h2>II. Tọa độ vectơ và các công thức tọa độ cơ bản</h2>
      <ul>
        <li>$\\vec{u} = (x; y; z) \\iff \\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k}$.</li>
        <li><strong>Tọa độ vectơ nối 2 điểm</strong> $A(x_A; y_A; z_A)$ và $B(x_B; y_B; z_B)$: $\\overrightarrow{AB} = (x_B - x_A;\\; y_B - y_A;\\; z_B - z_A)$.</li>
        <li><strong>Trung điểm $I$ của $AB$:</strong> $I\\left(\\dfrac{x_A + x_B}{2};\\; \\dfrac{y_A + y_B}{2};\\; \\dfrac{z_A + z_B}{2}\\right)$.</li>
        <li><strong>Trọng tâm $G$ của $\\triangle ABC$:</strong> $G\\left(\\dfrac{x_A + x_B + x_C}{3};\\; \\dfrac{y_A + y_B + y_C}{3};\\; \\dfrac{z_A + z_B + z_C}{3}\\right)$.</li>
        <li><strong>Trọng tâm $G$ của tứ diện $ABCD$:</strong> $G\\left(\\dfrac{x_A + x_B + x_C + x_D}{4};\\; \\dfrac{y_A + y_B + y_C + y_D}{4};\\; \\dfrac{z_A + z_B + z_C + z_D}{4}\\right)$.</li>
      </ul>

      <h3>Bảng tọa độ hình chiếu và điểm đối xứng của $M(x_0; y_0; z_0)$</h3>
      <table>
        <thead>
          <tr>
            <th>Yếu tố lấy chiếu / đối xứng</th>
            <th>Hình chiếu $H$ của $M(x_0; y_0; z_0)$</th>
            <th>Điểm đối xứng $M'$ của $M(x_0; y_0; z_0)$</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Trục hoành $Ox$</td>
            <td>$H(x_0; 0; 0)$</td>
            <td>$M'(x_0; -y_0; -z_0)$</td>
          </tr>
          <tr>
            <td>Trục tung $Oy$</td>
            <td>$H(0; y_0; 0)$</td>
            <td>$M'(-x_0; y_0; -z_0)$</td>
          </tr>
          <tr>
            <td>Trục cao $Oz$</td>
            <td>$H(0; 0; z_0)$</td>
            <td>$M'(-x_0; -y_0; z_0)$</td>
          </tr>
          <tr>
            <td>Mặt phẳng $(Oxy)$</td>
            <td>$H(x_0; y_0; 0)$</td>
            <td>$M'(x_0; y_0; -z_0)$</td>
          </tr>
          <tr>
            <td>Mặt phẳng $(Oyz)$</td>
            <td>$H(0; y_0; z_0)$</td>
            <td>$M'(-x_0; y_0; z_0)$</td>
          </tr>
          <tr>
            <td>Mặt phẳng $(Oxz)$</td>
            <td>$H(x_0; 0; z_0)$</td>
            <td>$M'(x_0; -y_0; z_0)$</td>
          </tr>
        </tbody>
      </table>

      <h3>Mẹo và ghi chú học tốt Bài 7</h3>
      <blockquote>
        <ol>
          <li><strong>Nhớ nhanh hình chiếu &amp; đối xứng:</strong> Tìm hình chiếu $\\to$ giữ nguyên thành phần có tên, còn lại cho bằng $0$. Tìm điểm đối xứng $\\to$ giữ nguyên thành phần có tên, còn lại đổi dấu.</li>
          <li><strong>Tìm đỉnh $D$ của hình bình hành $ABCD$:</strong> Áp dụng $\\overrightarrow{AB} = \\overrightarrow{DC} \\Rightarrow D = A + C - B$ (tọa độ đỉnh đối diện bằng tổng hai đỉnh kề trừ đỉnh còn lại).</li>
          <li><strong>Ba điểm $A, B, C$ thẳng hàng:</strong> $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ cùng phương $\\iff \\dfrac{x_B - x_A}{x_C - x_A} = \\dfrac{y_B - y_A}{y_C - y_A} = \\dfrac{z_B - z_A}{z_C - z_A}$ (khi các mẫu khác $0$).</li>
        </ol>
      </blockquote>
    `,
  },
  {
    id: 'ls-2-b8-bieu-thuc-toa-do',
    chapterId: 'ch-2',
    title: 'Bài 8. Biểu thức tọa độ của các phép toán vectơ',
    sourceFileName: 'Vở ghi bài Toán 12 - Chương II (KNTT)',
    personalNote: 'Hai vectơ vuông góc khi tích vô hướng x1x2 + y1y2 + z1z2 = 0.',
    mastered: false,
    bookmarked: false,
    createdAt: NOW - 86400000 * 2 + 3000,
    updatedAt: NOW - 86400000 * 2 + 3000,
    contentHtml: `
      <h2>I. Biểu thức tọa độ của các phép toán đại số vectơ</h2>
      <p>Cho $\\vec{u} = (x_1; y_1; z_1)$, $\\vec{v} = (x_2; y_2; z_2)$ và $k \\in \\mathbb{R}$:</p>
      <ul>
        <li>$\\vec{u} + \\vec{v} = (x_1 + x_2;\\; y_1 + y_2;\\; z_1 + z_2)$.</li>
        <li>$\\vec{u} - \\vec{v} = (x_1 - x_2;\\; y_1 - y_2;\\; z_1 - z_2)$.</li>
        <li>$k\\vec{u} = (kx_1;\\; ky_1;\\; kz_1)$.</li>
        <li>$\\vec{u} = \\vec{v} \\iff x_1 = x_2,\\; y_1 = y_2,\\; z_1 = z_2$.</li>
        <li>$\\vec{u}$ cùng phương $\\vec{v}$ ($\\vec{v} \\neq \\vec{0}$) $\\iff \\exists k \\in \\mathbb{R}: x_1 = kx_2,\\; y_1 = ky_2,\\; z_1 = kz_2$ (hoặc $\\dfrac{x_1}{x_2} = \\dfrac{y_1}{y_2} = \\dfrac{z_1}{z_2}$ khi các mẫu khác $0$).</li>
      </ul>

      <h2>II. Biểu thức tọa độ của tích vô hướng, độ dài và góc</h2>
      <table>
        <thead>
          <tr>
            <th>Đại lượng / Phép toán</th>
            <th>Biểu thức tọa độ trong không gian $Oxyz$</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Tích vô hướng $\\vec{u} \\cdot \\vec{v}$</td>
            <td>$\\vec{u} \\cdot \\vec{v} = x_1x_2 + y_1y_2 + z_1z_2$</td>
          </tr>
          <tr>
            <td>Độ dài vectơ $|\\vec{u}|$</td>
            <td>$|\\vec{u}| = \\sqrt{x_1^2 + y_1^2 + z_1^2}$</td>
          </tr>
          <tr>
            <td>Khoảng cách 2 điểm $AB$</td>
            <td>$AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}$</td>
          </tr>
          <tr>
            <td>Cosin góc giữa 2 vectơ ($\\vec{u}, \\vec{v} \\neq \\vec{0}$)</td>
            <td>$\\cos(\\vec{u}, \\vec{v}) = \\dfrac{x_1x_2 + y_1y_2 + z_1z_2}{\\sqrt{x_1^2 + y_1^2 + z_1^2} \\cdot \\sqrt{x_2^2 + y_2^2 + z_2^2}}$</td>
          </tr>
          <tr>
            <td>Điều kiện hai vectơ vuông góc</td>
            <td>$\\vec{u} \\perp \\vec{v} \\iff x_1x_2 + y_1y_2 + z_1z_2 = 0$</td>
          </tr>
        </tbody>
      </table>

      <h3>Mẹo và ghi chú học tốt Bài 8</h3>
      <blockquote>
        <ol>
          <li><strong>Xét điều kiện tam giác $ABC$:</strong> $\\triangle ABC$ vuông tại $A \\iff \\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0 \\iff (x_B - x_A)(x_C - x_A) + (y_B - y_A)(y_C - y_A) + (z_B - z_A)(z_C - z_A) = 0$. Tam giác cân tại $A \\iff AB = AC \\iff AB^2 = AC^2$.</li>
          <li><strong>Ứng dụng tích có hướng (nâng cao):</strong> Tích có hướng $[\\vec{u}, \\vec{v}] = (y_1z_2 - z_1y_2;\\; z_1x_2 - x_1z_2;\\; x_1y_2 - y_1x_2)$. Diện tích tam giác: $S_{\\triangle ABC} = \\dfrac{1}{2}|[\\overrightarrow{AB}, \\overrightarrow{AC}]|$. Thể tích tứ diện: $V_{ABCD} = \\dfrac{1}{6}|[\\overrightarrow{AB}, \\overrightarrow{AC}] \\cdot \\overrightarrow{AD}|$.</li>
        </ol>
      </blockquote>
    `,
  },
  {
    id: 'ls-3-b9-khoang-bien-thien',
    chapterId: 'ch-3',
    title: 'Bài 9. Khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu ghép nhóm',
    sourceFileName: 'Vở ghi bài Toán 12 - Chương III (KNTT)',
    personalNote: 'Khi mẫu số liệu có giá trị ngoại lệ (outlier), nên dùng khoảng tứ phân vị thay vì khoảng biến thiên.',
    mastered: false,
    bookmarked: false,
    createdAt: NOW - 86400000 * 2 + 4000,
    updatedAt: NOW - 86400000 * 2 + 4000,
    contentHtml: `
      <h2>I. Khoảng biến thiên của mẫu số liệu ghép nhóm</h2>
      <h3>1. Định nghĩa và công thức</h3>
      <p>Khoảng biến thiên của mẫu số liệu ghép nhóm (kí hiệu là $R$) là hiệu số giữa đầu phải của nhóm cuối cùng và đầu trái của nhóm đầu tiên chứa số liệu:</p>
      $$R = a_{k+1} - a_1$$
      <ul>
        <li>$[a_1; a_2)$ là nhóm đầu tiên (nhóm thứ $1$) có chứa số liệu; $a_1$ là giá trị nhỏ nhất có thể có của mẫu số liệu gộp.</li>
        <li>$[a_k; a_{k+1})$ là nhóm cuối cùng (nhóm thứ $k$) có chứa số liệu; $a_{k+1}$ là giá trị lớn nhất có thể có của mẫu số liệu gộp.</li>
      </ul>
      <h3>2. Ý nghĩa và hạn chế</h3>
      <ul>
        <li><strong>Ý nghĩa:</strong> Khoảng biến thiên $R$ dùng để đo độ phân tán của toàn bộ mẫu số liệu ghép nhóm. $R$ càng lớn thì độ phân tán càng lớn (dữ liệu càng ít đồng đều).</li>
        <li><strong>Hạn chế:</strong> Dễ bị ảnh hưởng bởi các giá trị bất thường (giá trị ngoại lệ – outlier) do chỉ phụ thuộc vào đầu trái của nhóm đầu và đầu phải của nhóm cuối.</li>
      </ul>

      <h2>II. Khoảng tứ phân vị của mẫu số liệu ghép nhóm</h2>
      <p>Giả sử mẫu số liệu gồm $n$ số liệu được ghép thành $k$ nhóm $[a_1; a_2),\\; [a_2; a_3),\\; \\dots,\\; [a_k; a_{k+1})$ với tần số tương ứng $n_1, n_2, \\dots, n_k$ (cỡ mẫu $n = n_1 + n_2 + \\dots + n_k$).</p>
      <h3>1. Công thức xác định các tứ phân vị ($Q_1, Q_2, Q_3$)</h3>
      <ul>
        <li><strong>Tứ phân vị thứ nhất $Q_1$:</strong> Nhóm chứa $Q_1$ là nhóm $[a_p; a_{p+1})$ sao cho $n_1 + n_2 + \\dots + n_{p-1} < \\dfrac{n}{4} \\le n_1 + n_2 + \\dots + n_p$.</li>
      </ul>
      $$Q_1 = a_p + \\frac{\\frac{n}{4} - (n_1 + n_2 + \\dots + n_{p-1})}{n_p} \\cdot (a_{p+1} - a_p)$$
      <ul>
        <li><strong>Tứ phân vị thứ ba $Q_3$:</strong> Nhóm chứa $Q_3$ là nhóm $[a_q; a_{q+1})$ sao cho $n_1 + n_2 + \\dots + n_{q-1} < \\dfrac{3n}{4} \\le n_1 + n_2 + \\dots + n_q$.</li>
      </ul>
      $$Q_3 = a_q + \\frac{\\frac{3n}{4} - (n_1 + n_2 + \\dots + n_{q-1})}{n_q} \\cdot (a_{q+1} - a_q)$$
      <ul>
        <li><strong>Tứ phân vị thứ hai $Q_2$ (Trung vị $M_e$):</strong> Là trung vị của mẫu số liệu ghép nhóm với vị trí chia $\\dfrac{n}{2}$.</li>
      </ul>
      <h3>2. Định nghĩa và ý nghĩa khoảng tứ phân vị</h3>
      <p>Khoảng tứ phân vị của mẫu số liệu ghép nhóm (kí hiệu là $\\Delta_Q$) là hiệu số giữa tứ phân vị thứ ba $Q_3$ và tứ phân vị thứ nhất $Q_1$:</p>
      $$\\Delta_Q = Q_3 - Q_1$$
      <ul>
        <li><strong>Ý nghĩa:</strong> Đo độ phân tán của 50% số liệu nằm ở chính giữa mẫu (từ $Q_1$ đến $Q_3$).</li>
        <li><strong>Ưu điểm vượt trội:</strong> Không bị ảnh hưởng bởi các giá trị bất thường (outlier) cực lớn hoặc cực nhỏ ở hai đầu mẫu số liệu.</li>
      </ul>

      <h2>III. Bảng tổng hợp và so sánh Bài 9</h2>
      <table>
        <thead>
          <tr>
            <th>Đại lượng đo độ phân tán</th>
            <th>Công thức tính ghép nhóm</th>
            <th>Ưu điểm &amp; Nhược điểm</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Khoảng biến thiên ($R$)</td>
            <td>$R = a_{k+1} - a_1$</td>
            <td>Dễ tính toán, trực quan. Nhược điểm: phụ thuộc 2 giá trị biên, rất dễ bị sai lệch bởi giá trị ngoại lệ.</td>
          </tr>
          <tr>
            <td>Khoảng tứ phân vị ($\\Delta_Q$)</td>
            <td>$\\Delta_Q = Q_3 - Q_1$</td>
            <td>Đo độ phân tán của 50% dữ liệu trung tâm. Ưu điểm: loại bỏ hoàn toàn ảnh hưởng của các giá trị ngoại lệ ở 2 đầu.</td>
          </tr>
        </tbody>
      </table>

      <h3>IV. Mẹo và ghi chú học tốt Bài 9</h3>
      <blockquote>
        <ul>
          <li><strong>Xác định nhanh nhóm chứa $Q_1$ và $Q_3$:</strong> Lập cột tần số tích lũy $cf_i = n_1 + n_2 + \\dots + n_i$. Nhóm chứa $Q_1$ là nhóm đầu tiên có $cf_i \\ge \\dfrac{n}{4}$; nhóm chứa $Q_3$ là nhóm đầu tiên có $cf_i \\ge \\dfrac{3n}{4}$.</li>
          <li><strong>Quy tắc phát hiện giá trị ngoại lệ (outlier):</strong> Một giá trị $x$ trong mẫu được coi là giá trị ngoại lệ nếu $x < Q_1 - 1{,}5\\Delta_Q$ hoặc $x > Q_3 + 1{,}5\\Delta_Q$.</li>
          <li><strong>Lưu ý làm bài trắc nghiệm:</strong> Khi mẫu số liệu chứa các giá trị cực đoan (rất lớn hoặc rất nhỏ), nên dùng khoảng tứ phân vị $\\Delta_Q$ thay vì khoảng biến thiên $R$ để đánh giá mức độ phân tán.</li>
        </ul>
      </blockquote>
    `,
  },
  {
    id: 'ls-3-b10-phuong-sai',
    chapterId: 'ch-3',
    title: 'Bài 10. Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm',
    sourceFileName: 'Vở ghi bài Toán 12 - Chương III (KNTT)',
    personalNote: 'Độ lệch chuẩn s có cùng đơn vị đo với số liệu ban đầu. Cộng thêm hằng số c thì s không đổi, nhân k thì s mới bằng |k|·s.',
    mastered: false,
    bookmarked: false,
    createdAt: NOW - 86400000 * 2 + 5000,
    updatedAt: NOW - 86400000 * 2 + 5000,
    contentHtml: `
      <h2>I. Giá trị đại diện và số trung bình của mẫu số liệu ghép nhóm</h2>
      <h3>1. Giá trị đại diện của nhóm</h3>
      <p>Đối với nhóm số liệu $[a_i; a_{i+1})$, giá trị đại diện $x_i$ là điểm chính giữa của nhóm đó:</p>
      $$x_i = \\frac{a_i + a_{i+1}}{2}$$
      <h3>2. Số trung bình của mẫu số liệu ghép nhóm</h3>
      <p>Cho mẫu số liệu ghép nhóm gồm $k$ nhóm $[a_1; a_2),\\; [a_2; a_3),\\; \\dots,\\; [a_k; a_{k+1})$ với tần số $n_1, n_2, \\dots, n_k$ và cỡ mẫu $n = n_1 + n_2 + \\dots + n_k$ (trong đó $x_1, x_2, \\dots, x_k$ là giá trị đại diện của các nhóm tương ứng):</p>
      $$\\bar{x} = \\frac{n_1 x_1 + n_2 x_2 + \\dots + n_k x_k}{n} = \\frac{1}{n} \\sum_{i=1}^{k} n_i x_i$$

      <h2>II. Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm</h2>
      <h3>1. Phương sai của mẫu số liệu ghép nhóm ($s^2$)</h3>
      <p>Phương sai $s^2$ đo mức độ phân tán của các số liệu trong mẫu quanh số trung bình $\\bar{x}$:</p>
      <ul>
        <li><strong>Công thức định nghĩa:</strong> $s^2 = \\dfrac{1}{n}\\left[n_1(x_1 - \\bar{x})^2 + n_2(x_2 - \\bar{x})^2 + \\dots + n_k(x_k - \\bar{x})^2\\right]$.</li>
        <li><strong>Công thức tính nhanh:</strong></li>
      </ul>
      $$s^2 = \\frac{1}{n}\\left(n_1 x_1^2 + n_2 x_2^2 + \\dots + n_k x_k^2\\right) - \\bar{x}^2 = \\frac{1}{n}\\sum_{i=1}^{k} n_i x_i^2 - \\bar{x}^2$$
      <h3>2. Độ lệch chuẩn của mẫu số liệu ghép nhóm ($s$)</h3>
      <p>Độ lệch chuẩn là căn bậc hai số học của phương sai và có <strong>cùng đơn vị đo</strong> với các số liệu trong mẫu ban đầu:</p>
      $$s = \\sqrt{s^2}$$
      <h3>3. Ý nghĩa của phương sai và độ lệch chuẩn</h3>
      <ul>
        <li><strong>Đo độ biến động:</strong> Dùng để đo độ phân tán của các số liệu quanh số trung bình.</li>
        <li><strong>Đánh giá độ ổn định:</strong> Phương sai và độ lệch chuẩn càng nhỏ thì các giá trị càng tập trung gần số trung bình (mẫu càng đồng đều, độ rủi ro càng thấp).</li>
        <li><strong>Ưu điểm trong ứng dụng:</strong> Độ lệch chuẩn $s$ có cùng đơn vị đo với mẫu số liệu (ví dụ: kg, m, triệu đồng), giúp giải thích ý nghĩa thực tế trực quan hơn phương sai $s^2$.</li>
      </ul>

      <h2>III. Quy trình 4 bước tính phương sai và độ lệch chuẩn</h2>
      <ol>
        <li><strong>Bước 1 (Tính giá trị đại diện):</strong> Xác định $x_i = \\dfrac{a_i + a_{i+1}}{2}$ cho từng nhóm $[a_i; a_{i+1})$.</li>
        <li><strong>Bước 2 (Tính số trung bình):</strong> Tính cỡ mẫu $n = \\sum_{i=1}^{k} n_i$ và số trung bình $\\bar{x} = \\dfrac{1}{n}\\sum_{i=1}^{k} n_i x_i$.</li>
        <li><strong>Bước 3 (Tính phương sai):</strong> Áp dụng công thức tính nhanh $s^2 = \\dfrac{1}{n}\\sum_{i=1}^{k} n_i x_i^2 - \\bar{x}^2$ (hoặc công thức định nghĩa).</li>
        <li><strong>Bước 4 (Tính độ lệch chuẩn &amp; kết luận):</strong> Tính $s = \\sqrt{s^2}$ và đưa ra nhận xét về mức độ đồng đều hoặc rủi ro của dữ liệu.</li>
      </ol>

      <h2>IV. Bảng tổng hợp và so sánh các đại lượng Chương III</h2>
      <table>
        <thead>
          <tr>
            <th>Đại lượng đo độ phân tán</th>
            <th>Công thức tính ghép nhóm</th>
            <th>Ý nghĩa &amp; Đặc điểm ứng dụng</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Khoảng biến thiên ($R$)</td>
            <td>$R = a_{k+1} - a_1$</td>
            <td>Đo khoảng chênh lệch giữa 2 biên. Dễ tính nhưng rất dễ bị ảnh hưởng bởi giá trị ngoại lệ.</td>
          </tr>
          <tr>
            <td>Khoảng tứ phân vị ($\\Delta_Q$)</td>
            <td>$\\Delta_Q = Q_3 - Q_1$</td>
            <td>Đo độ phân tán của 50% số liệu trung tâm. Không bị ảnh hưởng bởi giá trị bất thường.</td>
          </tr>
          <tr>
            <td>Phương sai ($s^2$) &amp; Độ lệch chuẩn ($s$)</td>
            <td>$s^2 = \\dfrac{1}{n}\\sum_{i=1}^{k} n_i x_i^2 - \\bar{x}^2$; $s = \\sqrt{s^2}$</td>
            <td>Đo độ phân tán của toàn bộ số liệu quanh số trung bình. Độ lệch chuẩn $s$ có cùng đơn vị đo với số liệu.</td>
          </tr>
        </tbody>
      </table>

      <h3>V. Mẹo và ghi chú học tốt Bài 10</h3>
      <blockquote>
        <ol>
          <li><strong>Cộng cùng hằng số $c$ ($x_i' = x_i + c$):</strong> Số trung bình mới $\\bar{x}' = \\bar{x} + c$. Phương sai và độ lệch chuẩn <strong>không đổi</strong> ($s'^2 = s^2,\\; s' = s$).</li>
          <li><strong>Nhân với cùng số $k \\neq 0$ ($x_i' = kx_i$):</strong> Số trung bình mới $\\bar{x}' = k\\bar{x}$. Phương sai mới $s'^2 = k^2 s^2$. Độ lệch chuẩn mới $s' = |k| \\cdot s$.</li>
          <li><strong>Thao tác máy tính cầm tay CASIO (Stat Mode):</strong> Nhập bảng tần số ghép nhóm với $x_i$ là giá trị đại diện và $n_i$ là tần số để hiển thị trực tiếp $\\bar{x}$, $s^2$ và $s$ khi kiểm tra nhanh kết quả trắc nghiệm.</li>
        </ol>
      </blockquote>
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
      <p>Mặt phẳng $(P)$ đi qua điểm $M_0(x_0; y_0; z_0)$ và có vectơ pháp tuyến $\\vec{n} = (A; B; C)$ ($\\vec{n} \\neq \\vec{0}$) có phương trình tổng quát:</p>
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
