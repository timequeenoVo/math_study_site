window.MATH_KNOWLEDGE = window.MATH_KNOWLEDGE || {};
window.MATH_KNOWLEDGE['M2'] = [
  {
    id: 'ch2-1',
    book: '数学I',
    module: 'M2',
    chapterNum: '2編 第1章',
    title: String.raw`微分（极限、导数、泰勒展开与曲率）`,
    sections: '§1–§3',
    examBadge: '东大 ★★★（全卷底层工具）｜东北大 ★★★（数学A高频）',
    priority: 'core',
    linkedSubtopics: ['M2-1'],
    overview: String.raw`一元微分学既是独立小题考点（极限、泰勒展开、极值与曲率），也是级数收敛、偏微分、微分方程与复变函数展开的必备基本功。`,
    levels: {
      basic: [
        {
          title: String.raw`常用极限与洛必达法则（極限・ロピタルの定理）`,
          summary: String.raw`核心基本极限：
$$\lim_{x\to 0}\frac{\sin x}{x}=1,\quad \lim_{x\to 0}(1+x)^{1/x}=e,\quad \lim_{x\to 0}\frac{e^x-1}{x}=1,\quad \lim_{x\to 0}\frac{\ln(1+x)}{x}=1.$$
- **洛必达法则**：针对 $\frac{0}{0}$ 或 $\frac{\infty}{\infty}$ 未定式，若 $\lim\frac{f'(x)}{g'(x)}$ 存在，则等于原极限。
- **幂指型 $u(x)^{v(x)}$**：一律改写为 $\exp\bigl(v(x)\ln u(x)\bigr)$ 再求指数部分极限。`,
          examTip: String.raw`遇到 $0/0$ 含三角、指数、对数混合相减时，**优先用泰勒展开**比连用多次洛必达法则更快、更不易出错！`,
          example: {
            q: String.raw`求极限 $\displaystyle\lim_{x\to 0}\frac{e^x - 1 - x - \frac{x^2}{2}}{x - \sin x}$。`,
            a: String.raw`分子展开：$e^x - 1 - x - \frac{x^2}{2} = \frac{x^3}{6} + o(x^3)$。
分母展开：$x - \sin x = x - \left(x - \frac{x^3}{6} + o(x^3)\right) = \frac{x^3}{6} + o(x^3)$。
故原极限 $= \lim_{x\to 0}\frac{x^3/6 + o(x^3)}{x^3/6 + o(x^3)} = 1$。`
          }
        },
        {
          title: String.raw`高阶导数与莱布尼茨公式（高階導関数・ライプニッツの公式）`,
          summary: String.raw`乘积的 $n$ 阶导数满足与二项式定理同构的 **Leibniz 公式**：
$$(fg)^{(n)} = \sum_{k=0}^{n}\binom{n}{k}f^{(n-k)}g^{(k)}.$$
特别适合 $g(x)$ 为低次多项式（$k\ge 3$ 后导数为 $0$）的情形。`,
          examTip: String.raw`常与常微分方程递推证明或麦克劳林展开系数的递推关系一起出现。`,
          example: {
            q: String.raw`求 $f(x)=x^2 e^{2x}$ 的 $n$ 阶导数 $f^{(n)}(x)$。`,
            a: String.raw`设 $u=e^{2x}$，$v=x^2$，则 $u^{(m)}=2^m e^{2x}$，且 $v'=2x,\; v''=2,\; v^{(k)}=0\;(k\ge 3)$。由 Leibniz 公式：
$$f^{(n)}(x) = \binom{n}{0}2^n e^{2x}x^2 + \binom{n}{1}2^{n-1}e^{2x}(2x) + \binom{n}{2}2^{n-2}e^{2x}\cdot 2$$
$$= 2^{n-2}e^{2x}\bigl(4x^2 + 4nx + n(n-1)\bigr).$$`
          }
        }
      ],
      standard: [
        {
          title: String.raw`麦克劳林/泰勒展开与余项估计（テイラー展開・剰余項）`,
          summary: String.raw`必须滚瓜烂熟的 5 个标准麦克劳林展开：
- $e^x = \sum_{n=0}^{\infty}\frac{x^n}{n!}$（全实轴）
- $\sin x = \sum_{n=0}^{\infty}\frac{(-1)^n x^{2n+1}}{(2n+1)!}$，$\cos x = \sum_{n=0}^{\infty}\frac{(-1)^n x^{2n}}{(2n)!}$
- $\ln(1+x) = \sum_{n=1}^{\infty}\frac{(-1)^{n-1}x^n}{n}$（$-1<x\le 1$）
- $(1+x)^\alpha = 1 + \alpha x + \frac{\alpha(\alpha-1)}{2!}x^2 + \dots$（$|x|<1$）
- **拉格朗日余项**：$R_n(x)=\frac{f^{(n)}(\theta x)}{n!}x^n\; (0<\theta<1)$，常用于不等式证明。`,
          examTip: String.raw`求复合函数展开（如 $\ln\cos x$ 或 $\arctan x$）时，优先用“先求导、展开、再逐项积分”或代换法，切忌硬求高阶导！`,
          example: {
            q: String.raw`求 $f(x)=\ln(1+e^x)$ 在 $x=0$ 处到 $x^3$ 项的泰勒展开。`,
            a: String.raw`先求导：$f'(x) = \frac{e^x}{1+e^x} = \frac{1}{1+e^{-x}}$。
但更简捷的是注意到 $f'(x) - \frac{1}{2} = \frac{e^x - 1}{2(e^x+1)} = \frac{1}{2}\tanh\frac{x}{2}$ 是奇函数！
计算 $f'(0)=\frac{1}{2}$，$f''(x)=\frac{e^x}{(1+e^x)^2}\implies f''(0)=\frac{1}{4}$，$f'''(0)=0$（奇函数的偶阶导在 $0$ 点为 $0$）。
因此 $f(x) = \ln 2 + \frac{1}{2}x + \frac{1}{8}x^2 + O(x^4)$（$x^3$ 项系数为 $0$）。`
          }
        },
        {
          title: String.raw`平面曲线的曲率与曲率半径（曲率・曲率半径）`,
          summary: String.raw`- 显函数 $y=f(x)$：曲率 $\kappa = \frac{|y''|}{\bigl(1+(y')^2\bigr)^{3/2}}$，曲率半径 $\rho = \frac{1}{\kappa}$。
- 参数方程 $(x(t),y(t))$：$\kappa = \frac{|x'y''-y'x''|}{\bigl((x')^2+(y')^2\bigr)^{3/2}}$。`,
          examTip: String.raw`东大第4问考查曲线几何（摆线、悬链线、渐开线等）时，曲率半径与弧长公式是高频组合。`,
          example: {
            q: String.raw`求悬链线 $y = a\cosh(x/a)\;(a>0)$ 在任意一点的曲率半径 $\rho$。`,
            a: String.raw`$y' = \sinh(x/a)$，$y'' = \frac{1}{a}\cosh(x/a)$。
利用 $1+\sinh^2 u = \cosh^2 u$，得
$$\rho = \frac{\bigl(1+(y')^2\bigr)^{3/2}}{|y''|} = \frac{\cosh^3(x/a)}{\frac{1}{a}\cosh(x/a)} = a\cosh^2\left(\frac{x}{a}\right) = \frac{y^2}{a}.$$`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`中值定理构造辅助函数与不等式证明（平均値の定理の応用）`,
          summary: String.raw`罗尔定理、拉格朗日中值定理、柯西中值定理及带拉格朗日余项的泰勒公式是证明“存在 $\xi$ 使等式成立”或“严格不等式”的核心。
关键技巧：观察目标式结构，通过凑微商（如 $(e^x f(x))'=e^x(f'+f)$）反推辅助函数 $F(x)$。`,
          examTip: String.raw`看到 $f'(\xi)+k f(\xi)=0$ 立刻构造 $F(x)=e^{kx}f(x)$；看到二阶导不等式立刻用 $f(x)$ 在中点或端点处的二阶泰勒展开。`,
          example: {
            q: String.raw`设 $f\in C^2[0,1]$ 且 $f(0)=f(1)=0$，证明：若对所有 $x\in[0,1]$ 有 $|f''(x)|\le M$，则 $|f(x)|\le \frac{M}{8}$。`,
            a: String.raw`若 $f$ 恒为 $0$ 则显然成立。否则 $|f|$ 在开区间 $(0,1)$ 内某点 $c$ 处取最大值，此时必有 $f'(c)=0$。
不妨设 $c\le \frac{1}{2}$（若 $c>\frac{1}{2}$ 则在端点 $1$ 处展开）。在 $x=c$ 处对 $f(0)$ 作二阶泰勒展开：
$$0 = f(0) = f(c) + f'(c)(0-c) + \frac{1}{2}f''(\xi)(0-c)^2 = f(c) + \frac{c^2}{2}f''(\xi).$$
故 $|f(c)| = \frac{c^2}{2}|f''(\xi)| \le \frac{(1/2)^2}{2}M = \frac{M}{8}$。`
          }
        }
      ]
    }
  },
  {
    id: 'ch2-2',
    book: '数学I',
    module: 'M2',
    chapterNum: '2編 第2章',
    title: String.raw`积分（定积分、广义积分、几何应用与含参积分）`,
    sections: '§1–§2',
    examBadge: '东大 ★★★｜东北大 ★★★（计算核心）',
    priority: 'core',
    linkedSubtopics: ['M2-2'],
    overview: String.raw`广义积分收敛判别与精确求值、递推公式（Wallis 积分）、弧长旋转体体积以及含参变量积分求导（莱布尼茨积分法则）是高频考点。`,
    levels: {
      basic: [
        {
          title: String.raw`经典换元、分部积分与 Wallis 递推公式（置換・部分積分）`,
          summary: String.raw`常用换元技巧：
- $\sqrt{a^2-x^2} \to x=a\sin\theta$；$\sqrt{x^2+a^2}\to x=a\tan\theta$ 或 $a\sinh t$；有理三角函数 $\to t=\tan(x/2)$。
- **对称区间 King Property**：$\int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx$。
- **Wallis 公式**：$I_n = \int_0^{\pi/2}\sin^n x\,dx = \frac{n-1}{n}I_{n-2}$。`,
          examTip: String.raw`看到 $\int_0^{\pi/2}\frac{\sin^a x}{\sin^a x+\cos^a x}\,dx$ 或 $\int_0^\pi x f(\sin x)\,dx$，立刻用区间对称替换 $x\mapsto a+b-x$，一秒出答案！`,
          example: {
            q: String.raw`计算定积分 $\displaystyle I = \int_0^{\pi} \frac{x\sin x}{1+\cos^2 x}\,dx$。`,
            a: String.raw`令 $x=\pi-t$，则 $\sin(\pi-t)=\sin t,\; \cos^2(\pi-t)=\cos^2 t$，于是
$$I = \int_0^{\pi}\frac{(\pi-t)\sin t}{1+\cos^2 t}\,dt = \pi\int_0^{\pi}\frac{\sin t}{1+\cos^2 t}\,dt - I.$$
故 $2I = \pi\left[-\arctan(\cos t)\right]_0^\pi = \pi\left(\frac{\pi}{4}-\left(-\frac{\pi}{4}\right)\right) = \frac{\pi^2}{2}$，因此 $I = \frac{\pi^2}{4}$。`
          }
        },
        {
          title: String.raw`曲线弧长与旋转体体积/表面积（曲線の長さ・回転体の体積と表面積）`,
          summary: String.raw`- **弧长微元**：$ds = \sqrt{1+(y')^2}\,dx = \sqrt{(x')^2+(y')^2}\,dt = \sqrt{r^2+(r')^2}\,d\theta$。
- **绕 $x$ 轴旋转**：体积 $V=\pi\int_a^b y^2\,dx$；侧面积 $S = 2\pi\int_a^b |y|\,ds$。
- **绕 $y$ 轴旋转（柱壳法）**：$V = 2\pi\int_a^b x|y|\,dx$。`,
          examTip: String.raw`星形线、摆线、心脏线 $r=a(1+\cos\theta)$ 的弧长与旋转表面积是《数学I》与真题库常客！`,
          example: {
            q: String.raw`求心脏线 $r = a(1+\cos\theta)\;(0\le\theta\le 2\pi, a>0)$ 的总弧长。`,
            a: String.raw`由对称性取 $0\le\theta\le\pi$ 后乘 $2$。因 $r' = -a\sin\theta$，故
$$\sqrt{r^2+(r')^2} = a\sqrt{1+2\cos\theta+\cos^2\theta+\sin^2\theta} = a\sqrt{2(1+\cos\theta)} = 2a\cos\frac{\theta}{2}.$$
总弧长 $L = 2\int_0^\pi 2a\cos\frac{\theta}{2}\,d\theta = 8a\left[\sin\frac{\theta}{2}\right]_0^\pi = 8a$。`
          }
        }
      ],
      standard: [
        {
          title: String.raw`广义积分的收敛判别与计算（広義積分・収束判定）`,
          summary: String.raw`两类广义积分（无穷区间 & 无界瑕点），核心基准函数：
- $\int_1^{\infty}\frac{dx}{x^p}$ 收敛 $\iff p > 1$；
- $\int_0^{1}\frac{dx}{x^p}$ 收敛 $\iff p < 1$。
判别法：等价无穷小/无穷大比较法（极限形式比较判别法）、绝对收敛推收敛、狄利克雷判别法（如 $\int_0^\infty\frac{\sin x}{x}\,dx$ 条件收敛）。`,
          examTip: String.raw`对同时在 $0$ 和 $\infty$ 处有奇性的积分（如 $\int_0^\infty x^{p-1}e^{-x}\,dx$），务必拆成 $\int_0^1 + \int_1^\infty$ 分别验证收敛条件！`,
          example: {
            q: String.raw`确定实数 $p$ 的范围，使广义积分 $\displaystyle\int_0^{\infty}\frac{x^p}{1+x^2}\,dx$ 收敛。`,
            a: String.raw`拆为 $I_1=\int_0^1 \frac{x^p}{1+x^2}\,dx$ 与 $I_2=\int_1^\infty \frac{x^p}{1+x^2}\,dx$。
- $x\to 0^+$ 时被积函数 $\sim x^p = \frac{1}{x^{-p}}$，故 $I_1$ 收敛 $\iff -p < 1 \iff p > -1$；
- $x\to +\infty$ 时被积函数 $\sim \frac{1}{x^{2-p}}$，故 $I_2$ 收敛 $\iff 2-p > 1 \iff p < 1$。
综合得收敛范围为 $-1 < p < 1$。`
          }
        },
        {
          title: String.raw`高斯积分及其推广（ガウス積分）`,
          summary: String.raw`极高频核心公式：
$$\int_{-\infty}^{\infty} e^{-ax^2}\,dx = \sqrt{\frac{\pi}{a}}\quad(a>0),\qquad \int_{-\infty}^{\infty} e^{-ax^2+bx}\,dx = \sqrt{\frac{\pi}{a}}e^{\frac{b^2}{4a}}.$$
通过关于参数 $a$ 求导，可直接得到所有偶次矩：$\int_{-\infty}^{\infty} x^{2n}e^{-ax^2}\,dx = (-1)^n \frac{d^n}{da^n}\sqrt{\frac{\pi}{a}}$。`,
          examTip: String.raw`二次指数积分务必先配方 $-ax^2+bx = -a(x-\frac{b}{2a})^2 + \frac{b^2}{4a}$，这一招在傅里叶变换和概率密度中同样万能。`,
          example: {
            q: String.raw`计算 $\displaystyle I = \int_0^{\infty} x^2 e^{-ax^2}\,dx\;(a>0)$。`,
            a: String.raw`已知 $J(a) = \int_0^{\infty} e^{-ax^2}\,dx = \frac{1}{2}\sqrt{\frac{\pi}{a}} = \frac{\sqrt{\pi}}{2}a^{-1/2}$。
对参数 $a$ 求导（积分号下求导合法）：
$$J'(a) = -\int_0^{\infty} x^2 e^{-ax^2}\,dx = -\frac{\sqrt{\pi}}{4}a^{-3/2}.$$
故 $I = \frac{\sqrt{\pi}}{4a^{3/2}}$。`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`含参变量积分微分法（Feynman 技巧 / パラメータによる微分）`,
          summary: String.raw`莱布尼茨积分法则：
$$\frac{d}{d\alpha}\int_{a(\alpha)}^{b(\alpha)} f(x,\alpha)\,dx = f(b,\alpha)b'(\alpha) - f(a,\alpha)a'(\alpha) + \int_{a(\alpha)}^{b(\alpha)} \frac{\partial f}{\partial \alpha}(x,\alpha)\,dx.$$
对无法直接求原函数的定积分，引入参数 $\alpha$ 求导化简，再积分回代初值，威力惊人。`,
          examTip: String.raw`遇到 $\int_0^\infty e^{-\alpha x}\frac{\sin x}{x}\,dx$ 或 $\int_0^\infty e^{-x^2}\cos(tx)\,dx$，用含参求导转化为一阶 ODE 是标准满分套路！`,
          example: {
            q: String.raw`用含参变量求导计算 $\displaystyle F(t) = \int_0^{\infty} e^{-x^2}\cos(tx)\,dx$。`,
            a: String.raw`对 $t$ 求导并用分部积分（令 $u=\sin(tx),\; dv=-xe^{-x^2}dx$）：
$$F'(t) = -\int_0^{\infty} x e^{-x^2}\sin(tx)\,dx = \left[\frac{1}{2}e^{-x^2}\sin(tx)\right]_0^\infty - \frac{t}{2}\int_0^{\infty} e^{-x^2}\cos(tx)\,dx = -\frac{t}{2}F(t).$$
解一阶 ODE 得 $F(t) = F(0)e^{-t^2/4}$。又 $F(0)=\int_0^\infty e^{-x^2}dx = \frac{\sqrt{\pi}}{2}$，故 $F(t)=\frac{\sqrt{\pi}}{2}e^{-t^2/4}$。`
          }
        }
      ]
    }
  },
  {
    id: 'ch2-3',
    book: '数学I',
    module: 'M2',
    chapterNum: '2編 第3章',
    title: String.raw`数列与级数（级数收敛、幂级数与一致收敛）`,
    sections: '§1–§2',
    examBadge: '东大 ★★（级数收敛与求和）｜东北大 ★★',
    priority: 'core',
    linkedSubtopics: ['M2-3'],
    overview: String.raw`掌握正项/交错级数的收敛判别法、幂级数收敛半径与和函数求法，以及逐项求导/逐项积分所依赖的一致收敛概念。`,
    levels: {
      basic: [
        {
          title: String.raw`正项级数判别法与交错级数（正項級数・交代級数）`,
          summary: String.raw`- **必要条件**：$\sum a_n$ 收敛 $\implies \lim a_n=0$（逆不成立，如调和级数 $\sum 1/n$）。
- **比值法（d'Alembert）**：$\rho = \lim\frac{a_{n+1}}{a_n}$；$\rho<1$ 收敛，$\rho>1$ 发散（含阶乘/指数首选）。
- **根值法（Cauchy）**：$\rho = \lim\sqrt[n]{a_n}$（含 $n$ 次方首选）。
- **莱布尼茨交错级数**：$b_n\downarrow 0 \implies \sum(-1)^n b_n$ 收敛。`,
          examTip: String.raw`当比值法得出 $\rho=1$ 时切忌下结论！立刻改用积分判别法、比较法或拉贝判别法。`,
          example: {
            q: String.raw`判别级数 $\displaystyle\sum_{n=1}^{\infty}\frac{n!}{n^n}$ 的敛散性。`,
            a: String.raw`用比值判别法：
$$\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^n}{n!} = \left(\frac{n}{n+1}\right)^n = \frac{1}{(1+1/n)^n} \xrightarrow{n\to\infty} \frac{1}{e} < 1.$$
因此该正项级数收敛。`
          }
        }
      ],
      standard: [
        {
          title: String.raw`幂级数收敛半径与收敛域（べき級数の収束半径）`,
          summary: String.raw`对幂级数 $\sum_{n=0}^{\infty} a_n(x-x_0)^n$，收敛半径由 Cauchy–Hadamard 或比值公式给出：
$$\frac{1}{R} = \limsup_{n\to\infty}\sqrt[n]{|a_n|} = \lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|\quad(\text{极限存在时}).$$
注意：**端点 $x = x_0 \pm R$ 必须单独代入判别**！缺项幂级数（如 $\sum a_n x^{2n}$）可直接对通项用绝对值比值法 $<1$ 解不等式。`,
          examTip: String.raw`求幂级数和函数时，常用“逐项求导/积分”将其化为几何级数 $\frac{1}{1-x}=\sum x^n$，再积分/求导还原并补上常数项！`,
          example: {
            q: String.raw`求幂级数 $\displaystyle S(x)=\sum_{n=1}^{\infty} n x^{n-1}$ 的收敛域与和函数。`,
            a: String.raw`比值法得收敛半径 $R=1$；端点 $x=\pm 1$ 时通项不趋于 $0$，发散，故收敛域为 $(-1,1)$。
在 $(-1,1)$ 内逐项积分：
$$\int_0^x S(t)\,dt = \sum_{n=1}^{\infty} x^n = \frac{x}{1-x}.$$
两边求导即得 $S(x) = \frac{d}{dx}\left(\frac{x}{1-x}\right) = \frac{1}{(1-x)^2}$。`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`函数项级数的一致收敛与 Weierstrass M 判别法（一様収束）`,
          summary: String.raw`若在区间 $I$ 上对所有 $x\in I$ 有 $|u_n(x)|\le M_n$ 且常数项级数 $\sum M_n < \infty$，则 $\sum u_n(x)$ 在 $I$ 上**一致收敛**（Weierstrass M-test）。
一致收敛保证三大交换合法：
1. 和函数连续；
2. 极限与求和可交换；
3. 可逐项积分（若导数级数一致收敛则可逐项求导）。`,
          examTip: String.raw`东大证明题中若需交换 $\int$ 与 $\sum$，写上一句“由 Weierstrass M 判别法知其在闭区间上一致收敛，故可逐项积分”是标准满分严谨写法！`,
          example: {
            q: String.raw`证明级数 $\displaystyle f(x)=\sum_{n=1}^{\infty}\frac{\cos(nx)}{n^2}$ 在 $\mathbb{R}$ 上一致收敛，并计算 $\int_0^\pi f(x)\,dx$。`,
            a: String.raw`对任意 $x\in\mathbb{R}$，有 $\left|\frac{\cos(nx)}{n^2}\right|\le\frac{1}{n^2}$。因 $\sum_{n=1}^\infty \frac{1}{n^2}=\frac{\pi^2}{6}<\infty$，由 Weierstrass M 判别法知级数在 $\mathbb{R}$ 上一致收敛。
因此可逐项积分：
$$\int_0^\pi f(x)\,dx = \sum_{n=1}^{\infty}\frac{1}{n^2}\int_0^\pi \cos(nx)\,dx = \sum_{n=1}^{\infty}\frac{1}{n^2}\left[\frac{\sin(nx)}{n}\right]_0^\pi = 0.$$`
          }
        }
      ]
    }
  },
  {
    id: 'ch2-4',
    book: '数学I',
    module: 'M2',
    chapterNum: '2編 第4章',
    title: String.raw`偏微分（全微分、链式法则、海森极值与拉格朗日乘数法）`,
    sections: '§1–§3',
    examBadge: '东大 ★★★（第4问高频）｜东北大 ★★★（数学A必考主力）',
    priority: 'core',
    linkedSubtopics: ['M2-4'],
    overview: String.raw`多元偏微分是数学A的核心得分点：复合函数二阶偏导变换（如极坐标拉普拉斯算子）、海森矩阵判别极值、拉格朗日乘数法求条件极值几乎年年必考。`,
    levels: {
      basic: [
        {
          title: String.raw`多元复合函数链式法则与全微分（合成関数の偏微分・全微分）`,
          summary: String.raw`若 $z=f(x,y)$ 且 $x=x(u,v),\; y=y(u,v)$，则
$$\frac{\partial z}{\partial u} = \frac{\partial z}{\partial x}\frac{\partial x}{\partial u} + \frac{\partial z}{\partial y}\frac{\partial y}{\partial u},\qquad dz = f_x\,dx + f_y\,dy.$$
一阶全微分形式不变性对中间变量依然成立；二阶偏导必须再次对 $f_x,f_y$ 施加链式法则！`,
          examTip: String.raw`算二阶混合偏导（特别是极坐标 $x=r\cos\theta, y=r\sin\theta$）时，先写出算子 $\partial_r = \cos\theta\,\partial_x + \sin\theta\,\partial_y$ 再平方，比硬写展开清爽得多。`,
          example: {
            q: String.raw`设 $z=f(x^2-y^2, 2xy)$，其中 $f(u,v)$ 可微，求 $x z_x + y z_y$。`,
            a: String.raw`记 $u=x^2-y^2,\; v=2xy$，则：
$$z_x = 2x f_u + 2y f_v,\qquad z_y = -2y f_u + 2x f_v.$$
于是 $x z_x + y z_y = 2(x^2-y^2)f_u + 4xy f_v = 2u f_u + 2v f_v$。`
          }
        },
        {
          title: String.raw`隐函数求导与曲面切平面/法线（陰関数微分・接平面と法線）`,
          summary: String.raw`- 隐函数 $F(x,y)=0$ 决定 $y(x)$ 时：$\frac{dy}{dx} = -\frac{F_x}{F_y}$；对 $F(x,y,z)=0$：$\frac{\partial z}{\partial x}=-\frac{F_x}{F_z},\; \frac{\partial z}{\partial y}=-\frac{F_y}{F_z}$。
- 曲面 $F(x,y,z)=0$ 在点 $P_0$ 处的法向量为 $\nabla F(P_0)=(F_x,F_y,F_z)$，切平面为 $F_x(x-x_0)+F_y(y-y_0)+F_z(z-z_0)=0$。`,
          examTip: String.raw`求隐函数极值时，直接联立 $F=0$ 与 $F_x=0$（此时 $y'=0$），再对 $F_x+F_y y'=0$ 求导得 $y'' = -F_{xx}/F_y$，一步判别极大极小！`,
          example: {
            q: String.raw`求曲面 $x^2 + 2y^2 + 3z^2 = 6$ 在点 $(1,1,1)$ 处的切平面方程与法线方程。`,
            a: String.raw`令 $F(x,y,z)=x^2+2y^2+3z^2-6$，则 $\nabla F = (2x,4y,6z)$。
在 $(1,1,1)$ 处法向量为 $(2,4,6)\parallel (1,2,3)$。
- 切平面：$1(x-1)+2(y-1)+3(z-1)=0 \implies x+2y+3z=6$。
- 法线：$\frac{x-1}{1}=\frac{y-1}{2}=\frac{z-1}{3}$。`
          }
        }
      ],
      standard: [
        {
          title: String.raw`多元无条件极值与海森矩阵判别（極値問題・ヘッセ行列）`,
          summary: String.raw`二元函数 $f(x,y)$ 的驻点满足 $f_x=0,\; f_y=0$。海森行列式 $H = f_{xx}f_{yy} - f_{xy}^2$：
- $H > 0$ 且 $f_{xx} > 0 \implies$ **极小值**；
- $H > 0$ 且 $f_{xx} < 0 \implies$ **极大值**；
- $H < 0 \implies$ **鞍点（非极值）**；
- $H = 0 \implies$ 需用高阶泰勒展开或沿不同路径检验。
对 $n$ 元函数，判断海森矩阵 $H_f$ 的正定性/负定性（特征值全正极小、全负极小、正负兼有为鞍点）。`,
          examTip: String.raw`求**闭区域上的最大值/最小值**时，千万别忘了把“内部驻点”与“边界条件极值/角点”全部列出来逐一比大小！`,
          example: {
            q: String.raw`求函数 $f(x,y)=x^3+y^3-3xy$ 的全部极值点。`,
            a: String.raw`解驻点方程 $f_x = 3x^2-3y=0,\; f_y = 3y^2-3x=0$，得驻点 $(0,0)$ 和 $(1,1)$。
海森矩阵 $H_f = \begin{pmatrix}6x & -3\\ -3 & 6y\end{pmatrix}$，$\det H_f = 36xy - 9$。
- 在 $(0,0)$ 处：$\det H_f = -9 < 0$，为**鞍点**（无极值）；
- 在 $(1,1)$ 处：$\det H_f = 27 > 0$ 且 $f_{xx}=6>0$，为**极小值点**，极小值 $f(1,1)=-1$。`
          }
        },
        {
          title: String.raw`拉格朗日乘数法求条件极值（ラグランジュの未定乗数法）`,
          summary: String.raw`在约束 $g(x,y,z)=0$ 下求 $f(x,y,z)$ 的极值，构造拉格朗日函数 $L = f - \lambda g$，解方程组：
$$\nabla f = \lambda \nabla g,\qquad g = 0.$$
若有多个约束 $g_1=0, g_2=0$，令 $L = f - \lambda_1 g_1 - \lambda_2 g_2$。
紧致闭曲面（如球面、椭球面）上连续函数必有全局最大/最小值，直接比较全部候选点函数值即可！`,
          examTip: String.raw`解 $\nabla f = \lambda \nabla g$ 时切忌随意约去可能为 $0$ 的变量（如 $x=0$ 的分支），必须分类讨论！`,
          example: {
            q: String.raw`求函数 $f(x,y,z)=xyz$ 在椭球面 $x^2+2y^2+3z^2=6$ 上的最大值与最小值。`,
            a: String.raw`令 $L = xyz - \lambda(x^2+2y^2+3z^2-6)$，驻点条件：
$$yz = 2\lambda x,\quad xz = 4\lambda y,\quad xy = 6\lambda z.$$
分别乘 $x,y,z$ 得 $xyz = 2\lambda x^2 = 4\lambda y^2 = 6\lambda z^2$。
若某坐标为 $0$，则 $f=0$。若 $xyz\neq 0$，则 $\lambda\neq 0$ 且 $x^2 = 2y^2 = 3z^2$。代入约束得 $3x^2=6 \implies x^2=2,\; y^2=1,\; z^2=\frac{2}{3}$。
故 $|xyz| = \sqrt{2\cdot 1\cdot \frac{2}{3}} = \frac{2}{\sqrt{3}}$。因椭球面紧致，最大值为 $\frac{2}{\sqrt{3}}$，最小值为 $-\frac{2}{\sqrt{3}}$。`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`极坐标/球坐标下的拉普拉斯算子与包络线（ラプラシアンの座標変換・包絡線）`,
          summary: String.raw`极高频坐标变换结果（建议背熟并会推导）：
- **二维极坐标** $(r,\theta)$：$\Delta u = u_{rr} + \frac{1}{r}u_r + \frac{1}{r^2}u_{\theta\theta}$；
- **三维球坐标** $(r,\theta,\varphi)$（$\theta$ 为极角）：
$$\Delta u = \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial u}{\partial r}\right) + \frac{1}{r^2\sin\theta}\frac{\partial}{\partial\theta}\left(\sin\theta\frac{\partial u}{\partial\theta}\right) + \frac{1}{r^2\sin^2\theta}\frac{\partial^2 u}{\partial\varphi^2}.$$
- **包络线**：曲线族 $F(x,y,t)=0$ 的包络由联立 $F(x,y,t)=0$ 与 $F_t(x,y,t)=0$ 消去参数 $t$ 得到。`,
          examTip: String.raw`三维球对称情形 $u=u(r)$ 时，记住变形 $\Delta u = \frac{1}{r}(ru)''$，解球对称拉普拉斯/波动/热方程瞬间降维成 1D 问题！`,
          example: {
            q: String.raw`求三维空间中仅依赖于原点距离 $r=\sqrt{x^2+y^2+z^2}$ 的调和函数（$\Delta u=0,\; r>0$）。`,
            a: String.raw`因 $u=u(r)$ 与角度无关，球坐标拉普拉斯方程化为
$$\Delta u = \frac{1}{r^2}\frac{d}{dr}\left(r^2 u'(r)\right) = 0.$$
积分一次得 $r^2 u'(r) = C_1 \implies u'(r) = \frac{C_1}{r^2}$；再积分得
$$u(r) = -\frac{C_1}{r} + C_2 = \frac{A}{r} + B\quad(A,B\text{ 为任意常数}).$$`
          }
        }
      ]
    }
  },
  {
    id: 'ch2-5',
    book: '数学I',
    module: 'M2',
    chapterNum: '2編 第5章',
    title: String.raw`重积分与向量解析（雅可比换元、梯度散度旋度与三大积分定理）`,
    sections: '§1 重积分 + 向量解析',
    examBadge: '东大 ★★★（第4问核心）｜东北大 ★★★（数学A压轴主力）',
    priority: 'core',
    linkedSubtopics: ['M2-5', 'M2-6'],
    overview: String.raw`本章是数学A分值最高、套路最鲜明的部分：累次积分交换次序、极/柱/球坐标雅可比换元、广义重积分，以及格林/高斯/斯托克斯三大积分定理，必须做到零失误！`,
    levels: {
      basic: [
        {
          title: String.raw`二重/三重积分换元与雅可比行列式（ヤコビアン・座標変換）`,
          summary: String.raw`变量替换 $(x,y)=\Phi(u,v)$ 时：$\iint_D f(x,y)\,dxdy = \iint_{D'} f(x(u,v),y(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|dudv$。
必背三大雅可比行列式：
- **极坐标**：$dxdy = r\,drd\theta$；
- **柱坐标**：$dxdydz = r\,drd\theta dz$；
- **球坐标**（$x=r\sin\theta\cos\varphi,\; y=r\sin\theta\sin\varphi,\; z=r\cos\theta$）：$dxdydz = r^2\sin\theta\,drd\theta d\varphi$。`,
          examTip: String.raw`积分区域边界为 $ax+by=c$ 或 $xy=c$ 时，直接令 $u=ax+by$ 或 $u=xy$ 作线性/双曲换元，往往让区域瞬间变成矩形！`,
          example: {
            q: String.raw`计算二重积分 $\displaystyle I = \iint_{x^2+y^2\le 1} e^{-(x^2+y^2)}\,dxdy$。`,
            a: String.raw`换为极坐标 $0\le r\le 1,\; 0\le\theta\le 2\pi$，$dxdy = r\,drd\theta$：
$$I = \int_0^{2\pi}d\theta \int_0^1 e^{-r^2}r\,dr = 2\pi \left[-\frac{1}{2}e^{-r^2}\right]_0^1 = \pi\left(1-e^{-1}\right).$$`
          }
        },
        {
          title: String.raw`梯度、散度、旋度与向量恒等式（grad・div・rot）`,
          summary: String.raw`设标量场 $\phi$，向量场 $F=(F_1,F_2,F_3)$：
- **梯度**：$\operatorname{grad}\phi = \nabla\phi = (\phi_x,\phi_y,\phi_z)$（指向增长最快方向）；
- **散度**：$\operatorname{div} F = \nabla\cdot F = \frac{\partial F_1}{\partial x}+\frac{\partial F_2}{\partial y}+\frac{\partial F_3}{\partial z}$；
- **旋度**：$\operatorname{rot} F = \nabla\times F = \det\begin{pmatrix}i&j&k\\\partial_x&\partial_y&\partial_z\\F_1&F_2&F_3\end{pmatrix}$。
两大核心恒等式：$\operatorname{rot}(\operatorname{grad}\phi) \equiv 0$；$\operatorname{div}(\operatorname{rot}F) \equiv 0$。`,
          examTip: String.raw`单连通区域上，保守场（存在势函数 $F=\nabla\phi$）$\iff \operatorname{rot}F = 0$，此时曲线积分与路径无关！`,
          example: {
            q: String.raw`设 $r=(x,y,z)$，$|r|=\sqrt{x^2+y^2+z^2}$，计算 $\operatorname{div}\left(\frac{r}{|r|^3}\right)$（$r\neq 0$）。`,
            a: String.raw`利用乘积法则 $\operatorname{div}(\phi F)=\nabla\phi\cdot F + \phi\operatorname{div}F$：
- $\nabla(|r|^{-3}) = -3|r|^{-4}\cdot\frac{r}{|r|} = -3|r|^{-5}r$；
- $\operatorname{div} r = 1+1+1 = 3$。
于是 $\operatorname{div}(|r|^{-3}r) = -3|r|^{-5}|r|^2 + 3|r|^{-3} = 0$。`
          }
        }
      ],
      standard: [
        {
          title: String.raw`交换累次积分次序与广义重积分（積分順序の変更）`,
          summary: String.raw`遇到无法直接求原函数的累次积分（如 $\int_0^1 dx\int_x^1 e^{-y^2}dy$），**先画积分区域草图**，将 $x$-型区域改写为 $y$-型区域，交换积分次序后立刻可积！`,
          examTip: String.raw`永远先画出区域草图并标出所有交点坐标，切忌凭空改写上下限！`,
          example: {
            q: String.raw`交换积分次序并计算 $\displaystyle I = \int_0^1 dx \int_x^1 \frac{\sin y}{y}\,dy$。`,
            a: String.raw`区域 $D = \{0\le x\le 1,\; x\le y\le 1\}$ 是由 $y=x,\; x=0,\; y=1$ 围成的三角形，改写为 $\{0\le y\le 1,\; 0\le x\le y\}$：
$$I = \int_0^1 \frac{\sin y}{y}\left(\int_0^y dx\right)dy = \int_0^1 \sin y\,dy = 1 - \cos 1.$$`
          }
        },
        {
          title: String.raw`格林定理、高斯散度定理与斯托克斯定理（三大積分定理）`,
          summary: String.raw`三大定理是微积分基本定理在高维的统一推广：
1. **格林定理（平面闭曲线 $C$ 逆时针）**：$\displaystyle\oint_C (P\,dx+Q\,dy) = \iint_D \left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dxdy$。
2. **高斯散度定理（闭曲面 $S$ 外法向 $n$）**：$\displaystyle\iint_S F\cdot n\,dS = \iiint_V \operatorname{div}F\,dV$。
3. **斯托克斯定理（曲面 $S$ 与边界 $C$ 符合右手法则）**：$\displaystyle\oint_C F\cdot dr = \iint_S (\operatorname{rot}F)\cdot n\,dS$。`,
          examTip: String.raw`看到开口曲面上的通量积分，可**补一块平面盖子**凑成闭曲面再用高斯定理；看到空间复杂闭曲线积分，先算 $\operatorname{rot}F$ 再用斯托克斯定理选最简单的平面圆盘作 $S$！`,
          example: {
            q: String.raw`利用高斯散度定理求向量场 $F=(x^3, y^3, z^3)$ 穿过单位球面 $S: x^2+y^2+z^2=1$（外法向）的通量。`,
            a: String.raw`计算散度：$\operatorname{div}F = 3(x^2+y^2+z^2) = 3r^2$。
由高斯散度定理并换球坐标：
$$\iint_S F\cdot n\,dS = \iiint_{r\le 1} 3r^2\,dV = 3\int_0^{2\pi}d\varphi\int_0^\pi\sin\theta\,d\theta\int_0^1 r^4\,dr = 3\cdot 4\pi\cdot\frac{1}{5} = \frac{12\pi}{5}.$$`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`含奇点区域的挖洞法与立体角积分（特異点を含むガウス・グリーンの定理）`,
          summary: String.raw`当向量场 $F$ 在原点等点处有奇点（如 $F=\frac{r}{|r|^3}$ 在 $r=0$ 无定义）时，**绝不能直接对包含原点的区域套用高斯/格林定理**！
标准挖洞法：在奇点周围挖去极小球 $B_\varepsilon$（或小圆 $D_\varepsilon$），在无奇点的环形区域 $V\setminus B_\varepsilon$ 上使用散度定理：
$$\iint_S F\cdot n\,dS - \iint_{S_\varepsilon} F\cdot n\,dS = \iiint_{V\setminus B_\varepsilon}\operatorname{div}F\,dV,$$
从而把任意复杂曲面 $S$ 的积分等价转化到半径 $\varepsilon$ 的球面 $S_\varepsilon$ 上计算！`,
          examTip: String.raw`这是东大/东北大最爱的区分度压轴套路！先判断奇点是否在闭曲面/闭曲线内部：若在外部直接等于 $0$，若在内部则挖小圆/小球！`,
          example: {
            q: String.raw`设 $S$ 为外法向定向的椭球面 $\frac{x^2}{4}+\frac{y^2}{9}+\frac{z^2}{16}=1$，计算通量 $\displaystyle I=\iint_S \frac{r\cdot n}{|r|^3}\,dS$。`,
            a: String.raw`向量场 $F=\frac{r}{|r|^3}$ 在 $r\neq 0$ 处 $\operatorname{div}F=0$，但原点在椭球内部！
在原点周围作足够小的球面 $S_\varepsilon$（外法向）。在 $S$ 与 $S_\varepsilon$ 之间的无奇点区域用高斯散度定理：
$$\iint_S F\cdot n\,dS - \iint_{S_\varepsilon} F\cdot n\,dS = \iiint \operatorname{div}F\,dV = 0.$$
在 $S_\varepsilon$ 上 $n=\frac{r}{\varepsilon}$，故 $F\cdot n = \frac{1}{\varepsilon^2}$，因此
$$I = \iint_{S_\varepsilon}\frac{1}{\varepsilon^2}\,dS = \frac{1}{\varepsilon^2}\cdot 4\pi\varepsilon^2 = 4\pi.$$`
          }
        }
      ]
    }
  }
];
