window.MATH_CATALOG = window.MATH_CATALOG || {};
window.MATH_CATALOG['M2'] = [
  // =========================================================================
  // 2編 第1章 微分 (ch2-1)
  // =========================================================================
  {
    chapterId: 'ch2-1',
    book: '数学I',
    module: 'M2',
    pdf: '演習_大学院入試問題_数学I_文字版.pdf',
    chapterTitle: String.raw`2編 第1章 微分`,
    sections: [
      {
        secCode: '§1',
        title: String.raw`関数の極限と連続性（函数极限与连续性）`,
        pdfPage: 115,
        examStatus: 'must',
        examNote: String.raw`两校核心基础必考`,
        items: [
          {
            code: '1.1',
            title: String.raw`関数の極限（函数极限与四则运算）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`$\varepsilon$-$\delta$ 语言定义：$\lim_{x\to a} f(x)=\alpha \iff \forall \varepsilon>0,\ \exists \delta>0,\ 0<|x-a|<\delta \implies |f(x)-\alpha|<\varepsilon$。当 $\lim_{x\to a}f(x)=\alpha,\ \lim_{x\to a}g(x)=\beta$ 时，和、差、积、商（$\beta\ne 0$）的极限分别等于对应极限的和、差、积、商。`,
            formulas: [
              {
                eqNum: '(2.1)',
                name: String.raw`函数极限的和差与乘积法则`,
                lhs: String.raw`\lim_{x\to a}\{f(x)\pm g(x)\},\quad \lim_{x\to a}f(x)g(x)`,
                rhs: String.raw`\alpha\pm\beta,\quad \alpha\beta`,
                full: String.raw`\lim_{x\to a}\{f(x)\pm g(x)\}=\alpha\pm\beta,\quad \lim_{x\to a}f(x)g(x)=\alpha\beta`,
                hint: String.raw`前提是 $f(x)\to\alpha,\ g(x)\to\beta$ 各自收敛到有限值`
              },
              {
                eqNum: '(2.1)',
                name: String.raw`函数极限的商法则`,
                lhs: String.raw`\lim_{x\to a}\frac{f(x)}{g(x)}`,
                rhs: String.raw`\frac{\alpha}{\beta}\quad (\beta\ne 0)`,
                full: String.raw`\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{\alpha}{\beta}\quad (\beta\ne 0)`,
                hint: String.raw`分母极限 $\beta\ne 0$ 时直接相除；若为 $0/0$ 则需约分、洛必达或泰勒展开`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`関数の有界性と連続性（函数的有界性与连续性）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`若存在常数 $M$ 使 $|f(x)|\le M$ 对任意 $x$ 成立，则称 $f(x)$ 有界；若 $\lim_{x\to a}f(x)=f(a)$，则称 $f(x)$ 在 $x=a$ 处连续。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`函数在一点连续的定义`,
                lhs: String.raw`\lim_{x\to a} f(x)`,
                rhs: String.raw`f(a)`,
                full: String.raw`\lim_{x\to a} f(x) = f(a)`,
                hint: String.raw`极限存在、函数值有定义且两者相等`
              }
            ]
          },
          {
            code: '1.3',
            title: String.raw`重要な極限値（重要基本极限）`,
            examStatus: 'must',
            examNote: String.raw`高频必背`,
            summary: String.raw`微积分求极限的核心基准，包括三角极限、自然常数 $e$ 定义、指数/幂/对数增长阶比较、对数极限及 $x^x$ 极限。`,
            formulas: [
              {
                eqNum: '(2.2)',
                name: String.raw`重要极限：正弦比值`,
                lhs: String.raw`\lim_{x\to 0}\frac{\sin x}{x}`,
                rhs: String.raw`1`,
                full: String.raw`\lim_{x\to 0}\frac{\sin x}{x}=1`,
                hint: String.raw`$x\to 0$ 时 $\sin x \sim x$`
              },
              {
                eqNum: '(2.2)',
                name: String.raw`重要极限：自然常数 $e$`,
                lhs: String.raw`\lim_{x\to \pm\infty}\left(1+\frac{1}{x}\right)^x`,
                rhs: String.raw`e`,
                full: String.raw`\lim_{x\to \pm\infty}\left(1+\frac{1}{x}\right)^x=e`,
                hint: String.raw`等价形式 $\lim_{t\to 0}(1+t)^{1/t}=e$`
              },
              {
                eqNum: '(2.2)',
                name: String.raw`重要极限：指数快于任意幂函数`,
                lhs: String.raw`\lim_{x\to +\infty}\frac{x^\alpha}{e^x}\quad (\alpha>0)`,
                rhs: String.raw`0`,
                full: String.raw`\lim_{x\to +\infty}\frac{x^\alpha}{e^x}=0\quad (\alpha>0)`,
                hint: String.raw`无穷大增长阶：$e^x \gg x^\alpha \gg \log x$`
              },
              {
                eqNum: '(2.2)',
                name: String.raw`重要极限：幂函数快于对数函数`,
                lhs: String.raw`\lim_{x\to +\infty}\frac{x^\alpha}{\log x}\quad (\alpha>0)`,
                rhs: String.raw`+\infty`,
                full: String.raw`\lim_{x\to +\infty}\frac{x^\alpha}{\log x}=+\infty\quad (\alpha>0)`,
                hint: String.raw`对任意 $\alpha>0$，对数增长慢于任意正幂`
              },
              {
                eqNum: '(2.2)',
                name: String.raw`重要极限：对数等价无穷小`,
                lhs: String.raw`\lim_{x\to 0}\frac{\log(1+x)}{x}`,
                rhs: String.raw`1`,
                full: String.raw`\lim_{x\to 0}\frac{\log(1+x)}{x}=1`,
                hint: String.raw`由 $\log(1+x)^{1/x}\to\log e=1$ 得来`
              },
              {
                eqNum: '(2.2)',
                name: String.raw`重要极限：$x^x$ 右极限`,
                lhs: String.raw`\lim_{x\to +0} x^x`,
                rhs: String.raw`1`,
                full: String.raw`\lim_{x\to +0} x^x=1`,
                hint: String.raw`写为 $e^{x\log x}$，利用 $\lim_{x\to+0} x\log x=0$`
              }
            ]
          },
          {
            code: '1.4',
            title: String.raw`無限小とランダウの記号（无穷小与朗道记号）`,
            examStatus: 'must',
            examNote: String.raw`泰勒展开与渐近分析必备`,
            summary: String.raw`若 $\lim_{x\to a}\frac{u}{v^n}$ 为非零有限值，称 $u$ 为 $v$ 的 $n$ 阶无穷小。大 $O$ 记号表示同阶或更高阶，小 $o$ 记号表示严格高阶无穷小。`,
            formulas: [
              {
                eqNum: '(2.3)',
                name: String.raw`朗道大 $O$ 记号`,
                lhs: String.raw`\left|\frac{f(x)}{g(x)}\right|\le C\ (C>0)`,
                rhs: String.raw`f(x)=O(g(x))`,
                full: String.raw`\left|\frac{f(x)}{g(x)}\right|\le C\ (C>0)\iff f(x)=O(g(x))`,
                hint: String.raw`比值有界即大 $O$`
              },
              {
                eqNum: '(2.3)',
                name: String.raw`朗道小 $o$ 记号`,
                lhs: String.raw`\lim_{x\to a}\frac{f(x)}{g(x)}=0`,
                rhs: String.raw`f(x)=o(g(x))`,
                full: String.raw`\lim_{x\to a}\frac{f(x)}{g(x)}=0\iff f(x)=o(g(x))`,
                hint: String.raw`比值趋于 $0$ 即高阶无穷小小 $o$`
              }
            ]
          },
          {
            code: '1.5',
            title: String.raw`中間値の定理（介值定理）`,
            examStatus: 'must',
            examNote: String.raw`存在性证明常用`,
            summary: String.raw`若 $f(x)$ 在闭区间 $[a,b]$ 上连续且 $f(a)\ge f(b)$，则对任意满足 $f(a)\ge\alpha\ge f(b)$ 的 $\alpha$，至少存在一点 $\xi\in(a,b)$ 使 $f(\xi)=\alpha$（$f(a)\le f(b)$ 时同理）。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`介值定理结论`,
                lhs: String.raw`f\in C[a,b],\ \alpha\text{ 介于 }f(a)\text{ 与 }f(b)\text{ 之间}`,
                rhs: String.raw`\exists\,\xi\in(a,b),\ f(\xi)=\alpha`,
                full: String.raw`\exists\,\xi\in(a,b)\ \text{s.t.}\ f(\xi)=\alpha`,
                hint: String.raw`特别地 $f(a)f(b)<0$ 时必有零点`
              }
            ]
          },
          {
            code: '1.6',
            title: String.raw`最大値・最小値の定理（最值定理）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`在闭区间 $[a,b]$ 上连续的函数 $f(x)$，在该区间上必定取得最大值与最小值。`,
            formulas: []
          },
          {
            code: '1.7',
            title: String.raw`逆関数（反函数）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`由 $y=f(x)$ 解出 $x=F(y)\equiv f^{-1}(y)$，称 $y=f^{-1}(x)$ 为反函数；两者图像关于直线 $y=x$ 对称。`,
            formulas: []
          }
        ]
      },
      {
        secCode: '§2',
        title: String.raw`微分法（微分法与导数公式）`,
        pdfPage: 116,
        examStatus: 'must',
        examNote: String.raw`全部微积分计算底座`,
        items: [
          {
            code: '2.1',
            title: String.raw`導関数（导数与微分系数）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`若差商极限存在且有限，称 $f(x)$ 在 $x=a$ 处可微，极限值 $f'(a)$ 为微分系数；区间上各点微分系数构成导函数 $f'(x)$。`,
            formulas: [
              {
                eqNum: '(2.4)',
                name: String.raw`导数（微分系数）定义`,
                lhs: String.raw`f'(a)`,
                rhs: String.raw`\lim_{x\to a}\frac{f(x)-f(a)}{x-a}=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}`,
                full: String.raw`f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}=A\ (A\ne\pm\infty)`,
                hint: String.raw`判断分段点可微性必须回归定义验证左右导数相等`
              }
            ]
          },
          {
            code: '2.2',
            title: String.raw`接線と法線（切线与法线方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`曲线 $y=f(x)$ 在点 $(a,f(a))$ 处的切线斜率为 $f'(a)$，法线斜率为 $-1/f'(a)$。`,
            formulas: [
              {
                eqNum: '(2.5)',
                name: String.raw`切线与法线方程`,
                lhs: String.raw`\text{接線 / 法線 at }(a,f(a))`,
                rhs: String.raw`y-f(a)=f'(a)(x-a),\quad y-f(a)=-\frac{1}{f'(a)}(x-a)`,
                full: String.raw`\text{接線: }y-f(a)=f'(a)(x-a),\qquad \text{法線: }y-f(a)=-\frac{1}{f'(a)}(x-a)`,
                hint: String.raw`切线与法线斜率之积为 $-1$`
              }
            ]
          },
          {
            code: '2.3',
            title: String.raw`ニュートン法（牛顿迭代法求方程根）`,
            examStatus: 'optional',
            examNote: String.raw`数值近似法，了解原理即可`,
            summary: String.raw`在 $(x_k,f(x_k))$ 处作切线求其与 $x$ 轴交点 $x_{k+1}$，迭代逼近非线性或高次方程 $f(x)=0$ 的实根。`,
            formulas: [
              {
                eqNum: '(2.6)',
                name: String.raw`牛顿迭代公式`,
                lhs: String.raw`x_{k+1}`,
                rhs: String.raw`x_k-\frac{f(x_k)}{f'(x_k)}\quad (k=1,2,\dots)`,
                full: String.raw`x_{k+1}=x_k-\frac{f(x_k)}{f'(x_k)}\quad (k=1,2,\dots)`,
                hint: String.raw`切线方程 $0-f(x_k)=f'(x_k)(x_{k+1}-x_k)$ 直接解出`
              }
            ]
          },
          {
            code: '2.4',
            title: String.raw`基本的性質（求导四则运算法则）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`可微函数满足线性性、乘积法则与商法则。`,
            formulas: [
              {
                eqNum: '(2.7)',
                name: String.raw`求导四则运算法则`,
                lhs: String.raw`(cf)',\ (f\pm g)',\ (fg)',\ \left(\frac{f}{g}\right)'`,
                rhs: String.raw`cf',\ f'\pm g',\ f'g+fg',\ \frac{f'g-fg'}{g^2}\ (g\ne 0)`,
                full: String.raw`(cf)'=cf',\ (f\pm g)'=f'\pm g',\ (fg)'=f'g+fg',\ \left(\frac{f}{g}\right)'=\frac{f'g-fg'}{g^2}\ (g\ne 0)`,
                hint: String.raw`商的求导记住“上导下不导减上不导下导，除以分母平方”`
              }
            ]
          },
          {
            code: '2.5',
            title: String.raw`合成関数の微分（复合函数链式法则）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`设 $y=f(t),\ t=\varphi(x)$，复合函数导数为各层导数之积。`,
            formulas: [
              {
                eqNum: '(2.8)',
                name: String.raw`复合函数求导（链式法则）`,
                lhs: String.raw`\frac{dy}{dx}`,
                rhs: String.raw`\frac{dy}{dt}\frac{dt}{dx}`,
                full: String.raw`\frac{dy}{dx}=\frac{dy}{dt}\frac{dt}{dx}`,
                hint: String.raw`逐层由外向内求导相乘`
              }
            ]
          },
          {
            code: '2.6',
            title: String.raw`助変数で表わされた関数（参数方程求导）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`由参数方程 $x=\varphi(t),\ y=\psi(t)$ 确定的函数导数等于 $y$ 对 $t$ 导数除以 $x$ 对 $t$ 导数。`,
            formulas: [
              {
                eqNum: '(2.9)',
                name: String.raw`参数方程一阶导数`,
                lhs: String.raw`\frac{dy}{dx}`,
                rhs: String.raw`\frac{dy/dt}{dx/dt}`,
                full: String.raw`\frac{dy}{dx}=\frac{dy}{dt}\bigg/\frac{dx}{dt}=\frac{\psi'(t)}{\varphi'(t)}`,
                hint: String.raw`求二阶导数时注意 $\frac{d^2y}{dx^2}=\frac{d(dy/dx)}{dt}\big/\frac{dx}{dt}$`
              }
            ]
          },
          {
            code: '2.7',
            title: String.raw`逆関数の微分（反函数求导法则）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`互为反函数的导数互为倒数（需 $dy/dx\ne 0$）。`,
            formulas: [
              {
                eqNum: '(2.10)',
                name: String.raw`反函数导数公式`,
                lhs: String.raw`\frac{dx}{dy}`,
                rhs: String.raw`\frac{1}{dy/dx}`,
                full: String.raw`\frac{dx}{dy}=\frac{1}{dy/dx}`,
                hint: String.raw`常用来推导反三角与反双曲函数的导数`
              }
            ]
          },
          {
            code: '2.8',
            title: String.raw`対数微分（对数微分法）`,
            examStatus: 'must',
            examNote: String.raw`幂指函数与连乘式必用`,
            summary: String.raw`对乘积或幂指函数 $u(x)^{v(x)}$ 先取自然对数再求导，可大幅化简计算。`,
            formulas: [
              {
                eqNum: '(2.11)',
                name: String.raw`对数导数公式`,
                lhs: String.raw`\frac{d}{dx}\log(f(x))`,
                rhs: String.raw`\frac{f'(x)}{f(x)}`,
                full: String.raw`\frac{d}{dx}\log(f(x))=\frac{f'(x)}{f(x)}`,
                hint: String.raw`对负数可写 $\log|f(x)|$，导数形式相同`
              },
              {
                eqNum: '(2.12)',
                name: String.raw`连乘积的对数微分公式`,
                lhs: String.raw`\frac{y'}{y}\quad \bigl(y=f_1(x)f_2(x)\cdots f_n(x)\bigr)`,
                rhs: String.raw`\sum_{i=1}^n\frac{f_i'(x)}{f_i(x)}`,
                full: String.raw`\frac{y'}{y}=\sum_{i=1}^n\frac{f_i'(x)}{f_i(x)}\quad \bigl(y=f_1(x)f_2(x)\cdots f_n(x)\bigr)`,
                hint: String.raw`连乘变连加，逐项写 $f_i'/f_i$`
              }
            ]
          },
          {
            code: '2.9',
            title: String.raw`ライプニッツの公式（莱布尼茨高阶导数公式）`,
            examStatus: 'must',
            examNote: String.raw`高频必考`,
            summary: String.raw`两函数乘积的 $n$ 阶导数展开形式与二项式定理完全一致，常与多项式相乘（高阶导数为零）结合求 $n$ 阶导数。`,
            formulas: [
              {
                eqNum: '(2.13)',
                name: String.raw`莱布尼茨公式`,
                lhs: String.raw`\frac{d^n}{dx^n}\bigl(f(x)g(x)\bigr)`,
                rhs: String.raw`\sum_{k=0}^n \binom{n}{k} f^{(n-k)}(x)g^{(k)}(x)`,
                full: String.raw`\frac{d^n}{dx^n}\bigl(f(x)g(x)\bigr)=\sum_{k=0}^n \binom{n}{k} f^{(n-k)}(x)g^{(k)}(x),\quad \binom{n}{k}={}_nC_k=\frac{n!}{k!(n-k)!}`,
                hint: String.raw`把低次多项式放在 $g(x)$ 位置，只需算前几项`
              }
            ]
          },
          {
            code: '2.10',
            title: String.raw`基本的な関数の導関数（基本初等函数导数表）`,
            examStatus: 'must',
            examNote: String.raw`倒背如流`,
            summary: String.raw`涵盖幂函数、指数/对数函数、三角函数、反三角函数、双曲函数及反双曲函数的全部标准一阶导数。`,
            formulas: [
              {
                eqNum: '(2.14)',
                name: String.raw`幂、指数与对数函数导数`,
                lhs: String.raw`(x^\alpha)',\ (e^x)',\ (a^x)',\ (\log|x|)',\ (\log_a|x|)'`,
                rhs: String.raw`\alpha x^{\alpha-1},\ e^x,\ a^x\log a,\ \frac{1}{x},\ \frac{1}{x\log a}`,
                full: String.raw`(x^\alpha)'=\alpha x^{\alpha-1},\ (e^x)'=e^x,\ (a^x)'=a^x\log a,\ (\log|x|)'=\frac{1}{x},\ (\log_a|x|)'=\frac{1}{x\log a}`,
                hint: String.raw`本书中 $\log$ 默认为自然对数 $\ln$`
              },
              {
                eqNum: '(2.14)',
                name: String.raw`三角函数导数`,
                lhs: String.raw`(\sin x)',\ (\cos x)',\ (\tan x)',\ (\cot x)'`,
                rhs: String.raw`\cos x,\ -\sin x,\ \sec^2 x,\ -\csc^2 x`,
                full: String.raw`(\sin x)'=\cos x,\ (\cos x)'=-\sin x,\ (\tan x)'=\sec^2 x,\ (\cot x)'=-\csc^2 x`,
                hint: String.raw`co 开头的三角函数导数均带负号`
              },
              {
                eqNum: '(2.14)',
                name: String.raw`反三角函数导数`,
                lhs: String.raw`(\sin^{-1}x)',\ (\cos^{-1}x)',\ (\tan^{-1}x)',\ (\cot^{-1}x)'`,
                rhs: String.raw`\frac{1}{\sqrt{1-x^2}},\ -\frac{1}{\sqrt{1-x^2}},\ \frac{1}{1+x^2},\ -\frac{1}{1+x^2}`,
                full: String.raw`(\sin^{-1}x)'=\frac{1}{\sqrt{1-x^2}},\ (\cos^{-1}x)'=-\frac{1}{\sqrt{1-x^2}},\ (\tan^{-1}x)'=\frac{1}{1+x^2},\ (\cot^{-1}x)'=-\frac{1}{1+x^2}`,
                hint: String.raw`注意 $\sin^{-1}x+\cos^{-1}x=\frac{\pi}{2}$，导数互为相反数`
              },
              {
                eqNum: '(2.14)',
                name: String.raw`双曲函数导数`,
                lhs: String.raw`(\sinh x)',\ (\cosh x)',\ (\tanh x)',\ (\coth x)'`,
                rhs: String.raw`\cosh x,\ \sinh x,\ \operatorname{sech}^2 x,\ -\operatorname{csch}^2 x`,
                full: String.raw`(\sinh x)'=\cosh x,\ (\cosh x)'=\sinh x,\ (\tanh x)'=\operatorname{sech}^2 x,\ (\coth x)'=-\operatorname{csch}^2 x`,
                hint: String.raw`注意 $(\cosh x)'=+\sinh x$ 不带负号`
              },
              {
                eqNum: '(2.14)',
                name: String.raw`反双曲函数导数`,
                lhs: String.raw`(\sinh^{-1}x)',\ (\cosh^{-1}x)'\ (x>1)`,
                rhs: String.raw`\frac{1}{\sqrt{1+x^2}},\ \frac{1}{\sqrt{x^2-1}}`,
                full: String.raw`(\sinh^{-1}x)'=\frac{1}{\sqrt{1+x^2}},\quad (\cosh^{-1}x)'=\frac{1}{\sqrt{x^2-1}}\ (x>1)`,
                hint: String.raw`对比 $\sin^{-1}x$ 分母 $\sqrt{1-x^2}$，反双曲对应 $\sqrt{x^2\pm 1}$`
              }
            ]
          },
          {
            code: '2.11',
            title: String.raw`高次導関数（常见函数 $n$ 阶导数公式）`,
            examStatus: 'must',
            examNote: String.raw`必背`,
            summary: String.raw`幂、指数、对数与正余弦函数的 $n$ 阶导数通项公式，常与莱布尼茨公式联用。`,
            formulas: [
              {
                eqNum: '(2.15)',
                name: String.raw`幂函数与线性复合 $n$ 阶导数`,
                lhs: String.raw`(x^\alpha)^{(n)},\quad \{f(\alpha x+b)\}^{(n)}`,
                rhs: String.raw`\alpha(\alpha-1)\cdots(\alpha-n+1)x^{\alpha-n},\quad \alpha^n f^{(n)}(\alpha x+b)`,
                full: String.raw`(x^\alpha)^{(n)}=\alpha(\alpha-1)\cdots(\alpha-n+1)x^{\alpha-n},\quad \{f(\alpha x+b)\}^{(n)}=\alpha^n f^{(n)}(\alpha x+b)`,
                hint: String.raw`线性替换每求导一次提出一个因子 $\alpha$`
              },
              {
                eqNum: '(2.15)',
                name: String.raw`指数与对数函数 $n$ 阶导数`,
                lhs: String.raw`(e^x)^{(n)},\ (a^x)^{(n)},\ (\log|x|)^{(n)},\ (\log_a|x|)^{(n)}`,
                rhs: String.raw`e^x,\ a^x(\log a)^n,\ \frac{(-1)^{n-1}(n-1)!}{x^n},\ \frac{(-1)^{n-1}(n-1)!}{x^n\log a}`,
                full: String.raw`(e^x)^{(n)}=e^x,\ (a^x)^{(n)}=a^x(\log a)^n,\ (\log|x|)^{(n)}=(-1)^{n-1}\frac{(n-1)!}{x^n},\ (\log_a|x|)^{(n)}=\frac{(-1)^{n-1}}{\log a}\cdot\frac{(n-1)!}{x^n}`,
                hint: String.raw`$(\log|x|)'=x^{-1}$，再求 $(n-1)$ 阶导即得 $(-1)^{n-1}(n-1)!x^{-n}$`
              },
              {
                eqNum: '(2.15)',
                name: String.raw`正弦与余弦函数 $n$ 阶导数`,
                lhs: String.raw`(\sin x)^{(n)},\quad (\cos x)^{(n)}`,
                rhs: String.raw`\sin\!\left(x+\frac{n\pi}{2}\right),\quad \cos\!\left(x+\frac{n\pi}{2}\right)`,
                full: String.raw`(\sin x)^{(n)}=\sin\!\left(x+\frac{n\pi}{2}\right),\quad (\cos x)^{(n)}=\cos\!\left(x+\frac{n\pi}{2}\right)`,
                hint: String.raw`每求导一次相位超前 $\frac{\pi}{2}$`
              }
            ]
          }
        ]
      },
      {
        secCode: '§3',
        title: String.raw`導関数とその応用（导数的应用与曲线几何）`,
        pdfPage: 118,
        examStatus: 'must',
        examNote: String.raw`泰勒展开与极值凹凸性为极高频考点`,
        items: [
          {
            code: '3.1',
            title: String.raw`ロルの定理（罗尔定理）`,
            examStatus: 'must',
            examNote: String.raw`证明中值题核心`,
            summary: String.raw`若 $f(x)$ 在 $[a,b]$ 连续、在 $(a,b)$ 可微且 $f(a)=f(b)$，则存在 $\xi\in(a,b)$ 使 $f'(\xi)=0$。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`罗尔定理`,
                lhs: String.raw`f\in C[a,b],\ f\text{ 在 }(a,b)\text{ 可微},\ f(a)=f(b)`,
                rhs: String.raw`\exists\,\xi\in(a,b),\ f'(\xi)=0`,
                full: String.raw`f(a)=f(b)\implies \exists\,\xi\in(a,b)\ \text{s.t.}\ f'(\xi)=0`,
                hint: String.raw`拉格朗日与柯西中值定理的基础`
              }
            ]
          },
          {
            code: '3.2',
            title: String.raw`ラグランジュの平均値の定理（拉格朗日中值定理）`,
            examStatus: 'must',
            examNote: String.raw`高频必考`,
            summary: String.raw`若 $f(x)$ 在 $[a,b]$ 连续、在 $(a,b)$ 可微，则存在 $\xi\in(a,b)$ 使割线斜率等于切线斜率 $f'(\xi)$。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`拉格朗日中值定理`,
                lhs: String.raw`\frac{f(b)-f(a)}{b-a}`,
                rhs: String.raw`f'(\xi)\quad (a<\xi<b)`,
                full: String.raw`\frac{f(b)-f(a)}{b-a}=f'(\xi)\quad (a<\xi<b)`,
                hint: String.raw`不等式证明与误差估计利器`
              }
            ]
          },
          {
            code: '3.3',
            title: String.raw`コーシーの平均値の定理（柯西中值定理）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`$f,g$ 在 $[a,b]$ 连续、在 $(a,b)$ 可微，$g(a)\ne g(b)$ 且 $f',g'$ 不同时为零，则存在 $\xi\in(a,b)$ 满足导数比等于增量比。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`柯西中值定理`,
                lhs: String.raw`\frac{f(b)-f(a)}{g(b)-g(a)}`,
                rhs: String.raw`\frac{f'(\xi)}{g'(\xi)}\quad (a<\xi<b)`,
                full: String.raw`\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(\xi)}{g'(\xi)}\quad (a<\xi<b)`,
                hint: String.raw`用于证明洛必达法则与泰勒余项`
              }
            ]
          },
          {
            code: '3.4',
            title: String.raw`不定形の極限（洛必达法则）`,
            examStatus: 'must',
            examNote: String.raw`求极限常用工具`,
            summary: String.raw`当 $\lim_{x\to a}f(x)=\lim_{x\to a}g(x)=0$ 或 $\pm\infty$ 且右端极限存在时，函数之比的极限等于导数之比的极限。`,
            formulas: [
              {
                eqNum: '(2.16)',
                name: String.raw`洛必达法则（L'Hôpital's Rule）`,
                lhs: String.raw`\lim_{x\to a}\frac{f(x)}{g(x)}`,
                rhs: String.raw`\lim_{x\to a}\frac{f'(x)}{g'(x)}`,
                full: String.raw`\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}\quad (0/0\text{ 或 }\infty/\infty\text{ 型})`,
                hint: String.raw`每次使用前必须先确认仍是 $0/0$ 或 $\infty/\infty$ 不定形`
              }
            ]
          },
          {
            code: '3.5',
            title: String.raw`テイラー級数展開の定理（泰勒定理与麦克劳林展开）`,
            examStatus: 'must',
            examNote: String.raw`核心高频必考`,
            summary: String.raw`若 $f(x)$ 在区间 $I$ 上 $n$ 阶可微，可展开为 $(x-a)$ 的 $(n-1)$ 次多项式加拉格朗日余项 $R_n$；特例 $a=0$ 称为麦克劳林展开。`,
            formulas: [
              {
                eqNum: '(2.17)',
                name: String.raw`泰勒展开定理（含拉格朗日余项）`,
                lhs: String.raw`f(x)`,
                rhs: String.raw`\sum_{k=0}^{n-1}\frac{f^{(k)}(a)}{k!}(x-a)^k + R_n,\quad R_n=\frac{f^{(n)}(a+\theta(x-a))}{n!}(x-a)^n\ (0<\theta<1)`,
                full: String.raw`f(x)=\sum_{k=0}^{n-1}\frac{f^{(k)}(a)}{k!}(x-a)^k+R_n,\quad R_n=\frac{f^{(n)}(a+\theta(x-a))}{n!}(x-a)^n\ (0<\theta<1)`,
                hint: String.raw`余项中 $0<\theta<1$，用于误差上界估计与极限计算`
              },
              {
                eqNum: '(2.18)',
                name: String.raw`麦克劳林展开定理（$a=0$）`,
                lhs: String.raw`f(x)`,
                rhs: String.raw`f(0)+\frac{f'(0)}{1!}x+\frac{f''(0)}{2!}x^2+\cdots+\frac{f^{(n-1)}(0)}{(n-1)!}x^{n-1}+R_n`,
                full: String.raw`f(x)=f(0)+\frac{f'(0)}{1!}x+\frac{f''(0)}{2!}x^2+\cdots+\frac{f^{(n-1)}(0)}{(n-1)!}x^{n-1}+R_n,\quad R_n=\frac{f^{(n)}(\theta x)}{n!}x^n`,
                hint: String.raw`求 $x\to 0$ 极限与局部近似时首选用麦克劳林展开`
              }
            ]
          },
          {
            code: '3.6',
            title: String.raw`関数の展開（五大基本函数的有限泰勒展开）`,
            examStatus: 'must',
            examNote: String.raw`倒背如流`,
            summary: String.raw`指数、正弦、余弦、对数与二项式函数带拉格朗日余项的麦克劳林展开式（$0<\theta<1$）。`,
            formulas: [
              {
                eqNum: '(2.19)',
                name: String.raw`$e^x$ 的有限麦克劳林展开`,
                lhs: String.raw`e^x`,
                rhs: String.raw`1+\frac{x}{1!}+\frac{x^2}{2!}+\cdots+\frac{x^{n-1}}{(n-1)!}+\frac{e^{\theta x}}{n!}x^n`,
                full: String.raw`e^x=1+\frac{x}{1!}+\frac{x^2}{2!}+\cdots+\frac{x^{n-1}}{(n-1)!}+R_n,\quad R_n=\frac{e^{\theta x}}{n!}x^n`,
                hint: String.raw`全体实数 $x$ 均成立，$0<\theta<1$`
              },
              {
                eqNum: '(2.19)',
                name: String.raw`$\sin x$ 的有限麦克劳林展开`,
                lhs: String.raw`\sin x`,
                rhs: String.raw`x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots+(-1)^{n-1}\frac{x^{2n-1}}{(2n-1)!}+(-1)^n\frac{\cos(\theta x)}{(2n+1)!}x^{2n+1}`,
                full: String.raw`\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots+(-1)^{n-1}\frac{x^{2n-1}}{(2n-1)!}+R_{2n+1},\quad R_{2n+1}=(-1)^n\frac{\cos(\theta x)}{(2n+1)!}x^{2n+1}`,
                hint: String.raw`奇函数仅含奇次幂，正负交替`
              },
              {
                eqNum: '(2.19)',
                name: String.raw`$\cos x$ 的有限麦克劳林展开`,
                lhs: String.raw`\cos x`,
                rhs: String.raw`1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots+(-1)^n\frac{x^{2n}}{(2n)!}+(-1)^{n+1}\frac{\cos(\theta x)}{(2n+2)!}x^{2n+2}`,
                full: String.raw`\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots+(-1)^n\frac{x^{2n}}{(2n)!}+R_{2n+2},\quad R_{2n+2}=(-1)^{n+1}\frac{\cos(\theta x)}{(2n+2)!}x^{2n+2}`,
                hint: String.raw`偶函数仅含偶次幂，正负交替`
              },
              {
                eqNum: '(2.19)',
                name: String.raw`$\log(1+x)$ 的有限麦克劳林展开`,
                lhs: String.raw`\log(1+x)`,
                rhs: String.raw`x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots+(-1)^{n-2}\frac{x^{n-1}}{n-1}+(-1)^{n-1}\frac{x^n}{n(1+\theta x)^n}`,
                full: String.raw`\log(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots+(-1)^{n-2}\frac{x^{n-1}}{n-1}+R_n,\quad R_n=(-1)^{n-1}\frac{x^n}{n(1+\theta x)^n}`,
                hint: String.raw`注意分母是 $n$ 而非 $n!$，要求 $1+x>0$`
              },
              {
                eqNum: '(2.19)',
                name: String.raw`$(1+x)^\alpha$ 二项式展开`,
                lhs: String.raw`(1+x)^\alpha`,
                rhs: String.raw`1+\binom{\alpha}{1}x+\binom{\alpha}{2}x^2+\cdots+\binom{\alpha}{n-1}x^{n-1}+\binom{\alpha}{n}(1+\theta x)^{\alpha-n}x^n`,
                full: String.raw`(1+x)^\alpha=1+\binom{\alpha}{1}x+\binom{\alpha}{2}x^2+\cdots+\binom{\alpha}{n-1}x^{n-1}+R_n,\quad R_n=\binom{\alpha}{n}(1+\theta x)^{\alpha-n}x^n`,
                hint: String.raw`常见特例 $\alpha=\frac{1}{2},\ -\frac{1}{2},\ -1$`
              }
            ]
          },
          {
            code: '3.7',
            title: String.raw`関数の極大・極小，最大・最小と凹凸（极值、最值与凹凸性）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`一阶导数左正右负为极大、左负右正为极小；高阶判别中首个非零导数 $f^{(n)}(a)\ne 0$ 时，$n$ 偶且 $>0$ 为极小、$<0$ 为极大，$n$ 奇无极值；最值候选为驻点、端点和不可微点；$f''(x)>0$ 下凸，$f''(x)<0$ 上凸。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`凹凸性的二阶导数判别`,
                lhs: String.raw`f''(x)>0\ /\ f''(x)<0`,
                rhs: String.raw`\text{下に凸 (convex)}\ /\ \text{上に凸 (concave)}`,
                full: String.raw`f''(x)>0\iff y=f(x)\text{ 下に凸},\qquad f''(x)<0\iff y=f(x)\text{ 上に凸}`,
                hint: String.raw`日中术语注意：下に凸即向下凸（碗口朝上）`
              }
            ]
          },
          {
            code: '3.8',
            title: String.raw`ベクトルの微分と曲線（向量函数求导与运动学）`,
            examStatus: 'must',
            examNote: String.raw`向量解析基础`,
            summary: String.raw`向量函数 $\mathbf{r}(t)=(x(t),y(t),z(t))$ 逐分量求导，速度 $\mathbf{v}=\dot{\mathbf{r}}$，加速度 $\mathbf{a}=\ddot{\mathbf{r}}$；和差、数乘、点积、叉积均满足莱布尼茨乘积求导法则。`,
            formulas: [
              {
                eqNum: '(2.20)',
                name: String.raw`向量函数导数定义`,
                lhs: String.raw`\dot{\mathbf{r}}(\alpha)=\mathbf{r}'(\alpha)=\left.\frac{d\mathbf{r}}{dt}\right|_{t=\alpha}`,
                rhs: String.raw`\lim_{t\to\alpha}\frac{\mathbf{r}(t)-\mathbf{r}(\alpha)}{t-\alpha}`,
                full: String.raw`\lim_{t\to\alpha}\frac{\mathbf{r}(t)-\mathbf{r}(\alpha)}{t-\alpha}=\dot{\mathbf{r}}(\alpha)=\mathbf{r}'(\alpha)=\left.\frac{d\mathbf{r}}{dt}\right|_{t=\alpha}`,
                hint: String.raw`分量分别求导即可`
              },
              {
                eqNum: '(2.21)',
                name: String.raw`位置、速度与加速度向量`,
                lhs: String.raw`\mathbf{v},\quad \mathbf{a}`,
                rhs: String.raw`\frac{d\mathbf{r}}{dt}=\left(\frac{dx}{dt},\frac{dy}{dt},\frac{dz}{dt}\right),\quad \frac{d^2\mathbf{r}}{dt^2}`,
                full: String.raw`\mathbf{r}=(x(t),y(t),z(t)),\quad \mathbf{v}=\frac{d\mathbf{r}}{dt}=\left(\frac{dx}{dt},\frac{dy}{dt},\frac{dz}{dt}\right),\quad \mathbf{a}=\frac{d^2\mathbf{r}}{dt^2}`,
                hint: String.raw`速度向量沿曲线切线方向`
              },
              {
                eqNum: '(2.22)',
                name: String.raw`向量运算的求导法则`,
                lhs: String.raw`(\mathbf{r}\pm\mathbf{s})',\ (\lambda\mathbf{r})',\ (\mathbf{r}\cdot\mathbf{s})',\ (\mathbf{r}\times\mathbf{s})'`,
                rhs: String.raw`\mathbf{r}'\pm\mathbf{s}',\ \lambda'\mathbf{r}+\lambda\mathbf{r}',\ \mathbf{r}'\cdot\mathbf{s}+\mathbf{r}\cdot\mathbf{s}',\ \mathbf{r}'\times\mathbf{s}+\mathbf{r}\times\mathbf{s}'`,
                full: String.raw`(\mathbf{r}\pm\mathbf{s})'=\mathbf{r}'\pm\mathbf{s}',\ (\lambda\mathbf{r})'=\lambda'\mathbf{r}+\lambda\mathbf{r}',\ (\mathbf{r}\cdot\mathbf{s})'=\mathbf{r}'\cdot\mathbf{s}+\mathbf{r}\cdot\mathbf{s}',\ (\mathbf{r}\times\mathbf{s})'=\mathbf{r}'\times\mathbf{s}+\mathbf{r}\times\mathbf{s}'`,
                hint: String.raw`叉积求导不可交换左右顺序`
              }
            ]
          },
          {
            code: '3.9',
            title: String.raw`空間曲線（空间曲线弧长、弗勒内-塞雷公式与曲率）`,
            examStatus: 'optional',
            examNote: String.raw`弧长与切线法平面必掌握，弗勒内-塞雷公式了解即可`,
            summary: String.raw`参数表示空间曲线的弧长微分 $ds=|\dot{\mathbf{r}}|\,dt$，由单位切向量 $\mathbf{t}$、主法向量 $\mathbf{n}$、从法向量 $\mathbf{b}$ 构成活动标架，满足弗勒内-塞雷公式（$\kappa$ 为曲率，$\tau$ 为挠率）。`,
            formulas: [
              {
                eqNum: '(2.23)',
                name: String.raw`空间曲线弧长微分速率`,
                lhs: String.raw`\dot{s}=\frac{ds}{dt}`,
                rhs: String.raw`\left|\frac{d\mathbf{r}}{dt}\right|=\sqrt{\dot{x}^2+\dot{y}^2+\dot{z}^2}`,
                full: String.raw`\dot{s}=\frac{ds}{dt}=\left|\frac{d\mathbf{r}}{dt}\right|=\sqrt{\dot{x}^2+\dot{y}^2+\dot{z}^2}`,
                hint: String.raw`对 $t$ 积分即得空间曲线弧长`
              },
              {
                eqNum: '(2.24)',
                name: String.raw`弗勒内-塞雷公式（Frenet–Serret）`,
                lhs: String.raw`\frac{d\mathbf{t}}{ds},\quad \frac{d\mathbf{n}}{ds},\quad \frac{d\mathbf{b}}{ds}`,
                rhs: String.raw`\kappa\mathbf{n},\quad -\kappa\mathbf{t}+\tau\mathbf{b},\quad -\tau\mathbf{n}`,
                full: String.raw`\frac{d\mathbf{t}}{ds}=\kappa\mathbf{n},\quad \frac{d\mathbf{n}}{ds}=-\kappa\mathbf{t}+\tau\mathbf{b},\quad \frac{d\mathbf{b}}{ds}=-\tau\mathbf{n}`,
                hint: String.raw`系数矩阵为反对称矩阵 $\begin{pmatrix}0&\kappa&0\\-\kappa&0&\tau\\0&-\tau&0\end{pmatrix}$`
              },
              {
                eqNum: '(2.25)',
                name: String.raw`空间曲线切线、法平面与曲率`,
                lhs: String.raw`\text{接線 / 法平面 / 曲率 }\kappa=\frac{1}{\rho}`,
                rhs: String.raw`\frac{X-x}{\dot{x}}=\frac{Y-y}{\dot{y}}=\frac{Z-z}{\dot{z}},\quad \dot{x}(X-x)+\dot{y}(Y-y)+\dot{z}(Z-z)=0,\quad \frac{|\dot{\mathbf{r}}\times\ddot{\mathbf{r}}|}{|\dot{\mathbf{r}}|^3}`,
                full: String.raw`\frac{X-x}{\dot{x}}=\frac{Y-y}{\dot{y}}=\frac{Z-z}{\dot{z}},\ \dot{x}(X-x)+\dot{y}(Y-y)+\dot{z}(Z-z)=0,\ \kappa=\frac{1}{\rho}=\frac{|\dot{\mathbf{r}}\times\ddot{\mathbf{r}}|}{|\dot{\mathbf{r}}|^3}=\frac{\sqrt{\begin{vmatrix}\dot{y}&\dot{z}\\\ddot{y}&\ddot{z}\end{vmatrix}^2+\begin{vmatrix}\dot{z}&\dot{x}\\\ddot{z}&\ddot{x}\end{vmatrix}^2+\begin{vmatrix}\dot{x}&\dot{y}\\\ddot{x}&\ddot{y}\end{vmatrix}^2}}{(\dot{x}^2+\dot{y}^2+\dot{z}^2)^{3/2}}`,
                hint: String.raw`切向量 $\dot{\mathbf{r}}=(\dot{x},\dot{y},\dot{z})$ 即法平面的法向量`
              }
            ]
          },
          {
            code: '3.10',
            title: String.raw`平面曲線（平面曲线曲率与曲率半径）`,
            examStatus: 'must',
            examNote: String.raw`常考`,
            summary: String.raw`平面曲线在参数形式与显函数 $y=f(x)$ 形式下的曲率 $\kappa$ 与曲率半径 $\rho=1/\kappa$。`,
            formulas: [
              {
                eqNum: '(2.26)',
                name: String.raw`参数平面曲线的曲率`,
                lhs: String.raw`\kappa=\frac{1}{\rho}`,
                rhs: String.raw`\frac{|\dot{x}\ddot{y}-\dot{y}\ddot{x}|}{(\dot{x}^2+\dot{y}^2)^{3/2}}`,
                full: String.raw`\kappa=\frac{1}{\rho}=\frac{|\dot{x}\ddot{y}-\dot{y}\ddot{x}|}{(\dot{x}^2+\dot{y}^2)^{3/2}}`,
                hint: String.raw`空间曲率公式取 $z\equiv 0$ 立即得到`
              },
              {
                eqNum: '(2.27)',
                name: String.raw`显式平面曲线 $y=f(x)$ 的曲率`,
                lhs: String.raw`\kappa=\frac{1}{\rho}`,
                rhs: String.raw`\frac{|y''|}{(1+y'^2)^{3/2}}`,
                full: String.raw`\kappa=\frac{1}{\rho}=\frac{|y''|}{(1+y'^2)^{3/2}}`,
                hint: String.raw`取参数 $x=t,\ y=f(t)$ 即由 (2.26) 退化而来`
              }
            ]
          }
        ]
      }
    ]
  },

  // =========================================================================
  // 2編 第2章 積分 (ch2-2)
  // =========================================================================
  {
    chapterId: 'ch2-2',
    book: '数学I',
    module: 'M2',
    pdf: '演習_大学院入試問題_数学I_文字版.pdf',
    chapterTitle: String.raw`2編 第2章 積分`,
    sections: [
      {
        secCode: '§1',
        title: String.raw`不定積分（不定积分与基本积分法）`,
        pdfPage: 130,
        examStatus: 'must',
        examNote: String.raw`必掌握计算工具`,
        items: [
          {
            code: '1.1',
            title: String.raw`不定積分の定義（原函数与不定积分）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`若 $F'(x)=f(x)$，称 $F(x)$ 为 $f(x)$ 的一个原函数；全体原函数 $F(x)+C$ 称为不定积分（下文中积分常数 $C$ 视情况省略）。`,
            formulas: [
              {
                eqNum: '(2.28)',
                name: String.raw`不定积分定义`,
                lhs: String.raw`\int f(x)\,dx`,
                rhs: String.raw`F(x)+C\quad (F'(x)=f(x))`,
                full: String.raw`\int f(x)\,dx=F(x)+C\quad (F'(x)=f(x))`,
                hint: String.raw`解微分方程时切勿漏写积分常数 $C$`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`不定積分の性質（不定积分线性性）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`不定积分满足加法与数乘线性性质。`,
            formulas: [
              {
                eqNum: '(2.29)',
                name: String.raw`不定积分线性性`,
                lhs: String.raw`\int\{f(x)\pm g(x)\}\,dx,\quad \int c f(x)\,dx`,
                rhs: String.raw`\int f(x)\,dx\pm\int g(x)\,dx,\quad c\int f(x)\,dx`,
                full: String.raw`\int\{f(x)\pm g(x)\}\,dx=\int f(x)\,dx\pm\int g(x)\,dx,\quad \int cf(x)\,dx=c\int f(x)\,dx`,
                hint: String.raw`常用于拆分分子或多项式逐项积分`
              }
            ]
          },
          {
            code: '1.3',
            title: String.raw`置換積分（换元积分法）`,
            examStatus: 'must',
            examNote: String.raw`高频必考`,
            summary: String.raw`通过变量替换 $x=\varphi(t)$ 将积分化简，以及直接凑微分计算 $\{f(x)\}^\alpha f'(x)$ 与 $f'(x)/f(x)$ 型积分。`,
            formulas: [
              {
                eqNum: '(2.30)',
                name: String.raw`换元积分公式`,
                lhs: String.raw`\int f(x)\,dx`,
                rhs: String.raw`\int f(x)\frac{dx}{dt}\,dt=\int f(\varphi(t))\varphi'(t)\,dt\quad (x=\varphi(t))`,
                full: String.raw`\int f(x)\,dx=\int f(x)\frac{dx}{dt}\,dt=\int f(\varphi(t))\varphi'(t)\,dt`,
                hint: String.raw`别忘乘上微分因子 $dx=\varphi'(t)\,dt$，最后代回 $x$`
              },
              {
                eqNum: '(2.31)',
                name: String.raw`凑微分常用型`,
                lhs: String.raw`\int\{f(x)\}^\alpha f'(x)\,dx,\quad \int\frac{f'(x)}{f(x)}\,dx`,
                rhs: String.raw`\frac{\{f(x)\}^{\alpha+1}}{\alpha+1}\ (\alpha\ne -1),\quad \log|f(x)|`,
                full: String.raw`\int\{f(x)\}^\alpha f'(x)\,dx=\frac{\{f(x)\}^{\alpha+1}}{\alpha+1}\ (\alpha\ne -1),\quad \int\frac{f'(x)}{f(x)}\,dx=\log|f(x)|`,
                hint: String.raw`看到分子恰是分母导数时立刻写出 $\log|f(x)|$`
              }
            ]
          },
          {
            code: '1.4',
            title: String.raw`部分積分（分部积分法）`,
            examStatus: 'must',
            examNote: String.raw`高频必考`,
            summary: String.raw`由乘积求导公式反推得到，常用于降次多项式、对数/反三角积分以及推导递推公式。`,
            formulas: [
              {
                eqNum: '(2.32)',
                name: String.raw`不定积分的分部积分公式`,
                lhs: String.raw`\int f(x)g'(x)\,dx`,
                rhs: String.raw`f(x)g(x)-\int f'(x)g(x)\,dx`,
                full: String.raw`\int f(x)g'(x)\,dx=f(x)g(x)-\int f'(x)g(x)\,dx`,
                hint: String.raw`选 $f(x)$ 优先级口诀：反三角、对数、多项式、三角、指数`
              }
            ]
          },
          {
            code: '1.5',
            title: String.raw`基本的な関数の不定積分（基本不定积分表）`,
            examStatus: 'must',
            examNote: String.raw`核心必背`,
            summary: String.raw`全部基本初等函数与二次根式/分式型标准不定积分公式。`,
            formulas: [
              {
                eqNum: '(2.33)',
                name: String.raw`幂、倒数与指数积分`,
                lhs: String.raw`\int x^\alpha\,dx,\ \int\frac{1}{x}\,dx,\ \int e^{\alpha x}\,dx,\ \int a^x\,dx`,
                rhs: String.raw`\frac{x^{\alpha+1}}{\alpha+1}\ (\alpha\ne -1),\ \log|x|,\ \frac{1}{\alpha}e^{\alpha x},\ \frac{a^x}{\log a}\ (a>0,a\ne 1)`,
                full: String.raw`\int x^\alpha\,dx=\frac{x^{\alpha+1}}{\alpha+1}\ (\alpha\ne -1),\ \int\frac{1}{x}\,dx=\log|x|,\ \int e^{\alpha x}\,dx=\frac{1}{\alpha}e^{\alpha x}\ (\alpha\ne 0),\ \int a^x\,dx=\frac{a^x}{\log a}`,
                hint: String.raw`注意 $\alpha\ne -1$ 与 $\alpha\ne 0$ 条件`
              },
              {
                eqNum: '(2.33)',
                name: String.raw`三角函数基本积分`,
                lhs: String.raw`\int\sin\alpha x\,dx,\ \int\cos\alpha x\,dx,\ \int\tan\alpha x\,dx,\ \int\cot\alpha x\,dx`,
                rhs: String.raw`-\frac{1}{\alpha}\cos\alpha x,\ \frac{1}{\alpha}\sin\alpha x,\ -\frac{1}{\alpha}\log|\cos\alpha x|,\ \frac{1}{\alpha}\log|\sin\alpha x|`,
                full: String.raw`\int\sin\alpha x\,dx=-\frac{1}{\alpha}\cos\alpha x,\ \int\cos\alpha x\,dx=\frac{1}{\alpha}\sin\alpha x,\ \int\tan\alpha x\,dx=-\frac{1}{\alpha}\log|\cos\alpha x|,\ \int\cot\alpha x\,dx=\frac{1}{\alpha}\log|\sin\alpha x|`,
                hint: String.raw`$\tan\alpha x=\frac{\sin\alpha x}{\cos\alpha x}$ 凑微分即可记忆符号`
              },
              {
                eqNum: '(2.33)',
                name: String.raw`$\sec^2,\ \csc^2$ 与对数积分`,
                lhs: String.raw`\int\sec^2\alpha x\,dx,\ \int\csc^2\alpha x\,dx,\ \int\log|x|\,dx`,
                rhs: String.raw`\frac{1}{\alpha}\tan\alpha x,\ -\frac{1}{\alpha}\cot\alpha x,\ x\log|x|-x`,
                full: String.raw`\int\sec^2\alpha x\,dx=\frac{1}{\alpha}\tan\alpha x,\ \int\csc^2\alpha x\,dx=-\frac{1}{\alpha}\cot\alpha x,\ \int\log|x|\,dx=x\log|x|-x`,
                hint: String.raw`$\int\log|x|\,dx$ 用分部积分将 $1$ 视为 $(x)'$`
              },
              {
                eqNum: '(2.33)',
                name: String.raw`二次分式型积分`,
                lhs: String.raw`\int\frac{1}{x^2+\alpha^2}\,dx,\quad \int\frac{1}{x^2-\alpha^2}\,dx`,
                rhs: String.raw`\frac{1}{\alpha}\tan^{-1}\frac{x}{\alpha},\quad \frac{1}{2\alpha}\log\left|\frac{x-\alpha}{x+\alpha}\right|\quad (\alpha\ne 0)`,
                full: String.raw`\int\frac{1}{x^2+\alpha^2}\,dx=\frac{1}{\alpha}\tan^{-1}\frac{x}{\alpha},\quad \int\frac{1}{x^2-\alpha^2}\,dx=\frac{1}{2\alpha}\log\left|\frac{x-\alpha}{x+\alpha}\right|\quad (\alpha\ne 0)`,
                hint: String.raw`第二个公式用部分分式 $\frac{1}{2\alpha}(\frac{1}{x-\alpha}-\frac{1}{x+\alpha})$ 验证`
              },
              {
                eqNum: '(2.33)',
                name: String.raw`二次根式在分母型积分`,
                lhs: String.raw`\int\frac{1}{\sqrt{\alpha^2-x^2}}\,dx,\quad \int\frac{1}{\sqrt{x^2+A}}\,dx`,
                rhs: String.raw`\sin^{-1}\frac{x}{\alpha}\ (\alpha>0),\quad \log\left|x+\sqrt{x^2+A}\right|\ (A\ne 0)`,
                full: String.raw`\int\frac{1}{\sqrt{\alpha^2-x^2}}\,dx=\sin^{-1}\frac{x}{\alpha}\text{ または }-\cos^{-1}\frac{x}{\alpha}\ (\alpha>0),\quad \int\frac{1}{\sqrt{x^2+A}}\,dx=\log\left|x+\sqrt{x^2+A}\right|\ (A\ne 0)`,
                hint: String.raw`极高频！记住 $\log|x+\sqrt{x^2+A}|$ 兼容 $A>0$ 与 $A<0$`
              },
              {
                eqNum: '(2.33)',
                name: String.raw`二次根式在分子型积分`,
                lhs: String.raw`\int\sqrt{\alpha^2-x^2}\,dx,\quad \int\sqrt{x^2+A}\,dx`,
                rhs: String.raw`\frac{1}{2}\!\left(x\sqrt{\alpha^2-x^2}+\alpha^2\sin^{-1}\frac{x}{\alpha}\right),\quad \frac{1}{2}\!\left(x\sqrt{x^2+A}+A\log\left|x+\sqrt{x^2+A}\right|\right)`,
                full: String.raw`\int\sqrt{\alpha^2-x^2}\,dx=\frac{1}{2}\!\left(x\sqrt{\alpha^2-x^2}+\alpha^2\sin^{-1}\frac{x}{\alpha}\right)\ (\alpha>0),\quad \int\sqrt{x^2+A}\,dx=\frac{1}{2}\!\left(x\sqrt{x^2+A}+A\log\left|x+\sqrt{x^2+A}\right|\right)\ (A\ne 0)`,
                hint: String.raw`形式高度对称：$\frac{1}{2}(x\cdot\text{根式}+\text{常数}\cdot\text{对应分母型积分})$`
              }
            ]
          },
          {
            code: '1.6.1',
            title: String.raw`有理関数の積分（有理函数部分分式积分法）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`任何有理函数 $R(x)$ 经多项式除法与部分分式分解后，都可归结为一次幂分式、二次配方式分子为 $x$ 及分子为 $1$ 的递推积分。`,
            formulas: [
              {
                eqNum: '(2.34)',
                name: String.raw`有理函数的部分分式分解`,
                lhs: String.raw`R(x)`,
                rhs: String.raw`\sum a_k x^k+\sum\frac{A_k}{(b_kx+c_k)^{n_k}}+\sum\frac{B_kx+C_k}{(p_kx^2+q_kx+r_k)^{m_k}}`,
                full: String.raw`R(x)=\sum a_k x^k+\sum\frac{A_k}{(b_kx+c_k)^{n_k}}+\sum\frac{B_kx+C_k}{(p_kx^2+q_kx+r_k)^{m_k}}`,
                hint: String.raw`假分式先长除化为多项式加真分式`
              },
              {
                eqNum: '(2.35)',
                name: String.raw`一次因式幂分式积分`,
                lhs: String.raw`\int\frac{1}{(x-\alpha)^n}\,dx`,
                rhs: String.raw`\begin{cases}-\dfrac{1}{(n-1)(x-\alpha)^{n-1}} & (n>1)\\ \log|x-\alpha| & (n=1)\end{cases}`,
                full: String.raw`\int\frac{1}{(x-\alpha)^n}\,dx=\begin{cases}-\dfrac{1}{(n-1)(x-\alpha)^{n-1}} & (n>1)\\ \log|x-\alpha| & (n=1)\end{cases}`,
                hint: String.raw`分 $n=1$（对数）与 $n>1$（幂函数）两类`
              },
              {
                eqNum: '(2.36)',
                name: String.raw`二次分母配 $x$ 分子积分`,
                lhs: String.raw`\int\frac{x}{(x^2+a^2)^m}\,dx`,
                rhs: String.raw`\begin{cases}-\dfrac{1}{2(m-1)(x^2+a^2)^{m-1}} & (m>1)\\ \dfrac{1}{2}\log(x^2+a^2) & (m=1)\end{cases}`,
                full: String.raw`\int\frac{x}{(x^2+a^2)^m}\,dx=\begin{cases}-\dfrac{1}{2(m-1)(x^2+a^2)^{m-1}} & (m>1)\\ \dfrac{1}{2}\log(x^2+a^2) & (m=1)\end{cases}`,
                hint: String.raw`直接令 $u=x^2+a^2,\ du=2x\,dx$`
              },
              {
                eqNum: '(2.37)',
                name: String.raw`二次分母幂次递推积分 $I_m$`,
                lhs: String.raw`I_m=\int\frac{1}{(x^2+a^2)^m}\,dx`,
                rhs: String.raw`\frac{1}{a^2}\left\{\frac{x}{(2m-2)(x^2+a^2)^{m-1}}+\frac{2m-3}{2m-2}I_{m-1}\right\}\ (m>1),\quad I_1=\frac{1}{a}\tan^{-1}\frac{x}{a}`,
                full: String.raw`I_m=\int\frac{1}{(x^2+a^2)^m}\,dx=\frac{1}{a^2}\left\{\frac{x}{(2m-2)(x^2+a^2)^{m-1}}+\frac{2m-3}{2m-2}I_{m-1}\right\}\ (m>1),\ I_1=\frac{1}{a}\tan^{-1}\frac{x}{a}`,
                hint: String.raw`实算时直接三角换元 $x=a\tan\theta$ 往往比背递推更快`
              }
            ]
          },
          {
            code: '1.6.2',
            title: String.raw`無理関数の積分（无理函数换元积分法）`,
            examStatus: 'must',
            examNote: String.raw`三角换元必考，欧拉换元了解即可`,
            summary: String.raw`针对根号内线性/分式线性函数直接令根式为 $t$；针对 $\sqrt{x^2+a^2},\ \sqrt{a^2-x^2},\ \sqrt{x^2-a^2}$ 分别采用 $\tan,\ \sin,\ \sec$ 三角换元；一般二次根式可用欧拉换元有理化。`,
            formulas: [
              {
                eqNum: '(2.38)',
                name: String.raw`线性 $n$ 次根式换元`,
                lhs: String.raw`\int f(x,\sqrt[n]{ax+b})\,dx`,
                rhs: String.raw`\int f\!\left(\frac{t^n-b}{a},t\right)\frac{nt^{n-1}}{a}\,dt\quad (t=\sqrt[n]{ax+b})`,
                full: String.raw`\int f(x,\sqrt[n]{ax+b})\,dx=\int f\!\left(\frac{t^n-b}{a},t\right)\frac{nt^{n-1}}{a}\,dt\quad (t=\sqrt[n]{ax+b})`,
                hint: String.raw`直接消去根号化为有理函数积分`
              },
              {
                eqNum: '(2.39)',
                name: String.raw`分式线性 $n$ 次根式换元`,
                lhs: String.raw`\int f\!\left(x,\sqrt[n]{\frac{ax+b}{cx+d}}\right)dx`,
                rhs: String.raw`\int f\!\left(\frac{dt^n-b}{a-ct^n},t\right)\frac{n(ad-bc)t^{n-1}}{(a-ct^n)^2}\,dt`,
                full: String.raw`\int f\!\left(x,\sqrt[n]{\frac{ax+b}{cx+d}}\right)dx=\int f\!\left(\frac{dt^n-b}{a-ct^n},t\right)\frac{n(ad-bc)t^{n-1}}{(a-ct^n)^2}\,dt\quad \left(t=\sqrt[n]{\frac{ax+b}{cx+d}}\right)`,
                hint: String.raw`解出 $x$ 关于 $t^n$ 的分式再微分`
              },
              {
                eqNum: '(2.40)',
                name: String.raw`三角换元：$\sqrt{x^2+a^2}$ 型`,
                lhs: String.raw`\int f(x,\sqrt{x^2+a^2})\,dx`,
                rhs: String.raw`\int f(a\tan\theta,a\sec\theta)\,a\sec^2\theta\,d\theta\quad \left(-\frac{\pi}{2}<\theta<\frac{\pi}{2}\right)`,
                full: String.raw`\int f(x,\sqrt{x^2+a^2})\,dx=\int f(a\tan\theta,a\sec\theta)\,a\sec^2\theta\,d\theta\quad (x=a\tan\theta)`,
                hint: String.raw`也可尝试双曲换元 $x=a\sinh t$`
              },
              {
                eqNum: '(2.41)',
                name: String.raw`三角换元：$\sqrt{a^2-x^2}$ 型`,
                lhs: String.raw`\int f(x,\sqrt{a^2-x^2})\,dx`,
                rhs: String.raw`\int f(a\sin\theta,a\cos\theta)\,a\cos\theta\,d\theta\quad \left(-\frac{\pi}{2}\le\theta\le\frac{\pi}{2}\right)`,
                full: String.raw`\int f(x,\sqrt{a^2-x^2})\,dx=\int f(a\sin\theta,a\cos\theta)\,a\cos\theta\,d\theta\quad (x=a\sin\theta)`,
                hint: String.raw`在 $[-\pi/2,\pi/2]$ 上 $\cos\theta\ge 0$，无需绝对值`
              },
              {
                eqNum: '(2.42)',
                name: String.raw`三角换元：$\sqrt{x^2-a^2}$ 型`,
                lhs: String.raw`\int f(x,\sqrt{x^2-a^2})\,dx`,
                rhs: String.raw`\int f(a\sec\theta,a\tan\theta)\,a\sec\theta\tan\theta\,d\theta`,
                full: String.raw`\int f(x,\sqrt{x^2-a^2})\,dx=\int f(a\sec\theta,a\tan\theta)\,a\sec\theta\tan\theta\,d\theta\quad \left(x=a\sec\theta,\ 0\le\theta<\frac{\pi}{2}\text{ 或 }\pi\le\theta<\frac{3\pi}{2}\right)`,
                hint: String.raw`也可使用 $x=a\cosh t$（$x>a$ 时）`
              },
              {
                eqNum: '(2.43)',
                name: String.raw`一般二次根式的欧拉换元`,
                lhs: String.raw`\int f(x,\sqrt{ax^2+bx+c})\,dx`,
                rhs: String.raw`\begin{cases}-2\displaystyle\int f\!\left(\frac{t^2-c}{b-2\sqrt{a}t},\frac{-\sqrt{a}t^2+bt-\sqrt{a}c}{b-2\sqrt{a}t}\right)\frac{\sqrt{a}t^2-bt+\sqrt{a}c}{(b-2\sqrt{a}t)^2}\,dt & (a>0,\ \sqrt{ax^2+bx+c}=\sqrt{a}x+t)\\ 2(\beta-\alpha)\displaystyle\int f\!\left(\frac{\alpha+\beta t^2}{1+t^2},\frac{\sqrt{-a}(\beta-\alpha)t}{1+t^2}\right)\frac{t}{(1+t^2)^2}\,dt & (a<0,\ b^2-4ac>0,\ t=\sqrt{\frac{x-\alpha}{\beta-x}})\end{cases}`,
                full: String.raw`\int f(x,\sqrt{ax^2+bx+c})\,dx=\begin{cases}-2\displaystyle\int f\!\left(\frac{t^2-c}{b-2\sqrt{a}t},\frac{-\sqrt{a}t^2+bt-\sqrt{a}c}{b-2\sqrt{a}t}\right)\frac{\sqrt{a}t^2-bt+\sqrt{a}c}{(b-2\sqrt{a}t)^2}\,dt & (a>0)\\ 2(\beta-\alpha)\displaystyle\int f\!\left(\frac{\alpha+\beta t^2}{1+t^2},\frac{\sqrt{-a}(\beta-\alpha)t}{1+t^2}\right)\frac{t}{(1+t^2)^2}\,dt & (a<0,\ b^2-4ac>0)\end{cases}`,
                hint: String.raw`实用中先配方化为 $\sqrt{u^2\pm k^2}$ 或 $\sqrt{k^2-u^2}$ 用三角换元更省事`
              }
            ]
          },
          {
            code: '1.6.3',
            title: String.raw`三角関数の積分（三角函数换元积分法）`,
            examStatus: 'must',
            examNote: String.raw`万能公式必背`,
            summary: String.raw`利用奇偶性凑 $\sin x$、$\cos x$ 或 $\tan x$ 换元；一般有理三角函数使用万能代换 $t=\tan(x/2)$。`,
            formulas: [
              {
                eqNum: '(2.44)',
                name: String.raw`正弦换元`,
                lhs: String.raw`\int f(\sin x)\cos x\,dx`,
                rhs: String.raw`\int f(t)\,dt\quad (t=\sin x)`,
                full: String.raw`\int f(\sin x)\cos x\,dx=\int f(t)\,dt\quad (t=\sin x)`,
                hint: String.raw`关于 $\cos x$ 为奇函数时适用`
              },
              {
                eqNum: '(2.45)',
                name: String.raw`余弦换元`,
                lhs: String.raw`\int f(\cos x)\sin x\,dx`,
                rhs: String.raw`-\int f(t)\,dt\quad (t=\cos x)`,
                full: String.raw`\int f(\cos x)\sin x\,dx=-\int f(t)\,dt\quad (t=\cos x)`,
                hint: String.raw`关于 $\sin x$ 为奇函数时适用，别忘负号`
              },
              {
                eqNum: '(2.46)',
                name: String.raw`正切换元（$\sin^2 x,\ \cos^2 x,\ \tan x$ 型）`,
                lhs: String.raw`\int f(\sin^2 x,\cos^2 x,\tan x)\,dx`,
                rhs: String.raw`\int f\!\left(\frac{t^2}{1+t^2},\frac{1}{1+t^2},t\right)\frac{dt}{1+t^2}\quad (t=\tan x)`,
                full: String.raw`\int f(\sin^2 x,\cos^2 x,\tan x)\,dx=\int f\!\left(\frac{t^2}{1+t^2},\frac{1}{1+t^2},t\right)\frac{dt}{1+t^2}\quad (t=\tan x)`,
                hint: String.raw`当被积函数满足 $R(-\sin x,-\cos x)=R(\sin x,\cos x)$ 时优先用 $t=\tan x$`
              },
              {
                eqNum: '(2.47)',
                name: String.raw`万能代换（Weierstrass 替换）`,
                lhs: String.raw`\int f(\sin x,\cos x)\,dx`,
                rhs: String.raw`\int f\!\left(\frac{2t}{1+t^2},\frac{1-t^2}{1+t^2}\right)\frac{2\,dt}{1+t^2}\quad \left(t=\tan\frac{x}{2}\right)`,
                full: String.raw`\int f(\sin x,\cos x)\,dx=\int f\!\left(\frac{2t}{1+t^2},\frac{1-t^2}{1+t^2}\right)\frac{2\,dt}{1+t^2}\quad \left(t=\tan\frac{x}{2}\right)`,
                hint: String.raw`记熟三件套：$\sin x=\frac{2t}{1+t^2},\ \cos x=\frac{1-t^2}{1+t^2},\ dx=\frac{2\,dt}{1+t^2}$`
              }
            ]
          },
          {
            code: '1.6.4',
            title: String.raw`指数関数の積分（指数函数换元积分）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`含有 $e^x$ 的有理式直接令 $t=e^x$ 化为有理函数积分。`,
            formulas: [
              {
                eqNum: '(2.48)',
                name: String.raw`指数函数换元`,
                lhs: String.raw`\int f(e^x)\,dx`,
                rhs: String.raw`\int f(t)\frac{dt}{t}\quad (t=e^x)`,
                full: String.raw`\int f(e^x)\,dx=\int f(t)\frac{dt}{t}\quad (t=e^x)`,
                hint: String.raw`$dx=dt/t$，不要遗漏分母的 $t$`
              }
            ]
          }
        ]
      },
      {
        secCode: '§2',
        title: String.raw`定積分（定积分、广义积分与几何应用）`,
        pdfPage: 133,
        examStatus: 'must',
        examNote: String.raw`广义积分、伽马/贝塔函数与几何应用均为高频考点`,
        items: [
          {
            code: '2.1',
            title: String.raw`定積分の定義（黎曼和与定积分定义）`,
            examStatus: 'must',
            examNote: String.raw`区分求积法常考`,
            summary: String.raw`将 $[a,b]$ 分割为 $n$ 个子区间 $[x_{k-1},x_k]$，取 $\delta_k=x_k-x_{k-1}$ 及代表点 $\xi_k\in[x_{k-1},x_k]$，最大步长 $\delta=\max\delta_k\to 0$ 时黎曼和的极限即为定积分。`,
            formulas: [
              {
                eqNum: '(2.49)',
                name: String.raw`黎曼和`,
                lhs: String.raw`\sum_{k=1}^n f(\xi_k)\delta_k`,
                rhs: String.raw`f(\xi_1)\delta_1+\cdots+f(\xi_n)\delta_n`,
                full: String.raw`\sum_{k=1}^n f(\xi_k)\delta_k=f(\xi_1)\delta_1+\cdots+f(\xi_n)\delta_n\quad (\delta_k=x_k-x_{k-1})`,
                hint: String.raw`区分求积法特例：$\lim_{n\to\infty}\frac{1}{n}\sum_{k=1}^n f(k/n)=\int_0^1 f(x)\,dx$`
              },
              {
                eqNum: '(2.50)',
                name: String.raw`定积分的黎曼极限定义`,
                lhs: String.raw`\lim_{\delta\to 0}\sum_{k=1}^n f(\xi_k)\delta_k`,
                rhs: String.raw`\int_a^b f(x)\,dx`,
                full: String.raw`\lim_{\delta\to 0}\sum_{k=1}^n f(\xi_k)\delta_k=\int_a^b f(x)\,dx`,
                hint: String.raw`极限与分割及代表点 $\xi_k$ 选法无关`
              }
            ]
          },
          {
            code: '2.2',
            title: String.raw`微分積分学の基本定理（牛顿-莱布尼茨公式）`,
            examStatus: 'must',
            examNote: String.raw`核心基础`,
            summary: String.raw`连续函数在 $[a,b]$ 上的定积分等于其任意原函数在上下限之差。`,
            formulas: [
              {
                eqNum: '(2.51)',
                name: String.raw`微积分基本定理（牛顿-莱布尼茨公式）`,
                lhs: String.raw`\int_a^b f(x)\,dx`,
                rhs: String.raw`F(b)-F(a)\quad (F'(x)=f(x))`,
                full: String.raw`\int_a^b f(x)\,dx=F(b)-F(a)`,
                hint: String.raw`记作 $[F(x)]_a^b$`
              }
            ]
          },
          {
            code: '2.3',
            title: String.raw`定積分の性質（定积分基本性质与施瓦茨不等式）`,
            examStatus: 'must',
            examNote: String.raw`高频必考`,
            summary: String.raw`包括线性性、上下限反号性、区间可加性、周期函数平移不变性、保号性、绝对值不等式以及柯西-施瓦茨不等式。`,
            formulas: [
              {
                eqNum: '(2.52)',
                name: String.raw`定积分线性性`,
                lhs: String.raw`\int_a^b\{f(x)\pm g(x)\}\,dx,\quad \int_a^b \alpha f(x)\,dx`,
                rhs: String.raw`\int_a^b f(x)\,dx\pm\int_a^b g(x)\,dx,\quad \alpha\int_a^b f(x)\,dx`,
                full: String.raw`\int_a^b\{f(x)\pm g(x)\}\,dx=\int_a^b f(x)\,dx\pm\int_a^b g(x)\,dx,\quad \int_a^b \alpha f(x)\,dx=\alpha\int_a^b f(x)\,dx`,
                hint: String.raw`线性组合可直接拆项积分`
              },
              {
                eqNum: '(2.53)',
                name: String.raw`定积分上下限互换`,
                lhs: String.raw`\int_a^b f(x)\,dx`,
                rhs: String.raw`-\int_b^a f(x)\,dx`,
                full: String.raw`\int_a^b f(x)\,dx=-\int_b^a f(x)\,dx`,
                hint: String.raw`交换积分上下限变号`
              },
              {
                eqNum: '(2.54)',
                name: String.raw`定积分区间加法性`,
                lhs: String.raw`\int_a^b f(x)\,dx+\int_b^c f(x)\,dx`,
                rhs: String.raw`\int_a^c f(x)\,dx`,
                full: String.raw`\int_a^b f(x)\,dx+\int_b^c f(x)\,dx=\int_a^c f(x)\,dx`,
                hint: String.raw`常用于分段函数或含绝对值被积函数拆区间`
              },
              {
                eqNum: '(2.55)',
                name: String.raw`周期函数全周期积分不变性`,
                lhs: String.raw`\int_a^{a+T} f(x)\,dx`,
                rhs: String.raw`\int_0^T f(x)\,dx\quad (f(x+T)=f(x))`,
                full: String.raw`\int_a^{a+T} f(x)\,dx=\int_0^T f(x)\,dx`,
                hint: String.raw`傅里叶级数中 $[-\pi,\pi]$ 与 $[0,2\pi]$ 等价的基础`
              },
              {
                eqNum: '(2.56)',
                name: String.raw`定积分单调性（保号性）`,
                lhs: String.raw`f(x)\ge g(x)\text{ on }[a,b]`,
                rhs: String.raw`\int_a^b f(x)\,dx\ge\int_a^b g(x)\,dx`,
                full: String.raw`f(x)\ge g(x)\implies \int_a^b f(x)\,dx\ge\int_a^b g(x)\,dx\quad (a\le b)`,
                hint: String.raw`用于积分不等式放缩`
              },
              {
                eqNum: '(2.57)',
                name: String.raw`定积分绝对值不等式`,
                lhs: String.raw`\left|\int_a^b f(x)\,dx\right|`,
                rhs: String.raw`\le\int_a^b |f(x)|\,dx`,
                full: String.raw`\left|\int_a^b f(x)\,dx\right|\le\int_a^b |f(x)|\,dx\quad (a\le b)`,
                hint: String.raw`证明广义积分绝对收敛与估计积分上界必备`
              },
              {
                eqNum: '(2.58)',
                name: String.raw`积分形式的施瓦茨不等式`,
                lhs: String.raw`\left(\int_a^b f(x)g(x)\,dx\right)^2`,
                rhs: String.raw`\le\int_a^b\{f(x)\}^2\,dx\cdot\int_a^b\{g(x)\}^2\,dx`,
                full: String.raw`\left(\int_a^b f(x)g(x)\,dx\right)^2\le\int_a^b\{f(x)\}^2\,dx\cdot\int_a^b\{g(x)\}^2\,dx`,
                hint: String.raw`函数空间内积 $|\langle f,g\rangle|^2\le\|f\|^2\|g\|^2$ 的体现`
              }
            ]
          },
          {
            code: '2.4',
            title: String.raw`積分に関する平均値の定理（积分第一中值定理）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`闭区间 $[a,b]$ 上连续函数 $f(x)$ 的积分等于某中值点函数值乘以区间长度。`,
            formulas: [
              {
                eqNum: '(2.59)',
                name: String.raw`积分第一中值定理`,
                lhs: String.raw`\int_a^b f(x)\,dx`,
                rhs: String.raw`f(\xi)(b-a)\quad (a\le\xi\le b)`,
                full: String.raw`\int_a^b f(x)\,dx=f(\xi)(b-a)\quad (a\le\xi\le b)`,
                hint: String.raw`由最值定理与介值定理联合推出`
              }
            ]
          },
          {
            code: '2.5',
            title: String.raw`積分上限関数の微分（变上限积分求导）`,
            examStatus: 'must',
            examNote: String.raw`高频必考`,
            summary: String.raw`连续函数 $f$ 的变上限积分 $F(x)=\int_a^x f(t)\,dt$ 是 $f(x)$ 的原函数，满足 $F'(x)=f(x)$。`,
            formulas: [
              {
                eqNum: '(2.60)',
                name: String.raw`变上限积分求导定理`,
                lhs: String.raw`F(x)=\int_a^x f(t)\,dt`,
                rhs: String.raw`F'(x)=f(x)`,
                full: String.raw`F(x)=\int_a^x f(t)\,dt\iff F'(x)=f(x)`,
                hint: String.raw`若上下限为函数 $\varphi(x),\psi(x)$，配合链式法则：$\frac{d}{dx}\int_{\varphi(x)}^{\psi(x)}f(t)\,dt=f(\psi(x))\psi'(x)-f(\varphi(x))\varphi'(x)$`
              }
            ]
          },
          {
            code: '2.6',
            title: String.raw`置換積分（定积分换元法）`,
            examStatus: 'must',
            examNote: String.raw`高频必考`,
            summary: String.raw`作变量替换 $x=\varphi(t)$ 时同步更换积分上下限 $a=\varphi(\alpha),\ b=\varphi(\beta)$，无需再代回原变量。`,
            formulas: [
              {
                eqNum: '(2.61)',
                name: String.raw`定积分换元公式`,
                lhs: String.raw`\int_a^b f(x)\,dx`,
                rhs: String.raw`\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,dt\quad (a=\varphi(\alpha),\ b=\varphi(\beta))`,
                full: String.raw`\int_a^b f(x)\,dx=\int_\alpha^\beta f\{\varphi(t)\}\varphi'(t)\,dt`,
                hint: String.raw`换元必换限！常配合对称性 $\int_0^a f(x)\,dx=\int_0^a f(a-x)\,dx$`
              }
            ]
          },
          {
            code: '2.7',
            title: String.raw`部分積分（定积分分部积分法）`,
            examStatus: 'must',
            examNote: String.raw`沃利斯公式推导等高频必考`,
            summary: String.raw`定积分分部积分时首项直接代入上下限求值。`,
            formulas: [
              {
                eqNum: '(2.62)',
                name: String.raw`定积分分部积分公式`,
                lhs: String.raw`\int_a^b f(x)g'(x)\,dx`,
                rhs: String.raw`\bigl[f(x)g(x)\bigr]_a^b-\int_a^b f'(x)g(x)\,dx`,
                full: String.raw`\int_a^b f(x)g'(x)\,dx=\bigl[f(x)g(x)\bigr]_a^b-\int_a^b f'(x)g(x)\,dx`,
                hint: String.raw`常用于推 $\int_0^{\pi/2}\sin^n x\,dx$ 递推式与傅里叶系数`
              }
            ]
          },
          {
            code: '2.8',
            title: String.raw`広義の積分・ガンマ関数・ベータ関数（广义积分与 $\Gamma,B$ 函数）`,
            examStatus: 'must',
            examNote: String.raw`两校极高频核心考点`,
            summary: String.raw`包含无穷区间积分与无界瑕积分的定义、柯西收敛准则、绝对收敛、幂次比较判别法（$\lim_{x\to\infty}x^\lambda f(x)=l,\ \lambda>1$ 收敛；$\lim_{x\to a}(x-a)^\lambda f(x)=l,\ 0<\lambda<1$ 收敛），以及核心特殊函数 $\Gamma(x)$、斯特林公式与 $B(x,y)$。`,
            formulas: [
              {
                eqNum: '(2.63)',
                name: String.raw`无穷区间广义积分定义`,
                lhs: String.raw`\int_a^{+\infty} f(x)\,dx,\quad \int_{-\infty}^b f(x)\,dx`,
                rhs: String.raw`\lim_{b\to+\infty}\int_a^b f(x)\,dx,\quad \lim_{a\to-\infty}\int_a^b f(x)\,dx`,
                full: String.raw`\int_a^{+\infty} f(x)\,dx=\lim_{b\to+\infty}\int_a^b f(x)\,dx,\quad \int_{-\infty}^b f(x)\,dx=\lim_{a\to-\infty}\int_a^b f(x)\,dx`,
                hint: String.raw`双边无穷积分 $\int_{-\infty}^{+\infty}$ 需两侧分别独立取极限收敛`
              },
              {
                eqNum: '(2.64)',
                name: String.raw`含内部瑕点的广义积分定义`,
                lhs: String.raw`\int_a^b f(x)\,dx\quad (\lim_{x\to c}f(x)=\infty,\ c\in(a,b))`,
                rhs: String.raw`\lim_{\varepsilon_1\to+0}\int_a^{c-\varepsilon_1}f(x)\,dx+\lim_{\varepsilon_2\to+0}\int_{c+\varepsilon_2}^b f(x)\,dx`,
                full: String.raw`\int_a^b f(x)\,dx=\lim_{\varepsilon_1\to+0}\int_a^{c-\varepsilon_1}f(x)\,dx+\lim_{\varepsilon_2\to+0}\int_{c+\varepsilon_2}^b f(x)\,dx`,
                hint: String.raw`注意 $\varepsilon_1,\varepsilon_2$ 必须独立趋于 $+0$，不可直接取 $\varepsilon_1=\varepsilon_2$（那只是柯西主值）`
              },
              {
                eqNum: '(2.65)',
                name: String.raw`伽马函数（Gamma Function）定义与递推`,
                lhs: String.raw`\Gamma(x)`,
                rhs: String.raw`\int_0^\infty t^{x-1}e^{-t}\,dt\ (x>0),\quad \Gamma(x+1)=x\Gamma(x),\quad \Gamma(n+1)=n!`,
                full: String.raw`\Gamma(x)=\int_0^\infty t^{x-1}e^{-t}\,dt\ (x>0),\quad \Gamma(x+1)=x\Gamma(x),\quad \Gamma(n+1)=n!`,
                hint: String.raw`必背特值：$\Gamma(1)=1,\ \Gamma(1/2)=\sqrt{\pi}$`
              },
              {
                eqNum: '(2.66)',
                name: String.raw`伽马函数的斯特林渐近展开`,
                lhs: String.raw`\Gamma(x)\quad (x\to\infty)`,
                rhs: String.raw`\sqrt{2\pi}\,x^{x-1/2}e^{-x}\!\left(1+\frac{1}{12x}+\frac{1}{288x^2}-\frac{139}{51840x^3}-\cdots\right)`,
                full: String.raw`\Gamma(x)\sim\sqrt{2\pi}\,x^{x-1/2}e^{-x}\!\left(1+\frac{1}{12x}+\frac{1}{288x^2}-\frac{139}{51840x^3}-\cdots\right)\quad (x\to\infty)`,
                hint: String.raw`记住主项 $\sqrt{2\pi}\,x^{x-1/2}e^{-x}$ 与一阶修正 $+\frac{1}{12x}$`
              },
              {
                eqNum: '(2.67)',
                name: String.raw`斯特林公式（Stirling's Formula）`,
                lhs: String.raw`n!\quad (n\to\infty)`,
                rhs: String.raw`\sqrt{2\pi n}\,n^n e^{-n}`,
                full: String.raw`n!\sim\sqrt{2\pi n}\,n^n e^{-n}\quad (n\to\infty)`,
                hint: String.raw`求含 $n!$ 的数列极限或级数敛散性时极好用`
              },
              {
                eqNum: '(2.68)',
                name: String.raw`贝塔函数（Beta Function）定义`,
                lhs: String.raw`B(x,y)`,
                rhs: String.raw`\int_0^1 t^{x-1}(1-t)^{y-1}\,dt\quad (x,y>0)`,
                full: String.raw`B(x,y)=\int_0^1 t^{x-1}(1-t)^{y-1}\,dt\quad (x,y>0)`,
                hint: String.raw`令 $t=\sin^2\theta$ 得高频变形 $B(x,y)=2\int_0^{\pi/2}\sin^{2x-1}\theta\cos^{2y-1}\theta\,d\theta$`
              },
              {
                eqNum: '(2.69)',
                name: String.raw`贝塔函数与伽马函数的关系`,
                lhs: String.raw`B(x,y)`,
                rhs: String.raw`B(y,x)=\frac{\Gamma(x)\Gamma(y)}{\Gamma(x+y)}`,
                full: String.raw`B(x,y)=B(y,x)=\frac{\Gamma(x)\Gamma(y)}{\Gamma(x+y)}`,
                hint: String.raw`算 $\int_0^1 x^p(1-x)^q\,dx$ 或 $\int_0^{\pi/2}\sin^m\theta\cos^n\theta\,d\theta$ 秒杀公式`
              }
            ]
          },
          {
            code: '2.9.1',
            title: String.raw`面積（平面图形面积）`,
            examStatus: 'must',
            examNote: String.raw`常考`,
            summary: String.raw`直角坐标曲线围成面积及极坐标扇形面积公式。`,
            formulas: [
              {
                eqNum: '(2.70)',
                name: String.raw`直角坐标平面面积`,
                lhs: String.raw`A`,
                rhs: String.raw`\int_a^b\{f(x)-g(x)\}\,dx\quad (g(x)\le f(x))`,
                full: String.raw`A=\int_a^b\{f(x)-g(x)\}\,dx`,
                hint: String.raw`上曲线减下曲线从左积到右`
              },
              {
                eqNum: '(2.71)',
                name: String.raw`极坐标扇形面积`,
                lhs: String.raw`A`,
                rhs: String.raw`\frac{1}{2}\int_\alpha^\beta r^2\,d\theta=\frac{1}{2}\int_\alpha^\beta\{f(\theta)\}^2\,d\theta`,
                full: String.raw`A=\frac{1}{2}\int_\alpha^\beta r^2\,d\theta=\frac{1}{2}\int_\alpha^\beta\{f(\theta)\}^2\,d\theta`,
                hint: String.raw`切勿漏掉系数 $\frac{1}{2}$`
              }
            ]
          },
          {
            code: '2.9.2',
            title: String.raw`曲線の長さ（平面曲线弧长）`,
            examStatus: 'must',
            examNote: String.raw`常考`,
            summary: String.raw`显式、参数式与极坐标下平面曲线的弧长积分公式。`,
            formulas: [
              {
                eqNum: '(2.72)',
                name: String.raw`显函数曲线弧长`,
                lhs: String.raw`L`,
                rhs: String.raw`\int_a^b\sqrt{(dx)^2+(dy)^2}=\int_a^b\sqrt{1+\{f'(x)\}^2}\,dx`,
                full: String.raw`L=\int_a^b\sqrt{(dx)^2+(dy)^2}=\int_a^b\sqrt{1+\{f'(x)\}^2}\,dx`,
                hint: String.raw`微元 $ds=\sqrt{1+y'^2}\,dx$`
              },
              {
                eqNum: '(2.73)',
                name: String.raw`参数曲线弧长`,
                lhs: String.raw`L`,
                rhs: String.raw`\int_\alpha^\beta\sqrt{\left(\frac{dx}{dt}\right)^2+\left(\frac{dy}{dt}\right)^2}\,dt`,
                full: String.raw`L=\int_\alpha^\beta\sqrt{\left(\frac{dx}{dt}\right)^2+\left(\frac{dy}{dt}\right)^2}\,dt`,
                hint: String.raw`摆线、星形线等经典题必用`
              },
              {
                eqNum: '(2.74)',
                name: String.raw`极坐标曲线弧长`,
                lhs: String.raw`L`,
                rhs: String.raw`\int_\alpha^\beta\sqrt{(r\,d\theta)^2+(dr)^2}=\int_\alpha^\beta\sqrt{\{f(\theta)\}^2+\{f'(\theta)\}^2}\,d\theta`,
                full: String.raw`L=\int_\alpha^\beta\sqrt{(r\,d\theta)^2+(dr)^2}=\int_\alpha^\beta\sqrt{\{f(\theta)\}^2+\{f'(\theta)\}^2}\,d\theta`,
                hint: String.raw`极坐标微元 $ds^2=dr^2+r^2d\theta^2$`
              }
            ]
          },
          {
            code: '2.9.3',
            title: String.raw`回転体の表面積と体積（旋转体表面积与体积）`,
            examStatus: 'must',
            examNote: String.raw`常考`,
            summary: String.raw`曲线 $y=f(x)\ge 0$ 绕 $x$ 轴旋转一周所得旋转体的侧表面积与体积公式。`,
            formulas: [
              {
                eqNum: '(2.75)',
                name: String.raw`绕 $x$ 轴旋转体表面积`,
                lhs: String.raw`S`,
                rhs: String.raw`2\pi\int_a^b y\sqrt{(dx)^2+(dy)^2}=2\pi\int_a^b f(x)\sqrt{1+\{f'(x)\}^2}\,dx`,
                full: String.raw`S=2\pi\int_a^b y\sqrt{(dx)^2+(dy)^2}=2\pi\int_a^b f(x)\sqrt{1+\{f'(x)\}^2}\,dx`,
                hint: String.raw`微圆台侧面积 $2\pi y\,ds$`
              },
              {
                eqNum: '(2.76)',
                name: String.raw`绕 $x$ 轴旋转体体积`,
                lhs: String.raw`V`,
                rhs: String.raw`\pi\int_a^b\{f(x)\}^2\,dx`,
                full: String.raw`V=\pi\int_a^b\{f(x)\}^2\,dx`,
                hint: String.raw`圆盘截面积 $\pi y^2$ 乘厚度 $dx$`
              }
            ]
          },
          {
            code: '2.9.4',
            title: String.raw`平均値，重心，慣性能率（平均值、重心与转动惯量）`,
            examStatus: 'optional',
            examNote: String.raw`物理力学应用，了解即可`,
            summary: String.raw`离散与连续情形下的加权平均值、曲线质心坐标、转动惯量 $I$ 及回转半径 $R=\sqrt{I/M}$。`,
            formulas: [
              {
                eqNum: '(2.77)',
                name: String.raw`离散加权平均`,
                lhs: String.raw`E`,
                rhs: String.raw`\sum_{k=1}^n p_k a_k\bigg/\sum_{k=1}^n p_k`,
                full: String.raw`E=\frac{\sum_{k=1}^n p_k a_k}{\sum_{k=1}^n p_k}`,
                hint: String.raw`权重和作分母`
              },
              {
                eqNum: '(2.78)',
                name: String.raw`函数区间平均值（含加权）`,
                lhs: String.raw`E`,
                rhs: String.raw`\begin{cases}\dfrac{\int_a^b p(x)f(x)\,dx}{\int_a^b p(x)\,dx} & (p(x)\ne 1)\\ \dfrac{1}{b-a}\int_a^b f(x)\,dx & (p(x)=1)\end{cases}`,
                full: String.raw`E=\begin{cases}\dfrac{\int_a^b p(x)f(x)\,dx}{\int_a^b p(x)\,dx} & (p(x)\ne 1)\\ \dfrac{1}{b-a}\int_a^b f(x)\,dx & (p(x)=1)\end{cases}`,
                hint: String.raw`$p(x)=1$ 即区间积分除以区间长度`
              },
              {
                eqNum: '(2.79)',
                name: String.raw`质点系重心坐标`,
                lhs: String.raw`\xi,\ \eta,\ \zeta`,
                rhs: String.raw`\frac{1}{M}\sum_{k=1}^n m_k x_k,\quad \frac{1}{M}\sum_{k=1}^n m_k y_k,\quad \frac{1}{M}\sum_{k=1}^n m_k z_k\quad \left(M=\sum_{k=1}^n m_k\right)`,
                full: String.raw`\xi=\frac{1}{M}\sum_{k=1}^n m_k x_k,\ \eta=\frac{1}{M}\sum_{k=1}^n m_k y_k,\ \zeta=\frac{1}{M}\sum_{k=1}^n m_k z_k,\ M=\sum_{k=1}^n m_k`,
                hint: String.raw`各坐标的质量加权平均`
              },
              {
                eqNum: '(2.80)',
                name: String.raw`参数曲线重心坐标`,
                lhs: String.raw`\xi,\ \eta,\ \zeta`,
                rhs: String.raw`\frac{\int_{s_0}^{s_1}\rho x\,ds}{\int_{s_0}^{s_1}\rho\,ds},\quad \frac{\int_{s_0}^{s_1}\rho y\,ds}{\int_{s_0}^{s_1}\rho\,ds},\quad \frac{\int_{s_0}^{s_1}\rho z\,ds}{\int_{s_0}^{s_1}\rho\,ds}`,
                full: String.raw`\xi=\frac{\int_{s_0}^{s_1}\rho x\,ds}{\int_{s_0}^{s_1}\rho\,ds},\ \eta=\frac{\int_{s_0}^{s_1}\rho y\,ds}{\int_{s_0}^{s_1}\rho\,ds},\ \zeta=\frac{\int_{s_0}^{s_1}\rho z\,ds}{\int_{s_0}^{s_1}\rho\,ds}`,
                hint: String.raw`线密度微元 $dm=\rho(s)\,ds$`
              },
              {
                eqNum: '(2.81)',
                name: String.raw`显式曲线 $y=f(x)$ 重心坐标`,
                lhs: String.raw`\xi,\ \eta,\ \zeta`,
                rhs: String.raw`\frac{\int_a^b\rho x\sqrt{1+y'^2}\,dx}{\int_a^b\rho\sqrt{1+y'^2}\,dx},\quad \frac{\int_a^b\rho y\sqrt{1+y'^2}\,dx}{\int_a^b\rho\sqrt{1+y'^2}\,dx},\quad \frac{\int_a^b\rho z\sqrt{1+y'^2}\,dx}{\int_a^b\rho\sqrt{1+y'^2}\,dx}`,
                full: String.raw`\xi=\frac{\int_a^b\rho x\sqrt{1+y'^2}\,dx}{\int_a^b\rho\sqrt{1+y'^2}\,dx},\ \eta=\frac{\int_a^b\rho y\sqrt{1+y'^2}\,dx}{\int_a^b\rho\sqrt{1+y'^2}\,dx},\ \zeta=\frac{\int_a^b\rho z\sqrt{1+y'^2}\,dx}{\int_a^b\rho\sqrt{1+y'^2}\,dx}`,
                hint: String.raw`平面曲线位于 $z=0$ 时 $\zeta=0$`
              },
              {
                eqNum: '(2.82)',
                name: String.raw`转动惯量与回转半径`,
                lhs: String.raw`I,\quad R`,
                rhs: String.raw`\sum_{k=1}^n m_k r_k^2=\int\rho r^2\,dv,\quad R=\sqrt{\frac{I}{M}}`,
                full: String.raw`I=\sum_{k=1}^n m_k r_k^2=\int\rho r^2\,dv,\qquad R=\sqrt{\frac{I}{M}}`,
                hint: String.raw`$r$ 为质元到转轴的垂直距离`
              },
              {
                eqNum: '(2.83)',
                name: String.raw`参数曲线绕 $z$ 轴的转动惯量`,
                lhs: String.raw`I_z`,
                rhs: String.raw`\int_{s_0}^{s_1}\rho(x^2+y^2)\,ds`,
                full: String.raw`I_z=\int_{s_0}^{s_1}\rho(x^2+y^2)\,ds`,
                hint: String.raw`点 $(x,y,z)$ 到 $z$ 轴的距离平方为 $x^2+y^2$`
              }
            ]
          },
          {
            code: '2.10',
            title: String.raw`シンプソンの公式（辛普森数值积分公式）`,
            examStatus: 'optional',
            examNote: String.raw`数值近似法，了解即可`,
            summary: String.raw`将 $[a,b]$ 作 $2n$ 等分（步长 $h=(b-a)/(2n)$），每相邻两小段用过三点的抛物线近似求积分。`,
            formulas: [
              {
                eqNum: '(2.84)',
                name: String.raw`辛普森公式（Simpson's Rule）`,
                lhs: String.raw`\int_a^b f(x)\,dx`,
                rhs: String.raw`\approx\frac{h}{3}\bigl\{y_0+4(y_1+y_3+\cdots+y_{2n-1})+2(y_2+y_4+\cdots+y_{2n-2})+y_{2n}\bigr\}`,
                full: String.raw`\int_a^b f(x)\,dx\approx\frac{h}{3}\sum_{k=1}^n(y_{2k-2}+4y_{2k-1}+y_{2k})=\frac{h}{3}\bigl\{y_0+4(y_1+y_3+\cdots+y_{2n-1})+2(y_2+y_4+\cdots+y_{2n-2})+y_{2n}\bigr\}`,
                hint: String.raw`权重规律：1, 4, 2, 4, 2, ..., 4, 1，再乘 $\frac{h}{3}$`
              }
            ]
          }
        ]
      }
    ]
  },

  // =========================================================================
  // 2編 第3章 数列と級数 (ch2-3)
  // =========================================================================
  {
    chapterId: 'ch2-3',
    book: '数学I',
    module: 'M2',
    pdf: '演習_大学院入試問題_数学I_文字版.pdf',
    chapterTitle: String.raw`2編 第3章 数列と級数`,
    sections: [
      {
        secCode: '§1',
        title: String.raw`数列（数列的收敛与极限）`,
        pdfPage: 148,
        examStatus: 'must',
        examNote: String.raw`两校核心基础必考`,
        items: [
          {
            code: '1.1',
            title: String.raw`数列の収束，発散（数列极限、柯西准则与单调有界定理）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`$\varepsilon$-$N$ 定义：$\forall\varepsilon>0,\ \exists N,\ n\ge N\implies |a_n-\alpha|<\varepsilon$；柯西收敛准则：$|a_m-a_n|<\varepsilon\ (m,n\ge N)$；单调递增有上界（或单调递减有下界）的数列必收敛；等比数列 $a^n$ 在 $a>1$ 发散至 $+\infty$，$a=1$ 趋于 $1$，$|a|<1$ 趋于 $0$，$a\le -1$ 振荡。`,
            formulas: [
              {
                eqNum: '(2.85)',
                name: String.raw`数列极限四则运算法则`,
                lhs: String.raw`\lim_{n\to\infty}(a_n\pm b_n),\quad \lim_{n\to\infty}a_nb_n,\quad \lim_{n\to\infty}\frac{a_n}{b_n}`,
                rhs: String.raw`\alpha\pm\beta,\quad \alpha\beta,\quad \frac{\alpha}{\beta}\ (b_n\ne 0,\ \beta\ne 0)`,
                full: String.raw`\lim_{n\to\infty}(a_n\pm b_n)=\alpha\pm\beta,\quad \lim_{n\to\infty}a_nb_n=\alpha\beta,\quad \lim_{n\to\infty}\frac{a_n}{b_n}=\frac{\alpha}{\beta}\ (b_n\ne 0,\ \beta\ne 0)`,
                hint: String.raw`前提是 $\{a_n\}\to\alpha,\ \{b_n\}\to\beta$ 均收敛`
              },
              {
                eqNum: '',
                name: String.raw`数列柯西收敛条件`,
                lhs: String.raw`\{a_n\}\text{ 收敛}`,
                rhs: String.raw`\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ m,n\ge N\implies |a_m-a_n|<\varepsilon`,
                full: String.raw`\{a_n\}\text{ 収束}\iff \forall\varepsilon>0,\ \exists N,\ \forall m,n\ge N:\ |a_m-a_n|<\varepsilon`,
                hint: String.raw`无需事先知道极限值 $\alpha$ 即可判别收敛`
              }
            ]
          }
        ]
      },
      {
        secCode: '§2',
        title: String.raw`級数（无穷级数、收敛判别法与幂级数）`,
        pdfPage: 148,
        examStatus: 'must',
        examNote: String.raw`判别法与幂级数展开为高频必考`,
        items: [
          {
            code: '2.1',
            title: String.raw`無限級数の定義（级数与部分和）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`第 $n$ 部分和 $S_n=\sum_{k=1}^n a_k$ 的极限 $\lim_{n\to\infty}S_n=S$ 存在且有限时，称级数收敛于和 $S$，否则发散。`,
            formulas: [
              {
                eqNum: '(2.86)',
                name: String.raw`无穷级数记号与部分和收敛`,
                lhs: String.raw`a_1+a_2+\cdots+a_n+\cdots`,
                rhs: String.raw`\sum_{n=1}^\infty a_n=\lim_{n\to\infty}S_n\quad \left(S_n=\sum_{k=1}^n a_k\right)`,
                full: String.raw`a_1+a_2+\cdots+a_n+\cdots=\sum_{n=1}^\infty a_n=\sum a_n,\quad S=\lim_{n\to\infty}\sum_{k=1}^n a_k`,
                hint: String.raw`级数的和严格定义为部分和数列的极限`
              }
            ]
          },
          {
            code: '2.2',
            title: String.raw`級数収束の必要条件（一般项趋于零）`,
            examStatus: 'must',
            examNote: String.raw`发散速判`,
            summary: String.raw`$\sum_{n=1}^\infty a_n$ 收敛 $\implies \lim_{n\to\infty}a_n=0$；逆否命题：若 $\lim_{n\to\infty}a_n\ne 0$，则级数必发散（但 $a_n\to 0$ 不足以保证收敛，如调和级数 $\sum 1/n$）。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`级数收敛必要条件`,
                lhs: String.raw`\sum_{n=1}^\infty a_n\text{ 收敛}`,
                rhs: String.raw`\lim_{n\to\infty}a_n=0`,
                full: String.raw`\sum_{n=1}^\infty a_n\text{ 収束}\implies \lim_{n\to\infty}a_n=0\qquad (\lim_{n\to\infty}a_n\ne 0\implies\text{発散})`,
                hint: String.raw`审题先看一般项是否趋于 $0$，不趋于 $0$ 直接判发散`
              }
            ]
          },
          {
            code: '2.3',
            title: String.raw`級数の線形性（收敛级数的线性运算）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`两收敛级数的线性组合仍收敛，且和等于各自和的线性组合。`,
            formulas: [
              {
                eqNum: '(2.87)',
                name: String.raw`级数线性性质`,
                lhs: String.raw`\sum_{n=1}^\infty(\alpha a_n+\beta b_n)`,
                rhs: String.raw`\alpha\sum_{n=1}^\infty a_n+\beta\sum_{n=1}^\infty b_n\quad (\alpha,\beta\text{ 为常数})`,
                full: String.raw`\sum_{n=1}^\infty(\alpha a_n+\beta b_n)=\alpha\sum_{n=1}^\infty a_n+\beta\sum_{n=1}^\infty b_n`,
                hint: String.raw`需先确认 $\sum a_n$ 与 $\sum b_n$ 各自收敛方可拆分`
              }
            ]
          },
          {
            code: '2.4',
            title: String.raw`級数の結合法則（收敛级数加括号不变性）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`收敛级数在不改变项序的前提下任意加括号得到的新级数仍收敛，且和保持不变（反之不成立，如 $\sum(-1)^n$）。`,
            formulas: []
          },
          {
            code: '2.5',
            title: String.raw`コーシーの収束条件定理（级数柯西收敛准则）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`级数 $\sum_{n=1}^\infty a_n$ 收敛 $\iff \forall\varepsilon>0,\ \exists N$ 使任意 $N<n<n+p$ 都有 $|a_{n+1}+\cdots+a_{n+p}|<\varepsilon$。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`级数柯西收敛条件`,
                lhs: String.raw`\sum_{n=1}^\infty a_n\text{ 收敛}`,
                rhs: String.raw`\forall\varepsilon>0,\ \exists N,\ \forall n>N,\ \forall p\ge 1:\ |a_{n+1}+\cdots+a_{n+p}|<\varepsilon`,
                full: String.raw`\sum_{n=1}^\infty a_n\text{ 収束}\iff |a_{n+1}+\cdots+a_{n+p}|<\varepsilon\quad (N<n<n+p)`,
                hint: String.raw`即部分和尾巴任意有限段和都可任意小`
              }
            ]
          },
          {
            code: '2.6',
            title: String.raw`等比級数（几何级数）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`等比级数 $\sum_{n=1}^\infty ar^{n-1}$（$a>0$）：$|r|<1$ 时收敛于 $\frac{a}{1-r}$；$r\ge 1$ 发散至 $+\infty$；$r\le -1$ 振荡发散。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`等比级数求和公式`,
                lhs: String.raw`\sum_{n=1}^\infty a r^{n-1}\quad (|r|<1)`,
                rhs: String.raw`\frac{a}{1-r}`,
                full: String.raw`\sum_{n=1}^\infty a r^{n-1}=\frac{a}{1-r}\quad (|r|<1)`,
                hint: String.raw`比较判别法与幂级数展开的最常用基准级数`
              }
            ]
          },
          {
            code: '2.7',
            title: String.raw`正項級数（正项级数六大收敛判别法）`,
            examStatus: 'must',
            examNote: String.raw`高频必考`,
            summary: String.raw`正项级数 $a_n>0$ 收敛 $\iff$ 部分和 $S_n$ 有界。核心判别法：比较判别法（$a_n\le c b_n$）、极限比较法（$\lim a_n/b_n=c\in(0,\infty)$ 同敛散）、达朗贝尔比值判别法、柯西根值判别法、积分判别法（单调递减非负函数 $\int_k^\infty f(x)\,dx$ 与 $\sum_{v=k}^\infty f(v)$ 同敛散）以及 $p$-级数 $\sum 1/n^k$（$k>1$ 收敛，$k\le 1$ 发散）。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`达朗贝尔比值判别法（D'Alembert）`,
                lhs: String.raw`r=\lim_{n\to\infty}\frac{a_{n+1}}{a_n}`,
                rhs: String.raw`r<1\text{ 收敛},\quad r>1\text{ 发散}\quad (r=1\text{ 失效})`,
                full: String.raw`\lim_{n\to\infty}\frac{a_{n+1}}{a_n}=r:\quad r<1\implies\text{収束},\quad r>1\implies\text{発散}`,
                hint: String.raw`含阶乘 $n!$ 或指数 $a^n$ 时首选比值法`
              },
              {
                eqNum: '',
                name: String.raw`柯西根值判别法（Cauchy）`,
                lhs: String.raw`r=\lim_{n\to\infty}\sqrt[n]{a_n}`,
                rhs: String.raw`r<1\text{ 收敛},\quad r>1\text{ 发散}\quad (r=1\text{ 失效})`,
                full: String.raw`\lim_{n\to\infty}\sqrt[n]{a_n}=r:\quad r<1\implies\text{収束},\quad r>1\implies\text{発散}`,
                hint: String.raw`一般项带 $n$ 次幂时首选根值法`
              },
              {
                eqNum: '',
                name: String.raw`积分判别法与 $p$-级数（调和级数族）`,
                lhs: String.raw`\sum_{\nu=k}^\infty f(\nu)\ \text{与}\ \int_k^{+\infty}f(x)\,dx;\quad \sum_{n=1}^\infty\frac{1}{n^k}`,
                rhs: String.raw`\text{同敛散};\quad k>1\text{ 收敛},\ k\le 1\text{ 发散}`,
                full: String.raw`\int_k^{+\infty}f(x)\,dx\text{ と }\sum_{\nu=k}^\infty f(\nu)\text{ は同収束性};\qquad \sum_{n=1}^\infty\frac{1}{n^k}\begin{cases}\text{収束} & (k>1)\\\text{発散} & (k\le 1)\end{cases}`,
                hint: String.raw`含 $\log n$ 的级数（如 $\sum\frac{1}{n(\log n)^p}$）常用积分判别法`
              }
            ]
          },
          {
            code: '2.8',
            title: String.raw`交項級数（交错级数与莱布尼茨定理）`,
            examStatus: 'must',
            examNote: String.raw`常考`,
            summary: String.raw`交错级数 $\sum_{n=1}^\infty (-1)^{n-1}a_n\ (a_n>0)$ 若满足单调递减 $a_n\ge a_{n+1}$ 且 $\lim_{n\to\infty}a_n=0$，则级数必收敛（莱布尼茨定理）。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`莱布尼茨交错级数判别法`,
                lhs: String.raw`a_n\ge a_{n+1}>0,\quad \lim_{n\to\infty}a_n=0`,
                rhs: String.raw`\sum_{n=1}^\infty(-1)^{n-1}a_n\text{ 收敛}`,
                full: String.raw`a_n\ge a_{n+1}>0,\ \lim_{n\to\infty}a_n=0\implies \sum_{n=1}^\infty(-1)^{n-1}a_n\text{ 収束}`,
                hint: String.raw`验证“单调递减”与“趋于零”缺一不可`
              }
            ]
          },
          {
            code: '2.9',
            title: String.raw`絶対収束級数，条件収束級数（绝对收敛与条件收敛）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`若 $\sum|a_n|$ 收敛称绝对收敛（必蕴含 $\sum a_n$ 收敛）；若 $\sum a_n$ 收敛但 $\sum|a_n|$ 发散称条件收敛。绝对收敛级数任意重排不改变和，且两绝对收敛级数的柯西乘积 $\sum c_n\ (c_n=\sum_{k=1}^n a_k b_{n+1-k})$ 仍绝对收敛于 $AB$。`,
            formulas: []
          },
          {
            code: '2.10',
            title: String.raw`べき級数（幂级数、收敛半径与逐项微积分）`,
            examStatus: 'must',
            examNote: String.raw`极高频核心必考`,
            summary: String.raw`幂级数 $\sum_{n=0}^\infty a_n x^n$ 的收敛半径 $\rho$ 可由达朗贝尔公式 $\rho=1/\lim|a_{n+1}/a_n|$ 或柯西-阿达马公式 $\rho=1/\limsup\sqrt[n]{|a_n|}$ 求得；一致收敛的函数列允许极限与积分交换；在 $(-\rho,\rho)$ 内幂级数可逐项微分与逐项积分且收敛半径不变；阿贝尔连续性定理保证若端点 $x=\pm\rho$ 处收敛则和函数在该端点单侧连续。`,
            formulas: [
              {
                eqNum: '(2.88)',
                name: String.raw`幂级数（整级数）定义与收敛半径`,
                lhs: String.raw`\sum_{n=0}^\infty a_n x^n,\quad \rho`,
                rhs: String.raw`a_0+a_1x+\cdots+a_n x^n+\cdots,\quad \rho=\frac{1}{\lim_{n\to\infty}|a_{n+1}/a_n|}=\frac{1}{\lim_{n\to\infty}\sqrt[n]{|a_n|}}`,
                full: String.raw`\sum_{n=0}^\infty a_n x^n=a_0+a_1x+\cdots+a_nx^n+\cdots,\qquad \rho=\frac{1}{k}\quad \left(k=\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|\text{ または }\lim_{n\to\infty}\sqrt[n]{|a_n|}\right)`,
                hint: String.raw`求收敛域时务必单独检验两个端点 $x=\pm\rho$ 的敛散性`
              },
              {
                eqNum: '(2.89)',
                name: String.raw`幂级数逐项微分公式`,
                lhs: String.raw`f'(x)=\left(\sum_{n=0}^\infty a_n x^n\right)'`,
                rhs: String.raw`\sum_{n=1}^\infty n a_n x^{n-1}\quad (|x|<\rho)`,
                full: String.raw`f'(x)=\left(\sum_{n=0}^\infty a_n x^n\right)'=\sum_{n=1}^\infty n a_n x^{n-1}\quad (-\rho<x<\rho)`,
                hint: String.raw`级数求和技巧：先逐项积分/微分转化为等比级数`
              },
              {
                eqNum: '(2.90)',
                name: String.raw`幂级数逐项积分公式`,
                lhs: String.raw`\int_0^\xi\left(\sum_{n=0}^\infty a_n x^n\right)dx`,
                rhs: String.raw`\sum_{n=0}^\infty\frac{a_n}{n+1}\xi^{n+1}\quad (-\rho<\xi<\rho)`,
                full: String.raw`\int_0^\xi\sum_{n=0}^\infty a_n x^n\,dx=\sum_{n=0}^\infty\frac{a_n}{n+1}\xi^{n+1}\quad (-\rho<\xi<\rho)`,
                hint: String.raw`常用来由 $\frac{1}{1+x^2}$ 推 $\tan^{-1}x$、由 $\frac{1}{1+x}$ 推 $\log(1+x)$ 展开`
              }
            ]
          },
          {
            code: '2.11',
            title: String.raw`関数の展開（常用函数的无穷麦克劳林级数表）`,
            examStatus: 'must',
            examNote: String.raw`必须倒背如流（含收敛区间）`,
            summary: String.raw`一般麦克劳林级数 $f(x)=\sum_{n=0}^\infty\frac{f^{(n)}(0)}{n!}x^n$ 及七大初等函数的无穷幂级数展开与收敛域。`,
            formulas: [
              {
                eqNum: '(2.91)',
                name: String.raw`$e^x$ 麦克劳林级数`,
                lhs: String.raw`e^x`,
                rhs: String.raw`1+\frac{x}{1!}+\frac{x^2}{2!}+\cdots+\frac{x^n}{n!}+\cdots\quad (-\infty<x<+\infty)`,
                full: String.raw`e^x=\sum_{n=0}^\infty\frac{x^n}{n!}=1+\frac{x}{1!}+\frac{x^2}{2!}+\cdots+\frac{x^n}{n!}+\cdots\quad (-\infty<x<+\infty)`,
                hint: String.raw`收敛半径 $\rho=+\infty$`
              },
              {
                eqNum: '(2.91)',
                name: String.raw`$\sin x$ 与 $\cos x$ 麦克劳林级数`,
                lhs: String.raw`\sin x,\quad \cos x`,
                rhs: String.raw`\sum_{n=1}^\infty(-1)^{n-1}\frac{x^{2n-1}}{(2n-1)!},\quad \sum_{n=0}^\infty(-1)^n\frac{x^{2n}}{(2n)!}\quad (-\infty<x<+\infty)`,
                full: String.raw`\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots+(-1)^{n-1}\frac{x^{2n-1}}{(2n-1)!}+\cdots,\quad \cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots+(-1)^n\frac{x^{2n}}{(2n)!}+\cdots`,
                hint: String.raw`全实数轴收敛，$\rho=+\infty$`
              },
              {
                eqNum: '(2.91)',
                name: String.raw`$\log(1+x)$ 与 $(1+x)^m$ 麦克劳林级数`,
                lhs: String.raw`\log(1+x),\quad (1+x)^m`,
                rhs: String.raw`\sum_{n=1}^\infty(-1)^{n-1}\frac{x^n}{n}\ (-1<x\le 1),\quad 1+\sum_{n=1}^\infty\frac{m(m-1)\cdots(m-n+1)}{n!}x^n\ (|x|<1)`,
                full: String.raw`\log(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots+(-1)^{n-1}\frac{x^n}{n}+\cdots\ (-1<x\le 1),\quad (1+x)^m=1+mx+\frac{m(m-1)}{2!}x^2+\cdots+\frac{m(m-1)\cdots(m-n+1)}{n!}x^n+\cdots\ (-1<x<1)`,
                hint: String.raw`令 $x=1$ 得莱布尼茨级数 $\log 2=1-\frac{1}{2}+\frac{1}{3}-\cdots$`
              },
              {
                eqNum: '(2.91)',
                name: String.raw`$\tan^{-1}x$ 与 $\sin^{-1}x$ 麦克劳林级数`,
                lhs: String.raw`\tan^{-1}x,\quad \sin^{-1}x`,
                rhs: String.raw`\sum_{n=0}^\infty(-1)^n\frac{x^{2n+1}}{2n+1}\ (|x|\le 1),\quad x+\sum_{n=1}^\infty\frac{1\cdot 3\cdots(2n-1)}{2\cdot 4\cdots 2n}\frac{x^{2n+1}}{2n+1}\ (|x|\le 1)`,
                full: String.raw`\tan^{-1}x=x-\frac{x^3}{3}+\frac{x^5}{5}-\cdots+(-1)^n\frac{x^{2n+1}}{2n+1}+\cdots,\quad \sin^{-1}x=x+\frac{1}{2}\frac{x^3}{3}+\frac{1\cdot 3}{2\cdot 4}\frac{x^5}{5}+\cdots+\frac{1\cdot 3\cdots(2n-1)}{2\cdot 4\cdots 2n}\frac{x^{2n+1}}{2n+1}+\cdots`,
                hint: String.raw`$\tan^{-1}1=\frac{\pi}{4}=1-\frac{1}{3}+\frac{1}{5}-\cdots$；$\sin^{-1}x$ 由 $(1-x^2)^{-1/2}$ 逐项积分得来`
              }
            ]
          }
        ]
      }
    ]
  },

  // =========================================================================
  // 2編 第4章 偏微分 (ch2-4)
  // =========================================================================
  {
    chapterId: 'ch2-4',
    book: '数学I',
    module: 'M2',
    pdf: '演習_大学院入試問題_数学I_文字版.pdf',
    chapterTitle: String.raw`2編 第4章 偏微分`,
    sections: [
      {
        secCode: '§1',
        title: String.raw`多変数の関数の極限（多元函数极限、连续与偏微商）`,
        pdfPage: 166,
        examStatus: 'must',
        examNote: String.raw`多元微积分核心基础`,
        items: [
          {
            code: '1.1',
            title: String.raw`2変数関数の極限（二元函数极限）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`$\forall\varepsilon>0,\ \exists\delta>0$ 使满足 $0<(x-a)^2+(y-b)^2<\delta^2$ 的所有 $(x,y)$ 均有 $|f(x,y)-\alpha|<\varepsilon$；注意必须沿任意路径趋近都得到同一极限值。`,
            formulas: [
              {
                eqNum: '(2.92)',
                name: String.raw`二元函数极限记号`,
                lhs: String.raw`\lim_{(x,y)\to(a,b)}f(x,y)`,
                rhs: String.raw`\lim_{\substack{x\to a\\ y\to b}}f(x,y)=\lim_{\mathbf{x}\to\mathbf{a}}f(\mathbf{x})=\alpha`,
                full: String.raw`\lim_{(x,y)\to(a,b)}f(x,y)=\lim_{\substack{x\to a\\ y\to b}}f(x,y)=\lim_{\mathbf{x}\to\mathbf{a}}f(\mathbf{x})=\alpha`,
                hint: String.raw`证极限不存在常取直线 $y=kx$ 或抛物线 $y=kx^2$；证存在常换极坐标 $r\to 0$`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`2変数関数の連続性（二元函数连续性）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`若 $\lim_{(x,y)\to(a,b)}f(x,y)=f(a,b)$，称 $f(x,y)$ 在点 $(a,b)$ 处连续。`,
            formulas: []
          },
          {
            code: '1.3',
            title: String.raw`2変数関数の有界性（二元函数有界性）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`在有界闭区域上连续的二元函数必有界，即存在常数 $M$ 使 $|f(x,y)|\le M$。`,
            formulas: []
          },
          {
            code: '1.4',
            title: String.raw`最大値・最小値の定理（有界闭集最值定理）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`在有界闭集 $F$ 上连续的函数 $f(x,y)$ 在 $F$ 上必取得最大值和最小值（求闭域最值时需同时检查内部驻点与边界条件极值）。`,
            formulas: []
          },
          {
            code: '1.5',
            title: String.raw`偏微分係数（偏微商定义）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`固定另一变量不变，仅对单个自变量取差商极限即得偏微分系数 $f_x(a,b),\ f_y(a,b)$。`,
            formulas: [
              {
                eqNum: '(2.93)',
                name: String.raw`偏微分系数定义`,
                lhs: String.raw`f_x(a,b),\quad f_y(a,b)`,
                rhs: String.raw`\lim_{h\to 0}\frac{f(a+h,b)-f(a,b)}{h},\quad \lim_{h\to 0}\frac{f(a,b+h)-f(a,b)}{h}`,
                full: String.raw`f_x(a,b)=\lim_{h\to 0}\frac{f(a+h,b)-f(a,b)}{h},\quad f_y(a,b)=\lim_{h\to 0}\frac{f(a,b+h)-f(a,b)}{h}`,
                hint: String.raw`原点处分段二元函数的偏导数须用定义直接算`
              }
            ]
          }
        ]
      },
      {
        secCode: '§2',
        title: String.raw`偏微分法（偏导数、全微分、链式法则与多元泰勒展开）`,
        pdfPage: 166,
        examStatus: 'must',
        examNote: String.raw`两校极高频核心考点`,
        items: [
          {
            code: '2.1',
            title: String.raw`偏導関数（偏导函数记号）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`区域内各点的偏微分系数构成偏导函数 $f_x(x,y)=\frac{\partial f}{\partial x}=\frac{\partial z}{\partial x}$，$f_y$ 同理。`,
            formulas: [
              {
                eqNum: '(2.94)',
                name: String.raw`偏导函数定义与记号`,
                lhs: String.raw`\frac{\partial f}{\partial x}=f_x(x,y)=z_x`,
                rhs: String.raw`\lim_{h\to 0}\frac{f(x+h,y)-f(x,y)}{h}`,
                full: String.raw`\lim_{h\to 0}\frac{f(x+h,y)-f(x,y)}{h}=f_x(x,y)=\frac{\partial}{\partial x}f(x,y)=z_x(x,y)=\frac{\partial z}{\partial x}`,
                hint: String.raw`求 $\frac{\partial f}{\partial x}$ 时把 $y$ 看作常数`
              }
            ]
          },
          {
            code: '2.2',
            title: String.raw`全微分（全微分可微性与混合偏导交换性）`,
            examStatus: 'must',
            examNote: String.raw`常考概念与证明`,
            summary: String.raw`全微分可微 $\implies$ 连续；若 $f_x,f_y$ 在区域 $D$ 存在且连续（$C^1$ 类），则 $f$ 必全微分可微；若混合偏导 $f_{xy},f_{yx}$ 均连续（施瓦茨定理），则 $f_{xy}=f_{yx}$。`,
            formulas: [
              {
                eqNum: '(2.95)',
                name: String.raw`全微分可微的定义`,
                lhs: String.raw`f(a+h,b+k)`,
                rhs: String.raw`f(a,b)+Ah+Bk+\varepsilon(h,k)\sqrt{h^2+k^2}\quad \left(\lim_{(h,k)\to(0,0)}\varepsilon(h,k)=0\right)`,
                full: String.raw`f(a+h,b+k)=f(a,b)+Ah+Bk+\varepsilon(h,k)\sqrt{h^2+k^2},\quad \lim_{(h,k)\to(0,0)}\varepsilon(h,k)=0`,
                hint: String.raw`其中必有 $A=f_x(a,b),\ B=f_y(a,b)$；仅偏导存在不保证全微分可微`
              },
              {
                eqNum: '(2.96)',
                name: String.raw`全微分公式`,
                lhs: String.raw`dz`,
                rhs: String.raw`f_x(a,b)\,dx+f_y(a,b)\,dy`,
                full: String.raw`dz=f_x(a,b)\,dx+f_y(a,b)\,dy=\frac{\partial z}{\partial x}dx+\frac{\partial z}{\partial y}dy`,
                hint: String.raw`一阶全微分形式不变性：无论 $x,y$ 是自变量还是中间变量均成立`
              }
            ]
          },
          {
            code: '2.3',
            title: String.raw`高次偏導関数（二阶与高阶偏导数）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`二元函数有四个二阶偏导数 $f_{xx},f_{xy},f_{yx},f_{yy}$；连续时 $f_{xy}=f_{yx}$。`,
            formulas: [
              {
                eqNum: '(2.97)',
                name: String.raw`二阶偏导数记号`,
                lhs: String.raw`f_{xx},\quad f_{xy},\quad f_{yx},\quad f_{yy}`,
                rhs: String.raw`\frac{\partial^2 f}{\partial x^2},\quad \frac{\partial^2 f}{\partial y\partial x},\quad \frac{\partial^2 f}{\partial x\partial y},\quad \frac{\partial^2 f}{\partial y^2}`,
                full: String.raw`\frac{\partial}{\partial x}\!\left(\frac{\partial f}{\partial x}\right)=\frac{\partial^2 f}{\partial x^2}=f_{xx},\ \frac{\partial}{\partial y}\!\left(\frac{\partial f}{\partial x}\right)=\frac{\partial^2 f}{\partial y\partial x}=f_{xy},\ \frac{\partial}{\partial x}\!\left(\frac{\partial f}{\partial y}\right)=\frac{\partial^2 f}{\partial x\partial y}=f_{yx},\ \frac{\partial}{\partial y}\!\left(\frac{\partial f}{\partial y}\right)=\frac{\partial^2 f}{\partial y^2}=f_{yy}`,
                hint: String.raw`注意下标顺序：$f_{xy}$ 表示先对 $x$ 再对 $y$，即 $\frac{\partial^2 f}{\partial y\partial x}$`
              }
            ]
          },
          {
            code: '2.4',
            title: String.raw`合成関数の微分（多元复合函数链式法则）`,
            examStatus: 'must',
            examNote: String.raw`高频必考（坐标变换/PDE变量代换底座）`,
            summary: String.raw`一元参数复合（全导数）与多变量替换复合的偏导链式法则。`,
            formulas: [
              {
                eqNum: '(2.98)',
                name: String.raw`一元复合的全导数公式`,
                lhs: String.raw`\frac{dz}{dt}\quad \bigl(z=f(x(t),y(t))\bigr)`,
                rhs: String.raw`\frac{\partial z}{\partial x}\frac{dx}{dt}+\frac{\partial z}{\partial y}\frac{dy}{dt}=f_x\frac{dx}{dt}+f_y\frac{dy}{dt}`,
                full: String.raw`\frac{dz}{dt}=\frac{df}{dt}=\frac{\partial z}{\partial x}\frac{dx}{dt}+\frac{\partial z}{\partial y}\frac{dy}{dt}=f_x\frac{dx}{dt}+f_y\frac{dy}{dt}`,
                hint: String.raw`画变量依赖树，所有路径相乘再相加`
              },
              {
                eqNum: '(2.99)',
                name: String.raw`二元变量替换链式法则`,
                lhs: String.raw`\frac{\partial z}{\partial u},\quad \frac{\partial z}{\partial v}\quad \bigl(z=f(x(u,v),y(u,v))\bigr)`,
                rhs: String.raw`\frac{\partial z}{\partial x}\frac{\partial x}{\partial u}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial u},\quad \frac{\partial z}{\partial x}\frac{\partial x}{\partial v}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial v}`,
                full: String.raw`\frac{\partial z}{\partial u}=\frac{\partial z}{\partial x}\frac{\partial x}{\partial u}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial u},\quad \frac{\partial z}{\partial v}=\frac{\partial z}{\partial x}\frac{\partial x}{\partial v}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial v}`,
                hint: String.raw`求二阶导如 $z_{uu}$ 时别忘对 $z_x,z_y$ 也继续使用链式法则`
              }
            ]
          },
          {
            code: '2.5',
            title: String.raw`テイラーの定理（二元泰勒定理、中值定理与麦克劳林公式）`,
            examStatus: 'must',
            examNote: String.raw`高频必考`,
            summary: String.raw`引入微分算子 $\left(h\frac{\partial}{\partial x}+k\frac{\partial}{\partial y}\right)^r$ 将二元函数按增广阶展开；$n=0$ 即二元中值定理；$(a,b)=(0,0)$ 即二元麦克劳林展开。`,
            formulas: [
              {
                eqNum: '(2.100)',
                name: String.raw`二元泰勒展开定理`,
                lhs: String.raw`f(a+h,b+k)`,
                rhs: String.raw`f(a,b)+\sum_{r=1}^n\frac{1}{r!}\!\left(h\frac{\partial}{\partial x}+k\frac{\partial}{\partial y}\right)^r f(a,b)+\frac{1}{(n+1)!}\!\left(h\frac{\partial}{\partial x}+k\frac{\partial}{\partial y}\right)^{n+1}f(a+\theta h,b+\theta k)`,
                full: String.raw`f(a+h,b+k)=f(a,b)+\sum_{r=1}^n\frac{1}{r!}\!\left(h\frac{\partial}{\partial x}+k\frac{\partial}{\partial y}\right)^r f(a,b)+\frac{1}{(n+1)!}\!\left(h\frac{\partial}{\partial x}+k\frac{\partial}{\partial y}\right)^{n+1}f(a+\theta h,b+\theta k)\quad (0<\theta<1)`,
                hint: String.raw`算子展开完全按二项式定理：$\left(h\partial_x+k\partial_y\right)^r f=\sum_{j=0}^r\binom{r}{j}h^{r-j}k^j\frac{\partial^r f}{\partial x^{r-j}\partial y^j}$`
              },
              {
                eqNum: '(2.101)',
                name: String.raw`二元函数平均値定理（$n=0$）`,
                lhs: String.raw`f(a+h,b+k)-f(a,b)`,
                rhs: String.raw`h f_x(a+\theta h,b+\theta k)+k f_y(a+\theta h,b+\theta k)\quad (0<\theta<1)`,
                full: String.raw`f(a+h,b+k)=f(a,b)+h f_x(a+\theta h,b+\theta k)+k f_y(a+\theta h,b+\theta k)\quad (0<\theta<1)`,
                hint: String.raw`注意两个偏导取的是同一个中值点 $(a+\theta h,b+\theta k)$`
              },
              {
                eqNum: '(2.102)',
                name: String.raw`二元麦克劳林展开公式`,
                lhs: String.raw`f(x,y)`,
                rhs: String.raw`f(0,0)+\sum_{r=1}^n\frac{1}{r!}\!\left(x\frac{\partial}{\partial x}+y\frac{\partial}{\partial y}\right)^r f(0,0)+\frac{1}{(n+1)!}\!\left(x\frac{\partial}{\partial x}+y\frac{\partial}{\partial y}\right)^{n+1}f(\theta x,\theta y)`,
                full: String.raw`f(x,y)=f(0,0)+\frac{1}{1!}\!\left(x\frac{\partial}{\partial x}+y\frac{\partial}{\partial y}\right)f(0,0)+\frac{1}{2!}\!\left(x\frac{\partial}{\partial x}+y\frac{\partial}{\partial y}\right)^2 f(0,0)+\cdots+\frac{1}{n!}\!\left(x\frac{\partial}{\partial x}+y\frac{\partial}{\partial y}\right)^n f(0,0)+R_{n+1}`,
                hint: String.raw`展开到二阶即可直接推导出二元极值的海森判别法`
              }
            ]
          }
        ]
      },
      {
        secCode: '§3',
        title: String.raw`偏導関数とその応用（极值、隐函数、向量微分算子与条件极值）`,
        pdfPage: 168,
        examStatus: 'must',
        examNote: String.raw`两校极高频压轴考点（海森判别、拉格朗日乘数法、算子与坐标变换）`,
        items: [
          {
            code: '3.1',
            title: String.raw`2変数関数の極値（二元极值定义与驻点必要条件）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`若 $(a,b)$ 邻域内恒有 $f(x,y)<f(a,b)$ 称极大，$f(x,y)>f(a,b)$ 称极小；可微函数在极值点必满足驻点条件 $f_x(a,b)=0,\ f_y(a,b)=0$。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`二元极值必要条件（驻点方程）`,
                lhs: String.raw`f(x,y)\text{ 在 }(a,b)\text{ 取极值}`,
                rhs: String.raw`f_x(a,b)=0,\quad f_y(a,b)=0`,
                full: String.raw`f(x,y)\text{ が }(a,b)\text{ で極値}\implies f_x(a,b)=0,\ f_y(a,b)=0`,
                hint: String.raw`先联立 $f_x=0,\ f_y=0$ 找出所有驻点（停留点）`
              }
            ]
          },
          {
            code: '3.2',
            title: String.raw`極値の判定法（二元极值海森行列式判别法）`,
            examStatus: 'must',
            examNote: String.raw`极高频必考`,
            summary: String.raw`在驻点 $(a,b)$ 处计算海森行列式 $D=f_{xx}f_{yy}-f_{xy}^2$：$D>0$ 且 $f_{xx}<0$ 为极大，$D>0$ 且 $f_{xx}>0$ 为极小，$D<0$ 为鞍点（非极值），$D=0$ 无法直接判定需结合高阶项或定义讨论。`,
            formulas: [
              {
                eqNum: '(2.103)',
                name: String.raw`二元极值的海森（Hessian）判别法`,
                lhs: String.raw`D(a,b)=f_{xx}(a,b)f_{yy}(a,b)-\{f_{xy}(a,b)\}^2`,
                rhs: String.raw`\begin{cases}D>0,\ f_{xx}<0\implies\text{極大値}\\ D>0,\ f_{xx}>0\implies\text{極小値}\\ D<0\implies\text{極値でない（鞍点）}\\ D=0\implies\text{判定できない}\end{cases}`,
                full: String.raw`D=f_{xx}f_{yy}-f_{xy}^2:\ (i)\ D>0,f_{xx}<0\Rightarrow\text{極大};\ (ii)\ D>0,f_{xx}>0\Rightarrow\text{極小};\ (iii)\ D<0\Rightarrow\text{非極値};\ (iv)\ D=0\Rightarrow\text{不可判定}`,
                hint: String.raw`实质是海森矩阵 $H=\begin{pmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{pmatrix}$ 的正定/负定/不定判定`
              }
            ]
          },
          {
            code: '3.3',
            title: String.raw`陰関数（隐函数存在定理、隐函数求导与极值）`,
            examStatus: 'must',
            examNote: String.raw`高频必考`,
            summary: String.raw`若 $f(a,b)=0$ 且 $f_y(a,b)\ne 0$，则 $f(x,y)=0$ 在 $(a,b)$ 邻域唯一确定可微隐函数 $y=g(x)$，一阶导 $g'(x)=-f_x/f_y$；在驻点 $f=0,f_x=0,f_y\ne 0$ 处二阶导简化为 $g''(a)=-f_{xx}(a,b)/f_y(a,b)$。`,
            formulas: [
              {
                eqNum: '(2.104)',
                name: String.raw`隐函数存在定理与一阶导数`,
                lhs: String.raw`g'(x)=\frac{dy}{dx}\quad \bigl(f(x,y)=0,\ f_y\ne 0\bigr)`,
                rhs: String.raw`-\frac{f_x(x,y)}{f_y(x,y)}`,
                full: String.raw`f(a,b)=0,\ f_y(a,b)\ne 0\implies \exists!\,y=g(x):\ g(a)=b,\ f(x,g(x))=0,\ g'(x)=\frac{dy}{dx}=-\frac{f_x}{f_y}`,
                hint: String.raw`直接由全微分 $f_x\,dx+f_y\,dy=0$ 移项记忆，切勿漏负号`
              },
              {
                eqNum: '(2.105)',
                name: String.raw`隐函数极值二阶导判别公式`,
                lhs: String.raw`g''(a)\quad \bigl(f(a,b)=0,\ f_x(a,b)=0,\ f_y(a,b)\ne 0\bigr)`,
                rhs: String.raw`-\frac{f_{xx}(a,b)}{f_y(a,b)}\quad (<0\text{ 极大},\ >0\text{ 极小})`,
                full: String.raw`g''(a)=-\frac{f_{xx}(a,b)}{f_y(a,b)}\implies \begin{cases}g''(a)<0\text{ 时 }b=g(a)\text{ 为极大值}\\ g''(a)>0\text{ 时 }b=g(a)\text{ 为极小值}\end{cases}`,
                hint: String.raw`驻点处 $g'(a)=0$ 使二阶导中 $f_{xy},f_{yy}$ 项全部消零，极其简洁`
              }
            ]
          },
          {
            code: '3.4',
            title: String.raw`勾配，発散，回転，ラプラシアン（梯度、散度、旋度与拉普拉斯算子）`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心（含球坐标与柱坐标拉普拉斯）`,
            summary: String.raw`哈密顿算子（Nabla）$\nabla=\frac{\partial}{\partial x}\mathbf{i}+\frac{\partial}{\partial y}\mathbf{j}+\frac{\partial}{\partial z}\mathbf{k}$ 导出的四大场论算子：梯度 $\mathrm{grad}\,\varphi$、散度 $\mathrm{div}\,\mathbf{A}$、旋度 $\mathrm{rot}\,\mathbf{A}$ 及拉普拉斯算子 $\Delta=\nabla^2$ 在直角、球面、圆柱坐标系下的标准表达式。`,
            formulas: [
              {
                eqNum: '(2.106)',
                name: String.raw`标量场的梯度（$\mathrm{grad}$）`,
                lhs: String.raw`\mathrm{grad}\,\varphi=\nabla\varphi`,
                rhs: String.raw`\frac{\partial\varphi}{\partial x}\mathbf{i}+\frac{\partial\varphi}{\partial y}\mathbf{j}+\frac{\partial\varphi}{\partial z}\mathbf{k}`,
                full: String.raw`\mathrm{grad}\,\varphi=\nabla\varphi=\frac{\partial\varphi}{\partial x}\mathbf{i}+\frac{\partial\varphi}{\partial y}\mathbf{j}+\frac{\partial\varphi}{\partial z}\mathbf{k}`,
                hint: String.raw`指向 $\varphi$ 增长最快的方向，且垂直于等值面 $\varphi=C$`
              },
              {
                eqNum: '(2.107)',
                name: String.raw`向量场的散度（$\mathrm{div}$）`,
                lhs: String.raw`\mathrm{div}\,\mathbf{A}=\nabla\cdot\mathbf{A}`,
                rhs: String.raw`\frac{\partial A_x}{\partial x}+\frac{\partial A_y}{\partial y}+\frac{\partial A_z}{\partial z}`,
                full: String.raw`\mathrm{div}\,\mathbf{A}=\nabla\cdot\mathbf{A}=\frac{\partial A_x}{\partial x}+\frac{\partial A_y}{\partial y}+\frac{\partial A_z}{\partial z}`,
                hint: String.raw`散度结果是标量，衡量单位体积通量源强`
              },
              {
                eqNum: '(2.108)',
                name: String.raw`向量场的旋度（$\mathrm{rot}$ / $\mathrm{curl}$）`,
                lhs: String.raw`\mathrm{rot}\,\mathbf{A}=\mathrm{curl}\,\mathbf{A}=\nabla\times\mathbf{A}`,
                rhs: String.raw`\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\\partial_x&\partial_y&\partial_z\\A_x&A_y&A_z\end{vmatrix}=\left(\frac{\partial A_z}{\partial y}-\frac{\partial A_y}{\partial z}\right)\mathbf{i}+\left(\frac{\partial A_x}{\partial z}-\frac{\partial A_z}{\partial x}\right)\mathbf{j}+\left(\frac{\partial A_y}{\partial x}-\frac{\partial A_x}{\partial y}\right)\mathbf{k}`,
                full: String.raw`\mathrm{rot}\,\mathbf{A}=\nabla\times\mathbf{A}=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\\frac{\partial}{\partial x}&\frac{\partial}{\partial y}&\frac{\partial}{\partial z}\\A_x&A_y&A_z\end{vmatrix}=\left(\frac{\partial A_z}{\partial y}-\frac{\partial A_y}{\partial z}\right)\mathbf{i}+\left(\frac{\partial A_x}{\partial z}-\frac{\partial A_z}{\partial x}\right)\mathbf{j}+\left(\frac{\partial A_y}{\partial x}-\frac{\partial A_x}{\partial y}\right)\mathbf{k}`,
                hint: String.raw`必背恒等式：$\mathrm{rot}(\mathrm{grad}\,\varphi)=\mathbf{0},\quad \mathrm{div}(\mathrm{rot}\,\mathbf{A})=0$`
              },
              {
                eqNum: '(2.109)',
                name: String.raw`拉普拉斯算子定义`,
                lhs: String.raw`\Delta`,
                rhs: String.raw`\nabla\cdot\nabla=\nabla^2`,
                full: String.raw`\nabla\cdot\nabla=\nabla^2=\Delta`,
                hint: String.raw`即梯度的散度 $\Delta\varphi=\mathrm{div}(\mathrm{grad}\,\varphi)$`
              },
              {
                eqNum: '(2.110)',
                name: String.raw`拉普拉斯算子：直角坐标表示`,
                lhs: String.raw`\Delta\varphi`,
                rhs: String.raw`\frac{\partial^2\varphi}{\partial x^2}+\frac{\partial^2\varphi}{\partial y^2}+\frac{\partial^2\varphi}{\partial z^2}`,
                full: String.raw`\Delta\varphi=\frac{\partial^2\varphi}{\partial x^2}+\frac{\partial^2\varphi}{\partial y^2}+\frac{\partial^2\varphi}{\partial z^2}`,
                hint: String.raw`$\Delta\varphi=0$ 称为拉普拉斯方程（调和函数）`
              },
              {
                eqNum: '(2.111)',
                name: String.raw`拉普拉斯算子：三维球坐标表示`,
                lhs: String.raw`\Delta\varphi\quad (x=r\sin\theta\cos\phi,\ y=r\sin\theta\sin\phi,\ z=r\cos\theta)`,
                rhs: String.raw`\frac{1}{r^2}\frac{\partial}{\partial r}\!\left(r^2\frac{\partial\varphi}{\partial r}\right)+\frac{1}{r^2\sin\theta}\frac{\partial}{\partial\theta}\!\left(\sin\theta\frac{\partial\varphi}{\partial\theta}\right)+\frac{1}{r^2\sin^2\theta}\frac{\partial^2\varphi}{\partial\phi^2}`,
                full: String.raw`\Delta\varphi=\frac{1}{r^2}\frac{\partial}{\partial r}\!\left(r^2\frac{\partial\varphi}{\partial r}\right)+\frac{1}{r^2\sin\theta}\frac{\partial}{\partial\theta}\!\left(\sin\theta\frac{\partial\varphi}{\partial\theta}\right)+\frac{1}{r^2\sin^2\theta}\frac{\partial^2\varphi}{\partial\phi^2}`,
                hint: String.raw`高频考推导或球对称情形 $\Delta\varphi=\varphi''+\frac{2}{r}\varphi'=\frac{1}{r}(r\varphi)''$`
              },
              {
                eqNum: '(2.112)',
                name: String.raw`拉普拉斯算子：圆柱坐标表示`,
                lhs: String.raw`\Delta\varphi\quad (x=r\cos\theta,\ y=r\sin\theta,\ z=z)`,
                rhs: String.raw`\frac{1}{r}\frac{\partial}{\partial r}\!\left(r\frac{\partial\varphi}{\partial r}\right)+\frac{1}{r^2}\frac{\partial^2\varphi}{\partial\theta^2}+\frac{\partial^2\varphi}{\partial z^2}`,
                full: String.raw`\Delta\varphi=\frac{1}{r}\frac{\partial}{\partial r}\!\left(r\frac{\partial\varphi}{\partial r}\right)+\frac{1}{r^2}\frac{\partial^2\varphi}{\partial\theta^2}+\frac{\partial^2\varphi}{\partial z^2}`,
                hint: String.raw`去掉 $z$ 项即为二维极坐标拉普拉斯算子 $\varphi_{rr}+\frac{1}{r}\varphi_r+\frac{1}{r^2}\varphi_{\theta\theta}$，PDE必考`
              }
            ]
          },
          {
            code: '3.5',
            title: String.raw`ヤコビアン（雅可比行列式）`,
            examStatus: 'must',
            examNote: String.raw`重积分换元极高频必考`,
            summary: String.raw`映射 $y_i=f_i(x_1,\dots,x_n)\ (i=1,\dots,n)$ 的一阶偏导数矩阵的行列式称为雅可比行列式（函数行列式），几何意义为微元体积伸缩比。`,
            formulas: [
              {
                eqNum: '(2.113)',
                name: String.raw`雅可比行列式（Jacobian）`,
                lhs: String.raw`J(x_1,\dots,x_n)=\frac{\partial(f_1,\dots,f_n)}{\partial(x_1,\dots,x_n)}`,
                rhs: String.raw`\begin{vmatrix}\frac{\partial f_1}{\partial x_1}&\cdots&\frac{\partial f_1}{\partial x_n}\\\vdots&\ddots&\vdots\\\frac{\partial f_n}{\partial x_1}&\cdots&\frac{\partial f_n}{\partial x_n}\end{vmatrix}`,
                full: String.raw`J(x_1,\dots,x_n)=\frac{\partial(f_1,\dots,f_n)}{\partial(x_1,\dots,x_n)}=\begin{vmatrix}\frac{\partial f_1}{\partial x_1}&\cdots&\frac{\partial f_1}{\partial x_n}\\\frac{\partial f_2}{\partial x_1}&\cdots&\frac{\partial f_2}{\partial x_n}\\\vdots&&\vdots\\\frac{\partial f_n}{\partial x_1}&\cdots&\frac{\partial f_n}{\partial x_n}\end{vmatrix}`,
                hint: String.raw`逆映射雅可比互为倒数：$\frac{\partial(x,y)}{\partial(u,v)}\cdot\frac{\partial(u,v)}{\partial(x,y)}=1$`
              }
            ]
          },
          {
            code: '3.6',
            title: String.raw`条件付き極値問題（拉格朗日未定乘数法）`,
            examStatus: 'must',
            examNote: String.raw`两校极高频必考`,
            summary: String.raw`在约束条件 $g(x,y,z)=0$ 下求 $f(x,y,z)$ 的极值，构造拉格朗日函数 $F=f-\lambda g$，联立 $F_x=F_y=F_z=F_\lambda=0$ 求驻点，再结合有界闭集或二阶条件判定最值/极值。`,
            formulas: [
              {
                eqNum: '(2.114)',
                name: String.raw`拉格朗日乘数法辅助函数`,
                lhs: String.raw`F(x,y,z,\lambda)`,
                rhs: String.raw`f(x,y,z)-\lambda g(x,y,z),\qquad F_x=F_y=F_z=F_\lambda=0`,
                full: String.raw`F(x,y,z,\lambda)=f(x,y,z)-\lambda g(x,y,z),\quad F_x=0,\ F_y=0,\ F_z=0,\ F_\lambda=0`,
                hint: String.raw`几何本质：极值点处目标梯度与约束梯度平行 $\nabla f=\lambda\nabla g$；多约束时加多个 $-\lambda_i g_i$`
              }
            ]
          },
          {
            code: '3.7',
            title: String.raw`媒介変数を含む関数の微積分（含参变量积分求导）`,
            examStatus: 'must',
            examNote: String.raw`计算定积分神技（费曼积分法）`,
            summary: String.raw`当 $f(x,t),f_t(x,t)$ 连续且相关积分一致收敛时，对参数 $t$ 的微分可直接移入积分号内。`,
            formulas: [
              {
                eqNum: '(2.115)',
                name: String.raw`含参变量积分的莱布尼茨求导法则`,
                lhs: String.raw`\frac{d}{dt}\int_a^b f(x,t)\,dx`,
                rhs: String.raw`\int_a^b f_t(x,t)\,dx=\int_a^b\frac{\partial f(x,t)}{\partial t}\,dx`,
                full: String.raw`\frac{d}{dt}\int_a^b f(x,t)\,dx=\int_a^b f_t(x,t)\,dx`,
                hint: String.raw`常用于计算如 $\int_0^\infty e^{-tx}\frac{\sin x}{x}\,dx$ 等含参广义积分`
              }
            ]
          },
          {
            code: '3.8',
            title: String.raw`曲線と曲面：包絡線（包络线方程）`,
            examStatus: 'must',
            examNote: String.raw`东大与东北大常考`,
            summary: String.raw`与单参数曲线族 $f(x,y,t)=0$ 中每条曲线都相切的曲线称为包络线；联立 $f(x,y,t)=0$ 与 $f_t(x,y,t)=0$ 消去参数 $t$ 即得包络线方程（注意排查奇点轨迹）。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`包络线联立消参方程`,
                lhs: String.raw`\text{曲线族 }f(x,y,t)=0\text{ 的包络线}`,
                rhs: String.raw`f(x,y,t)=0,\quad f_t(x,y,t)=0\quad (\text{消去 }t)`,
                full: String.raw`f(x,y,t)=0,\quad \frac{\partial f}{\partial t}(x,y,t)=0\quad \xrightarrow{\text{消去 }t}\text{ 包絡線}`,
                hint: String.raw`克莱罗微分方程的奇解即通解直线族的包络线`
              }
            ]
          },
          {
            code: '3.9',
            title: String.raw`平面曲線の接線，法線，曲率（隐式平面曲线切线、法线与曲率）`,
            examStatus: 'optional',
            examNote: String.raw`切线法线常考，隐式曲率公式可查用`,
            summary: String.raw`隐函数曲线 $f(x,y)=0$ 上点 $(a,b)$ 处的切线垂直于梯度 $(f_x,f_y)$，法线沿梯度方向。`,
            formulas: [
              {
                eqNum: '(2.116)',
                name: String.raw`隐式平面曲线切线方程`,
                lhs: String.raw`\text{接線 at }(a,b)\text{ on }f(x,y)=0`,
                rhs: String.raw`f_x(a,b)(x-a)+f_y(a,b)(y-b)=0`,
                full: String.raw`f_x(a,b)(x-a)+f_y(a,b)(y-b)=0`,
                hint: String.raw`记忆为 $\nabla f(a,b)\cdot(x-a,y-b)=0$`
              },
              {
                eqNum: '(2.117)',
                name: String.raw`隐式平面曲线法线方程`,
                lhs: String.raw`\text{法線 at }(a,b)\text{ on }f(x,y)=0`,
                rhs: String.raw`\frac{x-a}{f_x(a,b)}=\frac{y-b}{f_y(a,b)}`,
                full: String.raw`\frac{x-a}{f_x(a,b)}=\frac{y-b}{f_y(a,b)}`,
                hint: String.raw`方向向量即梯度 $(f_x(a,b),f_y(a,b))$`
              },
              {
                eqNum: '(2.118)',
                name: String.raw`隐式平面曲线曲率公式`,
                lhs: String.raw`\kappa=\frac{1}{\rho}`,
                rhs: String.raw`\frac{|f_{xx}f_y^2-2f_{xy}f_xf_y+f_{yy}f_x^2|}{(f_x^2+f_y^2)^{3/2}}`,
                full: String.raw`\kappa=\frac{1}{\rho}=\frac{|f_{xx}f_y^2-2f_{xy}f_xf_y+f_{yy}f_x^2|}{(f_x^2+f_y^2)^{3/2}}`,
                hint: String.raw`由隐函数 $y',y''$ 代入显式曲率公式 (2.27) 化简得到`
              }
            ]
          },
          {
            code: '3.10',
            title: String.raw`曲面の接平面，法線（曲面切平面与法线方程）`,
            examStatus: 'must',
            examNote: String.raw`高频必考`,
            summary: String.raw`显式曲面 $z=f(x,y)$ 的法向量为 $(f_x,f_y,-1)$；隐式曲面 $f(x,y,z)=0$ 的法向量为梯度 $\nabla f=(f_x,f_y,f_z)$。`,
            formulas: [
              {
                eqNum: '(2.119)',
                name: String.raw`显式曲面 $z=f(x,y)$ 切平面方程`,
                lhs: String.raw`\text{接平面 at }(a,b,c)`,
                rhs: String.raw`z-c=f_x(a,b)(x-a)+f_y(a,b)(y-b)`,
                full: String.raw`z-c=f_x(a,b)(x-a)+f_y(a,b)(y-b)\quad (c=f(a,b))`,
                hint: String.raw`即全微分线性近似式`
              },
              {
                eqNum: '(2.120)',
                name: String.raw`显式曲面 $z=f(x,y)$ 法线方程`,
                lhs: String.raw`\text{法線 at }(a,b,c)`,
                rhs: String.raw`\frac{x-a}{f_x(a,b)}=\frac{y-b}{f_y(a,b)}=\frac{z-c}{-1}`,
                full: String.raw`\frac{x-a}{f_x(a,b)}=\frac{y-b}{f_y(a,b)}=\frac{z-c}{-1}`,
                hint: String.raw`令 $F(x,y,z)=f(x,y)-z=0$ 得法向量 $(f_x,f_y,-1)$`
              },
              {
                eqNum: '(2.121)',
                name: String.raw`隐式曲面 $f(x,y,z)=0$ 切平面方程`,
                lhs: String.raw`\text{接平面 at }(a,b,c)`,
                rhs: String.raw`f_x(a,b,c)(x-a)+f_y(a,b,c)(y-b)+f_z(a,b,c)(z-c)=0`,
                full: String.raw`f_x(a,b,c)(x-a)+f_y(a,b,c)(y-b)+f_z(a,b,c)(z-c)=0`,
                hint: String.raw`向量形式 $\nabla f(a,b,c)\cdot(\mathbf{r}-\mathbf{r}_0)=0$`
              },
              {
                eqNum: '(2.122)',
                name: String.raw`隐式曲面 $f(x,y,z)=0$ 法线方程`,
                lhs: String.raw`\text{法線 at }(a,b,c)`,
                rhs: String.raw`\frac{x-a}{f_x(a,b,c)}=\frac{y-b}{f_y(a,b,c)}=\frac{z-c}{f_z(a,b,c)}`,
                full: String.raw`\frac{x-a}{f_x(a,b,c)}=\frac{y-b}{f_y(a,b,c)}=\frac{z-c}{f_z(a,b,c)}`,
                hint: String.raw`梯度 $\nabla f$ 即曲面的法向量`
              }
            ]
          }
        ]
      }
    ]
  },

  // =========================================================================
  // 2編 第5章 重積分とベクトル解析 (ch2-5)
  // =========================================================================
  {
    chapterId: 'ch2-5',
    book: '数学I',
    module: 'M2',
    pdf: '演習_大学院入試問題_数学I_文字版.pdf',
    chapterTitle: String.raw`2編 第5章 重積分とベクトル解析`,
    sections: [
      {
        secCode: '§1',
        title: String.raw`2重・3重積分とベクトル解析（重积分、换元与三大积分定理）`,
        pdfPage: 185,
        examStatus: 'must',
        examNote: String.raw`两校最高频必考板块（雅可比换元、线/面积分、高斯/格林/斯托克斯定理）`,
        items: [
          {
            code: '1.1',
            title: String.raw`2重積分の定義（二重积分的黎曼和定义）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`将包含有界闭区域 $A$ 的矩形网格细分为小矩形 $\omega_{ij}$，当最大边长 $\delta\to 0$ 时黎曼和的极限（与分割及代表点无关）称为二重积分；$f\equiv 1$ 时积分值 $|A|$ 为区域面积；同理可推广至三重与多重积分。`,
            formulas: [
              {
                eqNum: '(2.123)',
                name: String.raw`二重积分的黎曼极限定义`,
                lhs: String.raw`\iint_A f(x,y)\,dx\,dy`,
                rhs: String.raw`\lim_{\delta\to 0}\sum_{1\le i\le m,\,1\le j\le n} f(\xi_{ij},\eta_{ij})(x_i-x_{i-1})(y_j-y_{j-1})`,
                full: String.raw`\lim_{\delta\to 0}\sum_{\substack{1\le i\le m\\ 1\le j\le n}} f(\xi_{ij},\eta_{ij})(x_i-x_{i-1})(y_j-y_{j-1})=\iint_A f(x,y)\,dx\,dy`,
                hint: String.raw`几何意义为底面 $A$、顶面 $z=f(x,y)$ 的曲顶柱体有向体积`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`2重積分の性質（二重积分基本性质与中值定理）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`有界闭区域 $A$ 上连续函数的二重积分满足常数积分、线性性、保号性、绝对值不等式、积分中值定理以及区域可加性。`,
            formulas: [
              {
                eqNum: '(2.124)',
                name: String.raw`常数函数的二重积分`,
                lhs: String.raw`\iint_A c\,dx\,dy`,
                rhs: String.raw`c|A|`,
                full: String.raw`\iint_A c\,dx\,dy=c|A|`,
                hint: String.raw`$|A|$ 为区域 $A$ 的面积`
              },
              {
                eqNum: '(2.125)',
                name: String.raw`二重积分线性性`,
                lhs: String.raw`\iint_A\{\alpha f(x,y)+\beta g(x,y)\}\,dx\,dy`,
                rhs: String.raw`\alpha\iint_A f(x,y)\,dx\,dy+\beta\iint_A g(x,y)\,dx\,dy`,
                full: String.raw`\iint_A\{\alpha f(x,y)+\beta g(x,y)\}\,dx\,dy=\alpha\iint_A f(x,y)\,dx\,dy+\beta\iint_A g(x,y)\,dx\,dy`,
                hint: String.raw`可拆项并提出常数因子`
              },
              {
                eqNum: '(2.126)',
                name: String.raw`二重积分单调性`,
                lhs: String.raw`f(x,y)\le g(x,y)\text{ on }A`,
                rhs: String.raw`\iint_A f(x,y)\,dx\,dy\le\iint_A g(x,y)\,dx\,dy`,
                full: String.raw`f(x,y)\le g(x,y)\implies \iint_A f(x,y)\,dx\,dy\le\iint_A g(x,y)\,dx\,dy`,
                hint: String.raw`常用于上下界估计（如圆盘与外接/内接正方形夹逼高斯积分）`
              },
              {
                eqNum: '(2.127)',
                name: String.raw`二重积分绝对值不等式`,
                lhs: String.raw`\left|\iint_A f(x,y)\,dx\,dy\right|`,
                rhs: String.raw`\le\iint_A |f(x,y)|\,dx\,dy`,
                full: String.raw`\left|\iint_A f(x,y)\,dx\,dy\right|\le\iint_A |f(x,y)|\,dx\,dy`,
                hint: String.raw`放缩积分绝对值的核心不等式`
              },
              {
                eqNum: '(2.128)',
                name: String.raw`二重积分平均値定理`,
                lhs: String.raw`\iint_A f(x,y)\,dx\,dy`,
                rhs: String.raw`|A|\,f(\xi,\eta)\quad ((\xi,\eta)\in A)`,
                full: String.raw`\iint_A f(x,y)\,dx\,dy=|A|\,f(\xi,\eta)\quad ((\xi,\eta)\in A)`,
                hint: String.raw`当区域 $A$ 收缩到一点时常用于求积分极限`
              },
              {
                eqNum: '(2.129)',
                name: String.raw`二重积分区域可加性`,
                lhs: String.raw`\iint_A f(x,y)\,dx\,dy\quad (A=A_1\cup A_2,\ A_1^\circ\cap A_2^\circ=\varnothing)`,
                rhs: String.raw`\iint_{A_1}f(x,y)\,dx\,dy+\iint_{A_2}f(x,y)\,dx\,dy`,
                full: String.raw`\iint_A f(x,y)\,dx\,dy=\iint_{A_1}f(x,y)\,dx\,dy+\iint_{A_2}f(x,y)\,dx\,dy`,
                hint: String.raw`复杂区域分解为若干标准 $X$ 型或 $Y$ 型区域之和`
              }
            ]
          },
          {
            code: '1.3',
            title: String.raw`2, 3重積分の計算と積分順序の変更（累次积分与交换积分次序）`,
            examStatus: 'must',
            examNote: String.raw`极高频必考`,
            summary: String.raw`利用富比尼定理将二重/三重积分化为逐次（累次）积分计算；当原顺序无法初等积分（如 $e^{-x^2},\ \frac{\sin x}{x}$）时，画图重写区域并交换积分次序是经典高频考法。`,
            formulas: [
              {
                eqNum: '(2.130)',
                name: String.raw`矩形区域上的累次积分与次序交换`,
                lhs: String.raw`\iint_A f(x,y)\,dx\,dy\quad (a\le x\le b,\ c\le y\le d)`,
                rhs: String.raw`\int_c^d dy\int_a^b f(x,y)\,dx=\int_a^b dx\int_c^d f(x,y)\,dy`,
                full: String.raw`\iint_A f(x,y)\,dx\,dy=\int_c^d\!\left(\int_a^b f(x,y)\,dx\right)dy=\int_a^b\!\left(\int_c^d f(x,y)\,dy\right)dx`,
                hint: String.raw`矩形域上积分上下限互相独立，可直接互换`
              },
              {
                eqNum: '(2.131)',
                name: String.raw`矩形域上变量可分离被积函数`,
                lhs: String.raw`\iint_A f_1(x)f_2(y)\,dx\,dy\quad (a\le x\le b,\ c\le y\le d)`,
                rhs: String.raw`\left(\int_a^b f_1(x)\,dx\right)\left(\int_c^d f_2(y)\,dy\right)`,
                full: String.raw`\iint_A f_1(x)f_2(y)\,dx\,dy=\int_a^b f_1(x)\,dx\int_c^d f_2(y)\,dy`,
                hint: String.raw`计算高斯积分 $\left(\int_{-\infty}^\infty e^{-x^2}dx\right)^2=\iint_{\mathbb{R}^2}e^{-(x^2+y^2)}dxdy=\pi$ 的关键一步`
              },
              {
                eqNum: '(2.132)',
                name: String.raw`$X$ 型区域二重累次积分（先 $y$ 后 $x$）`,
                lhs: String.raw`\iint_A f(x,y)\,dx\,dy\quad (a\le x\le b,\ \varphi_1(x)\le y\le\varphi_2(x))`,
                rhs: String.raw`\int_a^b dx\int_{\varphi_1(x)}^{\varphi_2(x)} f(x,y)\,dy`,
                full: String.raw`\iint_A f(x,y)\,dx\,dy=\int_a^b\!\left(\int_{\varphi_1(x)}^{\varphi_2(x)} f(x,y)\,dy\right)dx=\int_a^b dx\int_{\varphi_1(x)}^{\varphi_2(x)} f(x,y)\,dy`,
                hint: String.raw`外层变量上下限必须为常数，内层上下限只含外层变量`
              },
              {
                eqNum: '(2.133)',
                name: String.raw`$Y$ 型区域二重累次积分（先 $x$ 后 $y$）`,
                lhs: String.raw`\iint_A f(x,y)\,dx\,dy\quad (c\le y\le d,\ \varphi_1(y)\le x\le\varphi_2(y))`,
                rhs: String.raw`\int_c^d dy\int_{\varphi_1(y)}^{\varphi_2(y)} f(x,y)\,dx`,
                full: String.raw`\iint_A f(x,y)\,dx\,dy=\int_c^d\!\left(\int_{\varphi_1(y)}^{\varphi_2(y)} f(x,y)\,dx\right)dy=\int_c^d dy\int_{\varphi_1(y)}^{\varphi_2(y)} f(x,y)\,dx`,
                hint: String.raw`交换积分次序务必先画出区域草图，切忌凭空改限`
              },
              {
                eqNum: '(2.134)',
                name: String.raw`长方体区域上的三重累次积分`,
                lhs: String.raw`\iiint_A f(x,y,z)\,dx\,dy\,dz\quad (a\le x\le b,\ c\le y\le d,\ e\le z\le f)`,
                rhs: String.raw`\int_a^b dx\int_c^d dy\int_e^f f(x,y,z)\,dz`,
                full: String.raw`\iiint_A f(x,y,z)\,dx\,dy\,dz=\int_a^b dx\int_c^d dy\int_e^f f(x,y,z)\,dz=\int_a^b dx\iint_{\substack{c\le y\le d\\ e\le z\le f}} f\,dy\,dz=\iint_{\substack{a\le x\le b\\ c\le y\le d}} dx\,dy\int_e^f f\,dz`,
                hint: String.raw`可灵活组合为“先一后二”（截面法）或“先二后一”（投影法）`
              },
              {
                eqNum: '(2.135)',
                name: String.raw`一般曲顶区域三重累次积分`,
                lhs: String.raw`\iiint_A f(x,y,z)\,dx\,dy\,dz`,
                rhs: String.raw`\int_a^b dx\int_{\varphi_1(x)}^{\varphi_2(x)} dy\int_{\psi_1(x,y)}^{\psi_2(x,y)} f(x,y,z)\,dz`,
                full: String.raw`\iiint_A f(x,y,z)\,dx\,dy\,dz=\int_a^b dx\int_{\varphi_1(x)}^{\varphi_2(x)} dy\int_{\psi_1(x,y)}^{\psi_2(x,y)} f(x,y,z)\,dz`,
                hint: String.raw`先将立体投影到 $xy$ 平面定出 $(x,y)$ 范围，再竖直穿线定 $z$ 范围`
              }
            ]
          },
          {
            code: '1.4',
            title: String.raw`変数変換（重积分雅可比换元：极坐标、球坐标与柱坐标）`,
            examStatus: 'must',
            examNote: String.raw`两校绝对核心高频必考`,
            summary: String.raw`通过一对一 $C^1$ 坐标变换将不规则积分域（圆、椭圆、扇形、球、柱、平行四边形）化为简单域，核心是乘上雅可比行列式的绝对值 $|J|$：极坐标 $r$、球坐标 $r^2\sin\theta$、柱坐标 $r$。`,
            formulas: [
              {
                eqNum: '(2.136)',
                name: String.raw`二重积分一般变量替换公式`,
                lhs: String.raw`\iint_A f(x,y)\,dx\,dy`,
                rhs: String.raw`\iint_B f(\varphi(u,v),\psi(u,v))\,|J(u,v)|\,du\,dv,\quad J=\frac{\partial(x,y)}{\partial(u,v)}`,
                full: String.raw`\iint_A f(x,y)\,dx\,dy=\iint_B f(\varphi(u,v),\psi(u,v))\,|J(u,v)|\,du\,dv,\quad J(u,v)=\begin{vmatrix}\frac{\partial x}{\partial u}&\frac{\partial x}{\partial v}\\\frac{\partial y}{\partial u}&\frac{\partial y}{\partial v}\end{vmatrix}\ne 0`,
                hint: String.raw`千万不要忘记绝对值 $|J|$！若已知 $u(x,y),v(x,y)$ 可先算 $\frac{\partial(u,v)}{\partial(x,y)}$ 再取倒数`
              },
              {
                eqNum: '(2.137)',
                name: String.raw`二重积分极坐标变换`,
                lhs: String.raw`\iint_A f(x,y)\,dx\,dy`,
                rhs: String.raw`\iint_B f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta\quad (J=r)`,
                full: String.raw`\iint_A f(x,y)\,dx\,dy=\iint_B f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta`,
                hint: String.raw`见 $x^2+y^2$ 立即联想到极坐标；广义极坐标 $x=ar\cos\theta,y=br\sin\theta$ 时 $J=abr$`
              },
              {
                eqNum: '(2.138)',
                name: String.raw`三重积分一般变量替换公式`,
                lhs: String.raw`\iiint_A f(x,y,z)\,dx\,dy\,dz`,
                rhs: String.raw`\iiint_B f(\varphi,\psi,\chi)\,|J|\,du\,dv\,dw,\quad J=\frac{\partial(x,y,z)}{\partial(u,v,w)}`,
                full: String.raw`\iiint_A f(x,y,z)\,dx\,dy\,dz=\iiint_B f(\varphi(u,v,w),\psi(u,v,w),\chi(u,v,w))\,|J|\,du\,dv\,dw,\quad J=\frac{\partial(x,y,z)}{\partial(u,v,w)}`,
                hint: String.raw`线性变换 $\mathbf{x}=P\mathbf{u}$ 时 $|J|=|\det P|$`
              },
              {
                eqNum: '(2.139)',
                name: String.raw`三重积分球坐标变换`,
                lhs: String.raw`\iiint_A f(x,y,z)\,dx\,dy\,dz`,
                rhs: String.raw`\iiint_B f(r\sin\theta\cos\phi,r\sin\theta\sin\phi,r\cos\theta)\,r^2\sin\theta\,dr\,d\theta\,d\phi`,
                full: String.raw`\iiint_A f(x,y,z)\,dx\,dy\,dz=\iiint_B f(r\sin\theta\cos\phi,r\sin\theta\sin\phi,r\cos\theta)\,r^2\sin\theta\,dr\,d\theta\,d\phi\quad (J=r^2\sin\theta)`,
                hint: String.raw`牢记范围：$r\ge 0,\ 0\le\theta\le\pi$（天顶角）$,\ 0\le\phi<2\pi$（方位角），雅可比 $r^2\sin\theta$`
              },
              {
                eqNum: '(2.140)',
                name: String.raw`三重积分圆柱坐标变换`,
                lhs: String.raw`\iiint_A f(x,y,z)\,dx\,dy\,dz`,
                rhs: String.raw`\iiint_B f(r\cos\theta,r\sin\theta,z)\,r\,dr\,d\theta\,dz\quad (J=r)`,
                full: String.raw`\iiint_A f(x,y,z)\,dx\,dy\,dz=\iiint_B f(r\cos\theta,r\sin\theta,z)\,r\,dr\,d\theta\,dz`,
                hint: String.raw`圆柱、圆锥、旋转抛物面等轴对称立体首选柱坐标`
              }
            ]
          },
          {
            code: '1.5.1',
            title: String.raw`平面図形の面積（重积分求平面面积）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`以 $f\equiv 1$ 积分即得直角坐标与极坐标下的平面区域面积。`,
            formulas: [
              {
                eqNum: '(2.141)',
                name: String.raw`直角坐标面积公式`,
                lhs: String.raw`|A|`,
                rhs: String.raw`\iint_A dx\,dy`,
                full: String.raw`|A|=\iint_A dx\,dy`,
                hint: String.raw`对区域内面积微元 $dx\,dy$ 求和`
              },
              {
                eqNum: '(2.142)',
                name: String.raw`极坐标面积公式`,
                lhs: String.raw`|A|`,
                rhs: String.raw`\iint_A r\,dr\,d\theta`,
                full: String.raw`|A|=\iint_A r\,dr\,d\theta`,
                hint: String.raw`先对 $r$ 从 $0$ 积到 $f(\theta)$ 即退化为 $\frac{1}{2}\int f(\theta)^2\,d\theta$`
              }
            ]
          },
          {
            code: '1.5.2',
            title: String.raw`空間図形の体積（重积分求空间体积）`,
            examStatus: 'must',
            examNote: String.raw`高频必考`,
            summary: String.raw`三重积分及降维后的二重积分在直角坐标、球坐标与柱坐标下的立体体积公式。`,
            formulas: [
              {
                eqNum: '(2.143)',
                name: String.raw`空间体积三重积分公式`,
                lhs: String.raw`|V|`,
                rhs: String.raw`\iiint_D dx\,dy\,dz`,
                full: String.raw`|V|=\iiint_D dx\,dy\,dz`,
                hint: String.raw`体元 $dV=dx\,dy\,dz$`
              },
              {
                eqNum: '(2.144)',
                name: String.raw`上下曲面夹成体积公式`,
                lhs: String.raw`|V|\quad \bigl(f(x,y)\le z\le g(x,y),\ (x,y)\in B\bigr)`,
                rhs: String.raw`\iint_B\bigl(g(x,y)-f(x,y)\bigr)\,dx\,dy`,
                full: String.raw`|V|=\iint_B\bigl(g(x,y)-f(x,y)\bigr)\,dx\,dy`,
                hint: String.raw`上曲面减下曲面在投影域 $B$ 上作二重积分`
              },
              {
                eqNum: '(2.145)',
                name: String.raw`球坐标壳层体积公式`,
                lhs: String.raw`|V|\quad \bigl(f_1(\theta,\phi)\le r\le f_2(\theta,\phi)\bigr)`,
                rhs: String.raw`\frac{1}{3}\iint_B\bigl(f_2(\theta,\phi)^3-f_1(\theta,\phi)^3\bigr)\sin\theta\,d\theta\,d\phi`,
                full: String.raw`|V|=\frac{1}{3}\iint_B\bigl(f_2(\theta,\phi)^3-f_1(\theta,\phi)^3\bigr)\sin\theta\,d\theta\,d\phi`,
                hint: String.raw`由 $\int_{f_1}^{f_2} r^2\,dr=\frac{1}{3}(f_2^3-f_1^3)$ 直接得来`
              },
              {
                eqNum: '(2.146)',
                name: String.raw`柱坐标立体体积公式`,
                lhs: String.raw`|V|\quad \bigl(f_1(r,\theta)\le z\le f_2(r,\theta)\bigr)`,
                rhs: String.raw`\iint_B\bigl(f_2(r,\theta)-f_1(r,\theta)\bigr)\,r\,dr\,d\theta`,
                full: String.raw`|V|=\iint_B\bigl(f_2(r,\theta)-f_1(r,\theta)\bigr)\,r\,dr\,d\theta`,
                hint: String.raw`圆柱与球面/锥面交截体积题最常用`
              }
            ]
          },
          {
            code: '1.5.3',
            title: String.raw`曲面積（曲面表面积公式）`,
            examStatus: 'must',
            examNote: String.raw`高频必考`,
            summary: String.raw`曲面在直角坐标 $z=f(x,y)$、球坐标 $r=f(\theta,\phi)$ 与柱坐标 $z=f(r,\theta)$ 下的面积微元与表面积公式（参数曲面 $\mathbf{r}(u,v)$ 为 $dS=|\mathbf{r}_u\times\mathbf{r}_v|\,du\,dv$）。`,
            formulas: [
              {
                eqNum: '(2.147)',
                name: String.raw`显式曲面 $z=f(x,y)$ 表面积`,
                lhs: String.raw`|S|`,
                rhs: String.raw`\iint_A\sqrt{1+\left(\frac{\partial f}{\partial x}\right)^2+\left(\frac{\partial f}{\partial y}\right)^2}\,dx\,dy`,
                full: String.raw`|S|=\iint_A\sqrt{1+\left(\frac{\partial f}{\partial x}\right)^2+\left(\frac{\partial f}{\partial y}\right)^2}\,dx\,dy`,
                hint: String.raw`面积微元 $dS=\sqrt{1+f_x^2+f_y^2}\,dx\,dy$，极其高频`
              },
              {
                eqNum: '(2.148)',
                name: String.raw`球坐标曲面 $r=f(\theta,\phi)$ 表面积`,
                lhs: String.raw`|S|`,
                rhs: String.raw`\iint_A\sqrt{r^2\sin^2\theta+\sin^2\theta\left(\frac{\partial r}{\partial\theta}\right)^2+\left(\frac{\partial r}{\partial\phi}\right)^2}\,r\,d\theta\,d\phi`,
                full: String.raw`|S|=\iint_A\sqrt{r^2\sin^2\theta+\sin^2\theta\left(\frac{\partial r}{\partial\theta}\right)^2+\left(\frac{\partial r}{\partial\phi}\right)^2}\,r\,d\theta\,d\phi`,
                hint: String.raw`当 $r=R$ 为常球面时简化为 $R^2\iint\sin\theta\,d\theta\,d\phi=4\pi R^2$`
              },
              {
                eqNum: '(2.149)',
                name: String.raw`柱坐标曲面 $z=f(r,\theta)$ 表面积`,
                lhs: String.raw`|S|`,
                rhs: String.raw`\iint_A\sqrt{r^2+r^2\left(\frac{\partial f}{\partial r}\right)^2+\left(\frac{\partial f}{\partial\theta}\right)^2}\,dr\,d\theta`,
                full: String.raw`|S|=\iint_A\sqrt{r^2+r^2\left(\frac{\partial f}{\partial r}\right)^2+\left(\frac{\partial f}{\partial\theta}\right)^2}\,dr\,d\theta`,
                hint: String.raw`也可由 (2.147) 换极坐标记住：$\sqrt{1+f_r^2+\frac{1}{r^2}f_\theta^2}\,r\,dr\,d\theta$`
              }
            ]
          },
          {
            code: '1.5.4',
            title: String.raw`線積分と面積分（第二类曲线积分与曲面积分）`,
            examStatus: 'must',
            examNote: String.raw`两校核心必考`,
            summary: String.raw`向量场 $\mathbf{A}=(A_x,A_y,A_z)$ 沿定向曲线 $C$ 的线积分（做功/环流）及穿过定向曲面 $S$ 的面积分（通量）。`,
            formulas: [
              {
                eqNum: '(2.150)',
                name: String.raw`向量场的线积分（环流/做功）`,
                lhs: String.raw`\int_C\mathbf{A}\cdot d\mathbf{r}`,
                rhs: String.raw`\int_C\mathbf{A}\cdot\mathbf{t}\,ds=\int_C\mathbf{A}\cdot\frac{d\mathbf{r}}{ds}\,ds=\int_C(A_x\,dx+A_y\,dy+A_z\,dz)`,
                full: String.raw`\int_C\mathbf{A}\cdot d\mathbf{r}=\int_C\mathbf{A}\cdot\mathbf{t}\,ds=\int_C\mathbf{A}\cdot\frac{d\mathbf{r}}{ds}\,ds=\int_C(A_x\,dx+A_y\,dy+A_z\,dz)`,
                hint: String.raw`参数化 $C:\mathbf{r}(t)$ 后直接化为 $\int_a^b\mathbf{A}(\mathbf{r}(t))\cdot\dot{\mathbf{r}}(t)\,dt$；若 $\mathbf{A}=\nabla\varphi$ 则与路径无关`
              },
              {
                eqNum: '(2.151)',
                name: String.raw`向量场的面积分（通量）`,
                lhs: String.raw`\iint_S\mathbf{A}\cdot d\mathbf{S}`,
                rhs: String.raw`\iint_S\mathbf{A}\cdot\mathbf{n}\,dS=\iint_S(A_x\,dy\,dz+A_y\,dz\,dx+A_z\,dx\,dy)`,
                full: String.raw`\iint_S\mathbf{A}\cdot d\mathbf{S}=\iint_S\mathbf{A}\cdot\mathbf{n}\,dS=\iint_S(A_x\,dy\,dz+A_y\,dz\,dx+A_z\,dx\,dy)`,
                hint: String.raw`务必确认定向单位法向量 $\mathbf{n}$ 的正负朝向；对 $z=f(x,y)$ 上侧法向量 $\mathbf{n}\,dS=(-f_x,-f_y,1)\,dx\,dy$`
              }
            ]
          },
          {
            code: '1.5.5',
            title: String.raw`ガウスの発散定理（高斯散度定理）`,
            examStatus: 'must',
            examNote: String.raw`两校压轴最高频必考`,
            summary: String.raw`向量场穿过闭曲面 $S$ 向外的总通量等于该向量场的散度在 $S$ 所围体积 $V$ 内的三重积分。`,
            formulas: [
              {
                eqNum: '(2.152)',
                name: String.raw`高斯散度定理（Gauss's Divergence Theorem）`,
                lhs: String.raw`\iint_S\mathbf{A}\cdot d\mathbf{S}=\iint_S\mathbf{A}\cdot\mathbf{n}\,dS`,
                rhs: String.raw`\iiint_V\mathrm{div}\,\mathbf{A}\,dV=\iiint_V(\nabla\cdot\mathbf{A})\,dV`,
                full: String.raw`\iint_S\mathbf{A}\cdot d\mathbf{S}=\iint_S\mathbf{A}\cdot\mathbf{n}\,dS=\iint_S A_n\,dS=\iiint_V\mathrm{div}\,\mathbf{A}\,dV`,
                hint: String.raw`要求 $S$ 为闭曲面、$\mathbf{n}$ 朝外、$\mathbf{A}$ 在 $V$ 内无奇点；遇开放曲面可“补面封闭”再减去补面通量`
              }
            ]
          },
          {
            code: '1.5.6',
            title: String.raw`グリーンの定理（格林第二恒等式 / 格林定理）`,
            examStatus: 'must',
            examNote: String.raw`两校高频必考`,
            summary: String.raw`对 $\mathbf{A}=u\nabla v-v\nabla u$ 应用高斯散度定理即得三维格林第二公式，是偏微分方程调和函数与边值问题唯一性证明的基石（二维平面格林公式：$\oint_C(P\,dx+Q\,dy)=\iint_D(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y})\,dx\,dy$）。`,
            formulas: [
              {
                eqNum: '(2.153)',
                name: String.raw`格林定理（三维格林第二恒等式）`,
                lhs: String.raw`\iiint_V(u\Delta v-v\Delta u)\,dV`,
                rhs: String.raw`\iint_S(u\,\mathrm{grad}\,v-v\,\mathrm{grad}\,u)\cdot d\mathbf{S}=\iint_S\left(u\frac{\partial v}{\partial n}-v\frac{\partial u}{\partial n}\right)dS`,
                full: String.raw`\iiint_V(u\Delta v-v\Delta u)\,dV=\iint_S(u\,\mathrm{grad}\,v-v\,\mathrm{grad}\,u)\cdot d\mathbf{S}=\iint_S\left(u\frac{\partial v}{\partial n}-v\frac{\partial u}{\partial n}\right)dS`,
                hint: String.raw`第一恒等式 $\iiint_V(u\Delta v+\nabla u\cdot\nabla v)\,dV=\iint_S u\frac{\partial v}{\partial n}\,dS$ 互换 $u,v$ 相减即得本式`
              }
            ]
          },
          {
            code: '1.5.7',
            title: String.raw`ストークスの定理（斯托克斯定理）`,
            examStatus: 'must',
            examNote: String.raw`两校压轴最高频必考`,
            summary: String.raw`向量场沿空间闭曲线 $C$ 的环流（线积分）等于该向量场旋度穿过以 $C$ 为边界的任意定向曲面 $S$ 的通量（面积分），$C$ 与 $\mathbf{n}$ 满足右手螺旋法则。`,
            formulas: [
              {
                eqNum: '(2.154)',
                name: String.raw`斯托克斯定理（Stokes' Theorem）`,
                lhs: String.raw`\oint_C\mathbf{A}\cdot d\mathbf{r}=\oint_C\mathbf{A}\cdot\mathbf{t}\,ds`,
                rhs: String.raw`\iint_S\mathrm{rot}\,\mathbf{A}\cdot d\mathbf{S}=\iint_S(\nabla\times\mathbf{A})\cdot\mathbf{n}\,dS`,
                full: String.raw`\int_C\mathbf{A}\cdot d\mathbf{r}=\int_C\mathbf{A}\cdot\mathbf{t}\,ds=\iint_S\mathrm{rot}\,\mathbf{A}\cdot d\mathbf{S}=\iint_S\mathrm{rot}\,\mathbf{A}\cdot\mathbf{n}\,dS=\iint_S(\mathrm{rot}\,\mathbf{A})_n\,dS`,
                hint: String.raw`技巧：复杂空间闭曲线的线积分可任选最简单的同界曲面（如平面截面）转化为面积分；当 $S$ 位于 $xy$ 平面时退化为二维格林公式`
              }
            ]
          },
          {
            code: '1.5.8',
            title: String.raw`重心（三维物体的质心坐标）`,
            examStatus: 'optional',
            examNote: String.raw`物理应用，掌握重积分表达即可`,
            summary: String.raw`密度分布为 $\rho(x,y,z)$ 的三维物体 $A$ 的总质量 $M=\iiint_A\rho\,dx\,dy\,dz$ 及质心 $G(a,b,c)$。`,
            formulas: [
              {
                eqNum: '(2.155)',
                name: String.raw`三维物体重心坐标`,
                lhs: String.raw`a,\quad b,\quad c`,
                rhs: String.raw`\frac{1}{M}\iiint_A\rho x\,dx\,dy\,dz,\quad \frac{1}{M}\iiint_A\rho y\,dx\,dy\,dz,\quad \frac{1}{M}\iiint_A\rho z\,dx\,dy\,dz`,
                full: String.raw`a=\frac{\iiint_A\rho x\,dx\,dy\,dz}{M},\quad b=\frac{\iiint_A\rho y\,dx\,dy\,dz}{M},\quad c=\frac{\iiint_A\rho z\,dx\,dy\,dz}{M}\quad \left(M=\iiint_A\rho\,dx\,dy\,dz\right)`,
                hint: String.raw`先利用对称性直接判零，常配合球/柱坐标计算`
              }
            ]
          },
          {
            code: '1.5.9',
            title: String.raw`慣性能率（三维物体的转动惯量）`,
            examStatus: 'optional',
            examNote: String.raw`物理力学应用，了解即可`,
            summary: String.raw`点 $P(x,y,z)$ 到定直线 $l$ 距离为 $r$ 时，物体绕 $l$ 的转动惯量与回转半径。`,
            formulas: [
              {
                eqNum: '(2.156)',
                name: String.raw`三维物体转动惯量与回转半径`,
                lhs: String.raw`I,\quad R`,
                rhs: String.raw`\iiint_A\rho r^2\,dx\,dy\,dz,\quad \sqrt{\frac{I}{M}}`,
                full: String.raw`I=\iiint_A\rho r^2\,dx\,dy\,dz,\qquad R=\sqrt{\frac{I}{M}}`,
                hint: String.raw`绕 $z$ 轴时 $r^2=x^2+y^2$`
              }
            ]
          },
          {
            code: '1.5.10',
            title: String.raw`力とポテンシャル（万有引力场与牛顿势能）`,
            examStatus: 'optional',
            examNote: String.raw`物理场应用，了解即可`,
            summary: String.raw`密度为 $\rho(x,y,z)$ 的连续物体 $A$ 对位于 $Q(\xi,\eta,\zeta)$ 处质量 $m$ 的质点所产生的引力分量与引力势 $U$（满足 $\mathbf{F}=-\mathrm{grad}\,U$ 关系，视正负号约定）。`,
            formulas: [
              {
                eqNum: '(2.157)',
                name: String.raw`连续物体产生的引力分量`,
                lhs: String.raw`F_x,\quad F_y,\quad F_z`,
                rhs: String.raw`km\iiint_A\frac{\rho(x-\xi)}{r^3}\,dx\,dy\,dz,\quad km\iiint_A\frac{\rho(y-\eta)}{r^3}\,dx\,dy\,dz,\quad km\iiint_A\frac{\rho(z-\zeta)}{r^3}\,dx\,dy\,dz`,
                full: String.raw`F_x=km\iiint_A\frac{\rho(x-\xi)}{r^3}\,dx\,dy\,dz,\ F_y=km\iiint_A\frac{\rho(y-\eta)}{r^3}\,dx\,dy\,dz,\ F_z=km\iiint_A\frac{\rho(z-\zeta)}{r^3}\,dx\,dy\,dz`,
                hint: String.raw`$r=\sqrt{(x-\xi)^2+(y-\eta)^2+(z-\zeta)^2}$ 为源点与场点间距`
              },
              {
                eqNum: '(2.158)',
                name: String.raw`连续物体的牛顿势函数`,
                lhs: String.raw`U`,
                rhs: String.raw`km\iiint_A\frac{\rho}{r}\,dx\,dy\,dz\quad \left(r=\sqrt{(x-\xi)^2+(y-\eta)^2+(z-\zeta)^2}\right)`,
                full: String.raw`U=km\iiint_A\frac{\rho}{r}\,dx\,dy\,dz\quad \left(r=\sqrt{(x-\xi)^2+(y-\eta)^2+(z-\zeta)^2}\right)`,
                hint: String.raw`对势函数求梯度即得引力场分量（注意教科书取 $U>0$ 时 $\mathbf{F}=+\nabla_Q U$ 或取 $U<0$ 时 $\mathbf{F}=-\nabla_Q U$）`
              }
            ]
          }
        ]
      }
    ]
  }
];
