window.MATH_KNOWLEDGE = window.MATH_KNOWLEDGE || {};
window.MATH_KNOWLEDGE['M4'] = [
  {
    id: 'ch4-1',
    book: '数学II',
    module: 'M4',
    chapterNum: '4編 第1章',
    title: String.raw`拉普拉斯变换（基本性质、亥维赛德展开、卷积与解ODE）`,
    sections: '§1–§5',
    examBadge: '东大 ★★★（第5问主力）｜东北大 ★★★（数学B必考核心）',
    priority: 'core',
    linkedSubtopics: ['M4-1'],
    overview: String.raw`拉普拉斯变换是将含初始条件的定系数常微分方程（及脉冲/分段输入）转化为代数方程的王牌工具，在东北大数学B中几乎必考。`,
    levels: {
      basic: [
        {
          title: String.raw`拉普拉斯变换定义与常用变换表（ラプラス変換の基本公式）`,
          summary: String.raw`定义 $\mathcal{L}[f(t)] = F(s) = \int_0^{\infty} e^{-st}f(t)\,dt$。必背核心表：
- $\mathcal{L}[1]=\frac{1}{s}$；$\mathcal{L}[t^n]=\frac{n!}{s^{n+1}}$（一般实数 $p>-1$：$\frac{\Gamma(p+1)}{s^{p+1}}$）
- $\mathcal{L}[e^{at}]=\frac{1}{s-a}$
- $\mathcal{L}[\sin\omega t]=\frac{\omega}{s^2+\omega^2}$，$\mathcal{L}[\cos\omega t]=\frac{s}{s^2+\omega^2}$
- $\mathcal{L}[\delta(t-a)]=e^{-as}$，$\mathcal{L}[u(t-a)]=\frac{e^{-as}}{s}$。`,
          examTip: String.raw`记牢频域平移定理 $\mathcal{L}[e^{at}f(t)] = F(s-a)$，立刻免费得到 $e^{at}\sin\omega t,\; e^{at}\cos\omega t,\; t^n e^{at}$ 的全部变换！`,
          example: {
            q: String.raw`求 $f(t)=t^2 e^{-3t} + e^{2t}\cos(4t)$ 的拉普拉斯变换。`,
            a: String.raw`利用线性性与频域平移 $\mathcal{L}[e^{at}g(t)]=G(s-a)$：
$$\mathcal{L}[t^2 e^{-3t}] = \frac{2!}{(s+3)^3} = \frac{2}{(s+3)^3},\qquad \mathcal{L}[e^{2t}\cos 4t] = \frac{s-2}{(s-2)^2+16}.$$
故 $F(s) = \frac{2}{(s+3)^3} + \frac{s-2}{(s-2)^2+16}$。`
          }
        },
        {
          title: String.raw`微分/积分性质与时域平移（微積分則・時間シフト）`,
          summary: String.raw`- **导数变换（核心）**：
$$\mathcal{L}[f'(t)] = sF(s) - f(0),\qquad \mathcal{L}[f''(t)] = s^2 F(s) - sf(0) - f'(0).$$
- **像函数求导**：$\mathcal{L}[t^n f(t)] = (-1)^n F^{(n)}(s)$。
- **时域延迟（第二平移定理）**：对单位阶跃函数 $u(t-a)$，有 $\mathcal{L}[f(t-a)u(t-a)] = e^{-as}F(s)$。`,
          examTip: String.raw`遇到分段函数（方波、斜坡脉冲），一律改写为 $u(t-a)$ 的线性组合，并且务必把函数也凑成 $g(t-a)u(t-a)$ 的形式再套公式！`,
          example: {
            q: String.raw`求 $\mathcal{L}^{-1}\left[\frac{e^{-2s}}{s^2+9}\right]$。`,
            a: String.raw`因 $\mathcal{L}^{-1}\left[\frac{1}{s^2+9}\right] = \frac{1}{3}\sin(3t)$，由时域延迟定理，乘以 $e^{-2s}$ 对应时间右移 $2$ 并截断在 $t\ge 2$：
$$\mathcal{L}^{-1}\left[\frac{e^{-2s}}{s^2+9}\right] = \frac{1}{3}\sin\bigl(3(t-2)\bigr)\,u(t-2).$$`
          }
        }
      ],
      standard: [
        {
          title: String.raw`部分分式分解与亥维赛德展开定理（ヘビサイドの展開定理）`,
          summary: String.raw`求有理函数 $F(s)=\frac{P(s)}{Q(s)}$（$\deg P<\deg Q$）的逆变换：
- 若 $Q(s)$ 仅有单根 $s_1,\dots,s_n$，则
$$\mathcal{L}^{-1}\left[\frac{P(s)}{Q(s)}\right] = \sum_{k=1}^{n}\frac{P(s_k)}{Q'(s_k)}e^{s_k t}.$$
- 若有 $m$ 重根 $s_0$，对应部分分式 $\sum_{j=1}^{m}\frac{c_j}{(s-s_0)^j}$，逆变换为 $\sum_{j=1}^{m} c_j \frac{t^{j-1}}{(j-1)!}e^{s_0 t}$。
- 不可约二次因子 $(s-a)^2+b^2$ 先配方，再拆成 $\cos(bt)$ 和 $\sin(bt)$ 两项。`,
          examTip: String.raw`求单极点系数用“遮盖法”：求 $\frac{A}{s-a}$ 的 $A$ 只需遮住分母的 $(s-a)$ 后代入 $s=a$，5 秒出结果！`,
          example: {
            q: String.raw`用拉普拉斯变换解初值问题 $y'' + 3y' + 2y = e^{-t},\; y(0)=1,\; y'(0)=0$。`,
            a: String.raw`两边取拉普拉斯变换：$(s^2Y - s) + 3(sY - 1) + 2Y = \frac{1}{s+1}$，即
$$(s+1)(s+2)Y = s + 3 + \frac{1}{s+1} \implies Y(s) = \frac{s+3}{(s+1)(s+2)} + \frac{1}{(s+1)^2(s+2)}.$$
部分分式分解：
$$\frac{s+3}{(s+1)(s+2)} = \frac{2}{s+1} - \frac{1}{s+2},\qquad \frac{1}{(s+1)^2(s+2)} = \frac{1}{(s+1)^2} - \frac{1}{s+1} + \frac{1}{s+2}.$$
合并得 $Y(s) = \frac{1}{s+1} + \frac{1}{(s+1)^2}$，取逆变换即得 $y(t) = (1+t)e^{-t}$。`
          }
        },
        {
          title: String.raw`卷积定理与沃尔泰拉积分方程（畳み込み定理・積分方程式）`,
          summary: String.raw`定义卷积 $(f*g)(t) = \int_0^t f(\tau)g(t-\tau)\,d\tau$，满足交换律与拉普拉斯乘积定理：
$$\mathcal{L}[f*g] = F(s)G(s).$$
特别适合求解含卷积核的 Volterra 积分方程 $y(t) = h(t) + \int_0^t K(t-\tau)y(\tau)\,d\tau$：两边取 $\mathcal{L}$ 立刻解出 $Y(s) = \frac{H(s)}{1-K(s)}$！`,
          examTip: String.raw`看到积分上限为 $t$ 且被积函数含 $(t-\tau)$ 的积分方程，100% 是拉普拉斯卷积定理的送分题！`,
          example: {
            q: String.raw`求解积分方程 $y(t) = t + \int_0^t \sin(t-\tau)y(\tau)\,d\tau$。`,
            a: String.raw`两边取拉普拉斯变换并应用卷积定理：
$$Y(s) = \frac{1}{s^2} + \frac{1}{s^2+1}Y(s) \implies \frac{s^2}{s^2+1}Y(s) = \frac{1}{s^2} \implies Y(s) = \frac{s^2+1}{s^4} = \frac{1}{s^2} + \frac{1}{s^4}.$$
取逆变换得 $y(t) = t + \frac{t^3}{6}$。`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`周期函数变换、初值/终值定理与变系数方程（周期関数・最終値定理）`,
          summary: String.raw`- **周期函数**（周期 $T$）：$\mathcal{L}[f(t)] = \frac{1}{1-e^{-sT}}\int_0^T e^{-st}f(t)\,dt$。
- **初值与终值定理**：$\lim_{t\to 0^+}f(t)=\lim_{s\to\infty}sF(s)$；若 $sF(s)$ 全部极点在左半平面，则 $\lim_{t\to\infty}f(t)=\lim_{s\to 0}sF(s)$。
- **含 $t$ 变系数 ODE**：利用 $\mathcal{L}[t y^{(k)}] = -\frac{d}{ds}\mathcal{L}[y^{(k)}]$ 将关于 $t$ 的二阶变系数方程（如贝塞尔/拉盖尔型）化为关于 $s$ 的一阶线性方程！`,
          examTip: String.raw`终值定理极易设陷阱：使用前务必确认 $sF(s)$ 没有虚轴或右半平面极点（例如 $f(t)=\sin t$ 的极限不存在，不能硬套 $sF(s)\to 0$）！`,
          example: {
            q: String.raw`求全波整流正弦波 $f(t)=|\sin t|\;(t\ge 0)$ 的拉普拉斯变换。`,
            a: String.raw`$f(t)$ 以 $T=\pi$ 为周期，在 $[0,\pi]$ 上 $f(t)=\sin t$。
先算单周期积分（分部积分两次）：
$$\int_0^\pi e^{-st}\sin t\,dt = \left[\frac{e^{-st}(-s\sin t-\cos t)}{s^2+1}\right]_0^\pi = \frac{1+e^{-\pi s}}{s^2+1}.$$
由周期函数公式：
$$F(s) = \frac{1+e^{-\pi s}}{(s^2+1)(1-e^{-\pi s})} = \frac{1}{s^2+1}\coth\left(\frac{\pi s}{2}\right).$$`
          }
        }
      ]
    }
  },
  {
    id: 'ch4-2',
    book: '数学II',
    module: 'M4',
    chapterNum: '4編 第2章',
    title: String.raw`傅里叶解析（傅里叶级数、帕塞瓦尔等式、傅里叶变换与PDE应用）`,
    sections: '§1–§5',
    examBadge: '东大 ★★★（第5问常客）｜东北大 ★★★（数学B核心）',
    priority: 'core',
    linkedSubtopics: ['M4-2'],
    overview: String.raw`傅里叶级数展开与无穷级数求和、帕塞瓦尔恒等式、傅里叶变换的性质（微分/尺度/频移/卷积）以及用傅里叶变换求解无界区域热方程，是两校绝对重点。`,
    levels: {
      basic: [
        {
          title: String.raw`周期 $2L$ 傅里叶级数与奇偶延拓（フーリエ級数・正弦/余弦級数）`,
          summary: String.raw`周期 $2L$ 函数 $f(x)$ 的傅里叶级数：
$$f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty}\left(a_n\cos\frac{n\pi x}{L} + b_n\sin\frac{n\pi x}{L}\right),$$
$$a_n = \frac{1}{L}\int_{-L}^{L} f(x)\cos\frac{n\pi x}{L}\,dx,\qquad b_n = \frac{1}{L}\int_{-L}^{L} f(x)\sin\frac{n\pi x}{L}\,dx.$$
- **偶函数**：$b_n=0$（纯余弦级数）；**奇函数**：$a_n=0$（纯正弦级数）。
- **狄利克雷收敛定理**：在间断点 $x_0$ 处，级数收敛于左右极限均值 $\frac{f(x_0^+)+f(x_0^-)}{2}$。`,
          examTip: String.raw`算系数前务必先看奇偶性！一半的积分可以直接判零。另外记得在端点 $x=\pm L$ 处级数收敛于 $\frac{f(-L^+)+f(L^-)}{2}$。`,
          example: {
            q: String.raw`将 $f(x)=|x|\;(-\pi\le x\le\pi)$ 展开为傅里叶级数，并推算 $\sum_{k=0}^{\infty}\frac{1}{(2k+1)^2}$。`,
            a: String.raw`$f(x)=|x|$ 为偶函数，故 $b_n=0$。
$$a_0 = \frac{2}{\pi}\int_0^\pi x\,dx = \pi,\qquad a_n = \frac{2}{\pi}\int_0^\pi x\cos(nx)\,dx = \frac{2}{\pi}\frac{(-1)^n - 1}{n^2}.$$
于是 $|x| = \frac{\pi}{2} - \frac{4}{\pi}\sum_{k=0}^{\infty}\frac{\cos((2k+1)x)}{(2k+1)^2}$。
代入连续点 $x=0$ 得 $0 = \frac{\pi}{2} - \frac{4}{\pi}\sum_{k=0}^{\infty}\frac{1}{(2k+1)^2} \implies \sum_{k=0}^{\infty}\frac{1}{(2k+1)^2} = \frac{\pi^2}{8}$。`
          }
        },
        {
          title: String.raw`复数形式傅里叶级数与帕塞瓦尔等式（複素フーリエ級数・パーセバルの等式）`,
          summary: String.raw`- **复数形式**：$f(x) \sim \sum_{n=-\infty}^{\infty} c_n e^{in\pi x/L}$，其中 $c_n = \frac{1}{2L}\int_{-L}^{L} f(x)e^{-in\pi x/L}\,dx$。
- **帕塞瓦尔（Parseval）能量等式**：
$$\frac{1}{L}\int_{-L}^{L} |f(x)|^2\,dx = \frac{a_0^2}{2} + \sum_{n=1}^{\infty}(a_n^2 + b_n^2) = 2\sum_{n=-\infty}^{\infty} |c_n|^2.$$`,
          examTip: String.raw`考题问“求 $\sum\frac{1}{n^2}$ 或 $\sum\frac{1}{n^4}$ 的精确值”时：代入特殊点能得 $1/n^2$，套 Parseval 等式立得 $1/n^4$（幂次翻倍）！`,
          example: {
            q: String.raw`利用上题 $f(x)=|x|$ 的傅里叶级数及 Parseval 等式，求 $\displaystyle\sum_{k=0}^{\infty}\frac{1}{(2k+1)^4}$。`,
            a: String.raw`由 Parseval 等式（$L=\pi$）：
$$\frac{1}{\pi}\int_{-\pi}^{\pi} x^2\,dx = \frac{a_0^2}{2} + \sum_{k=0}^{\infty} a_{2k+1}^2.$$
左边 $= \frac{2\pi^2}{3}$；右边 $= \frac{\pi^2}{2} + \frac{16}{\pi^2}\sum_{k=0}^{\infty}\frac{1}{(2k+1)^4}$。
移项整理得 $\sum_{k=0}^{\infty}\frac{1}{(2k+1)^4} = \frac{\pi^2}{16}\left(\frac{2\pi^2}{3}-\frac{\pi^2}{2}\right) = \frac{\pi^4}{96}$。`
          }
        }
      ],
      standard: [
        {
          title: String.raw`傅里叶变换及其五大运算性质（フーリエ変換の諸性質）`,
          summary: String.raw`注意不同题目对归一化常数 $1/\sqrt{2\pi}$ 或 $1/(2\pi)$ 的约定！以工科最常见约定 $\hat{f}(\omega)=\int_{-\infty}^{\infty} f(x)e^{-i\omega x}\,dx$，$f(x)=\frac{1}{2\pi}\int_{-\infty}^{\infty}\hat{f}(\omega)e^{i\omega x}\,d\omega$ 为例：
1. **微分**：$\mathcal{F}[f^{(n)}(x)] = (i\omega)^n \hat{f}(\omega)$；
2. **乘 $x$**：$\mathcal{F}[x f(x)] = i\frac{d}{d\omega}\hat{f}(\omega)$；
3. **平移与频移**：$\mathcal{F}[f(x-a)]=e^{-ia\omega}\hat{f}(\omega)$，$\mathcal{F}[e^{i\omega_0 x}f(x)]=\hat{f}(\omega-\omega_0)$；
4. **尺度伸缩**：$\mathcal{F}[f(ax)]=\frac{1}{|a|}\hat{f}(\omega/a)$；
5. **卷积与普朗歇尔等式**：$\mathcal{F}[f*g]=\hat{f}\hat{g}$；$\int_{-\infty}^{\infty}|f(x)|^2dx = \frac{1}{2\pi}\int_{-\infty}^{\infty}|\hat{f}(\omega)|^2d\omega$。`,
          examTip: String.raw`动笔前第一时间看清题目给出的 $\mathcal{F}[f]$ 系数定义（$1$、$\frac{1}{\sqrt{2\pi}}$ 还是 $e^{-2\pi i\xi x}$）！高斯函数 $e^{-ax^2}$ 变换后仍为高斯函数 $\sqrt{\frac{\pi}{a}}e^{-\omega^2/(4a)}$，必须背熟！`,
          example: {
            q: String.raw`求衰减指数函数 $f(x)=e^{-a|x|}\;(a>0)$ 的傅里叶变换 $\hat{f}(\omega)=\int_{-\infty}^{\infty} e^{-a|x|-i\omega x}\,dx$，并用 Plancherel 定理计算 $\int_{-\infty}^{\infty}\frac{d\omega}{(a^2+\omega^2)^2}$。`,
            a: String.raw`拆分为正负半轴积分：
$$\hat{f}(\omega) = \int_0^\infty e^{-(a+i\omega)x}\,dx + \int_0^\infty e^{-(a-i\omega)x}\,dx = \frac{1}{a+i\omega}+\frac{1}{a-i\omega} = \frac{2a}{a^2+\omega^2}.$$
由 Plancherel 定理：
$$\frac{1}{2\pi}\int_{-\infty}^{\infty}\frac{4a^2}{(a^2+\omega^2)^2}\,d\omega = \int_{-\infty}^{\infty} e^{-2a|x|}\,dx = \frac{1}{a}.$$
整理即得 $\int_{-\infty}^{\infty}\frac{d\omega}{(a^2+\omega^2)^2} = \frac{\pi}{2a^3}$。`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`傅里叶变换求解无界区域热方程与热核（熱核・基本解）`,
          summary: String.raw`对无限长杆热传导问题 $u_t = \kappa u_{xx}\;(-\infty<x<\infty,\; t>0)$，$u(x,0)=f(x)$：
1. 关于空间变量 $x$ 作傅里叶变换，得关于 $t$ 的一阶 ODE：$\hat{u}_t(\omega,t) = -\kappa\omega^2 \hat{u}(\omega,t)$；
2. 解得 $\hat{u}(\omega,t) = \hat{f}(\omega)e^{-\kappa\omega^2 t}$；
3. 查高斯逆变换 $\mathcal{F}^{-1}[e^{-\kappa\omega^2 t}] = \frac{1}{\sqrt{4\pi\kappa t}}e^{-\frac{x^2}{4\kappa t}}$（热核 $G(x,t)$），由卷积定理得解：
$$u(x,t) = \frac{1}{\sqrt{4\pi\kappa t}}\int_{-\infty}^{\infty} f(\xi)e^{-\frac{(x-\xi)^2}{4\kappa t}}\,d\xi.$$`,
          examTip: String.raw`这是东大第5问与东北大数学B的顶级高频综合题模板！熟记高斯核逆变换，5分钟即可完整推导出热核卷积解！`,
          example: {
            q: String.raw`用傅里叶变换求解 $u_t = u_{xx}\;(-\infty<x<\infty,\; t>0)$，初值 $u(x,0)=e^{-x^2}$。`,
            a: String.raw`对 $x$ 作傅里叶变换：$\hat{u}(\omega,0)=\sqrt{\pi}e^{-\omega^2/4}$，且 $\hat{u}_t=-\omega^2\hat{u}$。
解得 $\hat{u}(\omega,t) = \sqrt{\pi}e^{-(t + \frac{1}{4})\omega^2}$。
利用 $\mathcal{F}[e^{-ax^2}] = \sqrt{\frac{\pi}{a}}e^{-\omega^2/(4a)}$，令 $\frac{1}{4a}=t+\frac{1}{4}\implies a=\frac{1}{4t+1}$，则
$$u(x,t) = \frac{1}{\sqrt{4t+1}}\exp\left(-\frac{x^2}{4t+1}\right).$$`
          }
        }
      ]
    }
  },
  {
    id: 'ch4-3',
    book: '数学II',
    module: 'M4',
    chapterNum: '4編 第3章',
    title: String.raw`特殊函数（伽马/贝塔函数必掌，勒让德/贝塞尔等正交函数概览）`,
    sections: '§1, §3–§6, §8（跳过 §2 超几何、§7 椭圆积分）',
    examBadge: '东大 ★★（Γ/B函数高频工具，其余★）｜东北大 ★★（Γ/B必掌）',
    priority: 'core',
    linkedSubtopics: ['M4-3'],
    overview: String.raw`根据考纲：§8 伽马函数与贝塔函数是高频必背的积分神器；勒让德、贝塞尔、埃尔米特、拉盖尔只需理解其微分方程来源与正交性概念，考场一般会给定义引导。`,
    levels: {
      basic: [
        {
          title: String.raw`伽马函数 $\Gamma(x)$ 核心性质（ガンマ関数）`,
          summary: String.raw`定义 $\Gamma(x) = \int_0^{\infty} t^{x-1}e^{-t}\,dt\;(x>0)$：
- **递推关系**：$\Gamma(x+1) = x\Gamma(x)$，对正整数 $\Gamma(n+1)=n!$；
- **半整数值**：$\Gamma\left(\frac{1}{2}\right)=\sqrt{\pi}$，$\Gamma\left(\frac{3}{2}\right)=\frac{\sqrt{\pi}}{2}$；
- **余元公式（欧拉反射公式）**：$\Gamma(p)\Gamma(1-p) = \frac{\pi}{\sin(\pi p)}\;(0<p<1)$。`,
          examTip: String.raw`见到 $\int_0^\infty x^\alpha e^{-\beta x^\gamma}\,dx$ 立刻换元 $t=\beta x^\gamma$，直接用 $\Gamma$ 函数一行算完！`,
          example: {
            q: String.raw`计算广义积分 $\displaystyle I = \int_0^{\infty} x^4 e^{-x^2}\,dx$。`,
            a: String.raw`令 $t=x^2$，则 $x=t^{1/2},\; dx=\frac{1}{2}t^{-1/2}dt$：
$$I = \frac{1}{2}\int_0^{\infty} t^{3/2}e^{-t}\,dt = \frac{1}{2}\Gamma\left(\frac{5}{2}\right) = \frac{1}{2}\cdot\frac{3}{2}\cdot\frac{1}{2}\Gamma\left(\frac{1}{2}\right) = \frac{3\sqrt{\pi}}{8}.$$`
          }
        }
      ],
      standard: [
        {
          title: String.raw`贝塔函数 $B(p,q)$ 与三大等价形式（ベータ関数）`,
          summary: String.raw`对 $p,q>0$，牢记三种等价积分形式及与 $\Gamma$ 函数的关系：
$$B(p,q) = \int_0^1 t^{p-1}(1-t)^{q-1}\,dt = 2\int_0^{\pi/2}\sin^{2p-1}\theta\cos^{2q-1}\theta\,d\theta = \int_0^{\infty}\frac{u^{p-1}}{(1+u)^{p+q}}\,du = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}.$$`,
          examTip: String.raw`第三种形式 $\int_0^\infty\frac{u^{p-1}}{(1+u)^{p+q}}du$ 结合余元公式，可以不用留数定理直接秒杀 $\int_0^\infty\frac{x^{p-1}}{1+x}dx = \frac{\pi}{\sin(\pi p)}$！`,
          example: {
            q: String.raw`计算 $\displaystyle I = \int_0^{\pi/2}\sin^4\theta\cos^2\theta\,d\theta$。`,
            a: String.raw`对照三角形式 $2p-1=4 \implies p=\frac{5}{2}$，$2q-1=2 \implies q=\frac{3}{2}$：
$$I = \frac{1}{2}B\left(\frac{5}{2},\frac{3}{2}\right) = \frac{\Gamma(5/2)\Gamma(3/2)}{2\Gamma(4)} = \frac{\frac{3\sqrt{\pi}}{4}\cdot\frac{\sqrt{\pi}}{2}}{2\cdot 6} = \frac{\pi}{32}.$$`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`勒让德多项式与贝塞尔函数概念（ルジャンドル多項式・ベッセル関数）`,
          summary: String.raw`- **勒让德（Legendre）多项式** $P_n(x)$：满足 $(1-x^2)y''-2xy'+n(n+1)y=0$，Rodrigues 公式 $P_n(x)=\frac{1}{2^n n!}\frac{d^n}{dx^n}(x^2-1)^n$，在 $[-1,1]$ 上正交：$\int_{-1}^{1} P_m(x)P_n(x)\,dx = \frac{2}{2n+1}\delta_{mn}$。
- **贝塞尔（Bessel）函数** $J_\nu(x)$：满足 $x^2 y'' + xy' + (x^2-\nu^2)y = 0$（柱坐标分离变量必然出现！），递推关系 $[x^\nu J_\nu(x)]'=x^\nu J_{\nu-1}(x)$。`,
          examTip: String.raw`不需死记冗长公式，只需记住 Rodrigues 公式求 $P_0,P_1,P_2,P_3$ 及利用分部积分证明正交性的套路！`,
          example: {
            q: String.raw`由 Rodrigues 公式写出 $P_0(x), P_1(x), P_2(x)$ 并验证 $\int_{-1}^{1} P_1(x)P_2(x)\,dx=0$。`,
            a: String.raw`- $P_0(x) = 1$；
- $P_1(x) = \frac{1}{2}\frac{d}{dx}(x^2-1) = x$；
- $P_2(x) = \frac{1}{8}\frac{d^2}{dx^2}(x^4-2x^2+1) = \frac{1}{2}(3x^2-1)$。
因 $P_1(x)$ 为奇函数、$P_2(x)$ 为偶函数，乘积为奇函数，在对称区间 $[-1,1]$ 上积分为 $0$。`
          }
        }
      ]
    }
  },
  {
    id: 'ch4-4',
    book: '数学II',
    module: 'M4',
    chapterNum: '4編 第4章',
    title: String.raw`变分法（欧拉-拉格朗日方程与泛函极值）`,
    sections: '§1–§2（考纲标注：战略跳过，仅了解核心公式）',
    examBadge: '东大 ☆（极罕见，物理分析力学共用）｜东北大 ☆（不考）',
    priority: 'skip',
    linkedSubtopics: ['M4-4'],
    overview: String.raw`数学笔试战略跳过模块；但因为东大精密工学需同时考**物理学**（分析力学拉格朗日方程），顺手掌握欧拉-拉格朗日方程一举两得！`,
    levels: {
      basic: [
        {
          title: String.raw`泛函极值与欧拉-拉格朗日方程（オイラー・ラグランジュ方程式）`,
          summary: String.raw`使泛函 $J[y] = \int_a^b F(x, y, y')\,dx$（端点固定）取驻值的必要条件是 **Euler–Lagrange 方程**：
$$\frac{\partial F}{\partial y} - \frac{d}{dx}\left(\frac{\partial F}{\partial y'}\right) = 0.$$`,
          examTip: String.raw`物理学中把 $F$ 换成拉格朗日量 $L=T-V$、$x$ 换成时间 $t$，就是分析力学拉格朗日方程！`,
          example: {
            q: String.raw`用变分法证明平面上两点间最短曲线为直线，即求 $J[y]=\int_a^b \sqrt{1+(y')^2}\,dx$ 的极值曲线。`,
            a: String.raw`$F(x,y,y')=\sqrt{1+(y')^2}$ 不显含 $y$，故 $\frac{\partial F}{\partial y}=0$。
由 Euler–Lagrange 方程得 $\frac{d}{dx}\left(\frac{y'}{\sqrt{1+(y')^2}}\right)=0 \implies \frac{y'}{\sqrt{1+(y')^2}}=C$。
解得 $y'=k$（常数），即 $y=kx+b$（直线）。`
          }
        }
      ],
      standard: [
        {
          title: String.raw`Beltrami 首次积分（当 $F$ 不显含自变量 $x$）`,
          summary: String.raw`若 $F=F(y,y')$ 不显含 $x$，则 Euler–Lagrange 方程自动存在首次积分（能量守恒对应物）：
$$F - y'\frac{\partial F}{\partial y'} = C.$$`,
          examTip: String.raw`最速降线（摆线）与极小旋转曲面（悬链面）都靠这一行首次积分秒解。`,
          example: {
            q: String.raw`求使旋转表面积泛函 $J[y]=\int_a^b y\sqrt{1+(y')^2}\,dx$ 取驻值的曲线方程。`,
            a: String.raw`$F=y\sqrt{1+(y')^2}$ 不显含 $x$，套 Beltrami 恒等式：
$$y\sqrt{1+(y')^2} - \frac{y(y')^2}{\sqrt{1+(y')^2}} = \frac{y}{\sqrt{1+(y')^2}} = C_1.$$
整理得 $y' = \sqrt{\frac{y^2}{C_1^2}-1}$，积分即得悬链线 $y = C_1\cosh\left(\frac{x-C_2}{C_1}\right)$。`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`带积分约束的等周变分问题（等周問題）`,
          summary: String.raw`在等周约束 $\int_a^b G(x,y,y')\,dx = L$ 下求 $\int_a^b F(x,y,y')\,dx$ 极值，引入拉格朗日乘子 $\lambda$，对 $H = F + \lambda G$ 写 Euler–Lagrange 方程即可。`,
          examTip: String.raw`了解思路即可，无需在数学复习中投入过多刷题时间。`,
          example: {
            q: String.raw`写出固定弧长 $\int_0^1 \sqrt{1+(y')^2}\,dx=L$ 且 $y(0)=y(1)=0$ 下使面积 $\int_0^1 y\,dx$ 最大的变分方程。`,
            a: String.raw`构造 $H = y + \lambda\sqrt{1+(y')^2}$，写 Euler–Lagrange 方程：
$$1 - \lambda\frac{d}{dx}\left(\frac{y'}{\sqrt{1+(y')^2}}\right) = 0 \implies \frac{y''}{(1+(y')^2)^{3/2}} = \frac{1}{\lambda},$$
表明曲线曲率恒为常数 $1/\lambda$，即极值曲线为圆弧。`
          }
        }
      ]
    }
  }
];
