window.MATH_CATALOG = window.MATH_CATALOG || {};
window.MATH_CATALOG['M3'] = [
  {
    chapterId: 'ch3-1',
    book: '数学I',
    module: 'M3',
    pdf: '演習_大学院入試問題_数学I_文字版.pdf',
    chapterTitle: String.raw`3編 第1章 常微分方程式`,
    sections: [
      {
        secCode: '§1',
        title: String.raw`1階常微分方程式（一阶常微分方程）`,
        pdfPage: 220,
        examStatus: 'must',
        examNote: String.raw`两校必考高分核心（东大第1问、东北大数学B主力）`,
        items: [
          {
            code: '1.1',
            title: String.raw`変数分離形（变量分离形）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：所有一阶方程的归约终点`,
            summary: String.raw`形如 $\frac{dy}{dx}=f(x)g(y)$ 的一阶方程。当 $g(y)\neq 0$ 时分离变量积分得通解；务必检验满足 $g(y_0)=0$ 的常数解 $y=y_0$，防止漏解。`,
            formulas: [
              {
                eqNum: '(3.1)',
                name: String.raw`变量分离形微分方程`,
                lhs: String.raw`\frac{dy}{dx}`,
                rhs: String.raw`f(x)g(y)`,
                full: String.raw`\frac{dy}{dx} = f(x)g(y)`,
                hint: String.raw`右端可拆为纯 $x$ 函数与纯 $y$ 函数的乘积。`
              },
              {
                eqNum: '(3.2)',
                name: String.raw`变量分离形通解`,
                lhs: String.raw`\int \frac{dy}{g(y)}`,
                rhs: String.raw`\int f(x)\,dx + c \quad (c\text{: 定数})`,
                full: String.raw`\int \frac{dy}{g(y)} = \int f(x)\,dx + c \quad (c\text{: 定数})`,
                hint: String.raw`除以 $g(y)$ 前必须单独检查 $g(y_0)=0$ 对应的特解 $y=y_0$。`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`同次形（1階の場合）（一阶齐次形）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：换元 y/x = z 化为变量分离形`,
            summary: String.raw`右端仅依赖比值 $\frac{y}{x}$ 的一阶方程。令 $\frac{y}{x}=z$（即 $y=xz,\, y'=z+x\frac{dz}{dx}$），可化为变量分离形 $\frac{dz}{f(z)-z}=\frac{dx}{x}$。形如 $\frac{dy}{dx}=f\!\left(\frac{ax+by+c}{Ax+By+C}\right)$ 的方程可通过平移交点（$aB\neq bA$）或线性代换（$aB=bA$）归约到同次形或变量分离形。`,
            formulas: [
              {
                eqNum: '(3.3)',
                name: String.raw`一阶齐次微分方程`,
                lhs: String.raw`\frac{dy}{dx}`,
                rhs: String.raw`f\!\left(\frac{y}{x}\right)`,
                full: String.raw`\frac{dy}{dx} = f\!\left(\frac{y}{x}\right)`,
                hint: String.raw`分子分母各项关于 $(x,y)$ 同次时，同除 $x^k$ 即可写成 $\frac{y}{x}$ 的函数。`
              },
              {
                eqNum: '(3.4)',
                name: String.raw`一阶齐次形通解`,
                lhs: String.raw`x = C\exp\!\left(\int \frac{dz}{f(z)-z}\right)`,
                rhs: String.raw`y = xz \quad (C\text{: 定数})`,
                full: String.raw`x = C\exp\!\left(\int \frac{dz}{f(z)-z}\right), \quad y = xz \quad (C\text{: 定数})`,
                hint: String.raw`若存在 $z_0$ 使 $f(z_0)=z_0$，则直线 $y=z_0 x$ 也是解。`
              }
            ]
          },
          {
            code: '1.3',
            title: String.raw`1階線形微分方程式（一阶线性微分方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：高频核心公式，常数变易法与积分因子皆须熟练`,
            summary: String.raw`未知函数及导数均为一次或零次的一阶方程。当 $Q(x)=0$ 时为变量分离形，通解为 $y=Ce^{-\int P\,dx}$；当 $Q(x)\neq 0$ 时用常数变易法设 $y=C(x)e^{-\int P\,dx}$（或直接乘积分因子 $e^{\int P\,dx}$）求得通解。`,
            formulas: [
              {
                eqNum: '(3.5)',
                name: String.raw`一阶线性微分方程标准形`,
                lhs: String.raw`\frac{dy}{dx} + P(x)y`,
                rhs: String.raw`Q(x)`,
                full: String.raw`\frac{dy}{dx} + P(x)y = Q(x)`,
                hint: String.raw`先将 $y'$ 系数化为 $1$ 再读取 $P(x)$ 与 $Q(x)$。`
              },
              {
                eqNum: '(3.6)',
                name: String.raw`一阶线性微分方程通解公式`,
                lhs: String.raw`y`,
                rhs: String.raw`e^{-\int P(x)\,dx}\left(\int Q(x)e^{\int P(x)\,dx}\,dx + c\right) \quad (c\text{: 定数})`,
                full: String.raw`y = e^{-\int P(x)\,dx}\left(\int Q(x)e^{\int P(x)\,dx}\,dx + c\right) \quad (c\text{: 定数})`,
                hint: String.raw`切记外层指数带负号、内层积分因子带正号，且积分常数 $c$ 在括号内。`
              }
            ]
          },
          {
            code: '1.4',
            title: String.raw`ベルヌーイの微分方程式（伯努利微分方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：两校高频，令 z = y^{1-n} 化为一阶线性`,
            summary: String.raw`右端带 $y^n$ ($n\neq 0,1$) 的非线性一阶方程。两边同除 $y^n$ 并令 $z=y^{1-n}$，则 $\frac{dz}{dx}+(1-n)P(x)z=(1-n)Q(x)$，化为 $z$ 的一阶线性方程求解。`,
            formulas: [
              {
                eqNum: '(3.7)',
                name: String.raw`伯努利微分方程`,
                lhs: String.raw`\frac{dy}{dx} + P(x)y`,
                rhs: String.raw`Q(x)y^n \quad (n \neq 0, 1)`,
                full: String.raw`\frac{dy}{dx} + P(x)y = Q(x)y^n \quad (n \neq 0, 1)`,
                hint: String.raw`$n>0$ 时注意检查平凡解 $y\equiv 0$。`
              },
              {
                eqNum: '(3.8)',
                name: String.raw`伯努利微分方程通解`,
                lhs: String.raw`y^{1-n} = z`,
                rhs: String.raw`\left(-(n-1)\int Q(x)e^{-(n-1)\int P(x)\,dx}\,dx + c\right)e^{(n-1)\int P(x)\,dx}`,
                full: String.raw`y^{1-n} = z = \left(-(n-1)\int Q(x)e^{-(n-1)\int P(x)\,dx}\,dx + c\right)e^{(n-1)\int P(x)\,dx}`,
                hint: String.raw`考场不必死背展开式，直接代换 $z=y^{1-n}$ 按 (3.6) 求解更不易错。`
              }
            ]
          },
          {
            code: '1.5',
            title: String.raw`リッカチの微分方程式（黎卡提微分方程）`,
            examStatus: 'optional',
            examNote: String.raw`选考了解：一般无法初等求解，已知一个特解 y_1 时化为伯努利/线性方程`,
            summary: String.raw`含 $y^2$ 项的广义黎卡提方程通常无法直接求通解；若已知一个特解 $y_1(x)$，令 $y=y_1+z$ 可化为 $n=2$ 的伯努利方程，进一步令 $w=\frac{1}{z}=\frac{1}{y-y_1}$ 即得一阶线性方程。`,
            formulas: [
              {
                eqNum: '(3.9)',
                name: String.raw`（广义）黎卡提微分方程`,
                lhs: String.raw`\frac{dy}{dx} + P(x) + Q(x)y + R(x)y^2`,
                rhs: String.raw`0`,
                full: String.raw`\frac{dy}{dx} + P(x) + Q(x)y + R(x)y^2 = 0`,
                hint: String.raw`若题目给出（或可猜出简单如 $y_1=x, e^x, c$）特解 $y_1$，立即作差代换。`
              },
              {
                eqNum: '(3.10)',
                name: String.raw`代换 y = y_1 + z 后的伯努利方程`,
                lhs: String.raw`\frac{dz}{dx} + \bigl\{Q(x) + 2R(x)y_1\bigr\}z + R(x)z^2`,
                rhs: String.raw`0`,
                full: String.raw`\frac{dz}{dx} + \bigl\{Q(x) + 2R(x)y_1\bigr\}z + R(x)z^2 = 0`,
                hint: String.raw`此为 $n=2$ 的伯努利方程，再令 $w=1/z$ 可直接化为 $w'-(Q+2Ry_1)w=R$。`
              },
              {
                eqNum: '(3.11)',
                name: String.raw`黎卡提方程通解（已知特解 y_1）`,
                lhs: String.raw`\frac{1}{y - y_1} = \frac{1}{z}`,
                rhs: String.raw`\exp\!\left(\int (Q + 2Ry_1)\,dx\right)\left[\int R\exp\!\left(-\int (Q + 2Ry_1)\,dx\right)\,dx + c\right]`,
                full: String.raw`\frac{1}{y - y_1} = \frac{1}{z} = \exp\!\left(\int (Q + 2Ry_1)\,dx\right)\left[\int R\exp\!\left(-\int (Q + 2Ry_1)\,dx\right)\,dx + c\right]`,
                hint: String.raw`一步代换 $y = y_1 + \frac{1}{w}$ 可直接得到关于 $w$ 的线性方程，省去中间步骤。`
              }
            ]
          },
          {
            code: '1.6.1',
            title: String.raw`完全微分方程式（1階の場合）（一阶全微分方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：两校常考，检验 ∂P/∂y = ∂Q/∂x 后求势函数 u(x,y)`,
            summary: String.raw`当 $P(x,y)\,dx+Q(x,y)\,dy=0$ 满足可积条件 $\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}$ 时，左端恰为某势函数 $u(x,y)$ 的全微分 $du=0$，通解为 $u(x,y)=c$，可用偏积分法或折线积分法求得。`,
            formulas: [
              {
                eqNum: '(3.12)',
                name: String.raw`全微分方程及其判别条件`,
                lhs: String.raw`P(x,y)\,dx + Q(x,y)\,dy`,
                rhs: String.raw`0 \quad \left(\text{完全微分条件: }\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x}\right)`,
                full: String.raw`P(x,y)\,dx + Q(x,y)\,dy = 0 \quad \left(\frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x}\right)`,
                hint: String.raw`判别条件等价于二维向量场 $(P,Q)$ 无旋，存在势函数 $u$ 使 $u_x=P, u_y=Q$。`
              },
              {
                eqNum: '(3.13)',
                name: String.raw`全微分方程通解（不定积分公式）`,
                lhs: String.raw`u(x,y)`,
                rhs: String.raw`\int P\,dx + \int \left(Q - \frac{\partial}{\partial y}\int P\,dx\right)\,dy = c`,
                full: String.raw`u(x,y) = \int P\,dx + \int \left(Q - \frac{\partial}{\partial y}\int P\,dx\right)\,dy = c`,
                hint: String.raw`括号内的表达式关于 $x$ 的偏导恒为 $0$，可作自检手段。`
              },
              {
                eqNum: '(3.14)',
                name: String.raw`全微分方程通解（折线定积分公式）`,
                lhs: String.raw`\int_{x_0}^{x} P(x,y)\,dx + \int_{y_0}^{y} Q(x_0,y)\,dy`,
                rhs: String.raw`c \quad (c\text{: 定数})`,
                full: String.raw`\int_{x_0}^{x} P(x,y)\,dx + \int_{y_0}^{y} Q(x_0,y)\,dy = c \quad (c\text{: 定数})`,
                hint: String.raw`选定方便计算的基点 $(x_0,y_0)$（常取 $(0,0)$，避开奇点）沿折线积分。`
              }
            ]
          },
          {
            code: '1.6.2',
            title: String.raw`積分因数（积分因子与常用全微分组合）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：高频考点，常考只依赖 x、y 或 xy、x^2+y^2 的积分因子`,
            summary: String.raw`若原方程不是全微分方程，乘以非零函数 $\lambda(x,y)$ 后成为全微分方程，则称 $\lambda$ 为积分因子。当 $\frac{P_y-Q_x}{Q}$ 仅含 $x$ 时 $\lambda=\exp(\int \frac{P_y-Q_x}{Q}\,dx)$；当 $\frac{Q_x-P_y}{P}$ 仅含 $y$ 时 $\lambda=\exp(\int \frac{Q_x-P_y}{P}\,dy)$；亦可用观察法凑常用全微分恒等式。`,
            formulas: [
              {
                eqNum: '(3.15)',
                name: String.raw`乘以积分因子后的全微分方程`,
                lhs: String.raw`\lambda(x,y)P(x,y)\,dx + \lambda(x,y)Q(x,y)\,dy`,
                rhs: String.raw`0`,
                full: String.raw`\lambda(x,y)P(x,y)\,dx + \lambda(x,y)Q(x,y)\,dy = 0`,
                hint: String.raw`乘以 $\lambda(x,y)$ 后注意检查 $\lambda=0$ 是否引入增根或丢失解。`
              },
              {
                eqNum: '(3.16)',
                name: String.raw`积分因子的充要条件`,
                lhs: String.raw`\frac{\partial(\lambda P)}{\partial y}`,
                rhs: String.raw`\frac{\partial(\lambda Q)}{\partial x}`,
                full: String.raw`\lambda\text{ が積分因数} \iff \frac{\partial(\lambda P)}{\partial y} = \frac{\partial(\lambda Q)}{\partial x}`,
                hint: String.raw`展开得 $\lambda(P_y - Q_x) = Q\lambda_x - P\lambda_y$，据此试探 $\lambda=\lambda(x),\,\lambda(y),\,x^m y^n$。`
              },
              {
                eqNum: '(3.17)',
                name: String.raw`常用全微分恒等式组`,
                lhs: String.raw`d(xy),\; d(x^2 \pm y^2),\; d\!\left(\frac{y}{x}\right),\; d\!\left(\tan^{-1}\frac{y}{x}\right),\; d\!\left(\log\frac{x+y}{x-y}\right),\; d\!\left(\frac{x+y}{x-y}\right)`,
                rhs: String.raw`\text{六组核心全微分公式}`,
                full: String.raw`\begin{aligned} d(xy) &= y\,dx + x\,dy, \quad d(x^2 \pm y^2) = 2x\,dx \pm 2y\,dy, \\ d\!\left(\frac{y}{x}\right) &= \frac{x\,dy - y\,dx}{x^2}, \quad d\!\left(\tan^{-1}\frac{y}{x}\right) = \frac{x\,dy - y\,dx}{x^2+y^2}, \\ d\!\left(\log\frac{x+y}{x-y}\right) &= \frac{2x\,dy - 2y\,dx}{x^2-y^2}, \quad d\!\left(\frac{x+y}{x-y}\right) = \frac{2x\,dy - 2y\,dx}{(x-y)^2} \end{aligned}`,
                hint: String.raw`看到 $x\,dy - y\,dx$ 立刻联想到除以 $x^2, y^2, xy, x^2+y^2, x^2-y^2$ 凑全微分！`
              }
            ]
          },
          {
            code: '1.7',
            title: String.raw`クレイローの微分方程式（克莱罗微分方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：大纲明确列出，通解为直线族，奇解为包络线`,
            summary: String.raw`形如 $y=xp+g(p)$ ($p=y'$) 的非线性方程。两边对 $x$ 微分得 $\frac{dp}{dx}(x+g'(p))=0$：由 $p'=0$ 直接将 $p$ 换为常数 $c$ 得一般解 $y=cx+g(c)$；由 $x+g'(p)=0$ 联立原式消去 $p$ 得奇解（一般解直线族的包络线）。`,
            formulas: [
              {
                eqNum: '(3.18)',
                name: String.raw`克莱罗微分方程`,
                lhs: String.raw`y`,
                rhs: String.raw`xp + g(p) \quad \left(p = \frac{dy}{dx}\right)`,
                full: String.raw`y = xp + g(p) \quad \left(p = \frac{dy}{dx}\right)`,
                hint: String.raw`核心特征：$x$ 只以 $xp$ 的线性形式出现且系数严格为 $1$。`
              },
              {
                eqNum: '',
                name: String.raw`克莱罗方程的一般解与奇解（包络线）`,
                lhs: String.raw`\frac{dp}{dx}\bigl(x + g'(p)\bigr) = 0`,
                rhs: String.raw`y = cx + g(c) \;\text{ 与 }\; x + g'(p) = 0`,
                full: String.raw`\frac{dp}{dx}\bigl(x + g'(p)\bigr) = 0 \implies \begin{cases} y = cx + g(c) & (\text{一般解}) \\ F(x,y) = 0 & \bigl(x+g'(p)=0\text{ 与 }(3.18)\text{ 消去 }p\text{，特異解/包絡線}\bigr) \end{cases}`,
                hint: String.raw`考题常把“求奇解”与微积分中的“求曲线族包络线”结合考察。`
              }
            ]
          },
          {
            code: '1.8',
            title: String.raw`ダランベールの微分方程式（达朗贝尔／拉格朗日微分方程）`,
            examStatus: 'must',
            examNote: String.raw`常考：广义克莱罗方程，微分后化为 x 关于 p 的一阶线性方程`,
            summary: String.raw`形如 $y=xf(p)+g(p)$ ($p=y'$) 的方程，又称广义克莱罗或拉格朗日微分方程。两边对 $x$ 微分得 $(p-f(p))\frac{dx}{dp}=xf'(p)+g'(p)$：当 $f(p)\neq p$ 时为 $x(p)$ 的一阶线性方程，解出 $x(p)$ 与原式构成参数通解；当 $f(p_0)=p_0$ 时得直线奇解/特解 $y=xf(p_0)+g(p_0)$。`,
            formulas: [
              {
                eqNum: '(3.19)',
                name: String.raw`达朗贝尔（拉格朗日）微分方程`,
                lhs: String.raw`y`,
                rhs: String.raw`xf(p) + g(p) \quad \left(p = \frac{dy}{dx}\right)`,
                full: String.raw`y = xf(p) + g(p) \quad \left(p = \frac{dy}{dx}\right)`,
                hint: String.raw`当 $f(p)=p$ 恒成立时退化为克莱罗方程 (3.18)。`
              },
              {
                eqNum: '',
                name: String.raw`达朗贝尔方程的线性化求解式`,
                lhs: String.raw`\frac{dx}{dp} + \frac{f'(p)}{f(p)-p}x`,
                rhs: String.raw`\frac{-g'(p)}{f(p)-p} \quad \bigl(f(p) \neq p\bigr)`,
                full: String.raw`\frac{dx}{dp} + \frac{f'(p)}{f(p)-p}x = \frac{-g'(p)}{f(p)-p} \implies x = \exp\!\left(-\int \frac{f'(p)}{f(p)-p}\,dp\right)\left[\int \frac{-g'(p)}{f(p)-p}\exp\!\left(\int \frac{f'(p)}{f(p)-p}\,dp\right)\,dp + c\right]`,
                hint: String.raw`将 $x$ 视为 $p$ 的函数而非 $p(x)$，即可利用一阶线性公式 (3.6) 求解；同时勿忘检查 $f(p_0)=p_0$ 对应的解 $y=xf(p_0)+g(p_0)$。`
              }
            ]
          },
          {
            code: '1.9',
            title: String.raw`1階高次微分方程式（一阶高次微分方程）`,
            examStatus: 'optional',
            examNote: String.raw`选考了解：关于 p=y' 因式分解为若干一阶一次方程分别求解`,
            summary: String.raw`方程为 $p=dy/dx$ 的 $n$ 次代数方程时，将左端因式分解为 $(p-f_1(x,y))\cdots(p-f_n(x,y))=0$，逐一求解各一阶方程得 $\varphi_i(x,y,c_i)=0$，其乘积即为通解。`,
            formulas: [
              {
                eqNum: '(3.20)',
                name: String.raw`一阶高次微分方程`,
                lhs: String.raw`p^n + P_1(x,y)p^{n-1} + P_2(x,y)p^{n-2} + \cdots + P_{n-1}(x,y)p + P_n(x,y)`,
                rhs: String.raw`0 \quad \left(p = \frac{dy}{dx}\right)`,
                full: String.raw`p^n + P_1(x,y)p^{n-1} + P_2(x,y)p^{n-2} + \cdots + P_{n-1}(x,y)p + P_n(x,y) = 0 \quad \left(p = \frac{dy}{dx}\right)`,
                hint: String.raw`常见为关于 $p$ 的二次方程，先用求根公式或十字相乘分解。`
              },
              {
                eqNum: '(3.21)',
                name: String.raw`一阶高次方程通解形式`,
                lhs: String.raw`\varphi_1(x,y,c_1)\,\varphi_2(x,y,c_2)\cdots\varphi_n(x,y,c_n)`,
                rhs: String.raw`0`,
                full: String.raw`\varphi_1(x,y,c_1)\,\varphi_2(x,y,c_2)\cdots\varphi_n(x,y,c_n) = 0`,
                hint: String.raw`实质是各支一阶方程通解曲线族的并集（通常也可统一写作同一常数 $c$）。`
              }
            ]
          },
          {
            code: '1.10',
            title: String.raw`y または x について解ける場合（可解出 y 或 x 的一阶方程）`,
            examStatus: 'optional',
            examNote: String.raw`选考技巧：参数微分法（1.7、1.8 的一般化思路）`,
            summary: String.raw`若方程可显式解出 $y=f(x,p)$，对 $x$ 微分消去 $y$ 得关于 $(x,p)$ 的一阶方程，解出 $F(x,p,c)=0$ 后与原式联立消去 $p$（或保留参数形式）。若可解出 $x=g(y,p)$，则对 $y$ 微分（利用 $\frac{dx}{dy}=\frac{1}{p}$）同理求解。`,
            formulas: [
              {
                eqNum: '(3.22)',
                name: String.raw`可解出 y 的一阶微分方程`,
                lhs: String.raw`y`,
                rhs: String.raw`f(x,p) \quad \left(p = \frac{dy}{dx}\right)`,
                full: String.raw`y = f(x,p) \quad \left(p = \frac{dy}{dx}\right)`,
                hint: String.raw`不含显式 $y$ 在右端，对 $x$ 求导即可彻底消去 $y$。`
              },
              {
                eqNum: '(3.23)',
                name: String.raw`对 x 微分后的参数方程`,
                lhs: String.raw`p`,
                rhs: String.raw`\frac{\partial f}{\partial x} + \frac{\partial f}{\partial p}\frac{dp}{dx}`,
                full: String.raw`p = \frac{\partial f}{\partial x} + \frac{\partial f}{\partial p}\frac{dp}{dx}`,
                hint: String.raw`若为 $x=g(y,p)$ 型，对 $y$ 微分得 $\frac{1}{p}=\frac{\partial g}{\partial y}+\frac{\partial g}{\partial p}\frac{dp}{dy}$。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§2',
        title: String.raw`高階微分方程式（階数を下げ得る場合）（可降阶的高阶微分方程）`,
        pdfPage: 223,
        examStatus: 'must',
        examNote: String.raw`必考基础：缺 y 型与缺 x 型降阶在力学/物理题中极常见`,
        items: [
          {
            code: '2.1.1',
            title: String.raw`F(x, y^{(n)}) = 0 の場合（仅含 x 与 n 阶导数）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：逐次积分 n 次直接得通解`,
            summary: String.raw`对于一般高阶方程 $F(x,y,y',\dots,y^{(n)})=0$，当可解为 $y^{(n)}=f(x)$ 时，连续不定积分 $n$ 次即得含 $n$ 个任意常数的通解。`,
            formulas: [
              {
                eqNum: '(3.24)',
                name: String.raw`n 阶常微分方程一般形`,
                lhs: String.raw`F\bigl(x, y, y', \dots, y^{(n)}\bigr)`,
                rhs: String.raw`0`,
                full: String.raw`F\bigl(x, y, y', \dots, y^{(n)}\bigr) = 0`,
                hint: String.raw`最高阶导数阶数 $n$ 决定了通解中独立任意常数的个数。`
              },
              {
                eqNum: '(3.25)',
                name: String.raw`仅含 x 与 n 阶导数的方程`,
                lhs: String.raw`y^{(n)}`,
                rhs: String.raw`f(x)`,
                full: String.raw`y^{(n)} = f(x)`,
                hint: String.raw`完全不含 $y, y', \dots, y^{(n-1)}$。`
              },
              {
                eqNum: '(3.26)',
                name: String.raw`逐次积分通解公式`,
                lhs: String.raw`y`,
                rhs: String.raw`\int dx \cdots \int f(x)\,dx + c_1 x^{n-1} + \cdots + c_{n-1}x + c_n \quad (c_k\text{: 任意定数})`,
                full: String.raw`y = \int dx \cdots \int f(x)\,dx + c_1 x^{n-1} + \cdots + c_{n-1}x + c_n \quad (c_k\text{: 任意定数})`,
                hint: String.raw`每次积分都引入一个任意常数，最终附加任意 $(n-1)$ 次多项式。`
              }
            ]
          },
          {
            code: '2.1.2',
            title: String.raw`F(y, y^{(n)}) = 0 の場合（缺自变量 x，特别是 y'' = f(y)）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：高频（保守力力学方程 y''=f(y) 核心解法）`,
            summary: String.raw`不含 $x$ 的 $y''=f(y)$ 型方程，令 $p=\frac{dy}{dx}$ 并利用链式法则 $y''=p\frac{dp}{dy}$（或两边同乘 $2y'$ 积分，即能量积分），可降阶为变量分离形。`,
            formulas: [
              {
                eqNum: '(3.27)',
                name: String.raw`仅含 y 与 n 阶导数的方程`,
                lhs: String.raw`y^{(n)}`,
                rhs: String.raw`f(y)`,
                full: String.raw`y^{(n)} = f(y)`,
                hint: String.raw`$n=1$ 时直接为变量分离形；$n=2$ 时最为常见。`
              },
              {
                eqNum: '(3.28)',
                name: String.raw`y'' = f(y) 降阶后的通解`,
                lhs: String.raw`\int \frac{dy}{\sqrt{2\int f(y)\,dy + c_1}}`,
                rhs: String.raw`\pm x - c_2 \quad (c_1, c_2\text{: 定数})`,
                full: String.raw`p^2 = 2\int f(y)\,dy + c_1 \implies \int \frac{dy}{\sqrt{2\int f(y)\,dy + c_1}} = \pm x - c_2 \quad (c_1, c_2\text{: 定数})`,
                hint: String.raw`核心换元：$y'=p,\; y''=p\frac{dp}{dy}$；也等价于两边同乘 $y'$ 得 $\frac{d}{dx}(\frac{1}{2}y'^2)=f(y)y'$。`
              }
            ]
          },
          {
            code: '2.1.3',
            title: String.raw`低階導関数を含まない・xを含まない一般降階（一般缺项降阶法）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：两校常考缺 y 型（令 y'=p）与缺 x 型（令 y'=p(y)）`,
            summary: String.raw`针对四类缺项高阶方程：缺 $y$ 的 $F(x,y',\dots,y^{(n)})=0$ 令 $y'=p(x)$ 降一阶；缺 $x$ 的 $F(y,y',\dots,y^{(n)})=0$ 令 $y'=p(y)$ 并用 $y''=pp',\, y'''=p^2p''+p(p')^2$ 降一阶；仅含相邻高阶导数 $F(y^{(n-1)},y^{(n)})=0$ 或 $F(y^{(n-2)},y^{(n)})=0$ 分别令 $y^{(n-1)}=p$ 或 $y^{(n-2)}=p$ 化为一阶或二阶方程。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`常见缺项降阶替换规则`,
                lhs: String.raw`\text{缺 }y:\; y'=p(x), \qquad \text{缺 }x:\; y'=p(y)`,
                rhs: String.raw`y'' = p\frac{dp}{dy}, \quad y''' = p^2\frac{d^2p}{dy^2} + p\left(\frac{dp}{dy}\right)^2`,
                full: String.raw`\begin{aligned} F(x, y', \dots, y^{(n)}) = 0 &\implies y' = p(x), \\ F(y, y', \dots, y^{(n)}) = 0 &\implies y' = p(y),\; y'' = p\frac{dp}{dy}, \\ F(y^{(n-1)}, y^{(n)}) = 0 &\implies y^{(n-1)} = p, \quad F(y^{(n-2)}, y^{(n)}) = 0 \implies y^{(n-2)} = p \end{aligned}`,
                hint: String.raw`辨别标准：缺谁就把谁消掉——缺 $y$ 保持自变量 $x$，缺 $x$ 改用 $y$ 作自变量。`
              }
            ]
          },
          {
            code: '2.2',
            title: String.raw`同次形（高階の場合）（高阶齐次形降阶 2.2.1–2.2.3）`,
            examStatus: 'optional',
            examNote: String.raw`选考技巧：掌握三种标度齐次性的对应换元即可`,
            summary: String.raw`若高阶方程关于 $(y,y',\dots)$ 齐次（2.2.1）、关于 $x$ 标度齐次（2.2.2）或关于广义权重 $(x,y)$ 齐次（2.2.3），可通过指数换元将某变量消去，转化为缺项方程从而降一阶。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`2.2.1 关于 y 及各阶导数齐次`,
                lhs: String.raw`F(x, \rho y, \rho y', \dots, \rho y^{(n)}) = \rho^r F(x, y, y', \dots, y^{(n)})`,
                rhs: String.raw`y = e^z \implies F(x, 1, z', z'' + (z')^2, \dots) = 0 \quad (z'=p)`,
                full: String.raw`F(x, \rho y, \rho y', \dots, \rho y^{(n)}) = \rho^r F \xRightarrow{y=e^z} e^{rz}F\bigl(x, 1, z', z''+(z')^2, \dots\bigr) = 0 \quad (z'=p)`,
                hint: String.raw`方程关于 $y,y',y'',\dots$ 齐次时，令 $y=e^z$（等价于直接令 $y'/y=p$）即可消去 $z$ 降一阶。`
              },
              {
                eqNum: '',
                name: String.raw`2.2.2 关于自变量 x 标度齐次`,
                lhs: String.raw`F(\rho x, y, \rho^{-1}y', \dots, \rho^{-n}y^{(n)}) = \rho^r F(x, y, y', \dots, y^{(n)})`,
                rhs: String.raw`x = e^t \implies F\!\left(1, y, \frac{dy}{dt}, \frac{d^2y}{dt^2}-\frac{dy}{dt}, \dots\right) = 0 \quad \left(\frac{dy}{dt}=p\right)`,
                full: String.raw`F(\rho x, y, \rho^{-1}y', \dots, \rho^{-n}y^{(n)}) = \rho^r F \xRightarrow{x=e^t} e^{rt}F\!\left(1, y, \frac{dy}{dt}, \frac{d^2y}{dt^2}-\frac{dy}{dt}, \dots\right) = 0`,
                hint: String.raw`欧拉方程是此类的线性特例；换元 $x=e^t$ 后消去 $t$，转为缺自变量方程。`
              },
              {
                eqNum: '',
                name: String.raw`2.2.3 广义权重齐次形`,
                lhs: String.raw`F(\rho x, \rho^m y, \rho^{m-1}y', \dots, \rho^{m-n}y^{(n)}) = \rho^r F(x, y, y', \dots, y^{(n)})`,
                rhs: String.raw`x = e^t,\; y = e^{mt}z \implies F\!\left(1, z, \frac{dz}{dt}+mz, \dots\right) = 0 \quad \left(\frac{dz}{dt}=p\right)`,
                full: String.raw`F(\rho x, \rho^m y, \rho^{m-1}y', \dots, \rho^{m-n}y^{(n)}) = \rho^r F \xRightarrow{x=e^t,\, y=e^{mt}z} e^{rt}F\!\left(1, z, \frac{dz}{dt}+mz, \dots\right) = 0`,
                hint: String.raw`记 $y'=e^{(m-1)t}(z'+mz),\; y''=e^{(m-2)t}(z''+(2m-1)z'+m(m-1)z)$，换元后不含 $t$。`
              }
            ]
          },
          {
            code: '2.3',
            title: String.raw`完全微分方程式（高階の場合）と随伴方程式（高阶全微分方程与伴随方程 2.3.1–2.3.3）`,
            examStatus: 'optional',
            examNote: String.raw`选考了解：高阶线性方程全微分条件及伴随算子概念`,
            summary: String.raw`若高阶方程左端可写为某 $(n-1)$ 阶函数的全导数 $\frac{d}{dx}G(x,y,\dots,y^{(n-1)})$，则积分一次得第1积分 $G=c$（2.3.1）。对于 $n$ 阶线性方程，其为全微分方程的充要条件是系数满足交错求导和为零（2.3.2）；求其积分因子 $\lambda(x)$ 所满足的方程称为随伴（伴随）方程式（2.3.3）。`,
            formulas: [
              {
                eqNum: '(3.29)',
                name: String.raw`高阶全微分方程定义（2.3.1）`,
                lhs: String.raw`F\bigl(x, y, y', \dots, y^{(n)}\bigr)`,
                rhs: String.raw`\frac{d}{dx}G\bigl(x, y, \dots, y^{(n-1)}\bigr) = \frac{\partial G}{\partial x} + \frac{\partial G}{\partial y}y' + \cdots + \frac{\partial G}{\partial y^{(n-1)}}y^{(n)}`,
                full: String.raw`F\bigl(x, y, y', \dots, y^{(n)}\bigr) = \frac{d}{dx}G\bigl(x, y, \dots, y^{(n-1)}\bigr) = \frac{\partial G}{\partial x} + \frac{\partial G}{\partial y}y' + \cdots + \frac{\partial G}{\partial y^{(n-1)}}y^{(n)}`,
                hint: String.raw`积分一次即得降阶后的第 1 积分 $G(x,y,\dots,y^{(n-1)})=c$。`
              },
              {
                eqNum: '(3.30)',
                name: String.raw`n 阶变系数线性微分方程（2.3.2）`,
                lhs: String.raw`p_0(x)y^{(n)} + p_1(x)y^{(n-1)} + \cdots + p_{n-1}(x)y' + p_n(x)y`,
                rhs: String.raw`X(x)`,
                full: String.raw`p_0(x)y^{(n)} + p_1(x)y^{(n-1)} + \cdots + p_{n-1}(x)y' + p_n(x)y = X(x)`,
                hint: String.raw`反复分部积分即可判定左端是否恰为全导数。`
              },
              {
                eqNum: '(3.31)',
                name: String.raw`线性方程为全微分方程的充要条件`,
                lhs: String.raw`p_n - p_{n-1}' + p_{n-2}'' - \cdots + (-1)^n p_0^{(n)}`,
                rhs: String.raw`0`,
                full: String.raw`p_n - p_{n-1}' + p_{n-2}'' - \cdots + (-1)^n p_0^{(n)} = 0`,
                hint: String.raw`二阶情形 $p_0y''+p_1y'+p_2y=X$ 的全微分条件即为 $p_2 - p_1' + p_0'' = 0$。`
              },
              {
                eqNum: '(3.32)',
                name: String.raw`高阶线性全微分方程的第 1 积分`,
                lhs: String.raw`q_0 y^{(n-1)} + q_1 y^{(n-2)} + \cdots + q_{n-2}y' + q_{n-1}y`,
                rhs: String.raw`\int X(x)\,dx + c`,
                full: String.raw`q_0 y^{(n-1)} + q_1 y^{(n-2)} + \cdots + q_{n-2}y' + q_{n-1}y = \int X(x)\,dx + c`,
                hint: String.raw`系数递推：$q_0=p_0,\; q_k=p_k-q_{k-1}'$，即 $q_{n-1}=p_{n-1}-p_{n-2}'+p_{n-3}''-\cdots+(-1)^{n-1}p_0^{(n-1)}$。`
              },
              {
                eqNum: '(3.33)',
                name: String.raw`n 阶齐次线性微分方程（2.3.3）`,
                lhs: String.raw`p_0(x)y^{(n)} + p_1(x)y^{(n-1)} + \cdots + p_{n-1}(x)y' + p_n(x)y`,
                rhs: String.raw`0`,
                full: String.raw`p_0(x)y^{(n)} + p_1(x)y^{(n-1)} + \cdots + p_{n-1}(x)y' + p_n(x)y = 0`,
                hint: String.raw`两边乘以函数 $\lambda(x)$ 使其成为全微分方程。`
              },
              {
                eqNum: '(3.34)',
                name: String.raw`随伴方程式（伴随微分方程）`,
                lhs: String.raw`p_n\lambda - (p_{n-1}\lambda)' + \cdots + (-1)^n(p_0\lambda)^{(n)}`,
                rhs: String.raw`0`,
                full: String.raw`p_n\lambda - (p_{n-1}\lambda)' + \cdots + (-1)^n(p_0\lambda)^{(n)} = 0`,
                hint: String.raw`将 (3.31) 中的 $p_k$ 换为 $p_k\lambda$ 即得；若伴随方程与原方程相同则称自伴（Sturm-Liouville 型）。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§3',
        title: String.raw`高階線形微分方程式（高阶线性微分方程的基本理论）`,
        pdfPage: 225,
        examStatus: 'must',
        examNote: String.raw`必考理论底座：解空间结构、朗斯基行列式与叠加原理`,
        items: [
          {
            code: '3.1',
            title: String.raw`高階線形微分方程式の基本的性質（基本性质 3.1.1–3.1.6）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：朗斯基行列式判别线性无关与“通解=齐次通解+特解”结构`,
            summary: String.raw`$n$ 阶齐次线性方程 $L(y)=0$ 的解构成 $n$ 维线性空间。$n$ 个解 $u_1,\dots,u_n$ 线性无关的充要条件是朗斯基行列式（Wronskian）$W(u_1,\dots,u_n)\neq 0$（只要在某一点为 $0$ 则必线性相关）。非齐次方程 $L(y)=X(x)$ 的通解等于齐次通解（余函数）加上一个非齐次特解，且右端之和对应特解之和（叠加原理）。`,
            formulas: [
              {
                eqNum: '(3.35)',
                name: String.raw`n 阶线性微分方程标准形（3.1.1）`,
                lhs: String.raw`L(y) = y^{(n)} + P_1(x)y^{(n-1)} + \cdots + P_{n-1}(x)y' + P_n(x)y`,
                rhs: String.raw`X(x)`,
                full: String.raw`L(y) = y^{(n)} + P_1(x)y^{(n-1)} + \cdots + P_{n-1}(x)y' + P_n(x)y = X(x)`,
                hint: String.raw`$X(x)=0$ 称齐次（斉次），$X(x)\neq 0$ 称非齐次（非斉次）。`
              },
              {
                eqNum: '(3.36)',
                name: String.raw`朗斯基行列式（Wronskian）线性无关判据（3.1.2 & 3.1.3）`,
                lhs: String.raw`W(u_1, \dots, u_n)`,
                rhs: String.raw`\begin{vmatrix} u_1 & u_2 & \cdots & u_n \\ u_1' & u_2' & \cdots & u_n' \\ \vdots & \vdots & \ddots & \vdots \\ u_1^{(n-1)} & u_2^{(n-1)} & \cdots & u_n^{(n-1)} \end{vmatrix} \neq 0`,
                full: String.raw`u_1, \dots, u_n \text{ が1次独立} \iff W(u_1, \dots, u_n) \equiv \begin{vmatrix} u_1 & u_2 & \cdots & u_n \\ u_1' & u_2' & \cdots & u_n' \\ \vdots & \vdots & \ddots & \vdots \\ u_1^{(n-1)} & u_2^{(n-1)} & \cdots & u_n^{(n-1)} \end{vmatrix} \neq 0`,
                hint: String.raw`对偶性质（3.1.3）：若齐次方程的 $n$ 个解在某一点 $a$ 处 $W(a)=0$，则由刘维尔公式 $W(x)=W(a)e^{-\int_a^x P_1\,dt}\equiv 0$，必线性相关。`
              },
              {
                eqNum: '(3.37)',
                name: String.raw`齐次线性方程通解结构（3.1.4）`,
                lhs: String.raw`y`,
                rhs: String.raw`c_1 u_1 + c_2 u_2 + \cdots + c_n u_n`,
                full: String.raw`y = c_1 u_1 + c_2 u_2 + \cdots + c_n u_n \quad \bigl(L(u_k)=0,\; W(u_1,\dots,u_n)\neq 0\bigr)`,
                hint: String.raw`$n$ 个线性无关齐次解构成基本解组，其任意线性组合即为齐次通解。`
              },
              {
                eqNum: '(3.38)',
                name: String.raw`非齐次线性方程通解结构（3.1.5）`,
                lhs: String.raw`y`,
                rhs: String.raw`y_0 + u`,
                full: String.raw`y = y_0 + u \quad \bigl(L(y_0) = X(x),\; L(u) = 0\text{ の一般解}\bigr)`,
                hint: String.raw`非齐次通解 = 非齐次特解 $y_0$ + 对应齐次通解 $u$（余函数）。`
              },
              {
                eqNum: '(3.39)',
                name: String.raw`线性方程解的叠加原理（3.1.6）`,
                lhs: String.raw`L(y_1 + y_2)`,
                rhs: String.raw`X_1(x) + X_2(x)`,
                full: String.raw`L(y_1)=X_1(x),\; L(y_2)=X_2(x) \implies L(y_1 + y_2) = X_1(x) + X_2(x)`,
                hint: String.raw`当右端为多项式、指数、三角函数之和时，可分项求特解再相加。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§4',
        title: String.raw`2階線形微分方程式（二阶线性微分方程）`,
        pdfPage: 226,
        examStatus: 'must',
        examNote: String.raw`两校必考重中之重：降阶法、常数变易法、标准形与定系数特征根`,
        items: [
          {
            code: '4.1',
            title: String.raw`斉次方程式の一つの特殊解 v_1 がわかった場合（已知一个齐次特解的降阶法）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：变系数二阶方程高频题型，令 y = u v_1 降为一阶线性`,
            summary: String.raw`对于二阶线性方程 $L(y)=y''+P(x)y'+Q(x)y=R(x)$，若已知齐次方程 $L(y)=0$ 的一个非零特解 $v_1(x)$，设 $y=u(x)v_1(x)$ 代入可得关于 $u'$ 的一阶线性方程 $u''+\bigl(P+\frac{2v_1'}{v_1}\bigr)u'=\frac{R}{v_1}$，两次积分即得通解（齐次情形直接给出刘维尔第二解 $v_2=v_1\int \frac{e^{-\int P\,dx}}{v_1^2}\,dx$）。`,
            formulas: [
              {
                eqNum: '(3.40)',
                name: String.raw`二阶线性非齐次微分方程标准形`,
                lhs: String.raw`L(y) = y'' + P(x)y' + Q(x)y`,
                rhs: String.raw`R(x)`,
                full: String.raw`L(y) = y'' + P(x)y' + Q(x)y = R(x)`,
                hint: String.raw`务必先把 $y''$ 系数化为 $1$ 再读取 $P(x), Q(x), R(x)$。`
              },
              {
                eqNum: '(3.41)',
                name: String.raw`已知齐次特解 v_1 时的通解公式`,
                lhs: String.raw`y`,
                rhs: String.raw`\left[\int \frac{e^{-\int P\,dx}}{v_1^2}\left(\int e^{\int P\,dx} R v_1\,dx + c_1\right)\,dx + c_2\right] v_1`,
                full: String.raw`y = \left[\int \frac{e^{-\int P\,dx}}{v_1^2}\left(\int e^{\int P\,dx} R v_1\,dx + c_1\right)\,dx + c_2\right] v_1`,
                hint: String.raw`考场建议直接写 $y=uv_1$ 代入消去 $u$ 项，求解 $u''+(P+\frac{2v_1'}{v_1})u'=\frac{R}{v_1}$，不易记混符号。`
              }
            ]
          },
          {
            code: '4.2',
            title: String.raw`定数変化法（二つの斉次解 u_1, u_2 既知）（常数变易法）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：两校超高频，对任意右端 R(x) 通用的求特解利器`,
            summary: String.raw`已知齐次方程 $L(y)=0$ 的两个线性无关解 $u_1, u_2$ 时，将通解中的常数换为函数 $y=A_1(x)u_1+A_2(x)u_2$，附加约束 $A_1'u_1+A_2'u_2=0$ 并代入原方程得 $A_1'u_1'+A_2'u_2'=R$，用克拉默法则解出 $A_1', A_2'$ 后积分即可。`,
            formulas: [
              {
                eqNum: '(3.42)',
                name: String.raw`常数变易法解的设定`,
                lhs: String.raw`y`,
                rhs: String.raw`A_1(x)u_1(x) + A_2(x)u_2(x)`,
                full: String.raw`y = A_1(x)u_1(x) + A_2(x)u_2(x)`,
                hint: String.raw`由齐次通解 $c_1u_1+c_2u_2$ 将常数变易为待定函数 $A_1(x), A_2(x)$。`
              },
              {
                eqNum: '(3.43)',
                name: String.raw`常数变易法联立方程组`,
                lhs: String.raw`\begin{cases} A_1'(x)u_1 + A_2'(x)u_2 = 0 \\ A_1'(x)u_1' + A_2'(x)u_2' = R(x) \end{cases}`,
                rhs: String.raw`A_1' = \frac{-Ru_2}{W(u_1,u_2)},\quad A_2' = \frac{Ru_1}{W(u_1,u_2)}`,
                full: String.raw`\begin{cases} A_1'(x)u_1 + A_2'(x)u_2 = 0 \\ A_1'(x)u_1' + A_2'(x)u_2' = R(x) \end{cases} \implies A_1' = \frac{-Ru_2}{W(u_1,u_2)},\quad A_2' = \frac{Ru_1}{W(u_1,u_2)}`,
                hint: String.raw`其中 $W(u_1,u_2)=u_1u_2'-u_1'u_2\neq 0$；注意 $R(x)$ 必须是 $y''$ 系数化为 $1$ 后的右端！`
              },
              {
                eqNum: '(3.44)',
                name: String.raw`常数变易法通解公式`,
                lhs: String.raw`y`,
                rhs: String.raw`c_1 u_1 + c_2 u_2 + u_1\int \frac{-Ru_2}{W(u_1,u_2)}\,dx + u_2\int \frac{Ru_1}{W(u_1,u_2)}\,dx`,
                full: String.raw`y = c_1 u_1 + c_2 u_2 + u_1\int \frac{-Ru_2}{W(u_1,u_2)}\,dx + u_2\int \frac{Ru_1}{W(u_1,u_2)}\,dx`,
                hint: String.raw`对 $\sec x, \tan x, \frac{1}{x}, \log x$ 等非待定系数法适用的右端函数，必须用本公式！`
              }
            ]
          },
          {
            code: '4.3.1',
            title: String.raw`標準形：従属変数の変換（因变量变换化标准形）`,
            examStatus: 'must',
            examNote: String.raw`常考技巧：令 y = u v 消去一阶导数项，化为 u'' + I u = R/v`,
            summary: String.raw`在 $y''+Py'+Qy=R$ 中作因变量变换 $y=uv$，选取 $v=e^{-\frac{1}{2}\int P\,dx}$ 使 $u'$ 系数为零，即可化为无一阶导数的标准形 $u''+Iu=Re^{\frac{1}{2}\int P\,dx}$。若不变量 $I=k$（常数）则化为定系数方程；若 $I=k/x^2$ 则化为欧拉方程。`,
            formulas: [
              {
                eqNum: '(3.45)',
                name: String.raw`因变量代换 y = u v 展开式`,
                lhs: String.raw`u''v + u'(2v' + Pv) + u(v'' + Pv' + Qv)`,
                rhs: String.raw`R`,
                full: String.raw`u''v + u'(2v' + Pv) + u(v'' + Pv' + Qv) = R`,
                hint: String.raw`令 $u'$ 系数 $2v'+Pv=0$ 即可消去一阶导数项。`
              },
              {
                eqNum: '(3.46)',
                name: String.raw`消去一阶导数项的因子 v`,
                lhs: String.raw`v`,
                rhs: String.raw`\exp\!\left(-\frac{1}{2}\int P(x)\,dx\right)`,
                full: String.raw`2v' + Pv = 0 \iff v = e^{-\frac{1}{2}\int P(x)\,dx}`,
                hint: String.raw`积分指数中的因子 $-\frac{1}{2}$ 切勿漏掉。`
              },
              {
                eqNum: '(3.47)',
                name: String.raw`二阶线性方程标准形（消去一阶导数）`,
                lhs: String.raw`u'' + I(x)u`,
                rhs: String.raw`\frac{R}{v} = R e^{\frac{1}{2}\int P(x)\,dx}, \quad I = Q - \frac{1}{2}P' - \frac{1}{4}P^2`,
                full: String.raw`u'' + Iu = \frac{R}{v} = Re^{\frac{1}{2}\int P\,dx} \qquad \left(I = Q - \frac{1}{2}P' - \frac{1}{4}P^2\right)`,
                hint: String.raw`记住不变量 $I = Q - \frac{1}{2}P' - \frac{1}{4}P^2$：$I$ 为常数或 $k/x^2$ 时可直接求解。`
              }
            ]
          },
          {
            code: '4.3.2',
            title: String.raw`標準形：独立変数の変換（自变量变换化标准形）`,
            examStatus: 'must',
            examNote: String.raw`常考技巧：换元 t = f(x) 化为定系数或消去一阶导数项`,
            summary: String.raw`在 $y''+Py'+Qy=R$ 中作自变量替换 $t=f(x)$，利用 $\frac{dy}{dx}=\frac{dy}{dt}\frac{dt}{dx}$ 和 $\frac{d^2y}{dx^2}=\frac{d^2y}{dt^2}(\frac{dt}{dx})^2+\frac{dy}{dt}\frac{d^2t}{dx^2}$ 变换方程。(i) 取 $\frac{dt}{dx}=\sqrt{|Q|}$ 可使 $y$ 的系数化为 $\pm 1$（若此时 $\frac{dy}{dt}$ 系数也为常数，则整个方程化为常系数方程）；(ii) 取 $\frac{d^2t}{dx^2}+P\frac{dt}{dx}=0$ 即 $t=\int e^{-\int P\,dx}\,dx$ 可消去 $\frac{dy}{dt}$ 项。`,
            formulas: [
              {
                eqNum: '(3.48)',
                name: String.raw`自变量变换 t = f(x) 后的二阶线性方程`,
                lhs: String.raw`\frac{d^2y}{dt^2} + \frac{\frac{d^2t}{dx^2} + P\frac{dt}{dx}}{\left(\frac{dt}{dx}\right)^2}\frac{dy}{dt} + \frac{Q}{\left(\frac{dt}{dx}\right)^2}y`,
                rhs: String.raw`\frac{R}{\left(\frac{dt}{dx}\right)^2}`,
                full: String.raw`\frac{d^2y}{dt^2} + \frac{\frac{d^2t}{dx^2} + P\frac{dt}{dx}}{\left(\frac{dt}{dx}\right)^2}\frac{dy}{dt} + \frac{Q}{\left(\frac{dt}{dx}\right)^2}y = \frac{R}{\left(\frac{dt}{dx}\right)^2}`,
                hint: String.raw`判定可否化为常系数方程的充要条件：$\frac{Q' + 2PQ}{2|Q|^{3/2}}$ 为常数时，取 $t=\int \sqrt{|Q|}\,dx$ 必化为常系数方程。`
              }
            ]
          },
          {
            code: '4.4',
            title: String.raw`定数係数斉次 2階線形微分方程式（常系数二阶齐次线性微分方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：绝对核心，三类特征根对应通解形式必须秒写`,
            summary: String.raw`常系数二阶齐次方程 $ay''+by'+cy=0$ 代入试探解 $y=e^{\lambda x}$ 得特征方程 $a\lambda^2+b\lambda+c=0$，按相异实根、二重实根、共轭虚根三种情况写出实数形式通解。`,
            formulas: [
              {
                eqNum: '(3.49)',
                name: String.raw`常系数二阶齐次线性微分方程`,
                lhs: String.raw`ay'' + by' + cy`,
                rhs: String.raw`0 \quad (a, b, c\text{: 定数})`,
                full: String.raw`ay'' + by' + cy = 0 \quad (a, b, c\text{: 定数})`,
                hint: String.raw`对应特征方程为 $a\lambda^2 + b\lambda + c = 0$。`
              },
              {
                eqNum: '(3.50)',
                name: String.raw`常系数二阶齐次方程三类通解`,
                lhs: String.raw`y`,
                rhs: String.raw`\begin{cases} c_1 e^{\lambda_1 x} + c_2 e^{\lambda_2 x} & (\lambda_1 \neq \lambda_2\text{ 实根}) \\ e^{\lambda_1 x}(c_1 + c_2 x) & (\lambda_1 = \lambda_2\text{ 重根}) \\ e^{\alpha x}(k_1\cos\beta x + k_2\sin\beta x) & (\lambda_{1,2} = \alpha \pm i\beta) \end{cases}`,
                full: String.raw`\begin{cases} \text{(i) } \lambda_1 \neq \lambda_2 \text{ の2実根:} & y = c_1 e^{\lambda_1 x} + c_2 e^{\lambda_2 x} \\ \text{(ii) } \lambda_1 = \lambda_2 \text{ の重根:} & y = e^{\lambda_1 x}(c_1 + c_2 x) = c_1 e^{\lambda_1 x} + c_2 x e^{\lambda_1 x} \\ \text{(iii) } \lambda_{1,2} = \alpha \pm i\beta \text{ の2虚根:} & y = e^{\alpha x}(c_1 e^{i\beta x} + c_2 e^{-i\beta x}) = e^{\alpha x}(k_1\cos\beta x + k_2\sin\beta x) \end{cases}`,
                hint: String.raw`物理振动对应：$\alpha<0,\beta\neq 0$ 为欠阻尼衰减振动；$\lambda_1=\lambda_2<0$ 为临界阻尼；相异负实根为过阻尼。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§5',
        title: String.raw`定数係数高階線形微分方程式（常系数高阶线性方程与联立方程组）`,
        pdfPage: 227,
        examStatus: 'must',
        examNote: String.raw`两校必考超高频：特征方程、算子法/待定系数法、欧拉方程、联立方程组`,
        items: [
          {
            code: '5.1',
            title: String.raw`n階定数係数線形微分方程式の特性方程式（n阶常系数线性方程的特征方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：微分算子 D = d/dx 记法与特征多项式`,
            summary: String.raw`引入微分算子 $D=\frac{d}{dx}$，可将 $n$ 阶常系数线性方程简记为算子多项式形式 $f(D)y=X(x)$，对应代数方程 $f(\lambda)=0$ 称为特征方程（特性方程式／補助方程式）。`,
            formulas: [
              {
                eqNum: '(3.51)',
                name: String.raw`n 阶常系数线性微分方程`,
                lhs: String.raw`y^{(n)} + a_1 y^{(n-1)} + \cdots + a_{n-1}y' + a_n y`,
                rhs: String.raw`X(x)`,
                full: String.raw`y^{(n)} + a_1 y^{(n-1)} + \cdots + a_{n-1}y' + a_n y = X(x)`,
                hint: String.raw`系数 $a_1, \dots, a_n$ 均为常数。`
              },
              {
                eqNum: '(3.52)',
                name: String.raw`微分算子表示`,
                lhs: String.raw`f(D)y`,
                rhs: String.raw`(D^n + a_1 D^{n-1} + \cdots + a_{n-1}D + a_n)y = X(x)`,
                full: String.raw`f(D)y = (D^n + a_1 D^{n-1} + \cdots + a_{n-1}D + a_n)y = X(x) \quad \left(D = \frac{d}{dx}\right)`,
                hint: String.raw`常系数微分算子多项式满足交换律与分配律，可像普通多项式一样因式分解。`
              },
              {
                eqNum: '(3.53)',
                name: String.raw`n 阶特征方程（辅助方程）`,
                lhs: String.raw`f(\lambda)`,
                rhs: String.raw`\lambda^n + a_1\lambda^{n-1} + \cdots + a_{n-1}\lambda + a_n = 0`,
                full: String.raw`f(\lambda) = \lambda^n + a_1\lambda^{n-1} + \cdots + a_{n-1}\lambda + a_n = 0`,
                hint: String.raw`由 $f(D)e^{\lambda x} = f(\lambda)e^{\lambda x}$ 直接导出。`
              }
            ]
          },
          {
            code: '5.2',
            title: String.raw`定数係数高階斉次微分方程式の一般解（常系数高阶齐次方程通解）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：重根与共轭复重根对应多项式乘子的次数规律`,
            summary: String.raw`将实系数特征多项式 $f(\lambda)$ 分解为实一次因式与不可约二次因式的幂次乘积：$m$ 重实根 $b$ 贡献 $(c_0+c_1x+\cdots+c_{m-1}x^{m-1})e^{bx}$；$n$ 重共轭虚根 $\alpha\pm i\beta$ 贡献 $Q(x)e^{\alpha x}\cos\beta x + R(x)e^{\alpha x}\sin\beta x$（其中 $Q,R$ 为次数不超过 $n-1$ 的任意多项式）。`,
            formulas: [
              {
                eqNum: '(3.54)',
                name: String.raw`特征多项式的实因式分解`,
                lhs: String.raw`f(\lambda)`,
                rhs: String.raw`(\lambda - b_1)^{m_1}\cdots(\lambda - b_j)^{m_j}\bigl\{(\lambda - \alpha_1)^2 + \beta_1^2\bigr\}^{n_1}\cdots\bigl\{(\lambda - \alpha_k)^2 + \beta_k^2\bigr\}^{n_k} = 0`,
                full: String.raw`f(\lambda) = (\lambda - b_1)^{m_1}\cdots(\lambda - b_j)^{m_j}\bigl\{(\lambda - \alpha_1)^2 + \beta_1^2\bigr\}^{n_1}\cdots\bigl\{(\lambda - \alpha_k)^2 + \beta_k^2\bigr\}^{n_k} = 0`,
                hint: String.raw`所有重数之和满足 $\sum m_r + 2\sum n_s = n$。`
              },
              {
                eqNum: '(3.55)',
                name: String.raw`高阶常系数齐次方程通解`,
                lhs: String.raw`y`,
                rhs: String.raw`\sum_{r=1}^{j} P_r(x)e^{b_r x} + \sum_{s=1}^{k} \bigl(Q_s(x)e^{\alpha_s x}\cos\beta_s x + R_s(x)e^{\alpha_s x}\sin\beta_s x\bigr)`,
                full: String.raw`y = P_1(x)e^{b_1 x} + \cdots + P_j(x)e^{b_j x} + Q_1(x)e^{\alpha_1 x}\cos\beta_1 x + R_1(x)e^{\alpha_1 x}\sin\beta_1 x + \cdots + Q_k(x)e^{\alpha_k x}\cos\beta_k x + R_k(x)e^{\alpha_k x}\sin\beta_k x`,
                hint: String.raw`$P_r(x)$ 为 $\le m_r-1$ 次任意多项式，$Q_s(x), R_s(x)$ 为 $\le n_s-1$ 次任意多项式，总计 $n$ 个任意常数。`
              }
            ]
          },
          {
            code: '5.3.1',
            title: String.raw`微分演算子の諸公式（微分算子核心公式组 (i)–(xii)）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：逆算子移位定理与指数/三角共振公式可大幅提速`,
            summary: String.raw`定义逆微分算子 $\frac{1}{D}y = D^{-1}y = \int y\,dx$ 与 $\frac{1}{f(D)}X(x)$ 表示 $f(D)y=X(x)$ 的一个特解。熟记积分型公式 (i)–(iv)、指数与移位公式 (v)–(viii) 及三角函数公式 (ix)–(xii)，可秒杀各类常系数非齐次特解。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`逆算子积分公式 (i)–(iv)`,
                lhs: String.raw`\frac{1}{D-a},\; \frac{1}{(D-a)^n},\; \frac{1}{D^2+b^2},\; \frac{1}{(D-a)^2+b^2}`,
                rhs: String.raw`\text{显式积分表达}`,
                full: String.raw`\begin{aligned} \text{(i) } &\frac{1}{D-a}F(x) = e^{ax}\int e^{-ax}F(x)\,dx \\ \text{(ii) } &\frac{1}{(D-a)^n}F(x) = e^{ax}\frac{1}{D^n}\bigl(e^{-ax}F(x)\bigr) = e^{ax}\int\cdots\int e^{-ax}F(x)\,dx\cdots dx \\ \text{(iii) } &\frac{1}{D^2+b^2}F(x) = \frac{1}{b}\int \sin b(x-\xi)\,F(\xi)\,d\xi \\ \text{(iv) } &\frac{1}{(D-a)^2+b^2}F(x) = \frac{e^{ax}}{b}\int e^{-a\xi}\sin b(x-\xi)\,F(\xi)\,d\xi \end{aligned}`,
                hint: String.raw`公式 (iii)(iv) 实质上就是格林函数卷积，在非标准右端 $F(x)$ 时极为好用。`
              },
              {
                eqNum: '',
                name: String.raw`指数函数与指数移位公式 (v)–(viii)`,
                lhs: String.raw`\frac{1}{f(D)}e^{ax},\; \frac{1}{(D-a)^n f(D)}e^{ax},\; \frac{1}{f(D)}\bigl(e^{ax}F(x)\bigr)`,
                rhs: String.raw`\text{代入与移位公式}`,
                full: String.raw`\begin{aligned} \text{(v) } &\frac{1}{f(D)}e^{ax} = \frac{1}{f(a)}e^{ax} \quad \bigl(f(a) \neq 0\bigr) \\ \text{(vi) } &\frac{1}{(D-a)^n}e^{ax} = \frac{x^n e^{ax}}{n!} \\ \text{(vii) } &\frac{1}{(D-a)^n f(D)}e^{ax} = \frac{x^n e^{ax}}{n!\,f(a)} \quad \bigl(f(a) \neq 0\bigr) \\ \text{(viii) } &\frac{1}{f(D)}\bigl(e^{ax}F(x)\bigr) = e^{ax}\frac{1}{f(D+a)}F(x) \end{aligned}`,
                hint: String.raw`公式 (viii) 指数移位定理是最核心神技：把 $e^{ax}$ 移到逆算子左侧，同时将算子内所有 $D$ 替换为 $D+a$！`
              },
              {
                eqNum: '',
                name: String.raw`三角函数逆算子公式 (ix)–(xii)`,
                lhs: String.raw`\frac{1}{f(D^2)}\cos(ax+b),\; \frac{1}{D^2+a^2}\cos(ax+b),\; \frac{1}{D^2+a^2}\cos(bx+c)`,
                rhs: String.raw`\text{非共振与共振公式}`,
                full: String.raw`\begin{aligned} \text{(ix) } &\frac{1}{f(D^2)}\cos(ax+b) = \frac{1}{f(-a^2)}\cos(ax+b) \quad \bigl(f(-a^2)\neq 0\bigr) \\ \text{(x) } &\frac{1}{f(D^2)}\sin(ax+b) = \frac{1}{f(-a^2)}\sin(ax+b) \quad \bigl(f(-a^2)\neq 0\bigr) \\ \text{(xi) } &\frac{1}{D^2+a^2}\cos(ax+b) = \frac{x}{2a}\sin(ax+b), \quad \frac{1}{D^2+a^2}\sin(ax+b) = -\frac{x}{2a}\cos(ax+b) \\ \text{(xii) } &\frac{1}{D^2+a^2}\cos(bx+c) = \frac{\cos(bx+c)}{a^2-b^2}, \quad \frac{1}{D^2+a^2}\sin(bx+c) = \frac{\sin(bx+c)}{a^2-b^2} \quad (a^2\neq b^2) \end{aligned}`,
                hint: String.raw`注意共振公式 (xi) 的正负号：$\cos \to +\frac{x}{2a}\sin$，$\sin \to -\frac{x}{2a}\cos$（可求导二阶瞬时验算）。`
              }
            ]
          },
          {
            code: '5.3.2',
            title: String.raw`演算子法・未定係数法による非斉次特解の解法（七类常见右端求特解）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：两校必考计算主力，算子法与待定系数法双保险`,
            summary: String.raw`系统覆盖七类经典非齐次右端 $X(x)$：(i) 多项式（待定系数 $y=x^l P(x)$ 或算子级数展开）、(ii) 指数 $e^{ax}$、(iii) 指数乘多项式 $e^{ax}P(x)$、(iv) 三角乘多项式、(v) 三角函数 $\cos/\sin(ax+b)$、(vi) 阻尼三角 $e^{ax}\cos/\sin(bx+c)$、(vii) 阻尼三角乘多项式。核心策略均为：移位化归 + 复指数取实/虚部 + 级数截断。`,
            formulas: [
              {
                eqNum: '(3.56)',
                name: String.raw`(i) 多项式右端的算子级数展开法`,
                lhs: String.raw`y = \frac{1}{f(D)}X(x)`,
                rhs: String.raw`\frac{1}{D^l}(b_0 + b_1 D + \cdots + b_n D^n)X(x)`,
                full: String.raw`y = \frac{1}{f(D)}X(x) = \frac{1}{D^l}(b_0 + b_1 D + \cdots + b_n D^n)X(x)`,
                hint: String.raw`$l$ 为 $0$ 作为特征根的重数；只需展开到 $D^n$（$n=\deg X$）即可截断；亦可用待定系数法设 $y=x^l(b_0x^n+\cdots+b_n)$。`
              },
              {
                eqNum: '(3.57)',
                name: String.raw`(ii) 指数右端 X(x) = e^{ax} 的特解`,
                lhs: String.raw`y = \frac{1}{f(D)}e^{ax}`,
                rhs: String.raw`\frac{1}{g(a)}\frac{x^r}{r!}e^{ax}`,
                full: String.raw`f(\lambda)=(\lambda-a)^r g(\lambda),\; g(a)\neq 0 \implies y = \frac{1}{f(D)}e^{ax} = \frac{1}{g(a)}\frac{x^r}{r!}e^{ax}`,
                hint: String.raw`$r$ 为特征根 $a$ 的重数；若用待定系数法则设 $y=Ax^r e^{ax}$。`
              },
              {
                eqNum: '(3.58)',
                name: String.raw`(iii) 指数乘多项式 X(x) = e^{ax}P(x) 的特解`,
                lhs: String.raw`y = \frac{1}{f(D)}\bigl(e^{ax}P(x)\bigr)`,
                rhs: String.raw`e^{ax}\frac{1}{f(D+a)}P(x)`,
                full: String.raw`y = \frac{1}{f(D)}\bigl(e^{ax}P(x)\bigr) = e^{ax}\frac{1}{f(D+a)}P(x)`,
                hint: String.raw`先用移位定理移出 $e^{ax}$，再按 (i) 对多项式 $P(x)$ 展开计算。`
              },
              {
                eqNum: '(3.59)',
                name: String.raw`(iv) 三角函数乘多项式的复指数解法`,
                lhs: String.raw`\frac{1}{f(D)}\bigl(e^{iax}P(x)\bigr)`,
                rhs: String.raw`\frac{1}{f(D)}\bigl(\cos ax\cdot P(x)\bigr) + i\frac{1}{f(D)}\bigl(\sin ax\cdot P(x)\bigr) = e^{iax}\frac{1}{f(D+ia)}P(x)`,
                full: String.raw`\frac{1}{f(D)}\bigl(e^{iax}P(x)\bigr) = \frac{1}{f(D)}\bigl(\cos ax\cdot P(x)\bigr) + i\frac{1}{f(D)}\bigl(\sin ax\cdot P(x)\bigr) = e^{iax}\frac{1}{f(D+ia)}P(x)`,
                hint: String.raw`利用欧拉公式化为复指数移位，按 (i) 算完后分别取实部（对应 $\cos$）和虚部（对应 $\sin$）。`
              },
              {
                eqNum: '(3.60)',
                name: String.raw`(v)(a) 三角右端的算子实数化解法`,
                lhs: String.raw`y = \frac{1}{f(D)}\cos(ax+b)`,
                rhs: String.raw`\frac{1}{H(-a^2)}G(D)\frac{1}{(D^2+a^2)^r}\cos(ax+b)`,
                full: String.raw`y = \frac{1}{f(D)}\cos(ax+b) = f(-D)\frac{1}{f(-D)f(D)}\cos(ax+b) = G(D)\frac{1}{(D^2+a^2)^r H(D^2)}\cos(ax+b) = \frac{1}{H(-a^2)}G(D)\frac{1}{(D^2+a^2)^r}\cos(ax+b)`,
                hint: String.raw`$r$ 为特征根 $ia$ 的重数；再反复使用 $\frac{1}{D^2+a^2}\cos(ax+b)=\frac{x}{2a}\sin(ax+b)$ 等公式。`
              },
              {
                eqNum: '(3.61)',
                name: String.raw`(v)(b) 三角右端的复指数直求公式`,
                lhs: String.raw`\frac{1}{f(D)}e^{i(ax+b)}`,
                rhs: String.raw`\frac{1}{g(ia)}\frac{x^r}{r!}e^{i(ax+b)}`,
                full: String.raw`\frac{1}{f(D)}e^{i(ax+b)} = \frac{1}{f(D)}\cos(ax+b) + i\frac{1}{f(D)}\sin(ax+b) = \frac{1}{g(ia)}\frac{x^r}{r!}e^{i(ax+b)}`,
                hint: String.raw`比 (3.60) 更简洁！直接按 (3.57) 代入 $ia$ 后取实部/虚部即可；待定系数法则设 $x^r(A\cos+B\sin)$。`
              },
              {
                eqNum: '(3.62)',
                name: String.raw`(vi) 指数乘三角右端 X(x) = e^{ax}\cos(bx+c) 的特解`,
                lhs: String.raw`y = \frac{1}{f(D)}\bigl(e^{ax}\cos(bx+c)\bigr)`,
                rhs: String.raw`e^{ax}\frac{1}{f(D+a)}\cos(bx+c)`,
                full: String.raw`y = \frac{1}{f(D)}\bigl(e^{ax}\cos(bx+c)\bigr) = e^{ax}\frac{1}{f(D+a)}\cos(bx+c)`,
                hint: String.raw`移出 $e^{ax}$ 后立即归约为 (v)。`
              },
              {
                eqNum: '(3.63)',
                name: String.raw`(vii) 多项式乘指数乘三角右端的通用复指数法`,
                lhs: String.raw`\frac{1}{f(D)}\bigl(P(x)e^{(a+ib)x}\bigr)`,
                rhs: String.raw`e^{(a+ib)x}\frac{1}{f(D+a+ib)}P(x)`,
                full: String.raw`\frac{1}{f(D)}\bigl(P(x)e^{(a+ib)x}\bigr) = \frac{1}{f(D)}\bigl(P(x)e^{ax}\cos bx\bigr) + i\frac{1}{f(D)}\bigl(P(x)e^{ax}\sin bx\bigr) = e^{(a+ib)x}\frac{1}{f(D+a+ib)}P(x)`,
                hint: String.raw`将 $e^{ax}\cos bx$ 与 $e^{ax}\sin bx$ 统一打包为 $e^{(a+ib)x}$，移位后按多项式展开再取实/虚部。`
              }
            ]
          },
          {
            code: '5.3.3',
            title: String.raw`同次線形微分方程式（オイラー／コーシーの方程式）（欧拉／柯西-欧拉方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：两校极高频！换元 x = e^t 化为常系数线性方程`,
            summary: String.raw`每项中 $x$ 的幂次与 $y$ 的导数阶数相等的变系数线性方程（Cauchy-Euler 方程）。作自变量变换 $x=e^t$（$x>0$；$x<0$ 时取 $|x|=e^t$），记 $\delta=\frac{d}{dt}$，则 $x^k D^k = \delta(\delta-1)\cdots(\delta-k+1)$，直接化为关于 $t$ 的常系数线性微分方程。`,
            formulas: [
              {
                eqNum: '(3.64)',
                name: String.raw`n 阶欧拉（柯西-欧拉）微分方程`,
                lhs: String.raw`x^n y^{(n)} + a_1 x^{n-1}y^{(n-1)} + \cdots + a_{n-1}xy' + a_n y`,
                rhs: String.raw`X(x) \quad (a_1, \dots, a_n\text{: 定数})`,
                full: String.raw`x^n y^{(n)} + a_1 x^{n-1}y^{(n-1)} + \cdots + a_{n-1}xy' + a_n y = X(x) \quad (a_1, \dots, a_n\text{: 定数})`,
                hint: String.raw`齐次部分也可直接代试探解 $y=x^\lambda$ 求特征根，重根乘 $\log|x|$，复根 $\alpha\pm i\beta$ 对应 $|x|^\alpha\cos(\beta\log|x|)$。`
              },
              {
                eqNum: '(3.65)',
                name: String.raw`换元 x = e^t 后的常系数方程`,
                lhs: String.raw`\bigl\{\delta(\delta-1)\cdots(\delta-n+1) + \cdots + a_{n-2}\delta(\delta-1) + a_{n-1}\delta + a_n\bigr\}y`,
                rhs: String.raw`X(e^t) \quad \left(x=e^t,\; \delta = \frac{d}{dt}\right)`,
                full: String.raw`\bigl\{\delta(\delta-1)\cdots(\delta-n+1) + \cdots + a_{n-2}\delta(\delta-1) + a_{n-1}\delta + a_n\bigr\}y = X(e^t)`,
                hint: String.raw`牢记二阶最常用替换：$xD=\delta,\; x^2D^2=\delta(\delta-1)$，$x^3D^3=\delta(\delta-1)(\delta-2)$。`
              }
            ]
          },
          {
            code: '5.4',
            title: String.raw`定数係数連立微分方程式（常系数联立微分方程组）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：两校高频，可配合算子消元法或线代特征值/矩阵指数求解`,
            summary: String.raw`含多个未知函数 $y_1(x),\dots,y_n(x)$ 的常系数线性微分方程组。可用微分算子行列式（克拉默法则）消元为单变量高阶方程求解，务必代回原方程确定任意常数的独立个数（等于算子行列式 $\Delta(D)$ 的次数）；对一阶联立方程组 $\mathbf{y}'=A\mathbf{y}+\mathbf{b}(x)$，东大/东北大亦极常结合矩阵对角化与矩阵指数 $e^{Ax}$ 求解。`,
            formulas: [
              {
                eqNum: '(3.66)',
                name: String.raw`一般常系数联立线性微分方程组`,
                lhs: String.raw`\sum_{j=1}^{n} f_{ij}(D)y_j`,
                rhs: String.raw`X_i(x) \quad (i = 1, \dots, m)`,
                full: String.raw`\sum_{j=1}^{n} f_{ij}(D)y_j = X_i(x) \quad (i = 1, \dots, m)`,
                hint: String.raw`$f_{ij}(D)$ 均为关于微分算子 $D=\frac{d}{dx}$ 的常系数多项式。`
              },
              {
                eqNum: '(3.67)',
                name: String.raw`二元常系数联立微分方程组`,
                lhs: String.raw`\begin{cases} f_{11}(D)y_1 + f_{12}(D)y_2 = X_1(x) \\ f_{21}(D)y_1 + f_{22}(D)y_2 = X_2(x) \end{cases}`,
                rhs: String.raw`\text{算子矩阵形式}`,
                full: String.raw`\begin{cases} f_{11}(D)y_1 + f_{12}(D)y_2 = X_1(x) \\ f_{21}(D)y_1 + f_{22}(D)y_2 = X_2(x) \end{cases}`,
                hint: String.raw`将方程组写成算子多项式形式后即可直接消元。`
              },
              {
                eqNum: '(3.68)',
                name: String.raw`算子克拉默消元公式`,
                lhs: String.raw`y_1,\; y_2`,
                rhs: String.raw`\frac{f_{22}(D)X_1 - f_{12}(D)X_2}{\Delta(D)},\quad \frac{-f_{21}(D)X_1 + f_{11}(D)X_2}{\Delta(D)}`,
                full: String.raw`\begin{aligned} y_1 &= \frac{1}{\Delta(D)}\begin{vmatrix} X_1 & f_{12}(D) \\ X_2 & f_{22}(D) \end{vmatrix} = \frac{1}{\Delta(D)}\bigl\{f_{22}(D)X_1 - f_{12}(D)X_2\bigr\}, \\ y_2 &= \frac{1}{\Delta(D)}\begin{vmatrix} f_{11}(D) & X_1 \\ f_{21}(D) & X_2 \end{vmatrix} = \frac{1}{\Delta(D)}\bigl\{-f_{21}(D)X_1 + f_{11}(D)X_2\bigr\}, \\ \Delta(D) &= \begin{vmatrix} f_{11}(D) & f_{12}(D) \\ f_{21}(D) & f_{22}(D) \end{vmatrix} = f_{11}(D)f_{22}(D) - f_{12}(D)f_{21}(D) \end{aligned}`,
                hint: String.raw`切记：求出 $y_1$ 后应直接代回原方程组解出 $y_2$（若独立分别求解 $y_1, y_2$，必须代回原方程消去多余任意常数！）。`
              }
            ]
          },
          {
            code: '5.5',
            title: String.raw`ラプラス変換の応用（拉普拉斯变换求解常微分方程初值问题）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：与《数学II》4编拉普拉斯变换紧密联动，解带初值方程/方程组极快`,
            summary: String.raw`对带有 $x=0$（或 $t=0$）处初始条件的常系数高阶线性微分方程及常系数联立方程组，可对两边取拉普拉斯变换，将微分运算转化为关于复变量 $s$ 的代数方程（自动嵌入初值条件），解出像函数后再通过部分分式展开做拉普拉斯逆变换即得特解。详见《数学II》4编第1章。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`拉普拉斯变换微分性质（核心桥梁）`,
                lhs: String.raw`\mathcal{L}\bigl\{y^{(n)}(t)\bigr\}`,
                rhs: String.raw`s^n Y(s) - s^{n-1}y(0) - s^{n-2}y'(0) - \cdots - y^{(n-1)}(0)`,
                full: String.raw`\mathcal{L}\bigl\{y^{(n)}(t)\bigr\} = s^n Y(s) - s^{n-1}y(0) - s^{n-2}y'(0) - \cdots - y^{(n-1)}(0)`,
                hint: String.raw`特别适用于右端含阶跃函数、脉冲 $\delta(t)$ 或分段函数的初值问题。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§6',
        title: String.raw`ルンゲ・クッタ法による常微分方程式の解法（龙格-库塔数值解法）`,
        pdfPage: 232,
        examStatus: 'skip',
        examNote: String.raw`可战略省略：数值迭代法两校笔试不考`,
        items: [
          {
            code: '6.1',
            title: String.raw`4次ルンゲ・クッタ法（经典四阶龙格-库塔法 RK4）`,
            examStatus: 'skip',
            examNote: String.raw`可战略省略：数值迭代法两校笔试不考`,
            summary: String.raw`针对初值问题 $y'=f(x,y),\, y(x_0)=y_0$ 的数值积分算法，以步长 $\Delta x$ 在区间端点与中点计算四个斜率增量 $\Delta y_1, \Delta y_2, \Delta y_3, \Delta y_4$ 并按 $1:2:2:1$ 加权平均推进 $y_{k+1}$。属数值计算内容，东大精密工学与东北大机械系数学笔试均不考察。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`四阶龙格-库塔（RK4）迭代公式`,
                lhs: String.raw`y_{k+1}`,
                rhs: String.raw`y_k + \frac{\Delta y_1 + 2\Delta y_2 + 2\Delta y_3 + \Delta y_4}{6}`,
                full: String.raw`\begin{aligned} \Delta y_1 &= \Delta x \cdot f(x_k,\, y_k), \\ \Delta y_2 &= \Delta x \cdot f\!\left(x_k + \frac{\Delta x}{2},\, y_k + \frac{\Delta y_1}{2}\right), \\ \Delta y_3 &= \Delta x \cdot f\!\left(x_k + \frac{\Delta x}{2},\, y_k + \frac{\Delta y_2}{2}\right), \\ \Delta y_4 &= \Delta x \cdot f(x_k + \Delta x,\, y_k + \Delta y_3), \\ y_{k+1} &= y_k + \frac{\Delta y_1 + 2\Delta y_2 + 2\Delta y_3 + \Delta y_4}{6} \end{aligned}`,
                hint: String.raw`局部截断误差 $O((\Delta x)^5)$、全局误差 $O((\Delta x)^4)$；两校笔试可跳过。`
              }
            ]
          }
        ]
      }
    ]
  },
  {
    chapterId: 'ch3-2',
    book: '数学I',
    module: 'M3',
    pdf: '演習_大学院入試問題_数学I_文字版.pdf',
    chapterTitle: String.raw`3編 第2章 偏微分方程式`,
    sections: [
      {
        secCode: '§1',
        title: String.raw`1階偏微分方程式（一阶偏微分方程）`,
        pdfPage: 272,
        examStatus: 'optional',
        examNote: String.raw`选考了解：拉格朗日特征线法偶考，掌握联立常微分方程求通解流程即可`,
        items: [
          {
            code: '1.1',
            title: String.raw`偏微分方程式の定義と階数（偏微分方程的定义与阶数）`,
            examStatus: 'optional',
            examNote: String.raw`基础概念：了解偏微分方程与阶数定义`,
            summary: String.raw`包含多自变量 $x_1,\dots,x_n$、未知多元函数 $z(x_1,\dots,x_n)$ 及其偏导数的方程称为偏微分方程（PDE），方程中所含最高阶偏导数的阶数称为偏微分方程的阶数。`,
            formulas: [
              {
                eqNum: '(3.69)',
                name: String.raw`一般偏微分方程形式`,
                lhs: String.raw`F\!\left(x_i,\, z,\, \frac{\partial z}{\partial x_i},\, \frac{\partial^2 z}{\partial x_i\partial x_j},\, \frac{\partial^3 z}{\partial x_i\partial x_j\partial x_k},\, \dots\right)`,
                rhs: String.raw`0`,
                full: String.raw`F\!\left(x_i,\, z,\, \frac{\partial z}{\partial x_i},\, \frac{\partial^2 z}{\partial x_i\partial x_j},\, \frac{\partial^3 z}{\partial x_i\partial x_j\partial x_k},\, \dots\right) = 0`,
                hint: String.raw`常微分方程通解含任意常数，而偏微分方程通解含任意函数。`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`1階偏微分方程式（一般一阶偏微分方程）`,
            examStatus: 'optional',
            examNote: String.raw`基础记号：p = ∂z/∂x, q = ∂z/∂y`,
            summary: String.raw`二自变量 $(x,y)$ 与未知函数 $z(x,y)$ 的一阶偏微分方程，标准记号为 $p=\frac{\partial z}{\partial x},\; q=\frac{\partial z}{\partial y}$。`,
            formulas: [
              {
                eqNum: '(3.70)',
                name: String.raw`一阶偏微分方程一般形`,
                lhs: String.raw`F(x, y, z, p, q)`,
                rhs: String.raw`0 \quad \left(p = \frac{\partial z}{\partial x},\; q = \frac{\partial z}{\partial y}\right)`,
                full: String.raw`F(x, y, z, p, q) = 0 \quad \left(p = \frac{\partial z}{\partial x},\; q = \frac{\partial z}{\partial y}\right)`,
                hint: String.raw`记住蒙日（Monge）标准记号 $p=z_x,\; q=z_y$。`
              }
            ]
          },
          {
            code: '1.3',
            title: String.raw`1階準線形偏微分方程式（ラグランジュの偏微分方程式／特征线法）`,
            examStatus: 'optional',
            examNote: String.raw`选考常客：写出特征方程 dx/P = dy/Q = dz/R 求两独立首次积分`,
            summary: String.raw`关于 $p,q$ 线性的一阶准线性偏微分方程（又称拉格朗日偏微分方程）。求解步骤：先解联立特征常微分方程 $\frac{dx}{P}=\frac{dy}{Q}=\frac{dz}{R}$ 得两个独立首次积分 $u(x,y,z)=a$ 和 $v(x,y,z)=b$，则任意二元函数关系 $f(u,v)=0$（或 $v=\Phi(u)$）即为一般解。`,
            formulas: [
              {
                eqNum: '(3.71)',
                name: String.raw`一阶准线性（拉格朗日）偏微分方程`,
                lhs: String.raw`P(x,y,z)p + Q(x,y,z)q`,
                rhs: String.raw`R(x,y,z)`,
                full: String.raw`P(x,y,z)\frac{\partial z}{\partial x} + Q(x,y,z)\frac{\partial z}{\partial y} = R(x,y,z)`,
                hint: String.raw`几何意义：解曲面 $z=z(x,y)$ 的法向量 $(p,q,-1)$ 处处垂直于特征方向场 $(P,Q,R)$。`
              },
              {
                eqNum: '(3.72)',
                name: String.raw`拉格朗日特征方程（辅助常微分方程组）`,
                lhs: String.raw`\frac{dx}{P}`,
                rhs: String.raw`\frac{dy}{Q} = \frac{dz}{R}`,
                full: String.raw`\frac{dx}{P(x,y,z)} = \frac{dy}{Q(x,y,z)} = \frac{dz}{R(x,y,z)}`,
                hint: String.raw`求解技巧：两两配对或利用等比定理 $\frac{l\,dx+m\,dy+n\,dz}{lP+mQ+nR}$ 凑全微分。`
              },
              {
                eqNum: '(3.73)',
                name: String.raw`一阶准线性偏微分方程通解`,
                lhs: String.raw`f(u, v)`,
                rhs: String.raw`0 \quad \bigl(u(x,y,z)=a,\; v(x,y,z)=b\bigr)`,
                full: String.raw`f\bigl(u(x,y,z),\, v(x,y,z)\bigr) = 0`,
                hint: String.raw`其中 $f$ 为任意可微二元函数（亦常等价写作 $v = \Phi(u)$）；有初值曲线时可确定具体函数 $\Phi$。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§2',
        title: String.raw`2階偏微分方程式（二阶偏微分方程）`,
        pdfPage: 272,
        examStatus: 'must',
        examNote: String.raw`两校必考核心（东大第5问、东北大数学B主力）：三大经典方程与变量分离法`,
        items: [
          {
            code: '2.1',
            title: String.raw`2階偏微分方程式の一般形と判別式分類（二阶方程一般形与分类）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：判别式 Δ = B^2 - AC 判定双曲／抛物／椭圆型`,
            summary: String.raw`引入记号 $p=z_x,\, q=z_y,\, r=z_{xx},\, s=z_{xy},\, t=z_{yy}$。对二阶线性偏微分方程 $Az_{xx}+2Bz_{xy}+Cz_{yy}+Dz_x+Ez_y+Fz+G=0$，$G=0$ 称齐次、$G\neq 0$ 称非齐次；依据判别式 $\Delta(x,y)=B^2-AC$ 的符号（$>0$ 双曲、$=0$ 抛物、$<0$ 椭圆）可通过特征变量变换化为对应标准形。`,
            formulas: [
              {
                eqNum: '(3.74)',
                name: String.raw`二阶偏微分方程一般形`,
                lhs: String.raw`F(x, y, z, p, q, r, s, t)`,
                rhs: String.raw`0`,
                full: String.raw`F(x, y, z, p, q, r, s, t) = 0 \quad \left(p=z_x,\; q=z_y,\; r=z_{xx},\; s=z_{xy},\; t=z_{yy}\right)`,
                hint: String.raw`注意记号 $t = z_{yy}$ 与时间变量 $t$ 在具体物理问题中的区分。`
              },
              {
                eqNum: '(3.75)',
                name: String.raw`二阶线性偏微分方程一般形与判别式`,
                lhs: String.raw`A\frac{\partial^2 z}{\partial x^2} + 2B\frac{\partial^2 z}{\partial x\partial y} + C\frac{\partial^2 z}{\partial y^2} + D\frac{\partial z}{\partial x} + E\frac{\partial z}{\partial y} + Fz + G(x,y)`,
                rhs: String.raw`0 \quad \bigl(\Delta = B^2 - AC\bigr)`,
                full: String.raw`A\frac{\partial^2 z}{\partial x^2} + 2B\frac{\partial^2 z}{\partial x\partial y} + C\frac{\partial^2 z}{\partial y^2} + D\frac{\partial z}{\partial x} + E\frac{\partial z}{\partial y} + Fz + G(x,y) = 0 \quad \bigl(\Delta(x,y)=B^2-AC\bigr)`,
                hint: String.raw`注意交叉项系数是 $2B$！若写成 $Az_{xx}+B'z_{xy}+Cz_{yy}$，则判别式为 $(B')^2-4AC$。`
              }
            ]
          },
          {
            code: '2.2',
            title: String.raw`双曲形 (Δ > 0) と波動方程式（双曲型与波动方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：两校高频，掌握变量分离法与达朗贝尔行波通解`,
            summary: String.raw`判别式 $\Delta = B^2-AC>0$ 为双曲型偏微分方程，典型代表为一维波动方程（弦振动方程）$u_{tt}=a^2 u_{xx}$。有限区间边值问题用变量分离法+傅里叶级数求解；无界直线初值问题可用特征变换 $\xi=x-at,\,\eta=x+at$ 得达朗贝尔（d'Alembert）行波公式。`,
            formulas: [
              {
                eqNum: '(3.76)',
                name: String.raw`双曲型标准形 (Δ > 0)`,
                lhs: String.raw`\frac{\partial^2 z}{\partial x^2} - \frac{\partial^2 z}{\partial y^2}`,
                rhs: String.raw`F_1\!\left(x, y, z, \frac{\partial z}{\partial x}, \frac{\partial z}{\partial y}\right)`,
                full: String.raw`\frac{\partial^2 z}{\partial x^2} - \frac{\partial^2 z}{\partial y^2} = F_1\!\left(x, y, z, \frac{\partial z}{\partial x}, \frac{\partial z}{\partial y}\right)`,
                hint: String.raw`作变换 $\xi=x+y,\;\eta=x-y$ 可等价化为第一标准形 $\frac{\partial^2 z}{\partial\xi\partial\eta}=\tilde{F}_1$。`
              },
              {
                eqNum: '(3.77)',
                name: String.raw`一维波动方程`,
                lhs: String.raw`u_{tt}(x,t)`,
                rhs: String.raw`a^2 u_{xx}(x,t)`,
                full: String.raw`u_{tt}(x,t) = a^2 u_{xx}(x,t)`,
                hint: String.raw`无界弦通解（达朗贝尔解）：$u(x,t)=f(x-at)+g(x+at)$；固定端弦振动用傅里叶正弦级数展开。`
              }
            ]
          },
          {
            code: '2.3',
            title: String.raw`放物形 (Δ = 0) と熱伝導方程式（抛物型与热传导／扩散方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：两校最高频 PDE 题型（含非齐次边界稳态分离技巧）`,
            summary: String.raw`判别式 $\Delta = B^2-AC=0$ 为抛物型偏微分方程，典型代表为一维热传导（扩散）方程 $u_t=k u_{xx}$ ($k>0$)。有限杆边值问题用变量分离法解得指数衰减叠加的傅里叶级数；若边界温度非零（如 $u(0,t)=T_1,\, u(L,t)=T_2$），先分离稳态解 $v(x)$ 再对瞬态部分 $w=u-v$ 分离变量。`,
            formulas: [
              {
                eqNum: '(3.78)',
                name: String.raw`抛物型标准形 (Δ = 0)`,
                lhs: String.raw`\frac{\partial^2 z}{\partial x^2} \;\text{ または }\; \frac{\partial^2 z}{\partial y^2}`,
                rhs: String.raw`F_2\!\left(x, y, z, \frac{\partial z}{\partial x}, \frac{\partial z}{\partial y}\right)`,
                full: String.raw`\frac{\partial^2 z}{\partial x^2} \;\text{ または }\; \frac{\partial^2 z}{\partial y^2} = F_2\!\left(x, y, z, \frac{\partial z}{\partial x}, \frac{\partial z}{\partial y}\right)`,
                hint: String.raw`最高阶二阶偏导仅剩单个纯二阶项。`
              },
              {
                eqNum: '(3.79)',
                name: String.raw`一维热传导（扩散）方程`,
                lhs: String.raw`u_t(x,t)`,
                rhs: String.raw`k\, u_{xx}(x,t)`,
                full: String.raw`u_t(x,t) = k\, u_{xx}(x,t)`,
                hint: String.raw`齐次 Dirichlet 边界 $u(0,t)=u(L,t)=0$ 下的典型解为 $u(x,t)=\sum_{n=1}^\infty B_n e^{-k(n\pi/L)^2 t}\sin\frac{n\pi x}{L}$。`
              }
            ]
          },
          {
            code: '2.4',
            title: String.raw`楕円形 (Δ < 0) とラプラス・ポアッソン方程式（椭圆型与拉普拉斯／泊松方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握：矩形域与极坐标圆盘/圆环上的拉普拉斯方程变量分离`,
            summary: String.raw`判别式 $\Delta = B^2-AC<0$ 为椭圆型偏微分方程，典型代表为拉普拉斯方程（调和方程，稳态温度/静电场）与泊松方程。常考矩形域变量分离（双曲函数 $\sinh/\cosh$ 配三角函数）以及极坐标圆盘/圆环域变量分离（$r^n, r^{-n}$ 配 $\cos n\theta, \sin n\theta$）。`,
            formulas: [
              {
                eqNum: '(3.80)',
                name: String.raw`椭圆型标准形 (Δ < 0)`,
                lhs: String.raw`\frac{\partial^2 z}{\partial x^2} + \frac{\partial^2 z}{\partial y^2}`,
                rhs: String.raw`F_3\!\left(x, y, z, \frac{\partial z}{\partial x}, \frac{\partial z}{\partial y}\right)`,
                full: String.raw`\frac{\partial^2 z}{\partial x^2} + \frac{\partial^2 z}{\partial y^2} = F_3\!\left(x, y, z, \frac{\partial z}{\partial x}, \frac{\partial z}{\partial y}\right)`,
                hint: String.raw`椭圆型标准形左端为两纯二阶偏导之和（$+$ 号），对应拉普拉斯算子 $\Delta z$。`
              },
              {
                eqNum: '(3.81)',
                name: String.raw`拉普拉斯方程（Laplace Equation）`,
                lhs: String.raw`u_{xx}(x,y) + u_{yy}(x,y)`,
                rhs: String.raw`0`,
                full: String.raw`u_{xx}(x,y) + u_{yy}(x,y) = 0`,
                hint: String.raw`极坐标形式必背：$u_{rr}+\frac{1}{r}u_r+\frac{1}{r^2}u_{\theta\theta}=0$；其解称为调和函数。`
              },
              {
                eqNum: '(3.82)',
                name: String.raw`泊松方程（Poisson Equation）`,
                lhs: String.raw`u_{xx}(x,y) + u_{yy}(x,y)`,
                rhs: String.raw`f(x,y)`,
                full: String.raw`u_{xx}(x,y) + u_{yy}(x,y) = f(x,y)`,
                hint: String.raw`非齐次拉普拉斯方程，常用特征函数展开法或格林函数法求解。`
              }
            ]
          },
          {
            code: '2.5',
            title: String.raw`変数分離形（变量分离法求解二阶偏微分方程）`,
            examStatus: 'must',
            examNote: String.raw`两校核心大题通法：设 u = X(x)T(t) 拆为特征值 ODE + 傅里叶级数配初值`,
            summary: String.raw`将二阶线性齐次偏微分方程设积形式 $u(x,t)=X(x)T(t)$ 代入并分离变量，两端必等于同一分离常数（如 $-\lambda$），从而拆解为空间特征值边值 ODE 与时间 ODE；由齐次边界条件确定离散特征值 $\lambda_n$ 与正交特征函数 $X_n(x)$，线性叠加后用傅里叶级数（正交性）匹配初始条件定系数。此外也可用拉普拉斯变换、傅里叶变换或格林函数求解。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`变量分离法标准框架（以热传导与波动方程为例）`,
                lhs: String.raw`u(x,t) = X(x)T(t)`,
                rhs: String.raw`\text{热: }\frac{T'}{kT}=\frac{X''}{X}=-\lambda, \qquad \text{波: }\frac{T''}{a^2 T}=\frac{X''}{X}=-\lambda`,
                full: String.raw`u(x,t)=X(x)T(t) \implies \begin{cases} \text{热伝導 } u_t = ku_{xx}: & \dfrac{T'(t)}{kT(t)} = \dfrac{X''(x)}{X(x)} = -\lambda \\ \text{波動 } u_{tt} = a^2 u_{xx}: & \dfrac{T''(t)}{a^2 T(t)} = \dfrac{X''(x)}{X(x)} = -\lambda \end{cases}`,
                hint: String.raw`解题四步走：① 设 $u=XT$ 分离变量并讨论 $\lambda<0,\lambda=0,\lambda>0$；② 由齐次边界条件求特征值 $\lambda_n$ 与特征函数 $X_n$；③ 解出 $T_n$ 并叠加 $\sum X_n T_n$；④ 利用正交性由初值确定系数。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§3',
        title: String.raw`偏微分方程式の差分解法（偏微分方程的有限差分解法）`,
        pdfPage: 273,
        examStatus: 'skip',
        examNote: String.raw`可战略省略：有限差分数值法两校笔试不考`,
        items: [
          {
            code: '3.1',
            title: String.raw`差分方程式（有限差分近似公式）`,
            examStatus: 'skip',
            examNote: String.raw`可战略省略：有限差分数值法两校笔试不考`,
            summary: String.raw`在离散网格上用函数值的差商（前向差分、中心差分）近似代替偏导数，将偏微分方程转化为代数差分方程组。两校修士数学笔试不考数值离散差分。`,
            formulas: [
              {
                eqNum: '(3.83)',
                name: String.raw`一阶偏导数的前向差分近似`,
                lhs: String.raw`\frac{\partial u}{\partial x}`,
                rhs: String.raw`\frac{u(x+\Delta x,\, y) - u(x,\, y)}{\Delta x}`,
                full: String.raw`\frac{\partial u}{\partial x} \approx \frac{u(x+\Delta x,\, y) - u(x,\, y)}{\Delta x}`,
                hint: String.raw`一阶精度 $O(\Delta x)$，常用于时间导数 $\partial u/\partial t$ 的显式推进。`
              },
              {
                eqNum: '(3.84)',
                name: String.raw`一阶与二阶偏导数的中心差分近似组`,
                lhs: String.raw`\frac{\partial u}{\partial x},\; \frac{\partial u}{\partial y},\; \frac{\partial^2 u}{\partial x^2},\; \frac{\partial^2 u}{\partial x\partial y},\; \frac{\partial^2 u}{\partial y^2}`,
                rhs: String.raw`\text{二阶精度中心差分公式}`,
                full: String.raw`\begin{aligned} \frac{\partial u}{\partial x} &\approx \frac{u(x+\Delta x,y) - u(x-\Delta x,y)}{2\Delta x}, \quad \frac{\partial u}{\partial y} \approx \frac{u(x,y+\Delta y) - u(x,y-\Delta y)}{2\Delta y}, \\ \frac{\partial^2 u}{\partial x^2} &\approx \frac{u(x+\Delta x,y) - 2u(x,y) + u(x-\Delta x,y)}{(\Delta x)^2}, \quad \frac{\partial^2 u}{\partial y^2} \approx \frac{u(x,y+\Delta y) - 2u(x,y) + u(x,y-\Delta y)}{(\Delta y)^2}, \\ \frac{\partial^2 u}{\partial x\partial y} &\approx \frac{u(x+\Delta x,y+\Delta y) - u(x+\Delta x,y-\Delta y) - u(x-\Delta x,y+\Delta y) + u(x-\Delta x,y-\Delta y)}{4\Delta x\,\Delta y} \end{aligned}`,
                hint: String.raw`中心差分具有二阶截断精度 $O((\Delta x)^2)$；两校笔试可跳过。`
              }
            ]
          },
          {
            code: '3.2',
            title: String.raw`1次元の熱伝導方程式の差分解法（一维热传导方程的显式差分格式）`,
            examStatus: 'skip',
            examNote: String.raw`可战略省略：有限差分数值法两校笔试不考`,
            summary: String.raw`对一维热传导方程的时间偏导取前向差分、空间二阶偏导取中心差分（FTCS 显式格式），记网格点 $u_{i,j}=u(t_0+i\Delta t,\, x_0+j\Delta x)$ 可逐层递推求解（稳定性条件 $\frac{k\Delta t}{(\Delta x)^2}\le\frac{1}{2}$）。两校笔试不考。`,
            formulas: [
              {
                eqNum: '(3.85)',
                name: String.raw`一维热传导方程`,
                lhs: String.raw`\frac{\partial u}{\partial t}`,
                rhs: String.raw`k\frac{\partial^2 u}{\partial x^2} \quad (k\text{: 定数})`,
                full: String.raw`\frac{\partial u}{\partial t} = k\frac{\partial^2 u}{\partial x^2} \quad (k\text{: 定数})`,
                hint: String.raw`解析求解见 §2.3 与 §2.5；此处仅用于推导离散数值格式。`
              },
              {
                eqNum: '(3.86)',
                name: String.raw`一维热传导方程的差分近似式`,
                lhs: String.raw`\frac{u(t+\Delta t,\, x) - u(t,\, x)}{\Delta t}`,
                rhs: String.raw`k\frac{u(t,\, x+\Delta x) - 2u(t,\, x) + u(t,\, x-\Delta x)}{(\Delta x)^2}`,
                full: String.raw`\frac{u(t+\Delta t,\, x) - u(t,\, x)}{\Delta t} = k\frac{u(t,\, x+\Delta x) - 2u(t,\, x) + u(t,\, x-\Delta x)}{(\Delta x)^2}`,
                hint: String.raw`时间采用前向差分，空间采用中心差分。`
              },
              {
                eqNum: '(3.87)',
                name: String.raw`网格节点显式递推差分方程`,
                lhs: String.raw`u_{i+1,j} - u_{i,j}`,
                rhs: String.raw`\frac{k\,\Delta t}{(\Delta x)^2}\bigl(u_{i,j+1} - 2u_{i,j} + u_{i,j-1}\bigr)`,
                full: String.raw`u_{i+1,j} - u_{i,j} = \frac{k\,\Delta t}{(\Delta x)^2}\bigl(u_{i,j+1} - 2u_{i,j} + u_{i,j-1}\bigr)`,
                hint: String.raw`其中 $u_{i,j} = u(t_0 + i\Delta t,\, x_0 + j\Delta x)$；数值稳定需满足 Courant 条件 $\frac{k\Delta t}{(\Delta x)^2} \le \frac{1}{2}$。`
              }
            ]
          }
        ]
      }
    ]
  }
];
