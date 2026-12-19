window.MATH_KNOWLEDGE = window.MATH_KNOWLEDGE || {};
window.MATH_KNOWLEDGE['M5'] = [
  {
    id: 'ch5-1',
    book: '数学II',
    module: 'M5',
    chapterNum: '5編 第1–2章',
    title: String.raw`复数与正则函数（欧拉公式、多值函数、柯西-黎曼方程与调和函数）`,
    sections: '1. 複素数 & 2. 正則関数',
    examBadge: '东大 ★★★（固定第3问保底项）｜东北大 ☆（不考）',
    priority: 'optional',
    linkedSubtopics: ['M5-1'],
    overview: String.raw`复变函数是东大工学系第3问的固定板块，套路极稳、得分率极高。本章建立复可微（解析/正则）与柯西-黎曼方程的核心联系。`,
    levels: {
      basic: [
        {
          title: String.raw`复数极形式、欧拉公式与复对数多值性（極形式・複素対数）`,
          summary: String.raw`- 极形式 $z = r e^{i\theta} = r(\cos\theta + i\sin\theta)$；棣莫弗公式 $z^n = r^n e^{in\theta}$。
- **复对数（多值）**：$\operatorname{Log} z = \ln|z| + i(\arg z + 2k\pi)\;(k\in\mathbb{Z})$，主值取 $-\pi < \operatorname{Arg} z \le \pi$。
- **一般复幂**：$z^\alpha = e^{\alpha\operatorname{Log} z}$。`,
          examTip: String.raw`计算 $i^i$ 或 $(-1)^{\sqrt{2}}$ 时，务必先化为 $e^{\alpha\operatorname{Log} z}$ 并注明主值与全部多值分支！`,
          example: {
            q: String.raw`求 $i^i$ 的全部值及其主值。`,
            a: String.raw`因 $i = e^{i(\frac{\pi}{2}+2k\pi)}$，故 $\operatorname{Log} i = i\left(\frac{\pi}{2}+2k\pi\right)\;(k\in\mathbb{Z})$。
于是 $i^i = \exp\bigl(i\operatorname{Log} i\bigr) = e^{-\frac{\pi}{2}-2k\pi}\;(k\in\mathbb{Z})$（全是正实数！）。主值（$k=0$）为 $e^{-\pi/2}$。`
          }
        }
      ],
      standard: [
        {
          title: String.raw`柯西-黎曼方程与正则性判别（コーシー・リーマンの方程式）`,
          summary: String.raw`设 $f(z) = u(x,y) + i v(x,y)$，在区域内全纯（正则）的充要条件（$u,v\in C^1$）是满足 **Cauchy–Riemann 方程**：
$$\frac{\partial u}{\partial x} = \frac{\partial v}{\partial y},\qquad \frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x}.$$
此时导数 $f'(z) = u_x + iv_x = v_y - iu_y$。极坐标形式：$u_r = \frac{1}{r}v_\theta,\; v_r = -\frac{1}{r}u_\theta$。`,
          examTip: String.raw`若 $f(z)$ 仅含 $\bar{z}$（如 $|z|^2=z\bar{z}$），用 Wirtinger 导数判据 $\frac{\partial f}{\partial\bar{z}} = 0$ 一秒判别正则性！`,
          example: {
            q: String.raw`已知实部 $u(x,y)=x^3 - 3xy^2$，验证 $u$ 为调和函数并求共轭调和函数 $v(x,y)$ 使 $f(z)=u+iv$ 为正则函数且 $f(0)=0$。`,
            a: String.raw`验证调和：$u_{xx}+u_{yy} = 6x + (-6x) = 0$。
由 C–R 方程：$v_y = u_x = 3x^2 - 3y^2 \implies v(x,y) = 3x^2 y - y^3 + \varphi(x)$。
再由 $v_x = -u_y$ 得 $6xy + \varphi'(x) = 6xy \implies \varphi'(x)=0 \implies \varphi(x)=C$。
由 $f(0)=0$ 得 $C=0$，故 $v = 3x^2 y - y^3$，此时 $f(z) = (x+iy)^3 = z^3$。`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`正则函数的刚性与恒等定理（一致の定理・正則関数の性質）`,
          summary: String.raw`- 若 $f(z)$ 在连通区域内正则，且满足以下任一条件，则 $f(z)$ 必为**常数**：
  1. $|f(z)|$ 为常数；2. $\operatorname{Re} f$ 或 $\operatorname{Im} f$ 为常数；3. $\overline{f(z)}$ 也正则。
- **恒等定理（解析延拓唯一性）**：若两正则函数在含聚点的点集上相等，则在全连通区域内恒等。`,
          examTip: String.raw`证明“$|f(z)|=\text{const} \implies f=\text{const}$”是复变函数最经典证明小题，直接对 $u^2+v^2=c^2$ 求偏导联立 C–R 方程即可！`,
          example: {
            q: String.raw`证明：若 $f(z)=u+iv$ 在区域 $D$ 内正则且 $|f(z)|$ 为常数 $c$，则 $f(z)$ 在 $D$ 内恒为常数。`,
            a: String.raw`若 $c=0$ 显然 $f\equiv 0$。若 $c>0$，对 $u^2+v^2=c^2$ 关于 $x,y$ 求偏导并代入 C–R 方程 $v_x=-u_y,\; v_y=u_x$：
$$\begin{cases} u u_x - v u_y = 0,\\ v u_x + u u_y = 0. \end{cases}$$
系数行列式为 $u^2+v^2=c^2>0$，故唯一解为 $u_x=u_y=0$，同理 $v_x=v_y=0$，因此 $f'(z)\equiv 0$，$f(z)$ 为常数。`
          }
        }
      ]
    }
  },
  {
    id: 'ch5-2',
    book: '数学II',
    module: 'M5',
    chapterNum: '5編 第3章',
    title: String.raw`复积分（ML不等式、柯西积分定理、柯西积分公式与刘维尔定理）`,
    sections: '3. 複素積分 §1–§5',
    examBadge: '东大 ★★★（第3问核心理论）｜东北大 ☆',
    priority: 'optional',
    linkedSubtopics: ['M5-2'],
    overview: String.raw`柯西积分定理与高阶导数积分公式是整个复变函数论的心脏，也是后续留数定理与实定积分弧段估计（ML 不等式）的基石。`,
    levels: {
      basic: [
        {
          title: String.raw`复曲线积分与 ML 不等式估计（複素積分・ML不等式）`,
          summary: String.raw`沿光滑曲线 $C: z=z(t)\;(a\le t\le b)$：$\int_C f(z)\,dz = \int_a^b f(z(t))z'(t)\,dt$。
- **ML 不等式**：若在曲线 $C$ 上 $|f(z)|\le M$ 且曲线长度为 $L$，则
$$\left|\int_C f(z)\,dz\right| \le M \cdot L.$$`,
          examTip: String.raw`证明大圆弧 $C_R$ 上积分随 $R\to\infty$ 趋于 $0$ 时，只需证 $|f(z)|=O(R^{-p})\;(p>1)$，则 $M\cdot L = O(R^{1-p})\to 0$！`,
          example: {
            q: String.raw`估计沿上半圆弧 $C_R: z=Re^{i\theta}\;(0\le\theta\le\pi,\; R>2)$ 的积分 $\left|\int_{C_R}\frac{dz}{z^2+1}\right|$ 并求 $R\to\infty$ 的极限。`,
            a: String.raw`在 $C_R$ 上，由反三角不等式 $|z^2+1|\ge R^2-1$，故 $M = \frac{1}{R^2-1}$，弧长 $L=\pi R$。
由 ML 不等式：$\left|\int_{C_R}\frac{dz}{z^2+1}\right| \le \frac{\pi R}{R^2-1} \xrightarrow{R\to\infty} 0$。`
          }
        }
      ],
      standard: [
        {
          title: String.raw`柯西积分定理与高阶导数公式（コーシーの積分定理・積分公式）`,
          summary: String.raw`设 $f(z)$ 在单连通域 $D$ 内正则，$C$ 为 $D$ 内逆时针简单闭曲线：
- **柯西积分定理**：$\displaystyle\oint_C f(z)\,dz = 0$。
- **柯西积分公式及高阶导数公式**（$a$ 在 $C$ 内部）：
$$f(a) = \frac{1}{2\pi i}\oint_C \frac{f(z)}{z-a}\,dz,\qquad f^{(n)}(a) = \frac{n!}{2\pi i}\oint_C \frac{f(z)}{(z-a)^{n+1}}\,dz.$$`,
          examTip: String.raw`遇到被积函数分母形如 $(z-a)^m$ 且分子在 $C$ 内正则时，直接套高阶导数公式比展开洛朗级数更快！`,
          example: {
            q: String.raw`计算闭曲线积分 $\displaystyle\oint_{|z|=2}\frac{e^{2z}}{(z-1)^3}\,dz$（逆时针）。`,
            a: String.raw`分子 $f(z)=e^{2z}$ 全平面正则，点 $a=1$ 在圆 $|z|=2$ 内部。套 $n=2$ 的柯西高阶导数公式：
$$\oint_{|z|=2}\frac{e^{2z}}{(z-1)^3}\,dz = \frac{2\pi i}{2!}f''(1) = \pi i \cdot (4e^{2\cdot 1}) = 4\pi i e^2.$$`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`柯西不等式、刘维尔定理与最大模原理（リウヴィルの定理・最大値原理）`,
          summary: String.raw`- **柯西估计**：若 $|f(z)|\le M$ 在 $|z-a|=R$ 上成立，则 $|f^{(n)}(a)|\le \frac{n!M}{R^n}$。
- **刘维尔（Liouville）定理**：全平面正则（整函数）且有界 $\implies f(z)$ 必为常数。
- **最大模原理**：非常数正则函数的模 $|f(z)|$ 不可能在区域内部取得局部最大值（最大值必在边界取到）。`,
          examTip: String.raw`东大复变证明小题常考刘维尔定理的变形：如证明满足 $|f(z)|\le C(1+|z|^k)$ 的整函数必为次数 $\le k$ 的多项式！`,
          example: {
            q: String.raw`证明：若整函数 $f(z)$ 满足 $|f(z)|\le A|z| + B$（对所有 $z\in\mathbb{C}$），则 $f(z)$ 至多是一次多项式。`,
            a: String.raw`对任意 $a\in\mathbb{C}$ 和任意大半径 $R>0$，在圆 $|z-a|=R$ 上有 $|f(z)|\le A(|a|+R)+B$。
对 $n=2$ 应用柯西估计：
$$|f''(a)| \le \frac{2!\bigl(A(|a|+R)+B\bigr)}{R^2} \xrightarrow{R\to\infty} 0.$$
故 $f''(a)\equiv 0$，即 $f(z)=c_1 z + c_0$ 至多为一次多项式。`
          }
        }
      ]
    }
  },
  {
    id: 'ch5-3',
    book: '数学II',
    module: 'M5',
    chapterNum: '5編 第4章',
    title: String.raw`函数的级数展开与孤立奇点（泰勒展开、洛朗展开与奇点分类）`,
    sections: '4. 関数の級数展開 §1–§4',
    examBadge: '东大 ★★★（第3问必考技能）｜东北大 ☆',
    priority: 'optional',
    linkedSubtopics: ['M5-3'],
    overview: String.raw`圆环域上的洛朗展开与孤立奇点分类（可去奇点、$m$ 阶极点、本性奇点）是计算留数的直接桥梁。`,
    levels: {
      basic: [
        {
          title: String.raw`有理函数的圆环域洛朗展开（ローラン展開）`,
          summary: String.raw`在圆环 $r<|z-a|<R$ 内，$f(z) = \sum_{n=-\infty}^{\infty} c_n (z-a)^n$。
核心展开法则——利用几何级数 $\frac{1}{1-w}=\sum_{n=0}^{\infty} w^n\;(|w|<1)$：
- 若 $|z|<|b|$，提分母 $b$：$\frac{1}{z-b} = -\frac{1}{b}\frac{1}{1-z/b}$；
- 若 $|z|>|b|$，提分母 $z$：$\frac{1}{z-b} = \frac{1}{z}\frac{1}{1-b/z}$。`,
          examTip: String.raw`千万看清题目指定的圆环区域！同一个函数在 $|z|<1$、$1<|z|<2$、$|z|>2$ 三个区域的洛朗展开完全不同！`,
          example: {
            q: String.raw`求 $f(z)=\frac{1}{(z-1)(z-2)}$ 在圆环 $1<|z|<2$ 内的洛朗展开。`,
            a: String.raw`先部分分式分解：$f(z) = \frac{1}{z-2} - \frac{1}{z-1}$。
在 $1<|z|<2$ 内，有 $|z/2|<1$ 且 $|1/z|<1$：
- $\frac{1}{z-2} = -\frac{1}{2}\frac{1}{1-z/2} = -\sum_{n=0}^{\infty}\frac{z^n}{2^{n+1}}$；
- $-\frac{1}{z-1} = -\frac{1}{z}\frac{1}{1-1/z} = -\sum_{n=0}^{\infty}\frac{1}{z^{n+1}}$。
合并即得 $f(z) = -\sum_{n=1}^{\infty} z^{-n} - \sum_{n=0}^{\infty}\frac{z^n}{2^{n+1}}$。`
          }
        }
      ],
      standard: [
        {
          title: String.raw`孤立奇点三大分类与判别（孤立特異点：除去可能・極・真性特異点）`,
          summary: String.raw`按 $z=a$ 处洛朗展开的主要部分（负幂项）个数分类：
1. **可去奇点**：无负幂项 $\iff \lim_{z\to a} f(z)$ 存在有限（如 $\frac{\sin z}{z}$ 在 $z=0$）；
2. **$m$ 阶极点**：负幂最低到 $(z-a)^{-m} \iff \lim_{z\to a}(z-a)^m f(z) = c\neq 0,\infty$；
3. **本性奇点**：有无穷多负幂项（如 $e^{1/z}$ 在 $z=0$），极限不存在（Casorati–Weierstrass 定理）。`,
          examTip: String.raw`零点与极点互为倒数：若 $g(z)$ 在 $a$ 处有 $m$ 阶零点，则 $1/g(z)$ 在 $a$ 处有 $m$ 阶极点！`,
          example: {
            q: String.raw`判定 $f(z)=\frac{e^z - 1 - z}{z^4}$ 在 $z=0$ 处的奇点类型及阶数，并求留数。`,
            a: String.raw`将分子泰勒展开：$e^z - 1 - z = \frac{z^2}{2!} + \frac{z^3}{3!} + \frac{z^4}{4!} + \dots$。
除以 $z^4$ 得洛朗展开：
$$f(z) = \frac{1}{2z^2} + \frac{1}{6z} + \frac{1}{24} + \dots$$
最低负幂为 $z^{-2}$，故 $z=0$ 为 **2 阶极点**，且 $z^{-1}$ 项系数（留数）为 $\operatorname{Res}(f,0) = \frac{1}{6}$。`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`辐角原理与儒歇定理求零点个数（偏角の原理・ルーシェの定理）`,
          summary: String.raw`- **辐角原理**：若 $f$ 在 $C$ 内亚纯且在 $C$ 上无零点极点，则 $\frac{1}{2\pi i}\oint_C\frac{f'(z)}{f(z)}dz = N - P$（零点数减极点数，计重数）。
- **儒歇（Rouché）定理**：若在简单闭曲线 $C$ 上恒有 $|g(z)| < |f(z)|$，则 $f(z)+g(z)$ 与 $f(z)$ 在 $C$ 内部有**相同个数的零点**。`,
          examTip: String.raw`题目问“方程 $z^5 + 4z^2 + 1 = 0$ 在单位圆盘内有几个根”时，直接祭出 Rouché 定理挑出绝对值最大那一项作 $f(z)$，30 秒搞定！`,
          example: {
            q: String.raw`确定方程 $z^4 - 5z + 1 = 0$ 在单位圆 $|z|<1$ 内的根的个数。`,
            a: String.raw`令 $f(z)=-5z$，$g(z)=z^4+1$。在单位圆周 $|z|=1$ 上：
$$|g(z)| = |z^4+1| \le 1+1 = 2 < 5 = |f(z)|.$$
由 Rouché 定理，$f+g$ 与 $f(z)=-5z$ 在 $|z|<1$ 内有相同个数的零点，即恰有 **$1$ 个根**。`
          }
        }
      ]
    }
  },
  {
    id: 'ch5-4',
    book: '数学II',
    module: 'M5',
    chapterNum: '5編 第5–6章',
    title: String.raw`留数与实定积分应用（留数定理、约旦引理、凹口与支割线围道）`,
    sections: '5. 留数 & 6. 定積分への応用',
    examBadge: '东大 ★★★（第3问压轴必考！）｜东北大 ☆',
    priority: 'optional',
    linkedSubtopics: ['M5-4'],
    overview: String.raw`留数定理计算实定积分是东大第3问的绝对核心得分大题！必须熟练掌握四类标准围道：单位圆型、上半平面大圆弧型、约旦引理含 $e^{iax}$ 型、实轴挖小半圆凹口与支割线匙孔围道。`,
    levels: {
      basic: [
        {
          title: String.raw`留数计算三大快捷公式与留数定理（留数計算・留数定理）`,
          summary: String.raw`- **留数定理**：$\displaystyle\oint_C f(z)\,dz = 2\pi i \sum_{k} \operatorname{Res}(f, a_k)$（仅计 $C$ 内部奇点！）。
- **单极点**：$\operatorname{Res}(f,a)=\lim_{z\to a}(z-a)f(z)$；若 $f=P/Q$ 且 $Q(a)=0, Q'(a)\neq 0$，则 $\operatorname{Res}(f,a) = \frac{P(a)}{Q'(a)}$。
- **$m$ 阶极点**：$\operatorname{Res}(f,a) = \frac{1}{(m-1)!}\lim_{z\to a}\frac{d^{m-1}}{dz^{m-1}}\bigl[(z-a)^m f(z)\bigr]$。
- **本性奇点 / 复杂高阶极点**：直接做洛朗展开读 $c_{-1}$ 往往更快！`,
          examTip: String.raw`千万先判断奇点是否在积分围道 $C$ 内部（例如上半平面只算 $\operatorname{Im} a_k > 0$ 的极点！）。`,
          example: {
            q: String.raw`求 $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{(x^2+1)^2}$。`,
            a: String.raw`考虑 $f(z)=\frac{1}{(z^2+1)^2}=\frac{1}{(z-i)^2(z+i)^2}$ 在上半平面封闭半圆围道，大圆弧积分随 $R\to\infty$ 趋于 $0$。
上半平面仅有 $2$ 阶极点 $z=i$：
$$\operatorname{Res}(f,i) = \lim_{z\to i}\frac{d}{dz}\left(\frac{1}{(z+i)^2}\right) = \left.\frac{-2}{(z+i)^3}\right|_{z=i} = \frac{-2}{-8i} = \frac{1}{4i}.$$
故原积分 $= 2\pi i \cdot \frac{1}{4i} = \frac{\pi}{2}$。`
          }
        }
      ],
      standard: [
        {
          title: String.raw`单位圆三角积分与约旦引理（三角関数積分・ジョルダンの補題）`,
          summary: String.raw`1. **三角有理积分** $\int_0^{2\pi} R(\cos\theta,\sin\theta)\,d\theta$：令 $z=e^{i\theta}$，则 $\cos\theta=\frac{z+z^{-1}}{2},\; \sin\theta=\frac{z-z^{-1}}{2i},\; d\theta=\frac{dz}{iz}$，化为沿单位圆 $|z|=1$ 的留数积分！
2. **傅里叶型实积分（Jordan 引理）** $\int_{-\infty}^{\infty} R(x)\cos(ax)\,dx$（$a>0$）：
   转化为 $\operatorname{Re}\int_{-\infty}^{\infty} R(x)e^{iax}\,dx$，因 $a>0$ 时 $|e^{iaz}|=e^{-ay}$ 在上半平面指数衰减，只需 $|R(z)|\to 0\;(R\to\infty)$ 即可保证上半圆弧积分为 $0$！`,
          examTip: String.raw`绝对不要直接把 $\cos(az)$ 放进围道积分（因为 $\cos(az)$ 在上半和下半平面都会指数爆炸！），必须换成 $e^{iaz}$ 最后再取实部！`,
          example: {
            q: String.raw`用留数定理计算 $\displaystyle\int_{-\infty}^{\infty}\frac{\cos(ax)}{x^2+b^2}\,dx\;(a>0,\; b>0)$。`,
            a: String.raw`考虑 $f(z)=\frac{e^{iaz}}{z^2+b^2}$ 在上半平面半圆围道。由 Jordan 引理，上半圆弧积分 $\to 0$。
上半平面仅有单极点 $z=ib$：
$$\operatorname{Res}(f,ib) = \frac{e^{ia(ib)}}{2ib} = \frac{e^{-ab}}{2ib}.$$
故 $\int_{-\infty}^{\infty}\frac{e^{iax}}{x^2+b^2}\,dx = 2\pi i\cdot\frac{e^{-ab}}{2ib} = \frac{\pi}{b}e^{-ab}$，取实部即得答案 $\frac{\pi}{b}e^{-ab}$。`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`实轴单极点凹口引理与多值支割线围道（くぼみ積分・分岐切断）`,
          summary: String.raw`- **小圆弧引理（实轴单极点凹口）**：若 $f(z)$ 在实轴点 $x_0$ 有**简单极点**，逆时针绕过角度为 $\alpha$ 的小圆弧 $C_\varepsilon$ 时，
$$\lim_{\varepsilon\to 0}\int_{C_\varepsilon} f(z)\,dz = i\alpha \operatorname{Res}(f, x_0)$$
（顺时针从上方绕过 $x_0$ 时 $\alpha=-\pi$，贡献 $-\pi i\operatorname{Res}(f,x_0)$！）。
- **多值支割线积分**（如 $\int_0^\infty\frac{x^{\alpha-1}}{1+x}\,dx$ 或含 $\ln x$）：沿正实轴作支割线取“匙孔围道”（Keyhole contour），上岸 $z=x e^{i0}$，下岸 $z=x e^{i2\pi}$，两段实轴积分合并后与围道内留数相等！`,
          examTip: String.raw`东大第3问高分分水岭就是“含 $\ln x$ / $x^\alpha$ 的支割线积分”和“绕过实轴极点 $\frac{\sin x}{x}$ 的凹口积分”，务必亲手推导 3 道真题！`,
          example: {
            q: String.raw`利用凹口围道计算狄利克雷积分 $\displaystyle\int_0^{\infty}\frac{\sin x}{x}\,dx$。`,
            a: String.raw`考虑 $f(z)=\frac{e^{iz}}{z}$ 在上半平面挖去原点小半圆 $C_\varepsilon$（顺时针从 $-\varepsilon$ 到 $+\varepsilon$）的封闭围道。
围道内部无奇点，故总积分为 $0$；大圆弧由 Jordan 引理 $\to 0$；小半圆 $C_\varepsilon$ 顺时针绕原点：
$$\lim_{\varepsilon\to 0}\int_{C_\varepsilon}\frac{e^{iz}}{z}\,dz = -\pi i\operatorname{Res}(f,0) = -\pi i.$$
于是 $\operatorname{P.V.}\int_{-\infty}^{\infty}\frac{e^{ix}}{x}\,dx - \pi i = 0$。取虚部得 $\int_{-\infty}^{\infty}\frac{\sin x}{x}\,dx = \pi$，由偶性得 $\int_0^\infty\frac{\sin x}{x}\,dx = \frac{\pi}{2}$。`
          }
        }
      ]
    }
  },
  {
    id: 'ch5-5',
    book: '数学II',
    module: 'M5',
    chapterNum: '5編 第7章',
    title: String.raw`等角写像（保角映射、莫比乌斯变换与茹科夫斯基变换）`,
    sections: '7. 等角写像 §1',
    examBadge: '东大 ★（有余力选看）｜东北大 ☆',
    priority: 'optional',
    linkedSubtopics: ['M5-5'],
    overview: String.raw`了解保角映射条件（$f'(z)\neq 0$）、一次分式变换（莫比乌斯变换）的圆周保持与对称点性质，以及经典区域映射（上半平面↔单位圆盘）。`,
    levels: {
      basic: [
        {
          title: String.raw`保角映射条件与莫比乌斯变换（等角写像・メビウス変換）`,
          summary: String.raw`- 正则函数 $w=f(z)$ 在 $f'(z_0)\neq 0$ 处保持曲线交角大小与方向不变（保角）。
- **莫比乌斯（一次分式）变换**：$w = \frac{az+b}{cz+d}\;(ad-bc\neq 0)$，将广义圆（圆或直线）映为广义圆，且由任意三组对应点唯一确定（交比不变性）。`,
          examTip: String.raw`最常用的莫比乌斯映射：将上半平面 $\operatorname{Im} z > 0$ 映为单位圆盘 $|w|<1$ 的公式为 $w = e^{i\theta}\frac{z-z_0}{z-\bar{z}_0}\;(\operatorname{Im}z_0>0)$（记忆法：分子在 $z_0$ 处为 $0$，分母在对称点 $\bar{z}_0$ 处为 $\infty$，实轴上 $|z-z_0|=|z-\bar{z}_0|\implies|w|=1$）！`,
          example: {
            q: String.raw`求将上半平面 $\operatorname{Im} z > 0$ 映为单位圆盘 $|w|<1$ 且把 $z=i$ 映为 $w=0$ 的莫比乌斯变换，并求实轴 $x=0,1$ 的像。`,
            a: String.raw`取 $z_0=i,\; \bar{z}_0=-i$，得 $w = \frac{z-i}{z+i}$（可乘任意相位 $e^{i\theta}$）。
检验：对任意实数 $x$，$|x-i|=|x+i|=\sqrt{x^2+1}\implies |w|=1$；$z=i\mapsto 0$；$z=0\mapsto -1$；$z=1\mapsto \frac{1-i}{1+i}=-i$。`
          }
        }
      ],
      standard: [
        {
          title: String.raw`交比不变性与三点定变换（複比の不変性）`,
          summary: String.raw`莫比乌斯变换保持四点交比不变：将 $z_1,z_2,z_3$ 分别映为 $w_1,w_2,w_3$ 的变换由下式直接解出：
$$\frac{(w-w_1)(w_2-w_3)}{(w-w_3)(w_2-w_1)} = \frac{(z-z_1)(z_2-z_3)}{(z-z_3)(z_2-z_1)}.$$`,
          examTip: String.raw`如果某一点是 $\infty$，把含该点的两个括号直接约去换成 $1$ 即可！`,
          example: {
            q: String.raw`求将 $(z_1,z_2,z_3)=(0, 1, \infty)$ 映为 $(w_1,w_2,w_3)=(i, 1, -i)$ 的莫比乌斯变换。`,
            a: String.raw`由交比不变性（$z_3=\infty$ 对应因子约去）：
$$\frac{(w-i)(1+i)}{(w+i)(1-i)} = \frac{z-0}{1-0} = z.$$
因 $\frac{1+i}{1-i}=i$，得 $i\frac{w-i}{w+i}=z \implies iw+1 = zw+iz \implies w = \frac{iz-1}{i-z}$。`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`茹科夫斯基变换与二维调和边值问题（ジューコフスキー変換）`,
          summary: String.raw`茹科夫斯基变换 $w = \frac{1}{2}\left(z + \frac{1}{z}\right)$：
- 将同心圆 $|z|=r\;(r>1)$ 映为焦点在 $\pm 1$ 的椭圆；
- 将单位圆周 $|z|=1$ 映为实轴线段 $[-1,1]$（双面），并将单位圆外部 $|z|>1$ 单叶映为割去线段 $[-1,1]$ 的全复平面。
结合保角变换保持调和性，可把复杂区域的拉普拉斯边值问题转化为半平面或圆盘求解。`,
          examTip: String.raw`只需记住 $z=re^{i\theta}$ 代入后实部 $\frac{1}{2}(r+r^{-1})\cos\theta$、虚部 $\frac{1}{2}(r-r^{-1})\sin\theta$ 即为椭圆参数方程！`,
          example: {
            q: String.raw`求单位圆 $|z|=2$ 在茹科夫斯基变换 $w=\frac{1}{2}(z+z^{-1})$ 下的像曲线方程。`,
            a: String.raw`令 $z=2e^{i\theta}$，则
$$w = u+iv = \frac{1}{2}\left(2e^{i\theta} + \frac{1}{2}e^{-i\theta}\right) = \frac{5}{4}\cos\theta + i\frac{3}{4}\sin\theta.$$
消去 $\theta$ 得椭圆 $\frac{u^2}{(5/4)^2} + \frac{v^2}{(3/4)^2} = 1$（焦点恰为 $\pm 1$）。`
          }
        }
      ]
    }
  }
];
