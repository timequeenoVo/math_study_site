window.MATH_CATALOG = window.MATH_CATALOG || {};
window.MATH_CATALOG['M5'] = [
  {
    chapterId: 'ch5-1',
    book: '数学II',
    module: 'M5',
    pdf: '演習_大学院入試問題_数学II_文字版.pdf',
    chapterTitle: String.raw`5編 第1–2章 複素数与正則関数`,
    sections: [
      {
        secCode: '1.§1',
        title: String.raw`1. 複素数 §1 複素数（复数）`,
        pdfPage: 117,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '1.1',
            title: String.raw`複素数の定義と共役複素数（复数定义与共轭复数）`,
            examStatus: 'todai',
            examNote: String.raw`东大复变基础定义`,
            summary: String.raw`将 $z = x + iy\;(i=\sqrt{-1})$ 称为复数，其中实数 $x = \operatorname{Re} z$、$y = \operatorname{Im} z$ 分别为实部与虚部；其共轭复数记作 $\bar{z} = x - iy$。`,
            formulas: [
              {
                eqNum: '(5.1)',
                name: String.raw`复数的代数形式与共轭复数`,
                lhs: String.raw`z`,
                rhs: String.raw`x + iy \quad (i = \sqrt{-1}), \qquad \bar{z} = x - iy`,
                full: String.raw`z = x + iy \;(i = \sqrt{-1}), \quad x = \operatorname{Re} z,\; y = \operatorname{Im} z,\; \bar{z} = x - iy`,
                hint: String.raw`满足 $z\bar{z} = x^2 + y^2 = |z|^2$，用于复数除法分母有理化。`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`ガウス表示（高斯表示 / 极形式）`,
            examStatus: 'todai',
            examNote: String.raw`东大必背极形式`,
            summary: String.raw`利用极坐标 $x = r\cos\theta,\; y = r\sin\theta$，复数可写为极形式（高斯表示），其中模 $|z| = r = \sqrt{x^2+y^2}$，辐角 $\arg z = \theta = \tan^{-1}(y/x)$（相差 $2k\pi$）。`,
            formulas: [
              {
                eqNum: '(5.2)',
                name: String.raw`复数的极形式（高斯表示）`,
                lhs: String.raw`z`,
                rhs: String.raw`r(\cos\theta + i\sin\theta) = re^{i\theta}, \qquad \bar{z} = re^{-i\theta}`,
                full: String.raw`z = r(\cos\theta + i\sin\theta) = re^{i\theta}, \quad \bar{z} = re^{-i\theta}, \quad |z| = r = \sqrt{x^2+y^2}, \quad \arg z = \theta = \tan^{-1}\frac{y}{x}`,
                hint: String.raw`求 $\arg z$ 时务必结合 $(x,y)$ 所在象限确定角度，不能直接盲套 $\tan^{-1}(y/x)$。`
              }
            ]
          },
          {
            code: '1.3',
            title: String.raw`べき乗・べき乗根とド・モアブルの定理（幂次、方根与棣莫弗定理）`,
            examStatus: 'todai',
            examNote: String.raw`复数乘幂与开方高频工具`,
            summary: String.raw`极形式下复数的 $n$ 次幂只需将模取 $n$ 次幂、辐角乘 $n$；而 $n$ 次方根共有 $n$ 个不同值，在复平面上均匀分布于半径 $r^{1/n}$ 的圆周上。`,
            formulas: [
              {
                eqNum: '(5.3)',
                name: String.raw`复数的幂次与 n 次方根`,
                lhs: String.raw`z^n,\; z^{1/n}`,
                rhs: String.raw`r^n e^{in\theta}, \qquad r^{1/n} e^{i(\theta + 2k\pi)/n} \;(k = 0,1,\dots,n-1)`,
                full: String.raw`z^n = r^n e^{in\theta}, \qquad z^{1/n} = r^{1/n} e^{i(\theta + 2k\pi)/n} \quad (k = 0, 1, \dots, n-1)`,
                hint: String.raw`求复方程 $z^n = w$ 的全部极点（如求 $z^n+1=0$ 在上半平面的极点）时必须写出全部 $k=0,\dots,n-1$。`
              },
              {
                eqNum: '(5.4)',
                name: String.raw`棣莫弗定理（ド・モアブルの定理）`,
                lhs: String.raw`(\cos\theta + i\sin\theta)^n`,
                rhs: String.raw`\cos n\theta + i\sin n\theta`,
                full: String.raw`(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta`,
                hint: String.raw`由 $(e^{i\theta})^n = e^{in\theta}$ 直接导出，常用于倍角公式与三角级数求和。`
              }
            ]
          }
        ]
      },
      {
        secCode: '2.§1',
        title: String.raw`2. 正則関数 §1 微分の定義（微分的定义）`,
        pdfPage: 117,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '1.1',
            title: String.raw`微分可能性と正則関数（复可微与正则函数）`,
            examStatus: 'todai',
            examNote: String.raw`复变全纯/正则核心定义`,
            summary: String.raw`设 $f(z)$ 定义于区域 $D$，若在点 $z_0 \neq \infty$ 处差商极限沿任意路径均存在且有限，则称 $f(z)$ 在 $z_0$ 可微；若在区域 $D$ 内每点均可微，则称 $f(z)$ 在 $D$ 内**正则（全纯 / 解析）**。`,
            formulas: [
              {
                eqNum: '(5.5)',
                name: String.raw`复变函数导数的定义`,
                lhs: String.raw`f'(z_0)`,
                rhs: String.raw`\lim_{z \to z_0} \frac{f(z) - f(z_0)}{z - z_0}`,
                full: String.raw`\lim_{z \to z_0} \frac{f(z) - f(z_0)}{z - z_0} = f'(z_0)`,
                hint: String.raw`$z \to z_0$ 必须沿复平面任意方向趋近极限都相同，这比实函数可微严格得多。`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`コーシー・リーマンの関係（柯西-黎曼关系式）`,
            examStatus: 'todai',
            examNote: String.raw`东大超高频考点（判正则与求共轭调和函数）`,
            summary: String.raw`函数 $f(z) = u(x,y) + iv(x,y)$ 在区域 $D$ 内正则的充要条件为：(i) 偏导数 $u_x, u_y, v_x, v_y$ 在 $D$ 内连续；(ii) 满足柯西-黎曼方程 $u_x = v_y,\; u_y = -v_x$。此时 $u, v$ 均为调和函数（$\Delta u = \Delta v = 0$）。`,
            formulas: [
              {
                eqNum: '(5.6)',
                name: String.raw`柯西-黎曼关系式（Cauchy–Riemann 方程）`,
                lhs: String.raw`u_x,\; u_y`,
                rhs: String.raw`v_y,\; -v_x`,
                full: String.raw`f(z) = u(x,y) + iv(x,y)\text{ 在 }D\text{ 正则} \iff \begin{cases} \text{(i) } u_x, u_y, v_x, v_y \text{ 在 } D \text{ 内连续} \\ \text{(ii) } u_x = v_y,\quad u_y = -v_x \end{cases}`,
                hint: String.raw`此时导数 $f'(z) = u_x + iv_x = v_y - iu_y$；已知实部 $u$ 求虚部 $v$ 时直接积分 $v_y=u_x$ 再用 $v_x=-u_y$ 定未知函数。`
              }
            ]
          }
        ]
      },
      {
        secCode: '2.§2',
        title: String.raw`2. 正則関数 §2 微分公式（微分公式）`,
        pdfPage: 118,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '2.1',
            title: String.raw`四則演算の微分公式（四则运算求导法则）`,
            examStatus: 'todai',
            examNote: String.raw`基础求导法则`,
            summary: String.raw`正则函数的和、差、积、商（分母非零）依然正则，且求导法则与实微积分完全一致。`,
            formulas: [
              {
                eqNum: '(5.7)',
                name: String.raw`复函数和差积商的微分公式`,
                lhs: String.raw`(f\pm g)',\; (fg)',\; \left(\frac{f}{g}\right)'`,
                rhs: String.raw`f'\pm g',\; f'g+fg',\; \frac{f'g-fg'}{g^2}`,
                full: String.raw`\bigl(f(z) \pm g(z)\bigr)' = f'(z) \pm g'(z), \quad \bigl(f(z)g(z)\bigr)' = f'(z)g(z) + f(z)g'(z), \quad \left(\frac{f(z)}{g(z)}\right)' = \frac{f'(z)g(z) - f(z)g'(z)}{\bigl(g(z)\bigr)^2} \;(g(z)\neq 0)`,
                hint: String.raw`与实函数形式完全相同，可直接用于高阶极点留数的导数计算。`
              }
            ]
          },
          {
            code: '2.2',
            title: String.raw`合成関数の微分公式（复合函数链式法则）`,
            examStatus: 'todai',
            examNote: String.raw`基础求导法则`,
            summary: String.raw`若 $w = f(z)$ 在 $z = a$ 正则，$g(w)$ 在 $w = b = f(a)$ 正则，则复合函数 $F(z) = g(f(z))$ 也在 $z = a$ 正则并满足链式法则。`,
            formulas: [
              {
                eqNum: '(5.8)',
                name: String.raw`复合函数的微分公式`,
                lhs: String.raw`F'(z)`,
                rhs: String.raw`g'\bigl(f(z)\bigr)f'(z)`,
                full: String.raw`F(z) = g\bigl(f(z)\bigr) \implies F'(z) = g'\bigl(f(z)\bigr)f'(z)`,
                hint: String.raw`结合初等函数导数表，处理 $e^{z^2}$、$\log(1+z)$ 等复合复变函数。`
              }
            ]
          },
          {
            code: '2.3',
            title: String.raw`べき級数の項別微分（幂级数逐项微分）`,
            examStatus: 'todai',
            examNote: String.raw`幂级数解析性核心性质`,
            summary: String.raw`收敛半径 $R > 0$ 的幂级数 $f(z) = \sum_{n=0}^{\infty} a_n z^n$ 在收敛圆 $|z| < R$ 内正则，且可逐项求导，所得导数级数具有相同的收敛半径 $R$。`,
            formulas: [
              {
                eqNum: '(5.9)',
                name: String.raw`幂级数的逐项求导公式`,
                lhs: String.raw`f'(z)`,
                rhs: String.raw`\sum_{n=1}^{\infty} n a_n z^{n-1}`,
                full: String.raw`f(z) = \sum_{n=0}^{\infty} a_n z^n \;(|z| < R) \implies f'(z) = \sum_{n=1}^{\infty} n a_n z^{n-1} \;(|z| < R)`,
                hint: String.raw`收敛圆内可任意次逐项求导，因此幂级数在收敛圆内无限次可微。`
              }
            ]
          }
        ]
      },
      {
        secCode: '2.§3',
        title: String.raw`2. 正則関数 §3 初等関数（初等函数）`,
        pdfPage: 118,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '3.1',
            title: String.raw`有理関数（有理函数）`,
            examStatus: 'todai',
            examNote: String.raw`极点与留数计算基本对象`,
            summary: String.raw`除极点（分母为零的点）外在整个有限复平面上正则的函数称为有理函数，是两个多项式的商。`,
            formulas: [
              {
                eqNum: '(5.10)',
                name: String.raw`有理函数的一般形式`,
                lhs: String.raw`f(z)`,
                rhs: String.raw`\frac{a_0 + a_1 z + \cdots + a_m z^m}{b_0 + b_1 z + \cdots + b_n z^n}`,
                full: String.raw`f(z) = \frac{a_0 + a_1 z + \cdots + a_m z^m}{b_0 + b_1 z + \cdots + b_n z^n} \quad (m, n \text{ 为非负整数})`,
                hint: String.raw`有理函数的奇点仅限于分母的零点（均为有限阶极点）及可能的无穷远点。`
              }
            ]
          },
          {
            code: '3.2',
            title: String.raw`指数関数（指数函数，含 3.2.1–3.2.3）`,
            examStatus: 'todai',
            examNote: String.raw`全平面整函数与周期性`,
            summary: String.raw`由幂级数定义复指数函数 $e^z$：3.2.1 在全平面 $|z|<\infty$ 正则（整函数）；3.2.2 导数 $\frac{d}{dz}e^z = e^z$；3.2.3 满足加法定理 $e^{z_1}e^{z_2}=e^{z_1+z_2}$ 及纯虚周期性 $e^{z+i2n\pi}=e^z\;(n\in\mathbb{Z})$。`,
            formulas: [
              {
                eqNum: '(5.11)',
                name: String.raw`复指数函数的级数定义与性质`,
                lhs: String.raw`e^z`,
                rhs: String.raw`\sum_{n=0}^{\infty} \frac{z^n}{n!}`,
                full: String.raw`e^z = \sum_{n=0}^{\infty} \frac{z^n}{n!}, \quad \frac{d}{dz}e^z = e^z, \quad e^{z_1}e^{z_2} = e^{z_1+z_2}, \quad e^{z+i2n\pi} = e^z`,
                hint: String.raw`$e^z \neq 0$ 对一切复数 $z$ 恒成立，且以 $2\pi i$ 为基本周期。`
              }
            ]
          },
          {
            code: '3.3',
            title: String.raw`三角関数（三角函数，含 3.3.1–3.3.3 欧拉公式）`,
            examStatus: 'todai',
            examNote: String.raw`复三角函数与欧拉公式必背`,
            summary: String.raw`复三角函数由幂级数或复指数定义，满足 $\cos^2 z + \sin^2 z = 1$；3.3.1 $\cos z, \sin z$ 为整函数，$\tan z$ 在 $z \neq (n+\frac{1}{2})\pi$ 处正则；3.3.2 求导公式同实函数；3.3.3 欧拉公式 $e^{iz} = \cos z + i\sin z$。注意复平面上 $|\sin z|, |\cos z|$ 无界！`,
            formulas: [
              {
                eqNum: '(5.12)',
                name: String.raw`复三角函数的级数与指数表示`,
                lhs: String.raw`\cos z,\; \sin z`,
                rhs: String.raw`\frac{e^{iz}+e^{-iz}}{2},\; \frac{e^{iz}-e^{-iz}}{2i}`,
                full: String.raw`\cos z = \sum_{n=0}^{\infty}\frac{(-1)^n z^{2n}}{(2n)!} = \frac{e^{iz}+e^{-iz}}{2}, \quad \sin z = \sum_{n=0}^{\infty}\frac{(-1)^n z^{2n+1}}{(2n+1)!} = \frac{e^{iz}-e^{-iz}}{2i}, \quad \tan z = \frac{\sin z}{\cos z}, \quad \cos^2 z + \sin^2 z = 1`,
                hint: String.raw`导数：$\frac{d}{dz}\cos z=-\sin z,\;\frac{d}{dz}\sin z=\cos z,\;\frac{d}{dz}\tan z=\sec^2 z$；零点全在实轴上。`
              },
              {
                eqNum: '',
                name: String.raw`欧拉公式（3.3.3 オイラーの公式）`,
                lhs: String.raw`e^{iz}`,
                rhs: String.raw`\cos z + i\sin z`,
                full: String.raw`e^{iz} = \cos z + i\sin z`,
                hint: String.raw`对一切复数 $z \in \mathbb{C}$ 均成立，连接指数、三角与双曲函数的桥梁。`
              }
            ]
          },
          {
            code: '3.4',
            title: String.raw`双曲線関数（双曲函数，含 3.4.1）`,
            examStatus: 'todai',
            examNote: String.raw`复双曲与三角函数转换常用`,
            summary: String.raw`定义 $\cosh z, \sinh z, \tanh z$ 并满足 $\cosh^2 z - \sinh^2 z = 1$；3.4.1 $\cosh z, \sinh z$ 在全平面 $|z| < \infty$ 正则（整函数）。`,
            formulas: [
              {
                eqNum: '(5.13)',
                name: String.raw`复双曲函数的定义与恒等式`,
                lhs: String.raw`\cosh z,\; \sinh z,\; \tanh z`,
                rhs: String.raw`\frac{e^z+e^{-z}}{2},\; \frac{e^z-e^{-z}}{2},\; \frac{\sinh z}{\cosh z}`,
                full: String.raw`\cosh z = \frac{e^z + e^{-z}}{2}, \quad \sinh z = \frac{e^z - e^{-z}}{2}, \quad \tanh z = \frac{\sinh z}{\cosh z}, \quad \cosh^2 z - \sinh^2 z = 1`,
                hint: String.raw`转换速记：$\cosh(iz) = \cos z,\; \sinh(iz) = i\sin z$，求 $\cosh z = 0$ 的零点为 $z = i(n+\frac{1}{2})\pi$。`
              },
              {
                eqNum: '(5.14)',
                name: String.raw`复双曲函数的导数公式`,
                lhs: String.raw`\frac{d}{dz}\cosh z,\; \frac{d}{dz}\sinh z,\; \frac{d}{dz}\tanh z`,
                rhs: String.raw`\sinh z,\; \cosh z,\; \operatorname{sech}^2 z`,
                full: String.raw`\frac{d}{dz}\cosh z = \sinh z, \qquad \frac{d}{dz}\sinh z = \cosh z, \qquad \frac{d}{dz}\tanh z = \operatorname{sech}^2 z`,
                hint: String.raw`注意 $(\cosh z)' = +\sinh z$，与 $(\cos z)' = -\sin z$ 符号不同。`
              }
            ]
          },
          {
            code: '3.5',
            title: String.raw`対数関数（对数函数，含 3.5.2–3.5.3）`,
            examStatus: 'todai',
            examNote: String.raw`多值函数与支点常考点`,
            summary: String.raw`对数函数 $w = \log z$ 由指数函数反函数 $z = e^w$ 定义，是无穷多值函数；取主辐角 $-\pi < \arg z \le \pi$ 时称为主值 $\operatorname{Log} z = \log|z| + i\arg z$。3.5.2 除去支点 $z = 0$（及割线）外各分支正则；3.5.3 导数为 $\frac{d}{dz}\log z = \frac{1}{z}$。`,
            formulas: [
              {
                eqNum: '(5.15)',
                name: String.raw`复对数函数及其主值与导数`,
                lhs: String.raw`\log z`,
                rhs: String.raw`\log|z| + i(\arg z + 2n\pi) \quad (n = 0, \pm 1, \dots)`,
                full: String.raw`\log z = \log|z| + i(\arg z + 2n\pi) \;(n = 0, \pm 1, \dots), \quad \operatorname{Log} z = \log|z| + i\arg z, \quad \frac{d}{dz}\log z = \frac{1}{z}`,
                hint: String.raw`原点 $z=0$ 和 $\infty$ 为对数支点，绕原点逆时针转一圈 $\log z$ 增加 $2\pi i$。`
              }
            ]
          },
          {
            code: '3.6',
            title: String.raw`べき関数と一般の指数関数（一般幂函数 3.6.1 与一般指数函数 3.6.2）`,
            examStatus: 'todai',
            examNote: String.raw`多值幂计算（如 i^i）常考小题`,
            summary: String.raw`3.6.1 一般幂函数 $z^a = e^{a\log z}$ 通常为多值函数（仅当 $a\in\mathbb{Z}$ 为单值）；3.6.2 选定 $\log a$ 的一支后，一般指数函数 $a^z = e^{z\log a}$ 为 $z$ 的单值整函数。`,
            formulas: [
              {
                eqNum: '(5.16)',
                name: String.raw`一般幂函数与一般指数函数及其导数`,
                lhs: String.raw`z^a,\; a^z`,
                rhs: String.raw`e^{a\log z},\; e^{z\log a}`,
                full: String.raw`z^a = e^{a\log z},\; \frac{d}{dz}z^a = a z^{a-1}; \qquad a^z = e^{z\log a},\; \frac{d}{dz}a^z = a^z \log a`,
                hint: String.raw`遇到复底数复指数（如 $i^i$、$(-1)^{\sqrt{2}}$）一律先改写为 $e^{a\log z}$ 再展开多值项 $2n\pi i$。`
              }
            ]
          },
          {
            code: '3.7',
            title: String.raw`逆三角関数・逆双曲線関数（反三角函数与反双曲函数，含 3.7.1–3.7.4）`,
            examStatus: 'todai',
            examNote: String.raw`了解对数表达式与求导即可`,
            summary: String.raw`反三角与反双曲函数均可由复对数与平方根表示，皆为多值函数；其导数形式与实函数一致（3.7.1–3.7.4）。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`反三角函数的对数表示（3.7.1）`,
                lhs: String.raw`\cos^{-1}z,\; \sin^{-1}z,\; \tan^{-1}z`,
                rhs: String.raw`i\log(z\pm\sqrt{z^2-1}),\; i\log(-iz\pm\sqrt{1-z^2}),\; \frac{i}{2}\log\frac{1-iz}{1+iz}`,
                full: String.raw`\cos^{-1}z = i\log\bigl(z \pm \sqrt{z^2-1}\bigr), \quad \sin^{-1}z = i\log\bigl(-iz \pm \sqrt{1-z^2}\bigr), \quad \tan^{-1}z = \frac{i}{2}\log\frac{1-iz}{1+iz}`,
                hint: String.raw`由 $\cos w = \frac{e^{iw}+e^{-iw}}{2} = z$ 解关于 $e^{iw}$ 的二次方程即可现场推出，不必死记正负号。`
              },
              {
                eqNum: '(5.17)',
                name: String.raw`反三角函数的导数公式`,
                lhs: String.raw`\frac{d}{dz}\cos^{-1}z,\; \frac{d}{dz}\sin^{-1}z,\; \frac{d}{dz}\tan^{-1}z`,
                rhs: String.raw`-\frac{1}{\sqrt{1-z^2}},\; \frac{1}{\sqrt{1-z^2}},\; \frac{1}{1+z^2}`,
                full: String.raw`\frac{d}{dz}\cos^{-1}z = -\frac{1}{\sqrt{1-z^2}}, \qquad \frac{d}{dz}\sin^{-1}z = \frac{1}{\sqrt{1-z^2}}, \qquad \frac{d}{dz}\tan^{-1}z = \frac{1}{1+z^2}`,
                hint: String.raw`注意平方根取值分支须与原反三角函数分支一致。`
              },
              {
                eqNum: '',
                name: String.raw`反双曲函数的对数表示与导数（3.7.3–3.7.4）`,
                lhs: String.raw`\cosh^{-1}z,\; \sinh^{-1}z,\; \tanh^{-1}z`,
                rhs: String.raw`\log(z\pm\sqrt{z^2-1}),\; \log(z\pm\sqrt{z^2+1}),\; \frac{1}{2}\log\frac{1+z}{1-z}`,
                full: String.raw`\cosh^{-1}z = \log(z\pm\sqrt{z^2-1}),\; \sinh^{-1}z = \log(z\pm\sqrt{z^2+1}),\; \tanh^{-1}z = \frac{1}{2}\log\frac{1+z}{1-z}; \quad (\cosh^{-1}z)'=\frac{1}{\sqrt{z^2-1}},\; (\sinh^{-1}z)'=\frac{1}{\sqrt{z^2+1}},\; (\tanh^{-1}z)'=\frac{1}{1-z^2}`,
                hint: String.raw`同样可由 $e^w$ 的二次方程即时推导。`
              }
            ]
          }
        ]
      },
      {
        secCode: '2.§4',
        title: String.raw`2. 正則関数 §4 複素数列（复数列）`,
        pdfPage: 120,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '4.1',
            title: String.raw`複素数列の収束と発散（复数列的收敛与发散）`,
            examStatus: 'todai',
            examNote: String.raw`级数与极限基础概念`,
            summary: String.raw`若对任意 $\varepsilon > 0$ 存在 $n_0 = n_0(\varepsilon)$ 使 $n \ge n_0$ 时恒有 $|z_n - c| < \varepsilon$，则称复数列 $\{z_n\}$ 收敛于 $c$，记作 $\lim_{n\to\infty} z_n = c$ 或 $z_n \to c\;(n\to\infty)$；否则称发散。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`复数列收敛的 ε-N 定义`,
                lhs: String.raw`\lim_{n\to\infty} z_n = c`,
                rhs: String.raw`\forall \varepsilon > 0,\; \exists n_0,\; n \ge n_0 \implies |z_n - c| < \varepsilon`,
                full: String.raw`\lim_{n\to\infty} z_n = c \iff \forall \varepsilon > 0,\; \exists n_0(\varepsilon),\; \forall n \ge n_0:\; |z_n - c| < \varepsilon`,
                hint: String.raw`几何上表示 $z_n$ 最终全部落入以 $c$ 为圆心、$\varepsilon$ 为半径的圆盘内。`
              }
            ]
          },
          {
            code: '4.2',
            title: String.raw`実部・虚部による収束判定（实部虚部分量收敛定理）`,
            examStatus: 'todai',
            examNote: String.raw`复极限拆分为实极限`,
            summary: String.raw`设 $z_n = x_n + iy_n,\; c = a + ib$，复数列收敛等价于其实部数列与虚部数列同时收敛。`,
            formulas: [
              {
                eqNum: '(5.18)',
                name: String.raw`复数列收敛的充要条件`,
                lhs: String.raw`z_n \to c`,
                rhs: String.raw`x_n \to a \;\text{かつ}\; y_n \to b`,
                full: String.raw`z_n \to c \iff x_n \to a \;\text{かつ}\; y_n \to b \qquad (z_n = x_n + iy_n,\; c = a + ib)`,
                hint: String.raw`由 $\max(|x_n-a|,|y_n-b|) \le |z_n-c| \le |x_n-a|+|y_n-b|$ 立得。`
              }
            ]
          }
        ]
      },
      {
        secCode: '2.§5',
        title: String.raw`2. 正則関数 §5 複素級数（复数项级数）`,
        pdfPage: 120,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '5.1',
            title: String.raw`複素無限級数の収束（复无穷级数的收敛定义）`,
            examStatus: 'todai',
            examNote: String.raw`泰勒/洛朗级数前置定义`,
            summary: String.raw`当部分和数列 $s_n = z_1 + \cdots + z_n$ 收敛于 $s$ 时，称复级数 $\sum_{n=1}^{\infty} z_n$ 收敛于和 $s$，记作 $\sum_{n=1}^{\infty} z_n = s$。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`复数项无穷级数的定义`,
                lhs: String.raw`\sum_{n=1}^{\infty} z_n`,
                rhs: String.raw`\lim_{n\to\infty} s_n = \lim_{n\to\infty}\sum_{k=1}^{n} z_k = s`,
                full: String.raw`\sum_{n=1}^{\infty} z_n = s \iff \lim_{n\to\infty} s_n = s \quad \left(s_n = \sum_{k=1}^{n} z_k\right)`,
                hint: String.raw`若 $\sum |z_n|$ 收敛则称绝对收敛，绝对收敛必收敛。`
              }
            ]
          },
          {
            code: '5.2',
            title: String.raw`実部・虚部による級数収束判定（实部虚部级数收敛条件）`,
            examStatus: 'todai',
            examNote: String.raw`实虚部分离求和基础`,
            summary: String.raw`设 $z_n = x_n + iy_n,\; s = q + ir$，复级数收敛等价于实部级数与虚部级数分别收敛。`,
            formulas: [
              {
                eqNum: '(5.19)',
                name: String.raw`复级数收敛的充要条件`,
                lhs: String.raw`\sum_{n=1}^{\infty} z_n = s`,
                rhs: String.raw`\sum_{n=1}^{\infty} x_n = q \;\text{かつ}\; \sum_{n=1}^{\infty} y_n = r`,
                full: String.raw`\sum_{n=1}^{\infty} z_n = s \iff \sum_{n=1}^{\infty} x_n = q \;\text{かつ}\; \sum_{n=1}^{\infty} y_n = r \qquad (z_n = x_n + iy_n,\; s = q + ir)`,
                hint: String.raw`对部分和直接应用 (5.18) 即可得到。`
              }
            ]
          }
        ]
      },
      {
        secCode: '2.§6',
        title: String.raw`2. 正則関数 §6 べき級数と無限乗積（幂级数与无穷乘积）`,
        pdfPage: 120,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '6.1',
            title: String.raw`コーシー・アダマールの定理（柯西-阿达马定理）`,
            examStatus: 'todai',
            examNote: String.raw`求收敛半径通用公式`,
            summary: String.raw`复幂级数 $\sum_{n=0}^{\infty} a_n z^n$ 的收敛半径 $R$ 由系数绝对值 $n$ 次方根的上极限决定，在 $|z| < R$ 内绝对收敛且在内闭一致收敛，在 $|z| > R$ 发散。`,
            formulas: [
              {
                eqNum: '(5.20)',
                name: String.raw`柯西-阿达马收敛半径公式`,
                lhs: String.raw`R`,
                rhs: String.raw`\frac{1}{\varlimsup_{n\to\infty}\sqrt[n]{|a_n|}}`,
                full: String.raw`R = \frac{1}{\displaystyle\varlimsup_{n\to\infty}\sqrt[n]{|a_n|}}`,
                hint: String.raw`即使级数存在缺项（如仅含偶次项），上极限公式依然无条件适用。`
              }
            ]
          },
          {
            code: '6.2',
            title: String.raw`ダランベールの定理（达朗贝尔比值公式）`,
            examStatus: 'todai',
            examNote: String.raw`求收敛半径最快捷公式`,
            summary: String.raw`当系数比值的极限存在（或为 $\infty$）时，可直接用相邻系数之比求幂级数 $\sum a_n z^n$ 的收敛半径。`,
            formulas: [
              {
                eqNum: '(5.21)',
                name: String.raw`达朗贝尔收敛半径公式`,
                lhs: String.raw`R`,
                rhs: String.raw`\lim_{n\to\infty}\left|\frac{a_n}{a_{n+1}}\right|`,
                full: String.raw`R = \lim_{n\to\infty}\left|\frac{a_n}{a_{n+1}}\right|`,
                hint: String.raw`注意分子是 $a_n$、分母是 $a_{n+1}$（与收敛判别比值互为倒数）；若有缺项请直接对通项 $|u_{n+1}/u_n|<1$ 判定。`
              }
            ]
          },
          {
            code: '6.3',
            title: String.raw`無限乗積（无穷乘积）`,
            examStatus: 'todai',
            examNote: String.raw`了解收敛定义（极限非零）`,
            summary: String.raw`形如 $\prod_{n=1}^{\infty}(1+a_n)$（有时也记作 $\prod_{n=1}^{\infty} a_n$）的乘积称为无穷乘积；当其部分积存在**非零**有限极限时称为收敛，否则（包括趋于 $0$）称为发散。`,
            formulas: [
              {
                eqNum: '(5.22)',
                name: String.raw`无穷乘积的定义`,
                lhs: String.raw`\prod_{n=1}^{\infty}(1+a_n)`,
                rhs: String.raw`(1+a_1)(1+a_2)\cdots(1+a_n)\cdots`,
                full: String.raw`\prod_{n=1}^{\infty}(1+a_n) = (1+a_1)(1+a_2)\cdots(1+a_n)\cdots`,
                hint: String.raw`收敛必要条件为 $a_n \to 0$；取对数可转化为级数 $\sum \log(1+a_n)$ 的收敛性问题。`
              }
            ]
          }
        ]
      }
    ]
  },
  {
    chapterId: 'ch5-2',
    book: '数学II',
    module: 'M5',
    pdf: '演習_大学院入試問題_数学II_文字版.pdf',
    chapterTitle: String.raw`5編 第3章 複素積分`,
    sections: [
      {
        secCode: '§1',
        title: String.raw`複素積分の性質（复积分的性质）`,
        pdfPage: 126,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '1.1',
            title: String.raw`複素線積分の定義とパラメータ表示（复曲线积分的定义与参数化）`,
            examStatus: 'todai',
            examNote: String.raw`曲线积分直接计算基础`,
            summary: String.raw`设 $f(z) = u(x,y) + iv(x,y)$，沿分段光滑曲线 $C: z = z(t)\;(t_a \le t \le t_b)$ 的复积分可拆分为实曲线积分，或直接参数化为一元定积分。`,
            formulas: [
              {
                eqNum: '(5.23)',
                name: String.raw`复线积分的实虚部表示与参数表示`,
                lhs: String.raw`\int_C f(z)\,dz`,
                rhs: String.raw`\int_C (u\,dx - v\,dy) + i\int_C (u\,dy + v\,dx) = \int_{t_a}^{t_b} f\bigl(z(t)\bigr)\frac{dz(t)}{dt}\,dt`,
                full: String.raw`\int_C f(z)\,dz = \begin{cases} \displaystyle\int_C \bigl\{u(x,y)\,dx - v(x,y)\,dy\bigr\} + i\int_C \bigl\{u(x,y)\,dy + v(x,y)\,dx\bigr\} & \bigl(f(z)=u+iv\bigr) \\[8pt] \displaystyle\int_{t_a}^{t_b} f\bigl(z(t)\bigr)\frac{dz(t)}{dt}\,dt & \bigl(z=z(t),\; t_a\le t\le t_b\bigr) \end{cases}`,
                hint: String.raw`遇到非解析函数（如 $\bar{z}$、$|z|^2$）不能用柯西定理，必须用参数表示 (5.23) 直接积分！`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`積分経路の反転（逆向路径性质）`,
            examStatus: 'todai',
            examNote: String.raw`围道定向基本性质`,
            summary: String.raw`将积分路径 $C$ 的方向反转得到曲线 $C^-$，复积分的值改变符号。`,
            formulas: [
              {
                eqNum: '(5.24)',
                name: String.raw`反向路径复积分公式`,
                lhs: String.raw`\int_C f(z)\,dz`,
                rhs: String.raw`-\int_{C^-} f(z)\,dz`,
                full: String.raw`\int_C f(z)\,dz = -\int_{C^-} f(z)\,dz`,
                hint: String.raw`割线上下岸或顺时针小圆弧迂回时，务必检查路径定向与正负号。`
              }
            ]
          },
          {
            code: '1.3',
            title: String.raw`複素積分の絶対値評価（ML 不等式）`,
            examStatus: 'todai',
            examNote: String.raw`东大证明大圆弧/小圆弧积分为零必用`,
            summary: String.raw`若沿曲线 $C$ 上 $|f(z)|$ 的最大值（或上界）为 $M$，曲线 $C$ 的弧长为 $L$，则复积分的模不超过 $ML$。`,
            formulas: [
              {
                eqNum: '(5.25)',
                name: String.raw`复积分估值不等式（ML 不等式）`,
                lhs: String.raw`\left|\int_C f(z)\,dz\right|`,
                rhs: String.raw`\int_C |f(z)|\,|dz| \le ML`,
                full: String.raw`\left|\int_C f(z)\,dz\right| \le \int_C |f(z)|\,|dz| \le ML`,
                hint: String.raw`东大第3问算实积分时，证明大圆弧 $C_R$ 上积分 $\to 0$ 的标准第一步就是写下 ML 不等式！`
              }
            ]
          }
        ]
      },
      {
        secCode: '§2',
        title: String.raw`コーシーの積分定理（柯西积分定理）`,
        pdfPage: 126,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '2.1',
            title: String.raw`単連結領域におけるコーシーの積分定理（单连通区域柯西积分定理）`,
            examStatus: 'todai',
            examNote: String.raw`复变函数论第一基石`,
            summary: String.raw`若 $f(z)$ 在有限单连通区域 $D$ 内处处正则，则沿 $D$ 内任意闭曲线 $C$ 的复积分恒为零；等价地，积分只与起终点有关而与路径无关。`,
            formulas: [
              {
                eqNum: '(5.26)',
                name: String.raw`柯西积分定理（コーシーの積分定理）`,
                lhs: String.raw`\oint_C f(z)\,dz`,
                rhs: String.raw`0`,
                full: String.raw`\oint_C f(z)\,dz = 0 \qquad \bigl(f(z)\text{ 在单连通域 }D\text{ 内正则}\bigr)`,
                hint: String.raw`若 $C$ 内部无奇点则直接得 $0$；这也是围道平移与变形的理论依据。`
              }
            ]
          },
          {
            code: '2.2',
            title: String.raw`多重連結領域への拡張（复连通区域积分定理 / 路径变形原理）`,
            examStatus: 'todai',
            examNote: String.raw`留数定理推导核心`,
            summary: String.raw`设闭曲线 $C$ 内部包含互不相交且互不包含的闭曲线 $C_1,\dots,C_n$，若 $f(z)$ 在 $C$ 内部且所有 $C_k$ 外部围成的区域内正则，则沿 $C$（均取正向）的积分等于沿各 $C_k$ 积分之和。`,
            formulas: [
              {
                eqNum: '(5.27)',
                name: String.raw`复连通区域的柯西积分定理`,
                lhs: String.raw`\oint_C f(z)\,dz`,
                rhs: String.raw`\sum_{k=1}^{n}\oint_{C_k} f(z)\,dz`,
                full: String.raw`\oint_C f(z)\,dz = \sum_{k=1}^{n}\oint_{C_k} f(z)\,dz`,
                hint: String.raw`可将复杂外围道收缩为围绕各孤立奇点的小圆周之和，直接通向留数定理。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§3',
        title: String.raw`不定積分（不定积分）`,
        pdfPage: 126,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '3.1',
            title: String.raw`原始関数と不定積分（原函数与牛顿-莱布尼茨公式）`,
            examStatus: 'todai',
            examNote: String.raw`无奇点路径积分捷径`,
            summary: String.raw`若在包含积分路径 $C$ 的区域内存在正则函数 $F(z)$ 满足 $F'(z) = f(z)$，则称 $F(z)$ 为 $f(z)$ 的原函数（不定积分），沿 $C$ 从 $a$ 到 $b$ 的积分直接等于端点的原函数差。`,
            formulas: [
              {
                eqNum: '(5.28)',
                name: String.raw`复变函数的牛顿-莱布尼茨公式`,
                lhs: String.raw`\int_a^b f(z)\,dz`,
                rhs: String.raw`\bigl[F(z)\bigr]_a^b = F(b) - F(a)`,
                full: String.raw`\int_a^b f(z)\,dz = \bigl[F(z)\bigr]_a^b = F(b) - F(a) \qquad \bigl(F'(z) = f(z)\bigr)`,
                hint: String.raw`仅当原函数 $F(z)$ 沿路径 $C$ 单值正则时可用；若涉及 $\log z$ 需留意所取单值分支。`
              }
            ]
          },
          {
            code: '3.2',
            title: String.raw`べき級数の項別積分（幂级数逐项积分）`,
            examStatus: 'todai',
            examNote: String.raw`幂级数展开常用技巧`,
            summary: String.raw`收敛半径 $R > 0$ 的幂级数 $f(z) = \sum_{n=0}^{\infty} a_n z^n$ 在 $|z| < R$ 内可沿任意位于收敛圆内的路径 $C$（从 $z_0$ 到 $z$）逐项积分，收敛半径不变。`,
            formulas: [
              {
                eqNum: '(5.29)',
                name: String.raw`幂级数的逐项积分公式`,
                lhs: String.raw`\int_C f(z)\,dz`,
                rhs: String.raw`\int_{z_0}^{z} f(\zeta)\,d\zeta = \sum_{n=0}^{\infty}\frac{a_n}{n+1}\bigl(z^{n+1} - z_0^{n+1}\bigr)`,
                full: String.raw`\int_C f(z)\,dz = \int_{z_0}^{z} f(\zeta)\,d\zeta = \sum_{n=0}^{\infty}\frac{a_n}{n+1}\bigl(z^{n+1} - z_0^{n+1}\bigr) \qquad (|z|, |z_0| < R)`,
                hint: String.raw`常用于由 $\frac{1}{1+z}$ 逐项积分导出 $\log(1+z)$ 或 $\tan^{-1}z$ 的幂级数。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§4',
        title: String.raw`コーシーの積分表示 (公式)（柯西积分公式）`,
        pdfPage: 127,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '4.1',
            title: String.raw`コーシーの積分公式（柯西积分公式）`,
            examStatus: 'todai',
            examNote: String.raw`东大超高频核心公式`,
            summary: String.raw`若 $f(z)$ 在单连通区域 $D$ 内正则，$C$ 为 $D$ 内正向简单闭曲线，则 $C$ 内部任意点 $a$ 处的函数值完全由 $f(z)$ 在边界 $C$ 上的值决定。`,
            formulas: [
              {
                eqNum: '(5.30)',
                name: String.raw`柯西积分公式`,
                lhs: String.raw`f(a)`,
                rhs: String.raw`\frac{1}{2\pi i}\oint_C \frac{f(z)}{z-a}\,dz`,
                full: String.raw`f(a) = \frac{1}{2\pi i}\oint_C \frac{f(z)}{z-a}\,dz \qquad (a\text{ 在 }C\text{ 内部})`,
                hint: String.raw`逆用即 $\oint_C \frac{f(z)}{z-a}\,dz = 2\pi i f(a)$；务必先确认 $a$ 位于闭曲线 $C$ 内部，若在外部则积分为 $0$！`
              }
            ]
          },
          {
            code: '4.2',
            title: String.raw`高階導関数の積分表示（柯西高阶导数积分公式）`,
            examStatus: 'todai',
            examNote: String.raw`东大高频计算与证明公式`,
            summary: String.raw`在 4.1 相同条件下，正则函数 $f(z)$ 在区域内自动无限次可微，其 $n$ 阶导数由以下积分公式给出。`,
            formulas: [
              {
                eqNum: '(5.31)',
                name: String.raw`柯西高阶导数公式`,
                lhs: String.raw`f^{(n)}(a)`,
                rhs: String.raw`\frac{n!}{2\pi i}\oint_C \frac{f(z)}{(z-a)^{n+1}}\,dz`,
                full: String.raw`f^{(n)}(a) = \frac{n!}{2\pi i}\oint_C \frac{f(z)}{(z-a)^{n+1}}\,dz \qquad (n = 0, 1, 2, \dots)`,
                hint: String.raw`注意分母幂次是 $n+1$ 而系数是 $n!$；计算 $\oint_C \frac{f(z)}{(z-a)^m}\,dz$ 时得 $\frac{2\pi i}{(m-1)!}f^{(m-1)}(a)$。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§5',
        title: String.raw`その他の定理（其他重要定理）`,
        pdfPage: 127,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '5.1',
            title: String.raw`コーシーの評価式（柯西估计式）`,
            examStatus: 'todai',
            examNote: String.raw`证明刘维尔定理与多项式判定的利器`,
            summary: String.raw`对于在 $|z| < R$ 内正则的函数 $f(z) = \sum_{n=0}^{\infty} a_n z^n$，取任意 $0 < r < R$，令 $M(r) = \max_{|z|=r}|f(z)|$，则其泰勒系数满足柯西估计。`,
            formulas: [
              {
                eqNum: '(5.32)',
                name: String.raw`柯西估计式（コーシーの評価式）`,
                lhs: String.raw`|a_n|`,
                rhs: String.raw`\frac{M(r)}{r^n} \quad (n = 0, 1, 2, \dots)`,
                full: String.raw`|a_n| = \frac{|f^{(n)}(0)|}{n!} \le \frac{M(r)}{r^n} \qquad \left(0 < r < R,\; M(r) = \max_{|z|=r}|f(z)|\right)`,
                hint: String.raw`由 (5.31) 与 ML 不等式立得；若整函数满足 $|f(z)| \le C|z|^k$，令 $r\to\infty$ 可立即证得 $n>k$ 时 $a_n=0$！`
              }
            ]
          },
          {
            code: '5.2',
            title: String.raw`最大値の原理（最大模原理）`,
            examStatus: 'todai',
            examNote: String.raw`东大证明小题常考`,
            summary: String.raw`在有界闭区域 $\overline{D}$ 上连续、内部 $D$ 正则且不恒为常数的函数 $f(z)$，其模 $|f(z)|$ 不可能在 $D$ 的内点取得最大值，最大值必在边界 $\partial D$ 上取得。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`最大模原理（最大値の原理）`,
                lhs: String.raw`\max_{z \in \overline{D}} |f(z)|`,
                rhs: String.raw`\max_{z \in \partial D} |f(z)|`,
                full: String.raw`|f(z)| < \max_{\zeta \in \partial D} |f(\zeta)| \qquad (z \in D,\; f\text{ 非恒常正则函数})`,
                hint: String.raw`推论：若 $f$ 在闭圆盘内无零点，对 $1/f$ 应用可得最小模原理。`
              }
            ]
          },
          {
            code: '5.3',
            title: String.raw`リウヴィルの定理（刘维尔定理）`,
            examStatus: 'todai',
            examNote: String.raw`东大证明小题高频定理`,
            summary: String.raw`在整个有限复平面 $|z| < \infty$ 上正则（整函数）且有界的函数 $f(z)$ 必定恒为常数。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`刘维尔定理（リウヴィルの定理）`,
                lhs: String.raw`f\text{ 整函数且 }|f(z)|\le M`,
                rhs: String.raw`f(z) \equiv \text{const}`,
                full: String.raw`f(z)\text{ 在 }|z|<\infty\text{ 正则且 }|f(z)|\le M \implies f(z) \equiv \text{定数}`,
                hint: String.raw`证明只需对柯西估计 (5.32) 中 $n\ge 1$ 令 $r\to\infty$ 得 $a_n = 0$；常与 $e^{f(z)}$ 结合使用（若 $\operatorname{Re} f \le C$ 则 $e^{f(z)}$ 有界）。`
              }
            ]
          },
          {
            code: '5.4',
            title: String.raw`代数学の基本定理（代数基本定理）`,
            examStatus: 'todai',
            examNote: String.raw`刘维尔定理经典推论`,
            summary: String.raw`任意复系数 $n$ 次代数方程 $a_n z^n + a_{n-1} z^{n-1} + \cdots + a_1 z + a_0 = 0\;(a_n\neq 0,\; n\ge 1)$ 在复数范围内计入重数恰好有 $n$ 个根。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`代数基本定理`,
                lhs: String.raw`P(z) = a_n z^n + a_{n-1} z^{n-1} + \cdots + a_0`,
                rhs: String.raw`a_n \prod_{k=1}^{n}(z - \alpha_k)`,
                full: String.raw`a_n z^n + a_{n-1} z^{n-1} + \cdots + a_1 z + a_0 = 0 \quad (a_n \neq 0)\text{ 在 }\mathbb{C}\text{ 内含重根共 }n\text{ 根}`,
                hint: String.raw`反证法：若 $P(z)\neq 0$ 恒成立，则 $1/P(z)$ 为有界整函数，由刘维尔定理必为常数，矛盾。`
              }
            ]
          }
        ]
      }
    ]
  },
  {
    chapterId: 'ch5-3',
    book: '数学II',
    module: 'M5',
    pdf: '演習_大学院入試問題_数学II_文字版.pdf',
    chapterTitle: String.raw`5編 第4章 関数の級数展開`,
    sections: [
      {
        secCode: '§1',
        title: String.raw`テイラー展開（泰勒展开）`,
        pdfPage: 127,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '1.1',
            title: String.raw`テイラー展開とマクローリン展開（泰勒展开与麦克劳林展开）`,
            examStatus: 'todai',
            examNote: String.raw`东大高频基础展开`,
            summary: String.raw`若 $f(z)$ 在圆盘 $|z - a| < R$ 内正则，则可唯一展开为以 $a$ 为中心的泰勒级数；特别当 $a = 0$ 时称为麦克劳林展开。展开收敛半径等于 $a$ 到最近奇点的距离。`,
            formulas: [
              {
                eqNum: '(5.33)',
                name: String.raw`复变函数的泰勒展开`,
                lhs: String.raw`f(z)`,
                rhs: String.raw`\sum_{n=0}^{\infty} a_n (z-a)^n, \qquad a_n = \frac{f^{(n)}(a)}{n!} = \frac{1}{2\pi i}\oint_{|z-a|=r}\frac{f(z)}{(z-a)^{n+1}}\,dz`,
                full: String.raw`f(z) = \sum_{n=0}^{\infty} a_n (z-a)^n, \qquad a_n = \frac{f^{(n)}(a)}{n!} = \frac{1}{2\pi i}\oint_{|z-a|=r}\frac{f(z)}{(z-a)^{n+1}}\,dz \qquad (0 < r < R)`,
                hint: String.raw`实际做题极少直接算积分求 $a_n$，多利用几何级数 $\frac{1}{1-w}=\sum w^n$、$e^w$、$\sin w$ 等已知展开做代换与乘法。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§2',
        title: String.raw`ローラン展開（洛朗展开）`,
        pdfPage: 127,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '2.1',
            title: String.raw`ローラン展開と主要部（圆环域上的洛朗展开与主要部）`,
            examStatus: 'todai',
            examNote: String.raw`东大第3问超高频必考题型`,
            summary: String.raw`若 $f(z)$ 在圆环域 $\rho < |z - a| < R$ 内正则，则可唯一展开为包含正负幂次的洛朗级数。其中负幂部分 $\sum_{n=1}^{\infty} a_{-n}(z-a)^{-n}$ 称为**主要部（主部）**；当所有 $a_n = 0\;(n < 0)$ 时退化为泰勒展开。`,
            formulas: [
              {
                eqNum: '(5.34)',
                name: String.raw`洛朗展开公式（ローラン展開）`,
                lhs: String.raw`f(z)`,
                rhs: String.raw`\sum_{n=-\infty}^{\infty} a_n (z-a)^n = \sum_{n=0}^{\infty} a_n (z-a)^n + \sum_{n=1}^{\infty} \frac{a_{-n}}{(z-a)^n}`,
                full: String.raw`f(z) = \sum_{n=-\infty}^{\infty} a_n (z-a)^n = \sum_{n=0}^{\infty} a_n (z-a)^n + \sum_{n=1}^{\infty} \frac{a_{-n}}{(z-a)^n}, \qquad a_n = \frac{1}{2\pi i}\oint_{|z-a|=r}\frac{f(z)}{(z-a)^{n+1}}\,dz \quad (\rho < r < R)`,
                hint: String.raw`做分式洛朗展开的铁律：先部分分式分解，再按圆环域要求把每项凑成 $\frac{1}{1-w}$ 且保证 $|w|<1$！`
              }
            ]
          }
        ]
      },
      {
        secCode: '§3',
        title: String.raw`極，零点（极点与零点）`,
        pdfPage: 128,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '3.1',
            title: String.raw`孤立特異点・k位の極・真性特異点（孤立奇点分类与 k 阶极点）`,
            examStatus: 'todai',
            examNote: String.raw`奇点分类必考点`,
            summary: String.raw`若 $f(z)$ 在 $a$ 的去心邻域 $0 < |z - a| < R$ 内正则，称 $a$ 为**孤立奇点**。按 $a$ 处洛朗展开主要部项数分类：无负幂项为可去奇点；有限项且最高负幂为 $k$ 称为 **$k$ 阶极点**；无穷多项负幂称为**本性奇点（真性特異点）**。`,
            formulas: [
              {
                eqNum: '(5.35)',
                name: String.raw`k 阶极点的洛朗展开特征`,
                lhs: String.raw`f(z)`,
                rhs: String.raw`\sum_{n=0}^{\infty} a_n (z-a)^n + \sum_{n=1}^{k} \frac{a_{-n}}{(z-a)^n} \qquad (a_{-k} \neq 0)`,
                full: String.raw`f(z) = \sum_{n=0}^{\infty} a_n (z-a)^n + \sum_{n=1}^{k} \frac{a_{-n}}{(z-a)^n} \qquad (a_{-k} \neq 0)`,
                hint: String.raw`经典本性奇点例子：$e^{1/z}$ 在 $z=0$ 处有无穷多项负幂，求其留数必须直接展开级数读 $a_{-1}$！`
              }
            ]
          },
          {
            code: '3.2',
            title: String.raw`k位の極の極限判定（k 阶极点的极限判别法）`,
            examStatus: 'todai',
            examNote: String.raw`快速判定极点阶数`,
            summary: String.raw`点 $z = a$ 为 $f(z)$ 的 $k$ 阶极点，当且仅当乘以 $(z-a)^k$ 后在 $z \to a$ 处趋于非零有限值 $a_{-k}$。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`k 阶极点的极限等价条件（3.2）`,
                lhs: String.raw`z = a \text{ 为 } k \text{ 阶极点}`,
                rhs: String.raw`\lim_{z \to a} (z-a)^k f(z) = a_{-k} \neq 0`,
                full: String.raw`z = a \text{ 为 } f(z) \text{ 的 } k \text{ 阶极点} \iff \lim_{z \to a} (z-a)^k f(z) = a_{-k} \neq 0 \;\text{（有限值）}`,
                hint: String.raw`在套用高阶极点留数公式 (5.41) 前，务必先准确判断极点阶数 $k$，防止多算或少算导数。`
              }
            ]
          },
          {
            code: '3.3',
            title: String.raw`k位の零点（k 阶零点）`,
            examStatus: 'todai',
            examNote: String.raw`判定分母零点阶数基础`,
            summary: String.raw`若 $f(a) = 0$，且 $f(z)$ 在 $a$ 处泰勒展开中首个非零系数为 $a_k\;(k \ge 1)$（即 $f(a)=f'(a)=\cdots=f^{(k-1)}(a)=0,\; f^{(k)}(a)\neq 0$），则称 $z = a$ 为 $f(z)$ 的 $k$ 阶零点。`,
            formulas: [
              {
                eqNum: '(5.36)',
                name: String.raw`k 阶零点的泰勒展开形式`,
                lhs: String.raw`f(z)`,
                rhs: String.raw`a_k (z-a)^k + a_{k+1}(z-a)^{k+1} + \cdots \qquad (a_k \neq 0,\; k \ge 1)`,
                full: String.raw`f(z) = a_k (z-a)^k + a_{k+1}(z-a)^{k+1} + \cdots \qquad \bigl(a_k \neq 0,\; k \ge 1,\; |z-a| < R\bigr)`,
                hint: String.raw`等价于 $f(z) = (z-a)^k \varphi(z)$，其中 $\varphi(z)$ 在 $a$ 正则且 $\varphi(a) \neq 0$。`
              }
            ]
          },
          {
            code: '3.4',
            title: String.raw`零点と極の双対関係（零点与极点的倒数关系）`,
            examStatus: 'todai',
            examNote: String.raw`分式奇点阶数速判`,
            summary: String.raw`$f(z)$ 的 $k$ 阶零点恰好是其倒数 $1/f(z)$ 的 $k$ 阶极点；对于商 $g(z)/h(z)$，若分子为 $p$ 阶零点、分母为 $q$ 阶零点，当 $q > p$ 时为 $q - p$ 阶极点，当 $q \le p$ 时为可去奇点。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`零点与极点的等价关系（3.4）`,
                lhs: String.raw`z = a \text{ 为 } f(z) \text{ 的 } k \text{ 阶零点}`,
                rhs: String.raw`z = a \text{ 为 } \frac{1}{f(z)} \text{ 的 } k \text{ 阶极点}`,
                full: String.raw`z = a \text{ 为 } f(z) \text{ 的 } k \text{ 阶零点} \iff z = a \text{ 为 } \frac{1}{f(z)} \text{ 的 } k \text{ 阶极点}, \quad \lim_{z \to a} \frac{f(z)}{(z-a)^k} = a_k \neq 0`,
                hint: String.raw`如 $\frac{\sin z}{z^3}$：分子 $1$ 阶零点、分母 $3$ 阶零点，故 $z=0$ 为 $3-1=2$ 阶极点！`
              }
            ]
          }
        ]
      },
      {
        secCode: '§4',
        title: String.raw`有理型関数（亚纯函数）`,
        pdfPage: 128,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '4.1',
            title: String.raw`有理型関数と整関数の定義（亚纯函数与整函数）`,
            examStatus: 'todai',
            examNote: String.raw`术语与定积分定理前提`,
            summary: String.raw`除 $z = \infty$ 外在全有限复平面上除了极点没有任何其他奇点（即无本性奇点、无支点）的函数称为**亚纯函数（有理型関数）**；在全有限复平面上处处正则（无任何有限奇点）的函数称为**整函数（整関数）**。`,
            formulas: []
          }
        ]
      }
    ]
  },
  {
    chapterId: 'ch5-4',
    book: '数学II',
    module: 'M5',
    pdf: '演習_大学院入試問題_数学II_文字版.pdf',
    chapterTitle: String.raw`5編 第5–6章 留数与定積分への応用`,
    sections: [
      {
        secCode: '5.§1',
        title: String.raw`5. 留数 §1 留数の定義（留数的定义与计算）`,
        pdfPage: 128,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '1.1',
            title: String.raw`留数の積分定義（留数的积分定义）`,
            examStatus: 'todai',
            examNote: String.raw`留数基本定义`,
            summary: String.raw`若 $f(z)$ 在去心圆盘 $0 < |z - a| < R$ 内正则，则定义围绕 $a$ 正向小圆周积分除以 $2\pi i$ 为 $f(z)$ 在 $a$ 处的留数，记作 $\operatorname{Res}(f(z):a)$、$\operatorname{Res} f(a)$ 或 $\operatorname{Res}(a)$。`,
            formulas: [
              {
                eqNum: '(5.37)',
                name: String.raw`留数的积分定义`,
                lhs: String.raw`\operatorname{Res}\bigl(f(z):a\bigr)`,
                rhs: String.raw`\frac{1}{2\pi i}\oint_{|z-a|=r} f(z)\,dz \qquad (0 < r < R)`,
                full: String.raw`\frac{1}{2\pi i}\oint_{|z-a|=r} f(z)\,dz = \operatorname{Res}\bigl(f(z):a\bigr) \qquad (0 < r < R)`,
                hint: String.raw`当 $a$ 为可去奇点或正则点时，由柯西积分定理留数为 $0$。`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`ローラン展開の係数としての留数（洛朗展开负一次幂系数）`,
            examStatus: 'todai',
            examNote: String.raw`本性奇点与复合极点求留数万能法`,
            summary: String.raw`留数恰好等于 $f(z)$ 在点 $a$ 的洛朗展开 $\sum_{n=-\infty}^{\infty} a_n (z-a)^n$ 中 $(z-a)^{-1}$ 项的系数 $a_{-1}$。`,
            formulas: [
              {
                eqNum: '(5.38)',
                name: String.raw`留数与洛朗展开负一次幂系数的关系`,
                lhs: String.raw`\operatorname{Res}(f:a)`,
                rhs: String.raw`a_{-1}`,
                full: String.raw`\operatorname{Res}(f:a) = a_{-1}`,
                hint: String.raw`遇到本性奇点（如 $z^2 e^{1/z}$）或高阶极点求导太繁琐时，直接展开洛朗级数找 $(z-a)^{-1}$ 系数最稳最快！`
              }
            ]
          },
          {
            code: '1.3',
            title: String.raw`商の形 g(z)/h(z) の1位の極の留数（分式型一阶极点留数）`,
            examStatus: 'todai',
            examNote: String.raw`东大计算留数最常用捷径`,
            summary: String.raw`若 $f(z) = g(z)/h(z)$，其中 $g, h$ 在 $z=a$ 正则，且 $h(a) = 0,\; h'(a) \neq 0,\; g(a) \neq 0$，则 $a$ 为一阶极点，留数直接等于分子值除以分母导数值。`,
            formulas: [
              {
                eqNum: '(5.39)',
                name: String.raw`分式型一阶极点留数公式`,
                lhs: String.raw`\operatorname{Res}(f:a)`,
                rhs: String.raw`\frac{g(a)}{h'(a)}`,
                full: String.raw`f(z) = \frac{g(z)}{h(z)},\; h(a)=0,\; h'(a)\neq 0,\; g(a)\neq 0 \implies \operatorname{Res}(f:a) = \frac{g(a)}{h'(a)}`,
                hint: String.raw`处理 $f(z) = \frac{g(z)}{z^n + 1}$ 或分母含 $\sin z, \cos z$ 时极其神速，免去因式分解！`
              }
            ]
          },
          {
            code: '1.4',
            title: String.raw`1位の極の留数公式（一阶极点极限公式）`,
            examStatus: 'todai',
            examNote: String.raw`最基本留数公式`,
            summary: String.raw`若 $a$ 为 $f(z)$ 的一阶极点，则乘以 $(z-a)$ 后取极限即得留数。`,
            formulas: [
              {
                eqNum: '(5.40)',
                name: String.raw`一阶极点的留数公式`,
                lhs: String.raw`\operatorname{Res}(f:a)`,
                rhs: String.raw`\lim_{z \to a}(z-a)f(z)`,
                full: String.raw`\operatorname{Res}(f:a) = \lim_{z \to a}(z-a)f(z)`,
                hint: String.raw`当分母已分解为线性因子 $(z-a)(z-b)\cdots$ 时直接遮盖 $(z-a)$ 代入 $z=a$ 即可。`
              }
            ]
          },
          {
            code: '1.5',
            title: String.raw`k位の極の留数公式（k 阶极点留数公式）`,
            examStatus: 'todai',
            examNote: String.raw`东大高阶极点高频考点`,
            summary: String.raw`若 $a$ 为 $f(z)$ 的 $k$ 阶极点，则先乘以 $(z-a)^k$ 消去极点，求 $k-1$ 阶导数后取极限并除以 $(k-1)!$。`,
            formulas: [
              {
                eqNum: '(5.41)',
                name: String.raw`k 阶极点的留数公式`,
                lhs: String.raw`\operatorname{Res}(f:a)`,
                rhs: String.raw`\frac{1}{(k-1)!}\lim_{z \to a}\frac{d^{k-1}}{dz^{k-1}}\Bigl\{(z-a)^k f(z)\Bigr\}`,
                full: String.raw`\operatorname{Res}(f:a) = \frac{1}{(k-1)!}\lim_{z \to a}\frac{d^{k-1}}{dz^{k-1}}\Bigl\{(z-a)^k f(z)\Bigr\}`,
                hint: String.raw`最容易忘掉系数 $\frac{1}{(k-1)!}$！当 $k \ge 3$ 且函数形式复杂时，改用泰勒展开直接取系数 $a_{-1}$ 往往更不易算错。`
              }
            ]
          }
        ]
      },
      {
        secCode: '5.§2',
        title: String.raw`5. 留数 §2 留数定理（留数定理）`,
        pdfPage: 129,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '2.1',
            title: String.raw`留数定理（柯西留数定理）`,
            examStatus: 'todai',
            examNote: String.raw`东大第3问绝对核心`,
            summary: String.raw`设 $f(z)$ 在闭曲线 $C$ 围成的区域 $D$ 内除有限个孤立奇点 $a_1, a_2, \dots, a_n$ 外处处正则且在边界 $C$ 上正则，则沿 $C$ 正向（逆时针）积分一周等于 $2\pi i$ 乘以内部全部奇点留数之和。`,
            formulas: [
              {
                eqNum: '(5.42)',
                name: String.raw`留数定理（Cauchy Residue Theorem）`,
                lhs: String.raw`\oint_C f(z)\,dz`,
                rhs: String.raw`2\pi i \sum_{\nu=1}^{n} \operatorname{Res}(f:a_\nu)`,
                full: String.raw`\oint_C f(z)\,dz = 2\pi i \sum_{\nu=1}^{n} \operatorname{Res}(f:a_\nu)`,
                hint: String.raw`切记只加闭曲线 $C$ **内部**的奇点留数，且检查积分路径是否取逆时针正向！`
              }
            ]
          }
        ]
      },
      {
        secCode: '5.§3',
        title: String.raw`5. 留数 §3 無限遠点における留数（无穷远点处的留数）`,
        pdfPage: 129,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '3.1',
            title: String.raw`無限遠点の留数と全留数和の公式（无穷远点留数与留数总和定理）`,
            examStatus: 'todai',
            examNote: String.raw`内部极点极多时的救命奇招`,
            summary: String.raw`记闭曲线 $C$ 内部奇点留数为 $A_1,\dots,A_n$，外部有限奇点留数为 $B_1,\dots,B_m$，无穷远点留数为 $B = \operatorname{Res}(f:\infty)$（在 $z=\infty$ 为简单展开情形时 $B = -\lim_{z\to\infty} z f(z)$，一般定义 $B = -\operatorname{Res}_{w=0}\!\bigl[\frac{1}{w^2}f(\frac{1}{w})\bigr]$），则扩充复平面上全部留数之和为零。`,
            formulas: [
              {
                eqNum: '(5.43)',
                name: String.raw`扩充复平面总留数和为零定理`,
                lhs: String.raw`\sum_{i=1}^{n} A_i + \sum_{j=1}^{m} B_j + B`,
                rhs: String.raw`0`,
                full: String.raw`\sum_{i=1}^{n} A_i + \sum_{j=1}^{m} B_j + B = 0, \qquad B = \operatorname{Res}(f:\infty) = -\operatorname{Res}_{w=0}\!\left(\frac{1}{w^2}f\!\left(\frac{1}{w}\right)\right)`,
                hint: String.raw`当围道 $C$ 内部包含大量极点（如 $\oint_{|z|=2}\frac{dz}{z^{10}-1}$），直接算外部与 $\infty$ 处留数取负号：$\sum A_i = -\sum B_j - B$，一秒出答案！`
              }
            ]
          }
        ]
      },
      {
        secCode: '6.§1',
        title: String.raw`6. 定積分への応用 §1 有理型関数の場合（亚纯函数型实定积分）`,
        pdfPage: 129,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '1.1',
            title: String.raw`有理型関数の実軸広義積分（一般亚纯函数实轴积分）`,
            examStatus: 'todai',
            examNote: String.raw`上半圆围道标准模板`,
            summary: String.raw`若 $f(z)$ 满足：(i) 在上半平面 $\operatorname{Im} z > 0$ 除有限个极点 $\alpha_1,\dots,\alpha_\nu$ 外正则；(ii) 实轴上无极点；(iii) 当 $R\to\infty$ 时对 $0\le\theta\le\pi$ 一致有 $Rf(Re^{i\theta})\to 0$，则实轴广义积分等于 $2\pi i$ 倍上半平面全部留数之和。`,
            formulas: [
              {
                eqNum: '(5.44)',
                name: String.raw`上半圆围道计算实轴广义积分`,
                lhs: String.raw`\int_{-\infty}^{\infty} f(x)\,dx`,
                rhs: String.raw`2\pi i \sum_{k=1}^{\nu} \operatorname{Res}(f:\alpha_k)`,
                full: String.raw`\int_{-\infty}^{\infty} f(x)\,dx = 2\pi i \sum_{k=1}^{\nu} \operatorname{Res}(f:\alpha_k) \qquad (\operatorname{Im}\alpha_k > 0)`,
                hint: String.raw`考试书写必须明确验证大上半圆弧 $C_R$ 上积分随 $R\to\infty$ 趋于 $0$（利用 ML 不等式）。`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`有理関数の無限区間定積分（有理函数实轴广义积分）`,
            examStatus: 'todai',
            examNote: String.raw`东大最经典送分题型`,
            summary: String.raw`设 $f(x) = P(x)/Q(x)$ 为 $m$ 次多项式除以 $n$ 次多项式，若：(i) 对一切实数 $x$ 有 $Q(x)\neq 0$；(ii) 分母次数比分子至少高 2（$n \ge m + 2$）；(iii) $\alpha_1,\dots,\alpha_\nu$ 为上半平面 $\operatorname{Im} z > 0$ 中的全部极点，则自动满足 1.1 的全部条件。`,
            formulas: [
              {
                eqNum: '(5.45)',
                name: String.raw`有理函数实轴积分留数公式`,
                lhs: String.raw`\int_{-\infty}^{\infty} \frac{P(x)}{Q(x)}\,dx`,
                rhs: String.raw`2\pi i \sum_{k=1}^{\nu} \operatorname{Res}(f:\alpha_k)`,
                full: String.raw`\int_{-\infty}^{\infty} f(x)\,dx = 2\pi i \sum_{k=1}^{\nu} \operatorname{Res}(f:\alpha_k) \qquad \bigl(f=\frac{P}{Q},\; \deg Q \ge \deg P + 2\bigr)`,
                hint: String.raw`若 $f(x)$ 为偶函数，则 $\int_0^{\infty} f(x)\,dx = \frac{1}{2}\int_{-\infty}^{\infty} f(x)\,dx$。`
              }
            ]
          },
          {
            code: '1.3',
            title: String.raw`メリン変換型積分（梅林变换型 / 钥匙孔围道积分）`,
            examStatus: 'todai',
            examNote: String.raw`东大区分度高频压轴围道（支割线/钥匙孔）`,
            summary: String.raw`设 $f(x) = P(x)/Q(x)$（$n \ge m+2$）满足：(i) 在 $z=0$ 正则或至多有一阶极点；(ii) 正实轴上无极点；(iii) $\alpha_1,\dots,\alpha_\nu$ 为 $z^a f(z)$ 除原点外的全部极点；(iv) $0 < a < 1$。沿正实轴作支割线取钥匙孔围道（$0 \le \arg z < 2\pi$），可得梅林变换型实积分公式。`,
            formulas: [
              {
                eqNum: '(5.46)',
                name: String.raw`梅林变换型积分公式（メリン変換型）`,
                lhs: String.raw`\int_{0}^{\infty} x^a f(x)\,dx`,
                rhs: String.raw`\frac{2\pi i}{1 - e^{2\pi a i}} \sum_{k=1}^{\nu} \operatorname{Res}\bigl(z^a f(z):\alpha_k\bigr)`,
                full: String.raw`\int_{0}^{\infty} x^a f(x)\,dx = \frac{2\pi i}{1 - e^{2\pi a i}} \sum_{k=1}^{\nu} \operatorname{Res}\bigl(z^a f(z):\alpha_k\bigr) \qquad (0 < a < 1)`,
                hint: String.raw`计算 $\alpha_k^a = e^{a(\ln|\alpha_k|+i\arg\alpha_k)}$ 时，辐角必须严格取支割线对应的 $0 < \arg\alpha_k < 2\pi$（例如 $-1 = e^{i\pi}$，绝不能取 $e^{-i\pi}$）！`
              }
            ]
          }
        ]
      },
      {
        secCode: '6.§2',
        title: String.raw`6. 定積分への応用 §2 三角関数（複素指数）を含む場合（含三角/复指数的实积分）`,
        pdfPage: 130,
        examStatus: 'todai',
        examNote: String.raw`东大第3问核心保险（东北大不考，稳住前4模块后推荐攻克）`,
        items: [
          {
            code: '2.1',
            title: String.raw`複素指数関数を含む広義積分（傅里叶型实积分，一般情形）`,
            examStatus: 'todai',
            examNote: String.raw`傅里叶逆变换与东大第3/5问联动`,
            summary: String.raw`若 $f(z)$ 在上半平面仅含有限极点 $\alpha_1,\dots,\alpha_\nu$、实轴无极点、$R\to\infty$ 时在上半圆弧满足衰减条件（如 $Rf(Re^{i\theta})\to 0$，实际上由约旦引理只需 $f(Re^{i\theta})\to 0$ 一致成立）且 $t > 0$，则可由上半平面留数计算傅里叶型积分。`,
            formulas: [
              {
                eqNum: '(5.47)',
                name: String.raw`含复指数函数的广义实积分`,
                lhs: String.raw`\int_{-\infty}^{\infty} e^{itx} f(x)\,dx`,
                rhs: String.raw`2\pi i \sum_{k=1}^{\nu} \operatorname{Res}\bigl(e^{itz}f(z):\alpha_k\bigr)`,
                full: String.raw`\int_{-\infty}^{\infty} e^{itx} f(x)\,dx = 2\pi i \sum_{k=1}^{\nu} \operatorname{Res}\bigl(e^{itz}f(z):\alpha_k\bigr) \qquad (t > 0,\; \operatorname{Im}\alpha_k > 0)`,
                hint: String.raw`若 $t < 0$，则 $|e^{itz}| = e^{-ty}$ 在下半平面衰减，必须改取下半圆顺时针围道（留数和前乘 $-2\pi i$）！`
              }
            ]
          },
          {
            code: '2.2',
            title: String.raw`有理関数と複素指数関数の積分（有理函数乘复指数，约旦引理条件）`,
            examStatus: 'todai',
            examNote: String.raw`东大高频考点（仅需分母次数比分子高 1）`,
            summary: String.raw`对有理函数 $f(x) = P(x)/Q(x)$，实轴上 $Q(x)\neq 0$ 且 $t > 0$ 时，因有约旦引理保护，只需分母次数比分子高 1（$n \ge m + 1$，比 (5.45) 放宽一阶）即可使上半圆弧积分趋于 $0$。`,
            formulas: [
              {
                eqNum: '(5.48)',
                name: String.raw`有理函数乘复指数积分（约旦引理型）`,
                lhs: String.raw`\int_{-\infty}^{\infty} e^{itx} \frac{P(x)}{Q(x)}\,dx`,
                rhs: String.raw`2\pi i \sum_{k=1}^{\nu} \operatorname{Res}\bigl(e^{itz}f(z):\alpha_k\bigr)`,
                full: String.raw`\int_{-\infty}^{\infty} e^{itx} f(x)\,dx = 2\pi i \sum_{k=1}^{\nu} \operatorname{Res}\bigl(e^{itz}f(z):\alpha_k\bigr) \qquad \bigl(t > 0,\; \deg Q \ge \deg P + 1\bigr)`,
                hint: String.raw`利用 $\sin\theta \ge \frac{2}{\pi}\theta\;(0\le\theta\le\frac{\pi}{2})$ 可证明大圆弧积分 $\le \frac{\pi M_R}{t}\to 0$，即约旦引理。`
              }
            ]
          },
          {
            code: '2.3',
            title: String.raw`cos・sin を含む広義積分（余弦与正弦傅里叶型实积分）`,
            examStatus: 'todai',
            examNote: String.raw`严禁直接代入 cos(tz) 或 sin(tz)，须化为指数取实虚部`,
            summary: String.raw`在满足 2.1 或 2.2 条件下（且 $f(x)$ 在实轴上取实值），分别取复积分结果 (5.47)/(5.48) 的实部与虚部即得含 $\cos tx$ 与 $\sin tx$ 的实积分。`,
            formulas: [
              {
                eqNum: '(5.49)',
                name: String.raw`含 cos(tx) 的广义实积分`,
                lhs: String.raw`\int_{-\infty}^{\infty} f(x)\cos tx\,dx`,
                rhs: String.raw`\operatorname{Re}\!\left\{2\pi i \sum_{k=1}^{\nu}\operatorname{Res}\bigl(e^{itz}f(z):\alpha_k\bigr)\right\}`,
                full: String.raw`\int_{-\infty}^{\infty} f(x)\cos tx\,dx = \operatorname{Re}\!\left\{2\pi i \sum_{k=1}^{\nu}\operatorname{Res}\bigl(e^{itz}f(z):\alpha_k\bigr)\right\} \qquad (t > 0)`,
                hint: String.raw`绝不能直接把被积函数写成 $f(z)\cos tz$，因为 $\cos tz$ 在上下半平面都会指数爆炸！必须先换 $e^{itz}$ 再取实部。`
              },
              {
                eqNum: '(5.50)',
                name: String.raw`含 sin(tx) 的广义实积分`,
                lhs: String.raw`\int_{-\infty}^{\infty} f(x)\sin tx\,dx`,
                rhs: String.raw`\operatorname{Im}\!\left\{2\pi i \sum_{k=1}^{\nu}\operatorname{Res}\bigl(e^{itz}f(z):\alpha_k\bigr)\right\}`,
                full: String.raw`\int_{-\infty}^{\infty} f(x)\sin tx\,dx = \operatorname{Im}\!\left\{2\pi i \sum_{k=1}^{\nu}\operatorname{Res}\bigl(e^{itz}f(z):\alpha_k\bigr)\right\} \qquad (t > 0)`,
                hint: String.raw`典型如狄利克雷积分 $\int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}$，需结合 (5.52) 绕原点小半圆凹口。`
              }
            ]
          },
          {
            code: '2.4',
            title: String.raw`三角有理関数の定積分（单位圆围道积分）`,
            examStatus: 'todai',
            examNote: String.raw`东大经典高分题型`,
            summary: String.raw`对 $[0, 2\pi]$ 上 $\cos\theta, \sin\theta$ 的有理函数积分，令 $z = e^{i\theta}$ 转化为单位圆 $|z| = 1$ 上的正向复围道积分，只需计算单位圆**内部** $|z| < 1$ 的极点留数之和。`,
            formulas: [
              {
                eqNum: '(5.51)',
                name: String.raw`三角有理函数化为单位圆留数积分`,
                lhs: String.raw`\int_{0}^{2\pi} f(\cos\theta,\sin\theta)\,d\theta`,
                rhs: String.raw`\oint_{|z|=1} f\!\left(\frac{z+z^{-1}}{2},\frac{z-z^{-1}}{2i}\right)\frac{dz}{iz} = 2\pi i \sum_{|z_k|<1}\operatorname{Res}\bigl(F(z):z_k\bigr)`,
                full: String.raw`\int_{0}^{2\pi} f(\cos\theta,\sin\theta)\,d\theta = \oint_{|z|=1} f\!\left(\frac{z+z^{-1}}{2},\frac{z-z^{-1}}{2i}\right)\frac{dz}{iz} = 2\pi i \sum_{|z_k|<1}\operatorname{Res}\bigl(F(z):z_k\bigr)`,
                hint: String.raw`记住三个代换：$\cos\theta=\frac{z+z^{-1}}{2},\;\sin\theta=\frac{z-z^{-1}}{2i},\;d\theta=\frac{dz}{iz}$；最容易忘掉 $d\theta$ 里的 $\frac{1}{iz}$！`
              }
            ]
          },
          {
            code: '2.5',
            title: String.raw`1位の極を迂回する小円弧積分（小圆弧引理 / 凹口围道）`,
            examStatus: 'todai',
            examNote: String.raw`处理实轴极点与柯西主值必背`,
            summary: String.raw`以一阶极点 $a$ 为圆心、半径 $\rho$ 取圆弧 $C_\rho$，设 $C_\rho$ 对圆心 $a$ 所张圆心角 $\alpha_\rho \to \alpha \in [0, 2\pi]$，当沿 $C_\rho$ 绕 $a$ **负向（顺时针）**积分时，其极限与圆心角成正比。`,
            formulas: [
              {
                eqNum: '(5.52)',
                name: String.raw`绕一阶极点的小圆弧引理`,
                lhs: String.raw`\lim_{\rho \to 0}\int_{C_\rho} f(z)\,dz`,
                rhs: String.raw`-\alpha i \operatorname{Res}(f:a)`,
                full: String.raw`\lim_{\rho \to 0}\int_{C_\rho} f(z)\,dz = -\alpha i \operatorname{Res}(f:a) \qquad (C_\rho \text{ 绕 } a \text{ 负向/顺时针张角 }\alpha)`,
                hint: String.raw`仅对**1 阶极点**成立！常见上半圆凹口从左向右绕实轴极点为顺时针半圆（$\alpha=\pi$），贡献 $-\pi i\operatorname{Res}(f:a)$；若逆时针绕则符号为 $+\alpha i\operatorname{Res}(f:a)$。`
              }
            ]
          }
        ]
      }
    ]
  },
  {
    chapterId: 'ch5-5',
    book: '数学II',
    module: 'M5',
    pdf: '演習_大学院入試問題_数学II_文字版.pdf',
    chapterTitle: String.raw`5編 第7章 等角写像`,
    sections: [
      {
        secCode: '§1',
        title: String.raw`写像と等角写像（映射与保角映射）`,
        pdfPage: 177,
        examStatus: 'optional',
        examNote: String.raw`东大低频选看（有余力再看莫比乌斯变换，东北大不考）`,
        items: [
          {
            code: '1.1',
            title: String.raw`写像の定義（复平面间的映射）`,
            examStatus: 'optional',
            examNote: String.raw`选看基础定义`,
            summary: String.raw`若复变函数 $w = f(z)$ 在 $z = x + iy$ 平面的区域 $D$ 与 $w = u + iv$ 平面的区域 $D'$ 之间建立一对一对应，则称 $w = f(z)$ 为从 $z$ 平面到 $w$ 平面的映射（或变换）。`,
            formulas: []
          },
          {
            code: '1.2',
            title: String.raw`等角写像の定義（保角映射）`,
            examStatus: 'optional',
            examNote: String.raw`保角充分条件：正则且 f'(z_0) ≠ 0`,
            summary: String.raw`设 $C_1, C_2$ 为过点 $z_0$ 的两条光滑曲线，$\Gamma_1, \Gamma_2$ 为其在 $w = f(z)$ 下的像；若 $C_1, C_2$ 在 $z_0$ 的切线夹角与 $\Gamma_1, \Gamma_2$ 在 $w_0 = f(z_0)$ 的切线夹角大小与**方向**皆相等，则称该映射在 $z_0$ 处为**等角写像（保角映射）**。当 $f(z)$ 在 $z_0$ 正则且 $f'(z_0) \neq 0$ 时必保角。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`保角映射的导数判定条件`,
                lhs: String.raw`f(z)\text{ 在 }z_0\text{ 处保角}`,
                rhs: String.raw`f(z)\text{ 在 }z_0\text{ 正则且 }f'(z_0)\neq 0`,
                full: String.raw`f(z)\text{ 在 }z_0\text{ 正则且 }f'(z_0) \neq 0 \implies w = f(z)\text{ 在 }z_0\text{ 为保角映射（伸缩率 }|f'(z_0)|,\text{ 旋转角 }\arg f'(z_0)\text{）}`,
                hint: String.raw`若 $f'(z_0) = 0$ 则角度会被倍增，不再保角。`
              }
            ]
          },
          {
            code: '1.3',
            title: String.raw`1次変換（メービウス変換，含 1.3.1–1.3.3）`,
            examStatus: 'optional',
            examNote: String.raw`东大选看重点：莫比乌斯变换与三点定映射`,
            summary: String.raw`一次分式变换（莫比乌斯变换）具有三大核心性质：1.3.1 除 $z = -d/c$ 与 $\infty$ 外处处保角，是扩充复平面（黎曼球面）到自身的双射；1.3.2 保持四点**交比（非調和比）不变**，故任给三点像即可唯一确定变换；1.3.3 **保圆性（円円対応）**：将圆或直线映为圆或直线。`,
            formulas: [
              {
                eqNum: '(5.53)',
                name: String.raw`一次分式变换（莫比乌斯变换）`,
                lhs: String.raw`w`,
                rhs: String.raw`\frac{az + b}{cz + d} \qquad (ad - bc \neq 0)`,
                full: String.raw`w = \frac{az + b}{cz + d} \qquad (ad - bc \neq 0)`,
                hint: String.raw`记忆套路：判断像区域只需找边界上三点确定像圆/直线，再代入区域内一个测试点确定内外部！`
              },
              {
                eqNum: '',
                name: String.raw`交比不变性（1.3.2 非調和比不変）`,
                lhs: String.raw`\frac{w_1 - w_3}{w_1 - w_4} : \frac{w_2 - w_3}{w_2 - w_4}`,
                rhs: String.raw`\frac{z_1 - z_3}{z_1 - z_4} : \frac{z_2 - z_3}{z_2 - z_4}`,
                full: String.raw`\frac{w_1 - w_3}{w_1 - w_4} : \frac{w_2 - w_3}{w_2 - w_4} = \frac{z_1 - z_3}{z_1 - z_4} : \frac{z_2 - z_3}{z_2 - z_4}`,
                hint: String.raw`已知三组对应点 $(z_1,z_2,z_3)\mapsto(w_1,w_2,w_3)$ 时，令 $z_4=z,\;w_4=w$ 即可直接写出莫比乌斯变换。`
              }
            ]
          },
          {
            code: '1.4',
            title: String.raw`2次変換（ジューコフスキー変換 / 茹科夫斯基变换）`,
            examStatus: 'optional',
            examNote: String.raw`选看：流体力学翼型映射经典例子`,
            summary: String.raw`茹科夫斯基变换的奇点为 $z = 0, \pm k, \infty$（对应 $w = \infty, \pm 2k, \infty$），逆变换 $z = \frac{1}{2}(w \pm \sqrt{w^2-4k^2})$ 二值对应。典型像：(i) 圆 $z = f e^{i\theta}\;(f>k)$ 映为椭圆 $\frac{\xi^2}{a^2}+\frac{\eta^2}{b^2}=1$（$a=f+k^2/f,\; b=f-k^2/f$）；(ii) 圆 $|z|=k$ 映为实轴线段 $\xi = 2k\cos\theta,\; \eta = 0$；(iii) 过 $z=k$ 且包含 $z=-k$ 的圆 $|z-z_0|=r$ 映为在 $w=2k$ 有尖点的翼型。`,
            formulas: [
              {
                eqNum: '(5.54)',
                name: String.raw`茹科夫斯基变换（ジューコフスキー変換）`,
                lhs: String.raw`w`,
                rhs: String.raw`z + \frac{k^2}{z}, \qquad \frac{w - 2k}{w + 2k} = \left(\frac{z - k}{z + k}\right)^2`,
                full: String.raw`w = z + \frac{k^2}{z} \iff \frac{w - 2k}{w + 2k} = \left(\frac{z - k}{z + k}\right)^2`,
                hint: String.raw`令 $w = \xi + i\eta$ 并代入 $z = re^{i\theta}$ 展开实虚部，即可立刻得出椭圆与线段方程。`
              }
            ]
          },
          {
            code: '1.5',
            title: String.raw`シュヴァルツ・クリストッフェル変換（施瓦茨-克里斯托费尔变换）`,
            examStatus: 'optional',
            examNote: String.raw`低频选看：上半平面映为多边形内部`,
            summary: String.raw`在 $z$ 平面实轴上取 $a_1 < a_2 < \cdots < a_n$，正数 $\alpha_k \in (0, 2)$ 满足 $\sum_{k=1}^{n} \alpha_k = n - 2$，$C, C'$ 为任意复常数。该积分变换将 $z$ 平面上半平面保角映射为 $w$ 平面中以 $b_k = w(a_k)$ 为顶点、内角依次为 $\alpha_k \pi$ 的 $n$ 边形内部。`,
            formulas: [
              {
                eqNum: '(5.55)',
                name: String.raw`施瓦茨-克里斯托费尔变换公式`,
                lhs: String.raw`w(z)`,
                rhs: String.raw`C\int \prod_{k=1}^{n}(z - a_k)^{\alpha_k - 1}\,dz + C'`,
                full: String.raw`w = C\int \prod_{k=1}^{n}(z - a_k)^{\alpha_k - 1}\,dz + C' \qquad \left(0 < \alpha_k < 2,\; \sum_{k=1}^{n}\alpha_k = n - 2\right)`,
                hint: String.raw`指数 $\alpha_k - 1$ 对应外转角 $(1-\alpha_k)\pi$；当一个顶点位于 $z=\infty$ 时，乘积中只需保留其余 $n-1$ 个有限实点 $a_k$。`
              }
            ]
          }
        ]
      }
    ]
  }
];
