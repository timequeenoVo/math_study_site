window.MATH_CATALOG = window.MATH_CATALOG || {};
window.MATH_CATALOG['M4'] = [
  {
    chapterId: 'ch4-1',
    book: '数学II',
    module: 'M4',
    pdf: '演習_大学院入試問題_数学II_文字版.pdf',
    chapterTitle: String.raw`4編 第1章 ラプラス変換`,
    sections: [
      {
        secCode: '§1',
        title: String.raw`ラプラス変換の定義`,
        pdfPage: 9,
        examStatus: 'must',
        examNote: String.raw`两校必考核心（东大第5问・东北大数学B）：定义、收敛域与卷积定理是高频送分点。`,
        items: [
          {
            code: '1.1',
            title: String.raw`ラプラス変換の定義と収束域`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：直接积分求定义变换与收敛域判断。`,
            summary: String.raw`对 $t>0$ 上定义的函数 $f(t)$ 与复数 $s$，定义单边拉普拉斯变换 $\mathcal{L}[f(t)] = F(s)$，其中 $\operatorname{Re}s > \alpha$ 称为收敛域（収束域）。`,
            formulas: [
              {
                eqNum: '(4.1)',
                name: String.raw`ラプラス変換の定義`,
                lhs: String.raw`\mathcal{L}[f(t)] = F(s)`,
                rhs: String.raw`\int_0^\infty e^{-st}f(t)\,dt \quad (\operatorname{Re}s > \alpha)`,
                full: String.raw`\int_0^\infty e^{-st}f(t)\,dt = F(s) \quad (\operatorname{Re}s > \alpha)`,
                hint: String.raw`单边积分下限为 $0$，保证 $e^{-st}f(t)$ 在 $t\to\infty$ 衰减即得收敛域 $\operatorname{Re}s > \alpha$。`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`反転（逆変換）公式`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：记熟逆变换记号 $\mathcal{L}^{-1}[F(s)]$，布罗姆维奇积分公式可与留数定理结合。`,
            summary: String.raw`满足 (4.1) 的 $f(t)$ 称为 $F(s)$ 的逆拉普拉斯变换 $\mathcal{L}^{-1}[F(s)]$。在 $f(t)$ 连续点处，布罗姆维奇（Bromwich）复积分反演公式左边简化为 $f(t)$。`,
            formulas: [
              {
                eqNum: '(4.2)',
                name: String.raw`ラプラス逆変換公式（ブロムウィッチ積分）`,
                lhs: String.raw`\frac{1}{2}\bigl[f(t-0)+f(t+0)\bigr]`,
                rhs: String.raw`\frac{1}{2\pi i}\lim_{T\to\infty}\int_{c-iT}^{c+iT} e^{ts}F(s)\,ds \quad (c>\alpha)`,
                full: String.raw`\frac{1}{2}\bigl[f(t-0)+f(t+0)\bigr] = \frac{1}{2\pi i}\lim_{T\to\infty}\int_{c-iT}^{c+iT} e^{ts}F(s)\,ds \quad (c>\alpha)`,
                hint: String.raw`路径 $\operatorname{Re}s = c$ 须位于 $F(s)$ 所有奇点右侧；当 $f(t)$ 在 $t$ 连续时左端为 $f(t)$。`
              }
            ]
          },
          {
            code: '1.3',
            title: String.raw`たたみ込み（重畳）定理`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：求解乘积型逆变换与 Volterra 卷积积分方程的王牌公式。`,
            summary: String.raw`设 $\mathcal{L}[f(t)]=F(s)$、$\mathcal{L}[g(t)]=G(s)$，称 $f*g$ 为合成积或重畳积，满足交换律，且时域卷积对应像域乘积。`,
            formulas: [
              {
                eqNum: '(4.3)',
                name: String.raw`たたみ込み（合成積・重畳積）の定義`,
                lhs: String.raw`(f*g)(t)`,
                rhs: String.raw`\int_0^t f(t-\tau)g(\tau)\,d\tau = \int_0^t f(\tau)g(t-\tau)\,d\tau`,
                full: String.raw`(f*g)(t) = \int_0^t f(t-\tau)g(\tau)\,d\tau = \int_0^t f(\tau)g(t-\tau)\,d\tau`,
                hint: String.raw`注意积分区间为 $[0,t]$，作换元 $u=t-\tau$ 即证交换律 $f*g = g*f$。`
              },
              {
                eqNum: '(4.4)',
                name: String.raw`たたみ込み（重畳）定理`,
                lhs: String.raw`\mathcal{L}[(f*g)(t)]`,
                rhs: String.raw`\mathcal{L}[f(t)]\mathcal{L}[g(t)] = F(s)G(s)`,
                full: String.raw`\mathcal{L}[(f*g)(t)] = \mathcal{L}\!\left[\int_0^t f(t-\tau)g(\tau)\,d\tau\right] = \mathcal{L}[f(t)]\mathcal{L}[g(t)] = F(s)G(s)`,
                hint: String.raw`遇到 $\int_0^t K(t-\tau)y(\tau)\,d\tau$ 型积分方程或 $F(s)G(s)$ 求逆变换时直接套用。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§2',
        title: String.raw`諸公式`,
        pdfPage: 9,
        examStatus: 'must',
        examNote: String.raw`两校必考核心：全部 11 条运算性质（线性、尺度、频移、时移、微积分、周期、初终值定理）均须滚瓜烂熟。`,
        items: [
          {
            code: '2.1',
            title: String.raw`線形性・拡大定理・移動定理・時間推移（i〜iv）`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：频移与时移（含海维赛德阶跃函数）最容易混淆，务必区分。`,
            summary: String.raw`基本代数与变换性质：线性性、尺度缩放、指数因子引起的 $s$ 域平移，以及乘以海维赛德单位阶跃函数 $u(t-a)$ 引起的时域延迟。`,
            formulas: [
              {
                eqNum: '(4.5)',
                name: String.raw`線形性`,
                lhs: String.raw`\mathcal{L}[af(t)+bg(t)]`,
                rhs: String.raw`a\mathcal{L}[f(t)]+b\mathcal{L}[g(t)]`,
                full: String.raw`\mathcal{L}[af(t)+bg(t)] = a\mathcal{L}[f(t)]+b\mathcal{L}[g(t)]`,
                hint: String.raw`拉普拉斯变换与逆变换均为线性算子。`
              },
              {
                eqNum: '(4.6)',
                name: String.raw`拡大定理（相似則）`,
                lhs: String.raw`\mathcal{L}[f(at)]`,
                rhs: String.raw`\frac{1}{a}F\!\left(\frac{s}{a}\right) \quad (a>0)`,
                full: String.raw`\mathcal{L}[f(at)] = \frac{1}{a}F\!\left(\frac{s}{a}\right) \quad (a>0)`,
                hint: String.raw`令 $\tau=at$ 换元即可推出，系数 $\frac{1}{a}$ 切勿漏写。`
              },
              {
                eqNum: '(4.7)',
                name: String.raw`移動定理（第1推移定理・周波数シフト）`,
                lhs: String.raw`\mathcal{L}[e^{at}f(t)]`,
                rhs: String.raw`F(s-a)`,
                full: String.raw`\mathcal{L}[e^{at}f(t)] = F(s-a)`,
                hint: String.raw`时域乘 $e^{at}$ 对应像域 $s\mapsto s-a$，可用于秒算 $e^{at}\cos\omega t$、$t^n e^{at}$ 等。`
              },
              {
                eqNum: '(4.8)',
                name: String.raw`時間推移定理（ヘビサイド単位関数）`,
                lhs: String.raw`\mathcal{L}[u(t-a)f(t-a)]`,
                rhs: String.raw`e^{-as}F(s) \quad (\operatorname{Re}s>\alpha,\; a>0)`,
                full: String.raw`\mathcal{L}[f(t-a)] = \mathcal{L}[u(t-a)f(t-a)] = e^{-as}F(s) \quad (\operatorname{Re}s>\alpha,\; a>0),\quad u(t-a)=\begin{cases}1 & (a<t)\\ 0 & (t<a)\end{cases}`,
                hint: String.raw`分段函数务必先改写为 $u(t-a)g(t-a)$（自变量同步平移为 $t-a$）再套用。`
              }
            ]
          },
          {
            code: '2.2',
            title: String.raw`導関数・像関数の微分と積分（v〜ix）`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：导数法则 (4.9) 是解 ODE 的根本；乘 $t$ / 除 $t$ 法则常用于变系数 ODE 与反常积分求值。`,
            summary: String.raw`原函数求导化为乘 $s$ 并带入初值，原函数乘 $t^n$ 化为像函数 $n$ 阶求导，原函数除 $t$ 化为像函数从 $s$ 到 $\infty$ 积分，原函数积分化为除以 $s$。`,
            formulas: [
              {
                eqNum: '(4.9)',
                name: String.raw`導関数のラプラス変換`,
                lhs: String.raw`\mathcal{L}[f^{(n)}(t)]`,
                rhs: String.raw`s^n F(s) - s^{n-1}f(0) - s^{n-2}f'(0) - \cdots - f^{(n-1)}(0)`,
                full: String.raw`\mathcal{L}[f^{(n)}(t)] = s^n F(s) - s^{n-1}f(0) - s^{n-2}f'(0) - \cdots - f^{(n-1)}(0) \quad (n=1,2,3,\dots)`,
                hint: String.raw`最常用 $n=1$: $sF(s)-f(0)$ 与 $n=2$: $s^2F(s)-sf(0)-f'(0)$。`
              },
              {
                eqNum: '(4.10)',
                name: String.raw`像関数の微分（tのべき乗則）`,
                lhs: String.raw`\mathcal{L}[t^n f(t)]`,
                rhs: String.raw`(-1)^n \frac{d^n F(s)}{ds^n}`,
                full: String.raw`\mathcal{L}[t^n f(t)] = (-1)^n \frac{d^n F(s)}{ds^n}`,
                hint: String.raw`每乘一个 $t$，像函数求导一次并加负号；特别注意正负号 $(-1)^n$。`
              },
              {
                eqNum: '(4.11)',
                name: String.raw`像関数の積分（tによる除算則）`,
                lhs: String.raw`\mathcal{L}\!\left[\frac{f(t)}{t}\right],\;\mathcal{L}\!\left[\frac{f(t)}{t^n}\right]`,
                rhs: String.raw`\int_s^\infty F(s)\,ds,\;\underbrace{\int_s^\infty ds\cdots\int_s^\infty F(s)\,ds}_{n\text{回積分}}`,
                full: String.raw`\mathcal{L}\!\left[\frac{f(t)}{t}\right] = \int_s^\infty F(s)\,ds,\qquad \mathcal{L}\!\left[\frac{f(t)}{t^n}\right] = \underbrace{\int_s^\infty ds\cdots\int_s^\infty F(s)\,ds}_{n\text{回積分}}`,
                hint: String.raw`需满足 $\lim_{t\to 0^+} f(t)/t$ 存在；令 $s\to 0^+$ 可秒算 $\int_0^\infty \frac{\sin t}{t}\,dt$ 等积分。`
              },
              {
                eqNum: '(4.12)',
                name: String.raw`t と導関数の積の変換`,
                lhs: String.raw`\mathcal{L}[tf'(t)],\;\mathcal{L}[tf''(t)]`,
                rhs: String.raw`-sF'(s)-F(s),\;-s^2F'(s)-2sF(s)+f(0)`,
                full: String.raw`\mathcal{L}[tf'(t)] = -\frac{d}{ds}[sF(s)] = -sF'(s)-F(s),\qquad \mathcal{L}[tf''(t)] = -\frac{d}{ds}[s^2F(s)-sf(0)] = -s^2F'(s)-2sF(s)+f(0)`,
                hint: String.raw`由 (4.9) 与 (4.10) 组合即得，是解一次多项式系数 ODE（如拉盖尔/贝塞尔型）的核心工具。`
              },
              {
                eqNum: '(4.13)',
                name: String.raw`積分のラプラス変換`,
                lhs: String.raw`\mathcal{L}\!\left[\int_0^t f(t)\,dt\right],\;\mathcal{L}\!\left[\underbrace{\int\cdots\int}_{n\text{回積分}} f(t)(dt)^n\right]`,
                rhs: String.raw`\frac{F(s)}{s}+\frac{f^{(-1)}(0)}{s},\;\frac{F(s)}{s^n}+\frac{f^{(-1)}(0)}{s^n}+\frac{f^{(-2)}(0)}{s^{n-1}}+\cdots+\frac{f^{(-n)}(0)}{s}`,
                full: String.raw`\mathcal{L}\!\left[\int_0^t f(t)\,dt\right] = \frac{F(s)}{s}+\frac{f^{(-1)}(0)}{s},\qquad \mathcal{L}\!\left[\underbrace{\int\cdots\int}_{n\text{回積分}} f(t)(dt)^n\right] = \frac{F(s)}{s^n}+\frac{f^{(-1)}(0)}{s^n}+\frac{f^{(-2)}(0)}{s^{n-1}}+\cdots+\frac{f^{(-n)}(0)}{s}`,
                hint: String.raw`其中 $f^{(-1)}(0)=\lim_{t\to 0}\int^t f(t)\,dt$；对定积分 $\int_0^t f(\tau)\,d\tau$ 有 $f^{(-1)}(0)=0$，即直接除以 $s$。`
              }
            ]
          },
          {
            code: '2.3',
            title: String.raw`周期関数・初期値定理・最終値定理（x〜xi）`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：周期波变换（方波、锯齿波、整流正弦波）常考；终值定理注意极点前提。`,
            summary: String.raw`周期 $T$ 的函数只需积分一个周期再除以 $1-e^{-Ts}$；初值与终值定理建立 $t\to 0,\infty$ 与 $s\to\infty,0$ 之间的极限对应。`,
            formulas: [
              {
                eqNum: '(4.14)',
                name: String.raw`周期関数のラプラス変換`,
                lhs: String.raw`F(s)`,
                rhs: String.raw`\frac{1}{1-e^{-Ts}}\int_0^T e^{-st}f(t)\,dt`,
                full: String.raw`F(s) = \frac{\int_0^T e^{-st}f(t)\,dt}{1-e^{-Ts}} \quad \bigl(f(t+T)=f(t)\bigr)`,
                hint: String.raw`将 $[0,\infty)$ 拆为 $[kT,(k+1)T]$ 并用等比级数 $\sum_{k=0}^\infty e^{-kTs} = \frac{1}{1-e^{-Ts}}$ 求和即得。`
              },
              {
                eqNum: '(4.15)',
                name: String.raw`初期値定理・最終値定理`,
                lhs: String.raw`\lim_{t\to 0}f(t),\;\lim_{t\to\infty}f(t)`,
                rhs: String.raw`\lim_{s\to\infty}sF(s),\;\lim_{s\to 0}sF(s)`,
                full: String.raw`\lim_{s\to\infty}sF(s) = \lim_{t\to 0}f(t),\qquad \lim_{s\to 0}sF(s) = \lim_{t\to\infty}f(t)`,
                hint: String.raw`使用最终值定理前必须确认 $\lim_{t\to\infty}f(t)$ 存在（$sF(s)$ 无右半平面及虚轴极点）。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§3',
        title: String.raw`ラプラス変換の例`,
        pdfPage: 10,
        examStatus: 'must',
        examNote: String.raw`两校必考核心：基本变换表，必须做到正反变换条件反射级默写。`,
        items: [
          {
            code: '3.1',
            title: String.raw`基本初等関数・デルタ関数・単位階段関数の変換表（i〜vii）`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：所有复杂逆变换最终都归结为这 7 组基本公式。`,
            summary: String.raw`汇总幂函数 $t^n$、指数函数 $e^{at}$、三角与双曲函数、指数衰减振荡函数，以及狄拉克 $\delta(t)$ 与海维赛德单位阶跃函数 $u(t)$ 的拉普拉斯变换。其中 $\delta(t)$ 满足 $\int_{-\infty}^\infty \delta(t)\,dt = 1$，亦可表为 $\delta(t)=\lim_{n\to\infty}\sqrt{\frac{n}{\pi}}e^{-nt^2}=\lim_{n\to\infty}\frac{\sin nt}{\pi t}$。`,
            formulas: [
              {
                eqNum: '(4.16)',
                name: String.raw`べき乗関数の変換`,
                lhs: String.raw`\mathcal{L}[t^n]`,
                rhs: String.raw`\frac{n!}{s^{n+1}} \quad (\operatorname{Re}s>0,\; n=0,1,2,\dots)`,
                full: String.raw`\mathcal{L}[t^n] = \frac{n!}{s^{n+1}} \quad (\operatorname{Re}s>0,\; n=0,1,2,\dots)`,
                hint: String.raw`一般实数 $p>-1$ 时推广为 $\mathcal{L}[t^p]=\frac{\Gamma(p+1)}{s^{p+1}}$；特别地 $n=0$ 时 $\mathcal{L}[1]=\frac{1}{s}$。`
              },
              {
                eqNum: '(4.17)',
                name: String.raw`指数関数の変換`,
                lhs: String.raw`\mathcal{L}[e^{at}]`,
                rhs: String.raw`\frac{1}{s-a} \quad (\operatorname{Re}s>\operatorname{Re}a)`,
                full: String.raw`\mathcal{L}[e^{at}] = \frac{1}{s-a} \quad (\operatorname{Re}s>\operatorname{Re}a)`,
                hint: String.raw`最基础的单极点变换，实数和复数 $a$ 均适用。`
              },
              {
                eqNum: '(4.18)',
                name: String.raw`べき乗×指数関数の変換`,
                lhs: String.raw`\mathcal{L}[t^n e^{at}]`,
                rhs: String.raw`\frac{n!}{(s-a)^{n+1}} \quad (\operatorname{Re}s>\operatorname{Re}a)`,
                full: String.raw`\mathcal{L}[t^n e^{at}] = \frac{n!}{(s-a)^{n+1}} \quad (\operatorname{Re}s>\operatorname{Re}a)`,
                hint: String.raw`多重极点逆变换核心：$\mathcal{L}^{-1}\!\left[\frac{1}{(s-a)^k}\right]=\frac{t^{k-1}}{(k-1)!}e^{at}$。`
              },
              {
                eqNum: '(4.19)',
                name: String.raw`三角関数の変換`,
                lhs: String.raw`\mathcal{L}[\cos\omega t],\;\mathcal{L}[\sin\omega t]`,
                rhs: String.raw`\frac{s}{s^2+\omega^2},\;\frac{\omega}{s^2+\omega^2}`,
                full: String.raw`\mathcal{L}[\cos\omega t] = \frac{s}{s^2+\omega^2},\qquad \mathcal{L}[\sin\omega t] = \frac{\omega}{s^2+\omega^2} \quad (\operatorname{Re}s>|\operatorname{Im}\omega|)`,
                hint: String.raw`口诀：$\cos$ 分子为 $s$，$\sin$ 分子为常数 $\omega$，分母均为 $s^2+\omega^2$。`
              },
              {
                eqNum: '(4.20)',
                name: String.raw`減衰振動関数の変換`,
                lhs: String.raw`\mathcal{L}[e^{at}\cos\omega t],\;\mathcal{L}[e^{at}\sin\omega t]`,
                rhs: String.raw`\frac{s-a}{(s-a)^2+\omega^2},\;\frac{\omega}{(s-a)^2+\omega^2}`,
                full: String.raw`\mathcal{L}[e^{at}\cos\omega t] = \frac{s-a}{(s-a)^2+\omega^2},\qquad \mathcal{L}[e^{at}\sin\omega t] = \frac{\omega}{(s-a)^2+\omega^2}`,
                hint: String.raw`由 (4.19) 结合频移定理 (4.7) 直接将 $s$ 替换为 $s-a$；共轭复根逆变换必用。`
              },
              {
                eqNum: '(4.21)',
                name: String.raw`双曲線関数の変換`,
                lhs: String.raw`\mathcal{L}[\cosh\omega t],\;\mathcal{L}[\sinh\omega t]`,
                rhs: String.raw`\frac{s}{s^2-\omega^2},\;\frac{\omega}{s^2-\omega^2}`,
                full: String.raw`\mathcal{L}[\cosh\omega t] = \frac{s}{s^2-\omega^2},\qquad \mathcal{L}[\sinh\omega t] = \frac{\omega}{s^2-\omega^2} \quad (\operatorname{Re}s>|\operatorname{Re}\omega|)`,
                hint: String.raw`与三角函数相比分母由加号变为减号 $s^2-\omega^2$。`
              },
              {
                eqNum: '(4.22)',
                name: String.raw`デルタ関数と単位階段関数の変換`,
                lhs: String.raw`\mathcal{L}[\delta(t)],\;\mathcal{L}[u(t)]`,
                rhs: String.raw`1,\;\frac{1}{s} \quad (\operatorname{Re}s>0)`,
                full: String.raw`\mathcal{L}[\delta(t)] = 1,\qquad \mathcal{L}[u(t)] = \frac{1}{s} \quad (\operatorname{Re}s>0)`,
                hint: String.raw`结合时移定理得 $\mathcal{L}[\delta(t-a)]=e^{-as}$、$\mathcal{L}[u(t-a)]=\frac{e^{-as}}{s}$。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§4',
        title: String.raw`部分分数分解とヘビサイドの展開定理`,
        pdfPage: 11,
        examStatus: 'must',
        examNote: String.raw`两校必考核心：有理像函数求逆变换的标准流水线（假分式、单实根、共轭复根、多重根）。`,
        items: [
          {
            code: '4.1',
            title: String.raw`有理関数と $m \geqq n$ の場合`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：遇到分子次数不低于分母次数时先做多项式除法。`,
            summary: String.raw`设像函数（裏関数）为有理式 $G(s)=P(s)/Q(s)$。当 $m\geqq n$ 时，先作带余除法分离出多项式部分，其逆变换产生 $\delta(t)$ 及其各阶导数 $\delta^{(i)}(t)$。`,
            formulas: [
              {
                eqNum: '(4.23)',
                name: String.raw`有理像関数の一般形`,
                lhs: String.raw`G(s)`,
                rhs: String.raw`\frac{P(s)}{Q(s)} = \frac{a_m s^m + a_{m-1}s^{m-1} + \cdots + a_0}{b_n s^n + b_{n-1}s^{n-1} + \cdots + b_0}`,
                full: String.raw`G(s) = \frac{P(s)}{Q(s)} = \frac{a_m s^m + a_{m-1}s^{m-1} + \cdots + a_0}{b_n s^n + b_{n-1}s^{n-1} + \cdots + b_0}`,
                hint: String.raw`定系数线性 ODE 经拉普拉斯变换后得到的解几乎全是有理函数。`
              },
              {
                eqNum: '(4.24)',
                name: String.raw`仮分数有理関数の帯分数展開（m ≧ n）`,
                lhs: String.raw`G(s)`,
                rhs: String.raw`\frac{P_0(s)}{Q(s)} + A_0 + A_1 s + \cdots + A_r s^r \quad (\deg P_0 < \deg Q)`,
                full: String.raw`G(s) = \frac{P(s)}{Q(s)} = \frac{P_0(s)}{Q(s)} + A_0 + A_1 s + \cdots + A_r s^r \quad (\deg P_0 < \deg Q)`,
                hint: String.raw`利用多项式长除法将真分式部分 $\frac{P_0(s)}{Q(s)}$ 分离出来。`
              },
              {
                eqNum: '(4.25)',
                name: String.raw`m ≧ n の逆変換`,
                lhs: String.raw`g(t) = \mathcal{L}^{-1}[G(s)]`,
                rhs: String.raw`\mathcal{L}^{-1}\!\left[\frac{P_0(s)}{Q(s)}\right] + A_0\delta(t) + A_1\delta^{(1)}(t) + \cdots + A_r\delta^{(r)}(t)`,
                full: String.raw`g(t) = \mathcal{L}^{-1}[G(s)] = \mathcal{L}^{-1}\!\left[\frac{P_0(s)}{Q(s)}\right] + A_0\delta(t) + A_1\delta^{(1)}(t) + \cdots + A_r\delta^{(r)}(t)`,
                hint: String.raw`由 $\mathcal{L}[\delta^{(i)}(t)]=s^i$ 直接得到多项式项对应的脉冲导数项。`
              }
            ]
          },
          {
            code: '4.2.1',
            title: String.raw`$m<n$：$Q(s)=0$ が単実根のみをもつ場合`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：海维赛德展开定理（遮盖法），5 秒速算单极点系数。`,
            summary: String.raw`当分母 $Q(s)=0$ 仅有互异单根 $s_1,\dots,s_n$ 时，展开系数 $K_k$ 即 $G(s)$ 在 $s_k$ 处的留数 $\frac{P(s_k)}{Q'(s_k)}$。`,
            formulas: [
              {
                eqNum: '(4.26)',
                name: String.raw`単根に対する部分分数分解`,
                lhs: String.raw`G(s)`,
                rhs: String.raw`\frac{K_1}{s-s_1}+\frac{K_2}{s-s_2}+\cdots+\frac{K_k}{s-s_k}+\cdots+\frac{K_n}{s-s_n}`,
                full: String.raw`G(s) = \frac{P(s)}{Q(s)} = \frac{P(s)}{(s-s_1)(s-s_2)\cdots(s-s_n)} = \frac{K_1}{s-s_1}+\frac{K_2}{s-s_2}+\cdots+\frac{K_k}{s-s_k}+\cdots+\frac{K_n}{s-s_n}`,
                hint: String.raw`先将分母完全因式分解，确认所有根互不相同。`
              },
              {
                eqNum: '(4.27)',
                name: String.raw`単極の展開係数（覆い隠し法）`,
                lhs: String.raw`K_k`,
                rhs: String.raw`[(s-s_k)G(s)]_{s=s_k} = \frac{P(s_k)}{Q'(s_k)} \quad (Q'(s_k)\neq 0)`,
                full: String.raw`K_k = [(s-s_k)G(s)]_{s=s_k} = \frac{P(s_k)}{Q'(s_k)} \quad (Q'(s_k)\neq 0)`,
                hint: String.raw`手算首选遮盖法：遮掉分母中的 $(s-s_k)$ 后代入 $s=s_k$。`
              },
              {
                eqNum: '(4.28)',
                name: String.raw`ヘビサイドの展開定理（単根）`,
                lhs: String.raw`g(t) = \mathcal{L}^{-1}[G(s)]`,
                rhs: String.raw`\sum_{k=1}^{n}\frac{P(s_k)}{Q'(s_k)}e^{s_k t}`,
                full: String.raw`g(t) = \mathcal{L}^{-1}[G(s)] = \sum_{k=1}^{n}\frac{P(s_k)}{Q'(s_k)}e^{s_k t}`,
                hint: String.raw`本质就是对 $e^{st}G(s)$ 在全部单极点处求留数之和。`
              }
            ]
          },
          {
            code: '4.2.2',
            title: String.raw`$m<n$：$Q(s)=0$ が共役複素数根をもつ場合`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：二阶欠阻尼振动系统标配，直接配方拆成 $\cos\omega t$ 与 $\sin\omega t$ 最稳不易错。`,
            summary: String.raw`设共轭复根为 $s=\alpha\pm j\omega$（对应不可约二次因子 $(s-\alpha)^2+\omega^2$），既可用复留数 $K,\bar{K}$ 合并，也可直接待定实系数 $\frac{as+b}{(s-\alpha)^2+\omega^2}$ 后配方求逆变换。`,
            formulas: [
              {
                eqNum: '(4.29)',
                name: String.raw`共役複素根を含む部分分数分解`,
                lhs: String.raw`G(s)`,
                rhs: String.raw`a\frac{s-\alpha}{(s-\alpha)^2+\omega^2}+\frac{b+a\alpha}{\omega}\frac{\omega}{(s-\alpha)^2+\omega^2}+h_1(s)`,
                full: String.raw`G(s) = \frac{P(s)}{Q_1(s)[s-(\alpha+j\omega)][s-(\alpha-j\omega)]} = \frac{K}{s-(\alpha+j\omega)}+\frac{\bar{K}}{s-(\alpha-j\omega)}+h_1(s) = \frac{as+b}{(s-\alpha)^2+\omega^2}+h_1(s) = a\frac{s-\alpha}{(s-\alpha)^2+\omega^2}+\frac{b+a\alpha}{\omega}\frac{\omega}{(s-\alpha)^2+\omega^2}+h_1(s)`,
                hint: String.raw`分子把 $as+b$ 凑成 $a(s-\alpha)+(b+a\alpha)$，立刻匹配 (4.20)。`
              },
              {
                eqNum: '(4.30)',
                name: String.raw`共役複素極の留数係数`,
                lhs: String.raw`K,\;\bar{K}`,
                rhs: String.raw`\frac{P(\alpha+j\omega)}{Q_1(\alpha+j\omega)(2j\omega)},\;\frac{P(\alpha-j\omega)}{Q_1(\alpha-j\omega)(-2j\omega)}`,
                full: String.raw`K = \frac{P(\alpha+j\omega)}{Q_1(\alpha+j\omega)(2j\omega)} = \bigl[\{s-(\alpha+j\omega)\}G(s)\bigr]_{s=\alpha+j\omega},\qquad \bar{K} = \frac{P(\alpha-j\omega)}{Q_1(\alpha-j\omega)(-2j\omega)} = \bigl[\{s-(\alpha-j\omega)\}G(s)\bigr]_{s=\alpha-j\omega}`,
                hint: String.raw`实系数有理函数在共轭极点处的系数互为共轭复数，只需算一个 $K$。`
              },
              {
                eqNum: '(4.31)',
                name: String.raw`共役複素根に対する逆変換`,
                lhs: String.raw`g(t) = \mathcal{L}^{-1}[G(s)]`,
                rhs: String.raw`a e^{\alpha t}\cos\omega t + \frac{b+a\alpha}{\omega}e^{\alpha t}\sin\omega t + \mathcal{L}^{-1}[h_1(s)]`,
                full: String.raw`g(t) = \mathcal{L}^{-1}[G(s)] = a e^{\alpha t}\cos\omega t + \frac{b+a\alpha}{\omega}e^{\alpha t}\sin\omega t + \mathcal{L}^{-1}[h_1(s)] = \sqrt{a^2+\left(\frac{b+a\alpha}{\omega}\right)^2}\,e^{\alpha t}\cos(\omega t+\theta)+\mathcal{L}^{-1}[h_1(s)]`,
                hint: String.raw`其中合成相位 $\theta = \tan^{-1}\!\left(-\frac{b+a\alpha}{a\omega}\right)$。`
              }
            ]
          },
          {
            code: '4.2.3',
            title: String.raw`$m<n$：$Q(s)=0$ が多重根をもつ場合`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：高阶极点留数求导法与待定系数法并重，常考 2 重/3 重根。`,
            summary: String.raw`当分母含 $r$ 重因子 $(s-s_1)^r$（$r\geqq 2$）时，须展开为 $\frac{c_1}{s-s_1}+\cdots+\frac{c_r}{(s-s_1)^r}$，系数 $c_k$ 由 $R(s)=(s-s_1)^r G(s)$ 的 $r-k$ 阶导数给出。`,
            formulas: [
              {
                eqNum: '(4.32)',
                name: String.raw`多重根に対する部分分数分解`,
                lhs: String.raw`G(s)`,
                rhs: String.raw`\frac{c_1}{s-s_1}+\frac{c_2}{(s-s_1)^2}+\cdots+\frac{c_k}{(s-s_1)^k}+\cdots+\frac{c_r}{(s-s_1)^r}+h_2(s)`,
                full: String.raw`G(s) = \frac{R(s)}{(s-s_1)^r} = \frac{c_1}{s-s_1}+\frac{c_2}{(s-s_1)^2}+\cdots+\frac{c_k}{(s-s_1)^k}+\cdots+\frac{c_r}{(s-s_1)^r}+h_2(s) \quad (r\geqq 2)`,
                hint: String.raw`切记从 1 次一直写到 $r$ 次，不能漏掉中间幂次。`
              },
              {
                eqNum: '(4.33)',
                name: String.raw`多重根の展開係数公式`,
                lhs: String.raw`c_k`,
                rhs: String.raw`\frac{1}{(r-k)!}\left[\frac{d^{r-k}}{ds^{r-k}}\{(s-s_1)^r G(s)\}\right]_{s=s_1} = \frac{1}{(r-k)!}R^{(r-k)}(s_1)`,
                full: String.raw`c_k = \frac{1}{(r-k)!}\left[\frac{d^{r-k}}{ds^{r-k}}\{(s-s_1)^r G(s)\}\right]_{s=s_1} = \frac{1}{(r-k)!}R^{(r-k)}(s_1)`,
                hint: String.raw`最高次系数 $c_r=R(s_1)$ 可直接遮盖法求出，其余用泰勒展开 $R(s)$ 在 $s_1$ 处更不易算错。`
              },
              {
                eqNum: '(4.34)',
                name: String.raw`多重根に対する逆変換（一般ヘビサイド公式）`,
                lhs: String.raw`g(t) = \mathcal{L}^{-1}[G(s)]`,
                rhs: String.raw`\sum_{k=1}^{r} e^{s_1 t}\frac{t^{k-1}}{(k-1)!(r-k)!}R^{(r-k)}(s_1) + \mathcal{L}^{-1}[h_2(s)]`,
                full: String.raw`g(t) = \mathcal{L}^{-1}[G(s)] = \sum_{k=1}^{r}\mathcal{L}^{-1}\!\left[\frac{c_k}{(s-s_1)^k}\right]+\mathcal{L}^{-1}[h_2(s)] = e^{s_1 t}\left[\frac{R^{(r-1)}(s_1)}{(r-1)!}+\frac{R^{(r-2)}(s_1)}{(r-2)!}t+\cdots+\frac{R(s_1)}{(r-1)!}t^{r-1}\right]+\mathcal{L}^{-1}[h_2(s)]`,
                hint: String.raw`核心仍是 $\mathcal{L}^{-1}\!\left[\frac{c_k}{(s-s_1)^k}\right] = c_k \frac{t^{k-1}}{(k-1)!}e^{s_1 t}$。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§5',
        title: String.raw`ラプラス変換による定数係数微分方程式の解法`,
        pdfPage: 13,
        examStatus: 'must',
        examNote: String.raw`两校必考核心：东北大数学B与东大第5问最常考应用题型，自动吞并初值条件一步出特解。`,
        items: [
          {
            code: '5.1',
            title: String.raw`定数係数線形常微分方程式`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：单方程及联立常微分方程组均按“变换→代初值解代数方程→逆变换”三步完成。`,
            summary: String.raw`对 $n$ 阶常系数线性 ODE 两端取拉普拉斯变换，代入 $t=0$ 处初值条件后化为关于 $Y(s)$ 的代数方程，分母 $A(s)$ 即原方程的特征多项式，最后取逆变换即得满足初值的唯一解。`,
            formulas: [
              {
                eqNum: '(4.35)',
                name: String.raw`n階定数係数線形常微分方程式`,
                lhs: String.raw`a_0 y^{(n)} + a_1 y^{(n-1)} + \cdots + a_n y`,
                rhs: String.raw`f(x)`,
                full: String.raw`a_0 y^{(n)} + a_1 y^{(n-1)} + \cdots + a_n y = f(x)`,
                hint: String.raw`自变量记为 $x$ 或 $t$ 均可，变换后记 $\mathcal{L}[y]=Y(s),\;\mathcal{L}[f]=F(s)$。`
              },
              {
                eqNum: '(4.36)',
                name: String.raw`初期条件`,
                lhs: String.raw`y(0),\;y'(0),\;\dots,\;y^{(n-1)}(0)`,
                rhs: String.raw`c_0,\;c_1,\;\dots,\;c_{n-1}`,
                full: String.raw`y(0)=c_0,\quad y'(0)=c_1,\quad \dots,\quad y^{(n-1)}(0)=c_{n-1}`,
                hint: String.raw`拉普拉斯变换天然适配 $t=0$ 初值问题；若初值在 $t=t_0$，先平移 $\tau=t-t_0$。`
              },
              {
                eqNum: '(4.37)',
                name: String.raw`像空間における代数方程式`,
                lhs: String.raw`(a_0 s^n + a_1 s^{n-1} + \cdots + a_n)Y(s)`,
                rhs: String.raw`b_0 s^{n-1} + b_1 s^{n-2} + \cdots + b_{n-1} + F(s)`,
                full: String.raw`(a_0 s^n + a_1 s^{n-1} + \cdots + a_n)Y(s) = b_0 s^{n-1} + b_1 s^{n-2} + \cdots + b_{n-1} + F(s),\qquad b_k = a_0 c_k + a_1 c_{k-1} + \cdots + a_{k-1}c_1 + a_k c_0 \quad (k=0,1,\dots,n-1)`,
                hint: String.raw`实战中直接逐项展开 $\mathcal{L}[y''],\mathcal{L}[y']$ 代入初值即可，无需死记 $b_k$ 下标公式。`
              },
              {
                eqNum: '(4.38)',
                name: String.raw`像関数の解の表現`,
                lhs: String.raw`Y(s)`,
                rhs: String.raw`\frac{B(s)}{A(s)} + \frac{F(s)}{A(s)}`,
                full: String.raw`Y(s) = \frac{B(s)}{A(s)} + \frac{F(s)}{A(s)},\qquad A(s)=\sum_{k=0}^{n}a_k s^{n-k},\quad B(s)=\sum_{k=0}^{n-1}b_k s^{n-1-k}`,
                hint: String.raw`第一项为自由响应（由初值产生），第二项为强迫响应（由外力 $f$ 产生），最后求 $y=\mathcal{L}^{-1}[Y(s)]$。`
              }
            ]
          },
          {
            code: '5.2',
            title: String.raw`多項式係数をもつ線形常微分方程式`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：东大与东北大偶考一次变系数（如 $ty''+y'+ty=0$），变换后化为关于 $s$ 的一阶 ODE。`,
            summary: String.raw`当常微分方程系数为 $t$ 的多项式（特别是一次式）时，利用 $t^m$ 对应像域求导将原方程化为像空间中更低阶的常微分方程。`,
            formulas: [
              {
                eqNum: '(4.39)',
                name: String.raw`多項式係数項のラプラス変換`,
                lhs: String.raw`\mathcal{L}[t^m y^{(n)}]`,
                rhs: String.raw`(-1)^m \frac{d^m}{ds^m}\mathcal{L}[y^{(n)}]`,
                full: String.raw`\mathcal{L}[t^m y^{(n)}] = (-1)^m \frac{d^m}{ds^m}\mathcal{L}[y^{(n)}]`,
                hint: String.raw`解出 $Y(s)$ 后记得利用 $\lim_{s\to\infty}Y(s)=0$ 或初值条件确定积分常数。`
              }
            ]
          },
          {
            code: '5.3',
            title: String.raw`特殊な偏微分方程式`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：对时间变量 $t\ge 0$ 取拉普拉斯变换，可将一维热传导/波动方程降维为关于 $x$ 的常微分方程。`,
            summary: String.raw`对半无限时间域 $t\geqq 0$ 上的常系数线性偏微分方程（热传导、波动、电报方程等），固定空间变量 $x$ 对 $t$ 取拉普拉斯变换，化为关于 $x$ 的常微分方程边值问题，解出 $U(x,s)$ 后再逆变换回 $u(x,t)$。`,
            formulas: [
              {
                eqNum: '(4.40)',
                name: String.raw`時間・空間の線形偏微分方程式初期値境界値問題`,
                lhs: String.raw`\frac{\partial^i u}{\partial t^i}`,
                rhs: String.raw`a\frac{\partial^2 u}{\partial x^2}+b\frac{\partial u}{\partial x}+cu \quad (i=1,2)`,
                full: String.raw`\begin{cases}\dfrac{\partial^i u}{\partial t^i} = a\dfrac{\partial^2 u}{\partial x^2}+b\dfrac{\partial u}{\partial x}+cu & (a,b,c:\text{定数},\; i=1,2) \\ \text{境界条件},\;\text{初期条件}\end{cases}`,
                hint: String.raw`$i=1$ 为热传导/扩散型，$i=2$ 为波动型。`
              },
              {
                eqNum: '(4.41)',
                name: String.raw`時間変数 t に関するラプラス変換`,
                lhs: String.raw`U(x,s)`,
                rhs: String.raw`\int_0^\infty u(x,t)e^{-st}\,dt = \mathcal{L}[u(x,t)]`,
                full: String.raw`U(x,s) = \int_0^\infty u(x,t)e^{-st}\,dt = \mathcal{L}[u(x,t)]`,
                hint: String.raw`空间导数 $\frac{\partial^k u}{\partial x^k}$ 变换后直接变成 $\frac{d^k U}{dx^k}$，时间导数则利用 (4.9) 吞入初始条件。`
              },
              {
                eqNum: '(4.42)',
                name: String.raw`偏微分方程式の逆変換解`,
                lhs: String.raw`u(x,t)`,
                rhs: String.raw`\mathcal{L}^{-1}[f(x,s)]`,
                full: String.raw`U(x,s) = f(x,s) \implies u(x,t) = \mathcal{L}^{-1}[f(x,s)]`,
                hint: String.raw`注意边界条件也要同步取拉普拉斯变换，无穷远处有界性条件用于消去发散指数项。`
              }
            ]
          }
        ]
      }
    ]
  },
  {
    chapterId: 'ch4-2',
    book: '数学II',
    module: 'M4',
    pdf: '演習_大学院入試問題_数学II_文字版.pdf',
    chapterTitle: String.raw`4編 第2章 フーリエ解析`,
    sections: [
      {
        secCode: '§1',
        title: String.raw`直交関数`,
        pdfPage: 32,
        examStatus: 'must',
        examNote: String.raw`两校必考核心：函数内积与正交性是傅里叶级数、施图姆-刘维尔问题及特殊函数展开的共同基石。`,
        items: [
          {
            code: '1.1',
            title: String.raw`直交関数系と正規直交関数系`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：注意复值函数内积第二项带共轭。`,
            summary: String.raw`若函数列 $\{\varphi_n(x)\}$ 在区间 $(a,b)$ 上满足两两内积为零，则称直交函数系；若进一步满足自身内积（范数平方）为 $1$，则称正規直交関数系（实函数情形省去共轭横线与绝对值）。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`直交性・正規直交性の定義`,
                lhs: String.raw`(\varphi_i,\varphi_j)`,
                rhs: String.raw`\int_a^b \varphi_i(x)\overline{\varphi_j(x)}\,dx = \delta_{ij}`,
                full: String.raw`(\varphi_i,\varphi_j) = \int_a^b \varphi_i(x)\overline{\varphi_j(x)}\,dx = 0 \;(i\neq j),\qquad (\varphi_i,\varphi_i) = \int_a^b |\varphi_i(x)|^2\,dx = 1 \;(i=1,2,\dots)`,
                hint: String.raw`傅里叶级数系数公式本质上就是用正交基对 $f(x)$ 做内积投影。`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`三角関数系と複素指数関数系の正規直交性`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：牢记常数项归一化系数 $\frac{1}{\sqrt{2\pi}}$ 与 $\cos nx,\sin nx$ 的 $\frac{1}{\sqrt{\pi}}$ 之差。`,
            summary: String.raw`在区间 $[-\pi,\pi]$ 上，实三角函数系与复指数函数系均构成标准正交函数系。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`[-\pi,\pi] 上の正規直交三角・指数関数系`,
                lhs: String.raw`\left\{\frac{1}{\sqrt{2\pi}},\;\frac{1}{\sqrt{\pi}}\cos nx,\;\frac{1}{\sqrt{\pi}}\sin nx\right\}`,
                rhs: String.raw`\left\{\frac{1}{\sqrt{2\pi}}e^{inx}\right\}_{n\in\mathbb{Z}}`,
                full: String.raw`\frac{1}{\sqrt{2\pi}},\;\frac{1}{\sqrt{\pi}}\cos nx,\;\frac{1}{\sqrt{\pi}}\sin nx\;(n=1,2,\dots)\quad\text{および}\quad \frac{1}{\sqrt{2\pi}}e^{inx}\;(n=0,\pm 1,\pm 2,\dots)`,
                hint: String.raw`$\int_{-\pi}^{\pi} 1^2\,dx=2\pi$ 而 $\int_{-\pi}^{\pi}\cos^2 nx\,dx=\pi$，这就是傅里叶级数首项写作 $\frac{a_0}{2}$ 的原因。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§2',
        title: String.raw`フーリエ級数`,
        pdfPage: 32,
        examStatus: 'must',
        examNote: String.raw`两校必考核心：实/复形式展开、奇偶延拓、任意区间展开及用帕塞瓦尔等式求无穷级数和均为超高频考点。`,
        items: [
          {
            code: '2.1',
            title: String.raw`区間 $[-\pi,\pi]$ のフーリエ級数（実数形・複素数形）`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：熟记实系数 $a_n,b_n$ 与复系数 $c_n$ 的互化关系；对周期 $2\pi$ 函数积分区间可平移至 $[d,d+2\pi]$。`,
            summary: String.raw`在 $[-\pi,\pi]$ 上分段光滑的函数 $f(x)$ 可按三角函数系 $\{\cos nx,\sin nx\}$ 或复指数系 $\{e^{inx}\}$ 展开为傅里叶级数。对周期为 $2\pi$ 的函数，积分区间 $[-\pi,\pi]$ 可任意替换为 $[d,d+2\pi]$。`,
            formulas: [
              {
                eqNum: '(4.43)',
                name: String.raw`区間 [-\pi,\pi] のフーリエ級数展開`,
                lhs: String.raw`f(x)`,
                rhs: String.raw`\frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx) = \sum_{n=-\infty}^{\infty}c_n e^{inx}`,
                full: String.raw`f(x) = \frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx) = \sum_{n=-\infty}^{\infty}c_n e^{inx}`,
                hint: String.raw`在第一类间断点处，级数收敛于左右极限的平均值 $\frac{1}{2}[f(x+0)+f(x-0)]$（狄利克雷定理）。`
              },
              {
                eqNum: '(4.44)',
                name: String.raw`フーリエ係数公式（実・複素）`,
                lhs: String.raw`a_n,\;b_n,\;c_n`,
                rhs: String.raw`\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\cos nx\,dx,\;\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\sin nx\,dx,\;\frac{1}{2\pi}\int_{-\pi}^{\pi}f(x)e^{-inx}\,dx`,
                full: String.raw`a_n = \frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\cos nx\,dx,\quad b_n = \frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\sin nx\,dx \;(n=0,1,2,\dots),\quad c_n = \frac{1}{2\pi}\int_{-\pi}^{\pi}f(x)e^{-inx}\,dx \;(n=0,\pm 1,\pm 2,\dots),\quad c_n=\frac{1}{2}(a_n-ib_n),\;\overline{c_n}=c_{-n}`,
                hint: String.raw`复指数系数积分号内指数为负号 $e^{-inx}$；算 $a_0$ 别忘系数也是 $\frac{1}{\pi}$（因级数中已写了 $\frac{a_0}{2}$）。`
              }
            ]
          },
          {
            code: '2.2',
            title: String.raw`偶関数・奇関数のフーリエ級数（2.2.1・2.2.2）`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：半区间 $[0,\pi]$ 展开（余弦/正弦级数）在解热传导/波动 PDE 时天天用。`,
            summary: String.raw`在 $[-\pi,\pi]$ 上，偶函数仅含余弦项（$b_n=0$），奇函数仅含正弦项（$a_n=0$），积分均可折半到 $[0,\pi]$ 并乘 $2$。`,
            formulas: [
              {
                eqNum: '(4.45)',
                name: String.raw`偶関数のフーリエ余弦級数（2.2.1）`,
                lhs: String.raw`f(x)`,
                rhs: String.raw`\frac{a_0}{2}+\sum_{n=1}^{\infty}a_n\cos nx,\quad a_n=\frac{2}{\pi}\int_0^\pi f(x)\cos nx\,dx`,
                full: String.raw`f(x) = \frac{a_0}{2}+\sum_{n=1}^{\infty}a_n\cos nx,\qquad a_n = \frac{2}{\pi}\int_0^\pi f(x)\cos nx\,dx`,
                hint: String.raw`适用于 $f(-x)=f(x)$ 或半区间偶延拓（对应 Neumann 齐次边界条件 $u_x=0$）。`
              },
              {
                eqNum: '(4.46)',
                name: String.raw`奇関数のフーリエ正弦級数（2.2.2）`,
                lhs: String.raw`f(x)`,
                rhs: String.raw`\sum_{n=1}^{\infty}b_n\sin nx,\quad b_n=\frac{2}{\pi}\int_0^\pi f(x)\sin nx\,dx`,
                full: String.raw`f(x) = \sum_{n=1}^{\infty}b_n\sin nx,\qquad b_n = \frac{2}{\pi}\int_0^\pi f(x)\sin nx\,dx`,
                hint: String.raw`适用于 $f(-x)=-f(x)$ 或半区间奇延拓（对应 Dirichlet 齐次边界条件 $u=0$）。`
              }
            ]
          },
          {
            code: '2.3',
            title: String.raw`区間 $[-l,l]$ のフーリエ級数`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：一般周期 $2l$ 的傅里叶展开，考题极常取 $l=1$ 或 $l=L$。`,
            summary: String.raw`将 $[-\pi,\pi]$ 伸缩到任意对称区间 $[-l,l]$（周期 $2l$），只需把 $x$ 换为 $\frac{\pi x}{l}$，积分前系数 $\frac{1}{\pi}$ 换为 $\frac{1}{l}$。`,
            formulas: [
              {
                eqNum: '(4.47)',
                name: String.raw`区間 [-l,l] のフーリエ級数展開`,
                lhs: String.raw`f(x)`,
                rhs: String.raw`\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos\frac{n\pi x}{l}+b_n\sin\frac{n\pi x}{l}\right) = \sum_{n=-\infty}^{\infty}c_n e^{in\pi x/l}`,
                full: String.raw`f(x) = \frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos\frac{n\pi x}{l}+b_n\sin\frac{n\pi x}{l}\right) = \sum_{n=-\infty}^{\infty}c_n e^{in\pi x/l}`,
                hint: String.raw`令 $l=\pi$ 即退化回 (4.43)；在 $[0,l]$ 做奇/偶延拓时同理把 $\pi$ 换为 $l$。`
              },
              {
                eqNum: '(4.48)',
                name: String.raw`区間 [-l,l] のフーリエ係数`,
                lhs: String.raw`a_n,\;b_n,\;c_n`,
                rhs: String.raw`\frac{1}{l}\int_{-l}^{l}f(x)\cos\frac{n\pi x}{l}\,dx,\;\frac{1}{l}\int_{-l}^{l}f(x)\sin\frac{n\pi x}{l}\,dx,\;\frac{1}{2l}\int_{-l}^{l}f(x)e^{-in\pi x/l}\,dx`,
                full: String.raw`a_n = \frac{1}{l}\int_{-l}^{l}f(x)\cos\frac{n\pi x}{l}\,dx,\qquad b_n = \frac{1}{l}\int_{-l}^{l}f(x)\sin\frac{n\pi x}{l}\,dx,\qquad c_n = \frac{1}{2l}\int_{-l}^{l}f(x)e^{-in\pi x/l}\,dx`,
                hint: String.raw`半区间 $[0,l]$ 的余弦/正弦级数系数前因子为 $\frac{2}{l}$。`
              }
            ]
          },
          {
            code: '2.4',
            title: String.raw`区間 $[a,b]$ のフーリエ級数`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：非对称区间 $[a,b]$ 只需以中点 $c=\frac{a+b}{2}$ 和周期 $d=b-a$ 做平移伸缩。`,
            summary: String.raw`在任意有限区间 $[a,b]$ 上，记中点 $c=\frac{a+b}{2}$、区间长度 $d=b-a$，即可将函数按周期 $d$ 展开。`,
            formulas: [
              {
                eqNum: '(4.49)',
                name: String.raw`任意区間 [a,b] のフーリエ級数`,
                lhs: String.raw`f(x)`,
                rhs: String.raw`\frac{a_0}{2}+\sum_{n=1}^{\infty}a_n\cos\!\left(2n\pi\frac{x-c}{d}\right)+\sum_{n=1}^{\infty}b_n\sin\!\left(2n\pi\frac{x-c}{d}\right)`,
                full: String.raw`f(x) = \frac{a_0}{2}+\sum_{n=1}^{\infty}a_n\cos\!\left(2n\pi\frac{x-c}{d}\right)+\sum_{n=1}^{\infty}b_n\sin\!\left(2n\pi\frac{x-c}{d}\right) \qquad \left(c=\frac{a+b}{2},\; d=b-a\right)`,
                hint: String.raw`令 $t=x-c$ 且 $l=d/2$ 即化归为 (4.47)。`
              },
              {
                eqNum: '(4.50)',
                name: String.raw`任意区間 [a,b] のフーリエ係数`,
                lhs: String.raw`a_n,\;b_n`,
                rhs: String.raw`\frac{2}{d}\int_a^b f(x)\cos\!\left(2n\pi\frac{x-c}{d}\right)dx,\;\frac{2}{d}\int_a^b f(x)\sin\!\left(2n\pi\frac{x-c}{d}\right)dx`,
                full: String.raw`a_n = \frac{2}{d}\int_a^b f(x)\cos\!\left(2n\pi\frac{x-c}{d}\right)dx,\qquad b_n = \frac{2}{d}\int_a^b f(x)\sin\!\left(2n\pi\frac{x-c}{d}\right)dx`,
                hint: String.raw`因 $d=2l$，前系数 $\frac{1}{l}=\frac{2}{d}$。`
              }
            ]
          },
          {
            code: '2.5',
            title: String.raw`パーシバルの等式（フーリエ級数）`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：求 $\sum \frac{1}{n^2}$、$\sum \frac{1}{n^4}$、$\sum \frac{1}{(2n-1)^4}$ 等级数和的必杀技！`,
            summary: String.raw`周期 $2\pi$ 的分段光滑函数的能量（均方积分）等于其傅里叶系数的平方和（勾股定理在函数空间的推广）。`,
            formulas: [
              {
                eqNum: '(4.51)',
                name: String.raw`フーリエ級数のパーシバルの等式`,
                lhs: String.raw`\frac{1}{\pi}\int_{-\pi}^{\pi}|f(x)|^2\,dx`,
                rhs: String.raw`\frac{a_0^2}{2}+\sum_{n=1}^{\infty}(a_n^2+b_n^2) = 2\sum_{n=-\infty}^{\infty}|c_n|^2`,
                full: String.raw`\frac{1}{\pi}\int_{-\pi}^{\pi}|f(x)|^2\,dx = \frac{a_0^2}{2}+\sum_{n=1}^{\infty}(a_n^2+b_n^2) = 2\sum_{n=-\infty}^{\infty}|c_n|^2`,
                hint: String.raw`一般区间 $[-l,l]$ 时把左端 $\frac{1}{\pi}\int_{-\pi}^{\pi}$ 换为 $\frac{1}{l}\int_{-l}^{l}$；特别留意首项是 $\frac{a_0^2}{2}$ 而非 $\frac{a_0^2}{4}$！`
              }
            ]
          }
        ]
      },
      {
        secCode: '§3',
        title: String.raw`フーリエ積分`,
        pdfPage: 33,
        examStatus: 'must',
        examNote: String.raw`两校必考核心：傅里叶变换定义（务必看清考题给的 $\frac{1}{\sqrt{2\pi}}$ 系数约定！）、卷积、帕塞瓦尔等式与微分/缩放/频移性质。`,
        items: [
          {
            code: '3.1',
            title: String.raw`フーリエ変換`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：本书采用对称（酉）归一化因子 $\frac{1}{\sqrt{2\pi}}$，考试若题目另给定义请按题目系数调整。`,
            summary: String.raw`设 $f(x)$ 在 $(-\infty,\infty)$ 上分段光滑且绝对可积 $\int_{-\infty}^\infty |f(x)|\,dx<\infty$，定义傅里叶变换 $F(\omega)=\mathcal{F}[f(x)]$。`,
            formulas: [
              {
                eqNum: '(4.52)',
                name: String.raw`フーリエ変換の定義（対称型）`,
                lhs: String.raw`F(\omega) = \mathcal{F}[f(x)]`,
                rhs: String.raw`\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty}f(x)e^{-i\omega x}\,dx`,
                full: String.raw`\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty}f(x)e^{-i\omega x}\,dx = F(\omega)`,
                hint: String.raw`常见替代约定还有：① 正变换无因子、逆变换带 $\frac{1}{2\pi}$；② 正变换带 $\frac{1}{2\pi}$、逆变换无因子；③ 指数写 $e^{\mp 2\pi i\omega x}$ 均无前因子。`
              }
            ]
          },
          {
            code: '3.2',
            title: String.raw`フーリエ逆変換`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：在连续点左端为 $f(x)$，常用于借傅里叶变换反演计算定积分。`,
            summary: String.raw`称 $\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty}F(\omega)e^{ix\omega}\,d\omega$ 为 $F(\omega)$ 的傅里叶逆变换 $\mathcal{F}^{-1}[F(\omega)]$，在连续点处还原 $f(x)$，在跳跃间断点处收敛于左右极限均值。`,
            formulas: [
              {
                eqNum: '(4.53)',
                name: String.raw`フーリエ逆変換公式（反転公式）`,
                lhs: String.raw`\frac{1}{2}\bigl[f(x+0)+f(x-0)\bigr]`,
                rhs: String.raw`\frac{1}{\sqrt{2\pi}}\lim_{T\to\infty}\int_{-T}^{T}F(\omega)e^{ix\omega}\,d\omega`,
                full: String.raw`\frac{1}{2}\bigl[f(x+0)+f(x-0)\bigr] = \frac{1}{\sqrt{2\pi}}\lim_{T\to\infty}\int_{-T}^{T}F(\omega)e^{ix\omega}\,d\omega`,
                hint: String.raw`对称约定下，正逆变换仅差指数正负号：$e^{-i\omega x}$ 与 $e^{+ix\omega}$。`
              }
            ]
          },
          {
            code: '3.3',
            title: String.raw`フーリエ余弦変換・正弦変換`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：半无限区间 $x\in(0,\infty)$ 上的 PDE 与积分计算工具，正逆变换完全同形。`,
            summary: String.raw`对偶函数/奇函数或半无限域 $[0,\infty)$ 上的函数，傅里叶变换退化为余弦变换 $F_c(\omega)$ 与正弦变换 $F_s(\omega)$，且二者均为自反变换（逆变换公式同形）。`,
            formulas: [
              {
                eqNum: '(4.54)',
                name: String.raw`フーリエ余弦変換`,
                lhs: String.raw`F_c(\omega)`,
                rhs: String.raw`\sqrt{\frac{2}{\pi}}\int_0^\infty f(x)\cos\omega x\,dx`,
                full: String.raw`F_c(\omega) = \sqrt{\frac{2}{\pi}}\int_0^\infty f(x)\cos\omega x\,dx`,
                hint: String.raw`逆变换同形：$f(x)=\sqrt{\frac{2}{\pi}}\int_0^\infty F_c(\omega)\cos\omega x\,d\omega$。`
              },
              {
                eqNum: '(4.55)',
                name: String.raw`フーリエ正弦変換`,
                lhs: String.raw`F_s(\omega)`,
                rhs: String.raw`\sqrt{\frac{2}{\pi}}\int_0^\infty f(x)\sin\omega x\,dx`,
                full: String.raw`F_s(\omega) = \sqrt{\frac{2}{\pi}}\int_0^\infty f(x)\sin\omega x\,dx`,
                hint: String.raw`逆变换同形：$f(x)=\sqrt{\frac{2}{\pi}}\int_0^\infty F_s(\omega)\sin\omega x\,d\omega$。`
              }
            ]
          },
          {
            code: '3.4',
            title: String.raw`たたみ込み（重畳）定理`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：注意对称归一化下右边多出因子 $\sqrt{2\pi}$！解全实轴热传导/Fredholm 卷积积分方程必用。`,
            summary: String.raw`全实轴上的卷积满足交换律；在对称型傅里叶变换 (4.52) 约定下，卷积的傅里叶变换等于频谱乘积再乘 $\sqrt{2\pi}$。`,
            formulas: [
              {
                eqNum: '(4.56)',
                name: String.raw`フーリエ解析のたたみ込み（合成積）`,
                lhs: String.raw`(f*g)(x)`,
                rhs: String.raw`\int_{-\infty}^{\infty}f(x-y)g(y)\,dy = \int_{-\infty}^{\infty}f(y)g(x-y)\,dy`,
                full: String.raw`(f*g)(x) = \int_{-\infty}^{\infty}f(x-y)g(y)\,dy = \int_{-\infty}^{\infty}f(y)g(x-y)\,dy`,
                hint: String.raw`与拉普拉斯卷积不同，这里积分限是 $(-\infty,\infty)$。`
              },
              {
                eqNum: '(4.57)',
                name: String.raw`フーリエ変換のたたみ込み定理`,
                lhs: String.raw`\mathcal{F}[(f*g)(x)]`,
                rhs: String.raw`\sqrt{2\pi}\,F(\omega)G(\omega)`,
                full: String.raw`\mathcal{F}[(f*g)(x)] = \mathcal{F}\!\left[\int_{-\infty}^{\infty}f(x-y)g(y)\,dy\right] = \sqrt{2\pi}\,F(\omega)G(\omega)`,
                hint: String.raw`若题目采用无 $\frac{1}{\sqrt{2\pi}}$ 的正变换定义 $F(\omega)=\int f e^{-i\omega x}dx$，则卷积定理无 $\sqrt{2\pi}$ 因子。`
              }
            ]
          },
          {
            code: '3.5',
            title: String.raw`パーシバルの等式（プランシュレルの定理）`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：极高频定积分计算技巧（例如计算 $\int_{-\infty}^\infty \frac{\sin^2 x}{x^2}\,dx$ 或 $\int_{-\infty}^\infty \frac{dx}{(x^2+a^2)^2}$）。`,
            summary: String.raw`对称型傅里叶变换是 $L^2(\mathbb{R})$ 上的保范（酉）算子，时域能量与频域能量完全相等。`,
            formulas: [
              {
                eqNum: '(4.58)',
                name: String.raw`フーリエ変換のパーシバルの等式`,
                lhs: String.raw`\int_{-\infty}^{\infty}|f(x)|^2\,dx`,
                rhs: String.raw`\int_{-\infty}^{\infty}|F(\omega)|^2\,d\omega`,
                full: String.raw`\int_{-\infty}^{\infty}|f(x)|^2\,dx = \int_{-\infty}^{\infty}|F(\omega)|^2\,d\omega`,
                hint: String.raw`推广内积形式：$\int_{-\infty}^{\infty}f(x)\overline{g(x)}\,dx = \int_{-\infty}^{\infty}F(\omega)\overline{G(\omega)}\,d\omega$。`
              }
            ]
          },
          {
            code: '3.6',
            title: String.raw`フーリエ変換の諸公式（i〜vii）`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：缩放绝对值 $\frac{1}{|a|}$、平移与频移符号、微分乘 $(i\omega)^n$ 与乘 $x^n$ 化求导全部必背。`,
            summary: String.raw`设 $\mathcal{F}[f(x)]=F(\omega),\;\mathcal{F}[g(x)]=G(\omega)$，汇总线性性、尺度缩放、频移、时移、微分法则、乘幂法则与反转法则。`,
            formulas: [
              {
                eqNum: '(4.59)',
                name: String.raw`線形性`,
                lhs: String.raw`\mathcal{F}[af(x)+bg(x)]`,
                rhs: String.raw`aF(\omega)+bG(\omega) \quad (a,b:\text{定数})`,
                full: String.raw`\mathcal{F}[af(x)+bg(x)] = aF(\omega)+bG(\omega) \quad (a,b:\text{定数})`,
                hint: String.raw`傅里叶正逆变换均为线性算子。`
              },
              {
                eqNum: '(4.60)',
                name: String.raw`拡大・縮小則（スケーリング）`,
                lhs: String.raw`\mathcal{F}[f(ax)]`,
                rhs: String.raw`\frac{1}{|a|}F\!\left(\frac{\omega}{a}\right)`,
                full: String.raw`\mathcal{F}[f(ax)] = \frac{1}{|a|}F\!\left(\frac{\omega}{a}\right)`,
                hint: String.raw`注意分母带绝对值 $|a|$（当 $a<0$ 时积分上下限翻转产生负号相互抵消）。`
              },
              {
                eqNum: '(4.61)',
                name: String.raw`周波数シフト（変調定理）`,
                lhs: String.raw`\mathcal{F}[e^{iax}f(x)]`,
                rhs: String.raw`F(\omega-a)`,
                full: String.raw`\mathcal{F}[e^{iax}f(x)] = F(\omega-a)`,
                hint: String.raw`积分核 $e^{iax}e^{-i\omega x}=e^{-i(\omega-a)x}$，一眼看出是 $\omega-a$。`
              },
              {
                eqNum: '(4.62)',
                name: String.raw`空間・時間シフト`,
                lhs: String.raw`\mathcal{F}[f(x+a)]`,
                rhs: String.raw`e^{ia\omega}F(\omega)`,
                full: String.raw`\mathcal{F}[f(x+a)] = e^{ia\omega}F(\omega)`,
                hint: String.raw`若是右移 $f(x-a)$，则对应 $e^{-ia\omega}F(\omega)$。`
              },
              {
                eqNum: '(4.63)',
                name: String.raw`導関数のフーリエ変換`,
                lhs: String.raw`\mathcal{F}[f^{(n)}(x)]`,
                rhs: String.raw`(i\omega)^n F(\omega) \quad (n=1,2,\dots)`,
                full: String.raw`\mathcal{F}[f^{(n)}(x)] = (i\omega)^n F(\omega) \quad (n=1,2,\dots)`,
                hint: String.raw`假设 $f^{(k)}(x)\to 0\;(x\to\pm\infty)$，分部积分即得；解全空间 PDE 时把 $\frac{\partial^2}{\partial x^2}$ 直接变 $-\omega^2$！`
              },
              {
                eqNum: '(4.64)',
                name: String.raw`x のべき乗のフーリエ変換`,
                lhs: String.raw`\mathcal{F}[x^n f(x)]`,
                rhs: String.raw`i^n \frac{d^n F(\omega)}{d\omega^n} \quad (n=1,2,\dots)`,
                full: String.raw`\mathcal{F}[x^n f(x)] = i^n \frac{d^n F(\omega)}{d\omega^n} \quad (n=1,2,\dots)`,
                hint: String.raw`因 $\frac{d}{d\omega}e^{-i\omega x}=-ix e^{-i\omega x}$，故 $x e^{-i\omega x}=i\frac{d}{d\omega}e^{-i\omega x}$；另记反转性质 (vii) $\mathcal{F}[f(-x)]=F(-\omega)$。`
              }
            ]
          },
          {
            code: '3.7',
            title: String.raw`フーリエ変換の例（デルタ関数とべき乗）`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：广义函数 $\delta(x)$ 与常数 $1$ 的互换关系极常考；同时记住教材附注的 3 种替代归一化写法。`,
            summary: String.raw`在超函数意义下，令 $\delta(x)=\lim_{n\to\infty}\sqrt{\frac{n}{\pi}}e^{-nx^2}$，狄拉克 $\delta$ 函数与常数 $1$ 互为傅里叶变换对。教材附注指出另三种常见定义：$(1,\frac{1}{2\pi})$、$(\frac{1}{2\pi},1)$ 以及频率制 $e^{\mp 2\pi i\omega x}$。`,
            formulas: [
              {
                eqNum: '(4.65)',
                name: String.raw`デルタ関数・定数・べき乗のフーリエ変換`,
                lhs: String.raw`\mathcal{F}[\delta^{(n)}(x)],\;\mathcal{F}[x^n]`,
                rhs: String.raw`\frac{1}{\sqrt{2\pi}}(i\omega)^n,\;\sqrt{2\pi}\,i^n\delta^{(n)}(\omega)`,
                full: String.raw`\mathcal{F}[\delta(x)] = \frac{1}{\sqrt{2\pi}},\quad \mathcal{F}[\delta^{(n)}(x)] = \frac{1}{\sqrt{2\pi}}(i\omega)^n;\qquad \mathcal{F}[1] = \sqrt{2\pi}\,\delta(\omega),\quad \mathcal{F}[x^n] = \sqrt{2\pi}\,i^n\delta^{(n)}(\omega) \quad (n=0,1,\dots)`,
                hint: String.raw`结合高斯积分 $\mathcal{F}[e^{-ax^2}]=\frac{1}{\sqrt{2a}}e^{-\omega^2/(4a)}$ 与 $\mathcal{F}[e^{-a|x|}]=\sqrt{\frac{2}{\pi}}\frac{a}{\omega^2+a^2}$ 一起记忆效果最佳。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§4',
        title: String.raw`偏微分方程式の解法`,
        pdfPage: 36,
        examStatus: 'must',
        examNote: String.raw`两校必考核心：结合《数学I》第3编，用傅里叶级数（有限区间）或傅里叶变换（全实轴/半实轴）求解热传导、波动、拉普拉斯方程。`,
        items: [
          {
            code: '4.1',
            title: String.raw`フーリエ解析・ラプラス変換による偏微分方程式の解法`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：有限区间用分离变量+傅里叶级数；全空间 $x\in(-\infty,\infty)$ 对 $x$ 做傅里叶变换化成关于 $t$ 的 ODE。`,
            summary: String.raw`线性常系数偏微分方程可通过傅里叶级数、傅里叶变换、拉普拉斯变换及格林函数（Green 関数）等方法求解（详参《数学I》第3编）。特别地，对全实轴热传导方程 $u_t = \kappa u_{xx}$ 关于 $x$ 取傅里叶变换立得 $\hat{u}_t = -\kappa\omega^2\hat{u}$，解出后再利用卷积定理即得高斯热核解。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`フーリエ変換による偏微分方程式の降階原理`,
                lhs: String.raw`\mathcal{F}_x\!\left[\frac{\partial^2 u}{\partial x^2}\right]`,
                rhs: String.raw`-\omega^2 \hat{u}(\omega,t)`,
                full: String.raw`\hat{u}(\omega,t)=\mathcal{F}_x[u(x,t)] \implies \mathcal{F}_x\!\left[\frac{\partial^k u}{\partial x^k}\right] = (i\omega)^k \hat{u}(\omega,t)`,
                hint: String.raw`空间导数变代数乘法 $(i\omega)^k$，把 PDE 降为仅含时间 $t$ 的 ODE 后再逆变换或套卷积定理。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§5',
        title: String.raw`積分方程式の解法`,
        pdfPage: 36,
        examStatus: 'must',
        examNote: String.raw`两校必考核心：重点掌握卷积型（拉普拉斯/傅里叶变换）、退化核型（化线性方程组）及逐次近似法（诺依曼级数）。`,
        items: [
          {
            code: '5.1',
            title: String.raw`フーリエ解析・ラプラス変換・逐次近似による積分方程式の解法`,
            examStatus: 'must',
            examNote: String.raw`两校必考核心：看见 $\int_0^t K(t-\tau)y(\tau)\,d\tau$ 用拉普拉斯卷积；看见 $\int_{-\infty}^\infty K(x-y)f(y)\,dy$ 用傅里叶卷积。`,
            summary: String.raw`常见积分方程（Volterra 型与 Fredholm 型）按核函数特征分类处理：① 差核 $K(t-\tau)$ 用拉普拉斯或傅里叶卷积定理化为代数方程；② 退化核 $\sum a_i(x)b_i(y)$ 化为有限维线性代数方程组；③ 一般情形可用逐次近似法构造诺依曼（Neumann）级数解。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`畳み込み型積分方程式の変換解法`,
                lhs: String.raw`y(t) = h(t) + \int_0^t K(t-\tau)y(\tau)\,d\tau`,
                rhs: String.raw`Y(s) = \frac{H(s)}{1-K(s)}`,
                full: String.raw`y(t)=h(t)+\int_0^t K(t-\tau)y(\tau)\,d\tau \;\xleftrightarrow{\mathcal{L}}\; Y(s)=\frac{H(s)}{1-K(s)}`,
                hint: String.raw`全实轴 Fredholm 卷积型 $f(x)=g(x)+\int_{-\infty}^\infty K(x-y)f(y)\,dy$ 同理用傅里叶卷积解得 $F(\omega)=\frac{G(\omega)}{1-\sqrt{2\pi}\hat{K}(\omega)}$。`
              }
            ]
          }
        ]
      }
    ]
  },
  {
    chapterId: 'ch4-3',
    book: '数学II',
    module: 'M4',
    pdf: '演習_大学院入試問題_数学II_文字版.pdf',
    chapterTitle: String.raw`4編 第3章 特殊関数`,
    sections: [
      {
        secCode: '§1',
        title: String.raw`べき級数による常微分方程式の解法`,
        pdfPage: 69,
        examStatus: 'optional',
        examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式（偶考常点幂级数展开或简单 Frobenius 指标方程）。`,
        items: [
          {
            code: '1.1',
            title: String.raw`正則点（通常点）と特異点`,
            examStatus: 'optional',
            examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式。`,
            summary: String.raw`若函数在 $x=a$ 邻域可展为 $x-a$ 的幂级数，则称其在 $x=a$ 解析。在线性微分方程中，若系数 $P_1,\dots,P_n$ 及右端 $X(x)$ 在 $x=a$ 均解析，称 $x=a$ 为正則点（通常点），否则称特異点。`,
            formulas: [
              {
                eqNum: '(4.66)',
                name: String.raw`n階線形常微分方程式の標準形`,
                lhs: String.raw`y^{(n)} + P_1(x)y^{(n-1)} + \cdots + P_{n-1}(x)y' + P_n(x)y`,
                rhs: String.raw`X(x)`,
                full: String.raw`y^{(n)} + P_1(x)y^{(n-1)} + \cdots + P_{n-1}(x)y' + P_n(x)y = X(x)`,
                hint: String.raw`判断奇点前务必先将最高阶导数系数化为 $1$。`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`正則点をもつ場合`,
            examStatus: 'optional',
            examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式：最基础的待定系数递推法。`,
            summary: String.raw`在正则点 $x=a$ 附近，直接设解为泰勒幂级数并代入方程，比较同次幂系数求得递推关系以确定 $C_n$。`,
            formulas: [
              {
                eqNum: '(4.67)',
                name: String.raw`正則点まわりのべき級数解`,
                lhs: String.raw`y`,
                rhs: String.raw`\sum_{n=0}^{\infty} C_n (x-a)^n`,
                full: String.raw`y = \sum_{n=0}^{\infty} C_n (x-a)^n`,
                hint: String.raw`把 $y,y',y''$ 的级数求和指标对齐到同一幂次 $(x-a)^k$ 即可读出系数递推式。`
              }
            ]
          },
          {
            code: '1.3',
            title: String.raw`確定特異点をもつ場合（1.3.1・1.3.2）`,
            examStatus: 'optional',
            examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式：了解确定奇点定义与 Frobenius 级数形式即可。`,
            summary: String.raw`对齐次线性方程 (4.68)，虽有系数在 $x=a$ 不解析，但若 $(x-a)P_1(x),(x-a)^2 P_2(x),\dots,(x-a)^n P_n(x)$ 均在 $x=a$ 解析，称 $x=a$ 为確定特異点（正則特異点），可设 Frobenius 级数解并由决定方程求指标 $\lambda$ 及系数 $C_n$。`,
            formulas: [
              {
                eqNum: '(4.68)',
                name: String.raw`斉次線形常微分方程式`,
                lhs: String.raw`y^{(n)} + P_1(x)y^{(n-1)} + \cdots + P_{n-1}(x)y' + P_n(x)y`,
                rhs: String.raw`0`,
                full: String.raw`y^{(n)} + P_1(x)y^{(n-1)} + \cdots + P_{n-1}(x)y' + P_n(x)y = 0`,
                hint: String.raw`二阶情形只需验证 $(x-a)P_1(x)$ 与 $(x-a)^2 P_2(x)$ 在 $x=a$ 解析即可判定确定奇点。`
              },
              {
                eqNum: '(4.69)',
                name: String.raw`フロベニウス級数解（確定特異点まわり）`,
                lhs: String.raw`y`,
                rhs: String.raw`(x-a)^\lambda \sum_{n=0}^{\infty} C_n (x-a)^n \quad (C_0\neq 0)`,
                full: String.raw`y = (x-a)^\lambda \sum_{n=0}^{\infty} C_n (x-a)^n \quad (C_0\neq 0)`,
                hint: String.raw`代入方程令最低次幂系数为零得关于 $\lambda$ 的决定（指标）方程。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§2',
        title: String.raw`ガウス, クンメルの微分方程式と超幾何関数, 合流型超幾何関数`,
        pdfPage: 69,
        examStatus: 'skip',
        examNote: String.raw`可战略省略：两校不考。`,
        items: [
          {
            code: '2.1',
            title: String.raw`超幾何関数（ガウスの超幾何微分方程式）`,
            examStatus: 'skip',
            examNote: String.raw`可战略省略：两校不考。`,
            summary: String.raw`高斯超几何方程具有三个确定奇点 $0,1,\infty$，其标准级数解称为超几何函数 $F(\alpha,\beta,\gamma;x)$。以下列出 $x=0$ 与 $x=1$ 附近非整数参数情形的通解形式。`,
            formulas: [
              {
                eqNum: '(4.70)',
                name: String.raw`ガウスの超幾何微分方程式`,
                lhs: String.raw`x(1-x)\frac{d^2 y}{dx^2} + \{\gamma - (\alpha+\beta+1)x\}\frac{dy}{dx} - \alpha\beta y`,
                rhs: String.raw`0`,
                full: String.raw`x(1-x)\frac{d^2 y}{dx^2} + \{\gamma - (\alpha+\beta+1)x\}\frac{dy}{dx} - \alpha\beta y = 0 \quad (\alpha,\beta,\gamma:\text{定数})`,
                hint: String.raw`战略跳过项，仅作文献查阅参考。`
              },
              {
                eqNum: '(4.71)',
                name: String.raw`超幾何関数（超幾何級数）`,
                lhs: String.raw`F(\alpha,\beta,\gamma;x)`,
                rhs: String.raw`\sum_{k=0}^{\infty}\frac{\alpha(\alpha+1)\cdots(\alpha+k-1)\beta(\beta+1)\cdots(\beta+k-1)}{k!\,\gamma(\gamma+1)\cdots(\gamma+k-1)}x^k`,
                full: String.raw`F(\alpha,\beta,\gamma;x) = \sum_{k=0}^{\infty}\frac{\alpha(\alpha+1)\cdots(\alpha+k-1)\beta(\beta+1)\cdots(\beta+k-1)}{k!\,\gamma(\gamma+1)\cdots(\gamma+k-1)}x^k \quad (\gamma\neq 0,-1,-2,\dots)`,
                hint: String.raw`$k=0$ 项约定为 $1$；收敛半径为 $|x|<1$。`
              },
              {
                eqNum: '(4.72)',
                name: String.raw`超幾何微分方程式の一般解（|x|<1, γ ∉ Z）`,
                lhs: String.raw`y`,
                rhs: String.raw`c_1 F(\alpha,\beta,\gamma;x) + c_2 x^{1-\gamma}F(\alpha-\gamma+1,\beta-\gamma+1,2-\gamma;x)`,
                full: String.raw`y = c_1 F(\alpha,\beta,\gamma;x) + c_2 x^{1-\gamma}F(\alpha-\gamma+1,\beta-\gamma+1,2-\gamma;x) \quad (|x|<1,\; \gamma\notin\mathbb{Z})`,
                hint: String.raw`对应确定奇点 $x=0$ 的两个指标 $\lambda_1=0,\;\lambda_2=1-\gamma$。`
              },
              {
                eqNum: '(4.73)',
                name: String.raw`超幾何微分方程式の一般解（|1-x|<1）`,
                lhs: String.raw`y`,
                rhs: String.raw`c_1 F(\alpha,\beta,\alpha+\beta+1-\gamma;1-x) + c_2(1-x)^{\gamma-\alpha-\beta}F(\gamma-\beta,\gamma-\alpha,\gamma+1-\alpha-\beta;1-x)`,
                full: String.raw`y = c_1 F(\alpha,\beta,\alpha+\beta+1-\gamma;1-x) + c_2(1-x)^{\gamma-\alpha-\beta}F(\gamma-\beta,\gamma-\alpha,\gamma+1-\alpha-\beta;1-x) \quad (|1-x|<1,\; \alpha+\beta+1-\gamma\notin\mathbb{Z})`,
                hint: String.raw`对应确定奇点 $x=1$ 附近的展开通解。`
              }
            ]
          },
          {
            code: '2.2',
            title: String.raw`合流型超幾何関数（クンメルの微分方程式）`,
            examStatus: 'skip',
            examNote: String.raw`可战略省略：两校不考。`,
            summary: String.raw`将超几何方程的奇点 $x=1$ 与 $\infty$ 合流（令 $x\to x/\beta,\;\beta\to\infty$）即得库默尔合流型超几何方程与合流型超几何函数 $F(\alpha,\gamma;x)$。`,
            formulas: [
              {
                eqNum: '(4.74)',
                name: String.raw`クンメルの合流型超幾何微分方程式`,
                lhs: String.raw`x\frac{d^2 y}{dx^2} + (\gamma - x)\frac{dy}{dx} - \alpha y`,
                rhs: String.raw`0`,
                full: String.raw`x\frac{d^2 y}{dx^2} + (\gamma - x)\frac{dy}{dx} - \alpha y = 0 \quad (\alpha,\gamma:\text{定数})`,
                hint: String.raw`战略跳过项；拉盖尔方程为其特例 $\gamma=1$。`
              },
              {
                eqNum: '(4.75)',
                name: String.raw`合流型超幾何関数（クンメル級数）`,
                lhs: String.raw`F(\alpha,\gamma;x)`,
                rhs: String.raw`\lim_{\beta\to\infty}F(\alpha,\beta,\gamma;x/\beta) = \sum_{k=0}^{\infty}\frac{\alpha(\alpha+1)\cdots(\alpha+k-1)}{k!\,\gamma(\gamma+1)\cdots(\gamma+k-1)}x^k`,
                full: String.raw`F(\alpha,\gamma;x) = \lim_{\beta\to\infty}F(\alpha,\beta,\gamma;x/\beta) = \sum_{k=0}^{\infty}\frac{\alpha(\alpha+1)\cdots(\alpha+k-1)}{k!\,\gamma(\gamma+1)\cdots(\gamma+k-1)}x^k`,
                hint: String.raw`在全复平面收敛（整函数）。`
              },
              {
                eqNum: '(4.76)',
                name: String.raw`クンメル方程式の一般解（γ ∉ Z）`,
                lhs: String.raw`y`,
                rhs: String.raw`c_1 F(\alpha,\gamma;x) + c_2 x^{1-\gamma}F(\alpha+1-\gamma,2-\gamma;x)`,
                full: String.raw`y = c_1 F(\alpha,\gamma;x) + c_2 x^{1-\gamma}F(\alpha+1-\gamma,2-\gamma;x) \quad (\gamma\notin\mathbb{Z})`,
                hint: String.raw`$c_1,c_2$ 为任意常数。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§3',
        title: String.raw`ルジャンドルの微分方程式と球関数`,
        pdfPage: 71,
        examStatus: 'optional',
        examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式（认识方程、罗德里格公式、正交性与母函数即可）。`,
        items: [
          {
            code: '3.1',
            title: String.raw`ルジャンドル（球）関数`,
            examStatus: 'optional',
            examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式：不必背诵 (4.79)-(4.82) 的冗长级数，认识方程 (4.77) 即可。`,
            summary: String.raw`球坐标拉普拉斯方程分离变量导出勒让德微分方程 (4.77)。当 $\nu=n$ 为非负整数时，第一类勒让德函数 $P_n(x)$ 退化为 $n$ 次多项式（勒让德多项式），第二类 $Q_n(x)$ 在 $x=\pm 1$ 发散。`,
            formulas: [
              {
                eqNum: '(4.77)',
                name: String.raw`ルジャンドルの微分方程式`,
                lhs: String.raw`(x^2-1)\frac{d^2 y}{dx^2} + 2x\frac{dy}{dx} - \nu(\nu+1)y`,
                rhs: String.raw`0`,
                full: String.raw`(x^2-1)\frac{d^2 y}{dx^2} + 2x\frac{dy}{dx} - \nu(\nu+1)y = 0 \quad (\nu:\text{定数})`,
                hint: String.raw`也可写成自伴形式 $\frac{d}{dx}\bigl[(1-x^2)y'\bigr]+\nu(\nu+1)y=0$，一眼看出正交权重为 $1$。`
              },
              {
                eqNum: '(4.78)',
                name: String.raw`ルジャンドル方程式の一般解（|x|<1, ν 非整数）`,
                lhs: String.raw`y`,
                rhs: String.raw`c_1 p_\nu(x) + c_2 q_\nu(x) \quad (|x|<1,\; \nu\neq 0,1,2,\dots)`,
                full: String.raw`y = c_1 p_\nu(x) + c_2 q_\nu(x) \quad (|x|<1,\; \nu\neq 0,\text{正整数})`,
                hint: String.raw`分别为偶幂级数解 $p_\nu(x)$ 与奇幂级数解 $q_\nu(x)$ 的线性组合。`
              },
              {
                eqNum: '(4.79)',
                name: String.raw`偶・奇べき級数基本解 p_ν(x), q_ν(x)`,
                lhs: String.raw`p_\nu(x),\;q_\nu(x)`,
                rhs: String.raw`1+\sum_{k=1}^{\infty}\frac{(-1)^k \nu(\nu-2)\cdots(\nu-2k+2)(\nu+1)(\nu+3)\cdots(\nu+2k-1)}{(2k)!}x^{2k},\;x+\sum_{k=1}^{\infty}\frac{(-1)^k(\nu-1)(\nu-3)\cdots(\nu-2k+1)(\nu+2)(\nu+4)\cdots(\nu+2k)}{(2k+1)!}x^{2k+1}`,
                full: String.raw`p_\nu(x)=1+\sum_{k=1}^{\infty}\frac{(-1)^k\nu(\nu-2)\cdots(\nu-2k+2)(\nu+1)(\nu+3)\cdots(\nu+2k-1)}{(2k)!}x^{2k},\qquad q_\nu(x)=x+\sum_{k=1}^{\infty}\frac{(-1)^k(\nu-1)(\nu-3)\cdots(\nu-2k+1)(\nu+2)(\nu+4)\cdots(\nu+2k)}{(2k+1)!}x^{2k+1}`,
                hint: String.raw`无需背诵；当 $\nu$ 为非负整数时其中之一自动截断为多项式。`
              },
              {
                eqNum: '(4.80)',
                name: String.raw`ルジャンドル方程式の一般解（|x|<1, ν=n）`,
                lhs: String.raw`y`,
                rhs: String.raw`c_1 P_n(x) + c_2 Q_n(x) \quad (c_1,c_2:\text{定数})`,
                full: String.raw`y = c_1 P_n(x) + c_2 Q_n(x) \quad (|x|<1,\; \nu=n=0,1,2,\dots)`,
                hint: String.raw`物理问题要求 $[-1,1]$ 有界，故常舍去 $Q_n(x)$ 仅留多项式解 $P_n(x)$。`
              },
              {
                eqNum: '(4.81)',
                name: String.raw`第1種・第2種ルジャンドル関数の規格化定義`,
                lhs: String.raw`P_n(x),\;Q_n(x)`,
                rhs: String.raw`\begin{cases}p_n(x)/p_n(1) & (n\text{偶})\\ q_n(x)/q_n(1) & (n\text{奇})\end{cases},\;\begin{cases}q_n(x)p_n(1) & (n\text{偶})\\ -p_n(x)q_n(1) & (n\text{奇})\end{cases}`,
                full: String.raw`P_n(x)=\begin{cases}p_n(x)/p_n(1)&(n:\text{偶数})\\ q_n(x)/q_n(1)&(n:\text{奇数})\end{cases},\; Q_n(x)=\begin{cases}q_n(x)p_n(1)&(n:\text{偶数})\\ -p_n(x)q_n(1)&(n:\text{奇数})\end{cases},\; p_n(1)=(-1)^{n/2}\frac{2^n\{(n/2)!\}^2}{n!},\; q_n(1)=(-1)^{(n-1)/2}\frac{2^{n-1}\{((n-1)/2)!\}^2}{n!}`,
                hint: String.raw`归一化约定保证 $P_n(1)=1$；前几项为 $P_0=1,\;P_1=x,\;P_2=\frac{1}{2}(3x^2-1)$。`
              },
              {
                eqNum: '(4.82)',
                name: String.raw`|x|>1 における P_n(x), Q_n(x) の展開`,
                lhs: String.raw`P_n(x),\;Q_n(x)`,
                rhs: String.raw`\frac{(2n)!}{2^n(n!)^2}x^n\left\{1+\sum_{k=1}^{\lfloor n/2\rfloor}\frac{(-1)^k n(n-1)\cdots(n-2k+1)}{2\cdot 4\cdots(2k)(2n-1)\cdots(2n-2k+1)}x^{-2k}\right\},\;\frac{2^n(n!)^2}{(2n+1)!x^{n+1}}\left\{1+\sum_{k=1}^{\infty}\frac{(n+1)\cdots(n+2k)}{2^k k!(2n+3)\cdots(2n+2k+1)}\frac{1}{x^{2k}}\right\}`,
                full: String.raw`P_n(x)=\frac{(2n)!}{2^n(n!)^2}x^n\left\{1+\sum_{k=1}^{\lfloor n/2\rfloor}\frac{(-1)^k n(n-1)\cdots(n-2k+1)}{2\cdot 4\cdots(2k)(2n-1)(2n-3)\cdots(2n-2k+1)}x^{-2k}\right\},\qquad Q_n(x)=\frac{2^n(n!)^2}{(2n+1)!}\frac{1}{x^{n+1}}\left\{1+\sum_{k=1}^{\infty}\frac{(n+1)(n+2)\cdots(n+2k)}{2^k k!(2n+3)(2n+5)\cdots(2n+2k+1)}\frac{1}{x^{2k}}\right\}`,
                hint: String.raw`了解即可，无需背诵。`
              }
            ]
          },
          {
            code: '3.2',
            title: String.raw`ロドリグの公式・マーフィの公式`,
            examStatus: 'optional',
            examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式：罗德里格公式非常简洁，推荐顺手记住。`,
            summary: String.raw`勒让德多项式 $P_n(x)$ 可由罗德里格微分公式直接生成，也可通过超几何函数表示为墨菲（Murphy）公式。`,
            formulas: [
              {
                eqNum: '(4.83)',
                name: String.raw`ロドリグの公式`,
                lhs: String.raw`P_n(x)`,
                rhs: String.raw`\frac{1}{2^n n!}\frac{d^n}{dx^n}(x^2-1)^n`,
                full: String.raw`P_n(x) = \frac{1}{2^n n!}\frac{d^n}{dx^n}(x^2-1)^n`,
                hint: String.raw`用它配合分部积分 $n$ 次可极优雅地证明正交性 (4.85)。`
              },
              {
                eqNum: '(4.84)',
                name: String.raw`マーフィの公式`,
                lhs: String.raw`P_n(x)`,
                rhs: String.raw`F\!\left(n+1,-n,1;\frac{1-x}{2}\right) \quad (n=0,1,2,\dots)`,
                full: String.raw`P_n(x) = F\!\left(n+1,-n,1;\frac{1-x}{2}\right) \quad (n=0,\text{正整数})`,
                hint: String.raw`勒让德多项式的超几何函数表示，了解即可。`
              }
            ]
          },
          {
            code: '3.3',
            title: String.raw`直交性`,
            examStatus: 'optional',
            examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式：知道在 $[-1,1]$ 上带权 $1$ 正交且范数平方为 $\frac{2}{2n+1}$。`,
            summary: String.raw`勒让德多项式系 $\{P_n(x)\}$ 在区间 $[-1,1]$ 上关于权重 $1$ 构成正交多项式系。`,
            formulas: [
              {
                eqNum: '(4.85)',
                name: String.raw`ルジャンドル多項式の直交性`,
                lhs: String.raw`\int_{-1}^{1}P_m(x)P_n(x)\,dx`,
                rhs: String.raw`\frac{2}{2n+1}\delta_{mn}`,
                full: String.raw`\int_{-1}^{1}P_m(x)P_n(x)\,dx = \frac{2}{2n+1}\delta_{mn}`,
                hint: String.raw`可类比格拉姆-施密特正交化对 $\{1,x,x^2,\dots\}$ 在 $[-1,1]$ 上正交化的结果。`
              }
            ]
          },
          {
            code: '3.4',
            title: String.raw`母関数展開`,
            examStatus: 'optional',
            examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式：电动力学/万有引力多极展开 $\frac{1}{|\mathbf{r}-\mathbf{r}'|}$ 的核心公式。`,
            summary: String.raw`$(1-2xt+t^2)^{-1/2}$ 按 $t$ 展开的幂级数系数恰好是勒让德多项式 $P_n(x)$。`,
            formulas: [
              {
                eqNum: '(4.86)',
                name: String.raw`ルジャンドル多項式の母関数展開`,
                lhs: String.raw`(1-2xt+t^2)^{-1/2}`,
                rhs: String.raw`\sum_{n=0}^{\infty}P_n(x)t^n`,
                full: String.raw`(1-2xt+t^2)^{-1/2} = \sum_{n=0}^{\infty}P_n(x)t^n`,
                hint: String.raw`代入 $x=1$ 立得 $(1-t)^{-1}=\sum t^n$，从而立刻验算 $P_n(1)=1$。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§4',
        title: String.raw`ベッセルの微分方程式と円柱関数`,
        pdfPage: 73,
        examStatus: 'optional',
        examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式（认识贝塞尔方程、第一类贝塞尔函数 $J_\nu$、递推式与母函数概念）。`,
        items: [
          {
            code: '4.1',
            title: String.raw`ベッセル（円柱）関数`,
            examStatus: 'optional',
            examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式：重点认出方程 (4.87) 与 $J_\nu(x)$ 级数形式，无需死背诺依曼函数 (4.92)。`,
            summary: String.raw`柱坐标拉普拉斯/亥姆霍兹方程分离变量导出贝塞尔微分方程 (4.87)。其两类线性无关解分别为第一类贝塞尔函数 $J_\nu(x)$ 与第二类贝塞尔（诺依曼）函数 $Y_\nu(x)=N_\nu(x)$，二者复线性组合给出第一、二类汉克尔（第三类贝塞尔）函数 $H_\nu^{(1)},H_\nu^{(2)}$。`,
            formulas: [
              {
                eqNum: '(4.87)',
                name: String.raw`ベッセルの微分方程式`,
                lhs: String.raw`x^2\frac{d^2 y}{dx^2} + x\frac{dy}{dx} + (x^2-\nu^2)y`,
                rhs: String.raw`0`,
                full: String.raw`x^2\frac{d^2 y}{dx^2} + x\frac{dy}{dx} + (x^2-\nu^2)y = 0 \quad (\nu:\text{定数})`,
                hint: String.raw`$x=0$ 是确定奇点，指标方程为 $\lambda^2-\nu^2=0 \implies \lambda=\pm\nu$。`
              },
              {
                eqNum: '(4.88)',
                name: String.raw`ベッセル方程式の一般解（ν 非整数）`,
                lhs: String.raw`y`,
                rhs: String.raw`C_1 J_\nu(x) + C_2 J_{-\nu}(x) \quad (\nu\neq 0,1,2,\dots)`,
                full: String.raw`y = C_1 J_\nu(x) + C_2 J_{-\nu}(x) \quad (C_1,C_2:\text{定数},\; \nu\notin\mathbb{Z})`,
                hint: String.raw`当 $\nu=n\in\mathbb{Z}$ 时有 $J_{-n}(x)=(-1)^n J_n(x)$ 线性相关，需改用 $Y_n(x)$。`
              },
              {
                eqNum: '(4.89)',
                name: String.raw`第1種ベッセル関数 J_ν(x)`,
                lhs: String.raw`J_\nu(x)`,
                rhs: String.raw`\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(\nu+k+1)}\left(\frac{x}{2}\right)^{\nu+2k}`,
                full: String.raw`J_\nu(x) = \sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(\nu+k+1)}\left(\frac{x}{2}\right)^{\nu+2k} = \frac{(x/2)^\nu e^{-ix}}{\Gamma(\nu+1)}F\!\left(\nu+\frac{1}{2},2\nu+1;2ix\right)`,
                hint: String.raw`其中 $\Gamma(\mu)=\int_0^\infty x^{\mu-1}e^{-x}\,dx$；半奇数阶可用初等函数表出，如 $J_{1/2}(x)=\sqrt{\frac{2}{\pi x}}\sin x$。`
              },
              {
                eqNum: '(4.90)',
                name: String.raw`ベッセル方程式の一般解（任意の実・複素 ν）`,
                lhs: String.raw`y`,
                rhs: String.raw`C_1 J_\nu(x) + C_2 Y_\nu(x)`,
                full: String.raw`y = C_1 J_\nu(x) + C_2 Y_\nu(x) \quad (C_1,C_2:\text{定数})`,
                hint: String.raw`对所有 $\nu$（含整数）均线性无关。`
              },
              {
                eqNum: '(4.91)',
                name: String.raw`第2種ベッセル関数（ノイマン関数）Y_ν(x)`,
                lhs: String.raw`Y_\nu(x) = N_\nu(x)`,
                rhs: String.raw`\frac{J_\nu(x)\cos\nu\pi - J_{-\nu}(x)}{\sin\nu\pi}`,
                full: String.raw`Y_\nu(x) = N_\nu(x) = \frac{J_\nu(x)\cos\nu\pi - J_{-\nu}(x)}{\sin\nu\pi}`,
                hint: String.raw`$\nu\to n\in\mathbb{Z}$ 时按 $0/0$ 型洛必达法则取极限定义。`
              },
              {
                eqNum: '(4.92)',
                name: String.raw`整数次ノイマン関数 Y_n(x) の級数表示`,
                lhs: String.raw`Y_n(x)`,
                rhs: String.raw`\frac{2}{\pi}\left(\gamma+\log\frac{x}{2}\right)J_n(x)-\frac{1}{\pi}\sum_{k=0}^{n-1}\frac{(n-k-1)!}{k!}\left(\frac{x}{2}\right)^{-n+2k}-\frac{1}{\pi}\sum_{k=0}^{\infty}\frac{(-1)^k}{k!(n+k)!}\left(\frac{x}{2}\right)^{n+2k}\{\varphi(k)+\varphi(n+k)\}`,
                full: String.raw`Y_n(x) = \frac{2}{\pi}\left(\gamma+\log\frac{x}{2}\right)J_n(x) - \frac{1}{\pi}\sum_{k=0}^{n-1}\frac{(n-k-1)!}{k!}\left(\frac{x}{2}\right)^{-n+2k} - \frac{1}{\pi}\sum_{k=0}^{\infty}\frac{(-1)^k}{k!(n+k)!}\left(\frac{x}{2}\right)^{n+2k}\{\varphi(k)+\varphi(n+k)\}`,
                hint: String.raw`$\varphi(k)=1+\frac{1}{2}+\cdots+\frac{1}{k},\;\varphi(0)=0$，$\gamma=0.577\dots$ 为欧拉常数，$n=0$ 时中间有限和记为 $0$；仅了解在 $x\to 0$ 处有对数奇性即可。`
              },
              {
                eqNum: '(4.93)',
                name: String.raw`ハンケル関数（第3種ベッセル関数）`,
                lhs: String.raw`H_\nu^{(1)}(x),\;H_\nu^{(2)}(x)`,
                rhs: String.raw`J_\nu(x)+iY_\nu(x),\;J_\nu(x)-iY_\nu(x)`,
                full: String.raw`H_\nu^{(1)}(x) = J_\nu(x)+iY_\nu(x),\qquad H_\nu^{(2)}(x) = J_\nu(x)-iY_\nu(x)`,
                hint: String.raw`类似于 $e^{\pm ix}=\cos x\pm i\sin x$，常用于柱面行波散射问题。`
              }
            ]
          },
          {
            code: '4.2',
            title: String.raw`漸化式`,
            examStatus: 'optional',
            examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式：一条式子可同时推出常用求导与相邻三项递推关系。`,
            summary: String.raw`贝塞尔函数的微分递推公式，特别地 $\nu=0$ 时给出 $J_0'(x)=-J_1(x)$。`,
            formulas: [
              {
                eqNum: '(4.94)',
                name: String.raw`ベッセル関数の微分漸化式`,
                lhs: String.raw`\frac{d}{dx}\bigl(x^{\pm\nu}J_\nu(x)\bigr)`,
                rhs: String.raw`\pm x^{\pm\nu}J_{\nu\mp 1}(x)`,
                full: String.raw`\frac{d}{dx}\bigl(x^{\pm\nu}J_\nu(x)\bigr) = \pm x^{\pm\nu}J_{\nu\mp 1}(x)`,
                hint: String.raw`展开左端导数相加减即得 $J_{\nu-1}+J_{\nu+1}=\frac{2\nu}{x}J_\nu$ 与 $J_{\nu-1}-J_{\nu+1}=2J_\nu'$。`
              }
            ]
          },
          {
            code: '4.3',
            title: String.raw`母関数展開`,
            examStatus: 'optional',
            examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式：简洁优雅，令 $t=e^{i\theta}$ 可得雅可比-安格尔展开。`,
            summary: String.raw`整数阶贝塞尔函数 $J_n(x)$ 由洛朗级数母函数 $e^{\frac{x}{2}(t-1/t)}$ 生成。`,
            formulas: [
              {
                eqNum: '(4.95)',
                name: String.raw`ベッセル関数の母関数展開`,
                lhs: String.raw`e^{\frac{x}{2}(t-1/t)}`,
                rhs: String.raw`\sum_{n=-\infty}^{\infty} J_n(x)t^n`,
                full: String.raw`e^{\frac{x}{2}(t-1/t)} = \sum_{n=-\infty}^{\infty} J_n(x)t^n`,
                hint: String.raw`将 $t$ 换为 $-1/t$ 立证 $J_{-n}(x)=(-1)^n J_n(x)$。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§5',
        title: String.raw`エルミートの微分方程式とエルミートの多項式`,
        pdfPage: 74,
        examStatus: 'optional',
        examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式（量子力学一维谐振子波函数出现，了解方程、罗德里格公式及权重 $e^{-x^2}$ 正交即可）。`,
        items: [
          {
            code: '5.1',
            title: String.raw`エルミートの微分方程式とエルミート多項式`,
            examStatus: 'optional',
            examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式：记住 $H_n(x)=(-1)^n e^{x^2}\frac{d^n}{dx^n}(e^{-x^2})$ 就足够推出一切。`,
            summary: String.raw`埃尔米特微分方程在 $\nu=n$（非负整数）时的多项式特解为埃尔米特多项式 $H_n(x)$，在 $(-\infty,\infty)$ 上关于高斯权函数 $e^{-x^2}$ 正交。`,
            formulas: [
              {
                eqNum: '(4.96)',
                name: String.raw`エルミートの微分方程式`,
                lhs: String.raw`\frac{d^2 y}{dx^2} - 2x\frac{dy}{dx} + 2\nu y`,
                rhs: String.raw`0`,
                full: String.raw`\frac{d^2 y}{dx^2} - 2x\frac{dy}{dx} + 2\nu y = 0 \quad (\nu:\text{定数})`,
                hint: String.raw`乘以积分因子 $e^{-x^2}$ 可化为自伴形式 $(e^{-x^2}y')'+2\nu e^{-x^2}y=0$。`
              },
              {
                eqNum: '(4.97)',
                name: String.raw`エルミート多項式 H_n(x)`,
                lhs: String.raw`H_n(x)`,
                rhs: String.raw`(-1)^n e^{x^2}\frac{d^n}{dx^n}(e^{-x^2}) = \sum_{k=0}^{[n/2]}(-1)^k\frac{n!}{k!(n-2k)!}(2x)^{n-2k}`,
                full: String.raw`H_n(x) = (-1)^n e^{x^2}\frac{d^n}{dx^n}(e^{-x^2}) = \sum_{k=0}^{[n/2]}(-1)^k\frac{n!}{k!(n-2k)!}(2x)^{n-2k},\quad H_{2n}(x)=(-1)^n\frac{(2n)!}{n!}F\!\left(-n,\frac{1}{2};x^2\right),\quad H_{2n+1}(x)=2(-1)^n\frac{(2n+1)!}{n!}xF\!\left(-n,\frac{3}{2};x^2\right)`,
                hint: String.raw`前几项：$H_0=1,\;H_1=2x,\;H_2=4x^2-2$；正交关系 $\int_{-\infty}^\infty e^{-x^2}H_m(x)H_n(x)\,dx = 2^n n!\sqrt{\pi}\,\delta_{mn}$。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§6',
        title: String.raw`ラゲールの微分方程式とラゲールの多項式`,
        pdfPage: 74,
        examStatus: 'optional',
        examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式（氢原子径向波函数出现，了解方程、罗德里格公式及 $[0,\infty)$ 上带权 $e^{-x}$ 正交即可）。`,
        items: [
          {
            code: '6.1',
            title: String.raw`ラゲールの微分方程式とラゲール多項式`,
            examStatus: 'optional',
            examNote: String.raw`仅了解微分方程与正交概念，不背冗长公式：注意本书约定 $L_n(x)$ 不带 $\frac{1}{n!}$ 因子。`,
            summary: String.raw`拉盖尔微分方程在 $\nu=n$（非负整数）时的多项式特解为拉盖尔多项式 $L_n(x)$，在 $[0,\infty)$ 上关于权函数 $e^{-x}$ 正交。`,
            formulas: [
              {
                eqNum: '(4.98)',
                name: String.raw`ラゲールの微分方程式`,
                lhs: String.raw`x\frac{d^2 y}{dx^2} + (1-x)\frac{dy}{dx} + \nu y`,
                rhs: String.raw`0`,
                full: String.raw`x\frac{d^2 y}{dx^2} + (1-x)\frac{dy}{dx} + \nu y = 0 \quad (\nu:\text{定数})`,
                hint: String.raw`乘以 $e^{-x}$ 化为自伴形式 $(xe^{-x}y')'+\nu e^{-x}y=0$；用拉普拉斯变换解此方程也是经典例题。`
              },
              {
                eqNum: '(4.99)',
                name: String.raw`ラゲール多項式 L_n(x)`,
                lhs: String.raw`L_n(x)`,
                rhs: String.raw`e^x\frac{d^n}{dx^n}(x^n e^{-x}) = \sum_{k=0}^{n}(-1)^k\binom{n}{k}\frac{n!}{k!}x^k = \Gamma(1+n)F(-n,1;x)`,
                full: String.raw`L_n(x) = e^x\frac{d^n}{dx^n}(x^n e^{-x}) = \sum_{k=0}^{n}(-1)^k\binom{n}{k}\frac{n!}{k!}x^k = \Gamma(1+n)F(-n,1;x)`,
                hint: String.raw`前几项（本书无 $\frac{1}{n!}$ 约定）：$L_0=1,\;L_1=1-x,\;L_2=2-4x+x^2$；正交性 $\int_0^\infty e^{-x}L_m(x)L_n(x)\,dx = (n!)^2\delta_{mn}$。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§7',
        title: String.raw`楕円積分と楕円関数`,
        pdfPage: 74,
        examStatus: 'skip',
        examNote: String.raw`可战略省略：两校不考。`,
        items: [
          {
            code: '7.1',
            title: String.raw`第1種楕円積分とヤコビの楕円関数`,
            examStatus: 'skip',
            examNote: String.raw`可战略省略：两校不考。`,
            summary: String.raw`将反正弦积分 $\sin^{-1}x$ 推广为含模数 $k\in(0,1)$ 的第一类椭圆积分与完全椭圆积分 $K(k)$，其反函数引出雅可比椭圆函数 $\operatorname{sn} y,\operatorname{cn} y,\operatorname{dn} y$。`,
            formulas: [
              {
                eqNum: '(4.100)',
                name: String.raw`逆正弦積分（楕円積分の原型）`,
                lhs: String.raw`y,\;\frac{\pi}{2}`,
                rhs: String.raw`\int_0^x\frac{dx}{\sqrt{1-x^2}}=\sin^{-1}x,\;\int_0^1\frac{dx}{\sqrt{1-x^2}}`,
                full: String.raw`y = \int_0^x\frac{dx}{\sqrt{1-x^2}} = \sin^{-1}x\;(\text{または }x=\sin y),\qquad \frac{\pi}{2} = \int_0^1\frac{dx}{\sqrt{1-x^2}}`,
                hint: String.raw`当模数 $k=0$ 时，椭圆积分与椭圆函数退化为普通三角函数。`
              },
              {
                eqNum: '(4.101)',
                name: String.raw`第1種楕円積分・完全楕円積分（代数形）`,
                lhs: String.raw`y,\;K(k)`,
                rhs: String.raw`\int_0^x\frac{dx}{\sqrt{(1-x^2)(1-k^2 x^2)}},\;\int_0^1\frac{dx}{\sqrt{(1-x^2)(1-k^2 x^2)}}`,
                full: String.raw`y = \int_0^x\frac{dx}{\sqrt{(1-x^2)(1-k^2 x^2)}} = \operatorname{sn}^{-1}(x,k),\qquad K(k) = \int_0^1\frac{dx}{\sqrt{(1-x^2)(1-k^2 x^2)}} \quad (0<k<1)`,
                hint: String.raw`反函数记作 $x=\operatorname{sn}(y,k)=\operatorname{sn}y$；战略跳过项。`
              },
              {
                eqNum: '(4.102)',
                name: String.raw`第1種楕円積分・完全楕円積分（ルジャンドル標準形）`,
                lhs: String.raw`y,\;K(k)`,
                rhs: String.raw`\int_0^\theta\frac{d\theta}{\sqrt{1-k^2\sin^2\theta}},\;\int_0^{\pi/2}\frac{d\theta}{\sqrt{1-k^2\sin^2\theta}}`,
                full: String.raw`y = \int_0^\theta\frac{d\theta}{\sqrt{1-k^2\sin^2\theta}}\;(\theta=\operatorname{am}y,\; x=\sin(\operatorname{am}y)=\operatorname{sn}y),\qquad K(k) = \int_0^{\pi/2}\frac{d\theta}{\sqrt{1-k^2\sin^2\theta}}`,
                hint: String.raw`令 $x=\sin\theta$ 即由 (4.101) 化得；大振幅单摆周期即含 $K(k)$。`
              },
              {
                eqNum: '(4.103)',
                name: String.raw`ヤコビの楕円関数の基本恒等式`,
                lhs: String.raw`\operatorname{cn}^2 y+\operatorname{sn}^2 y,\;\operatorname{dn}^2 y+k^2\operatorname{sn}^2 y,\;\operatorname{tn} y`,
                rhs: String.raw`1,\;1,\;\frac{\operatorname{sn}y}{\operatorname{cn}y}`,
                full: String.raw`\operatorname{cn}^2 y+\operatorname{sn}^2 y=1,\qquad \operatorname{dn}^2 y+k^2\operatorname{sn}^2 y=1,\qquad \operatorname{tn}y=\frac{\operatorname{sn}y}{\operatorname{cn}y}`,
                hint: String.raw`类比 $\cos^2 y+\sin^2 y=1$ 与 $\tan y=\sin y/\cos y$。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§8',
        title: String.raw`ガンマ関数, ベータ関数`,
        pdfPage: 75,
        examStatus: 'must',
        examNote: String.raw`必掌握！高频积分工具（两校重积分、广义积分、拉普拉斯变换与概率计算中反复出现）。`,
        items: [
          {
            code: '8.1',
            title: String.raw`ガンマ関数（オイラーの第2積分）とベータ関数（オイラーの第1積分）`,
            examStatus: 'must',
            examNote: String.raw`必掌握！高频积分工具：除定义外，务必熟记递推 $\Gamma(z+1)=z\Gamma(z)$、$\Gamma(1/2)=\sqrt{\pi}$、$B(p,q)=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ 与三角换元式。`,
            summary: String.raw`伽马函数将阶乘推广到实复数域，贝塔函数将幂次乘积与三角幂积分统一归结为伽马函数比值。核心必备派生公式：$\Gamma(z+1)=z\Gamma(z)$、$\Gamma(n+1)=n!$、$\Gamma\!\left(\frac{1}{2}\right)=\sqrt{\pi}$、余元公式 $\Gamma(z)\Gamma(1-z)=\frac{\pi}{\sin\pi z}$、$B(p,q)=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}=2\int_0^{\pi/2}\sin^{2p-1}\theta\cos^{2q-1}\theta\,d\theta=\int_0^\infty \frac{u^{p-1}}{(1+u)^{p+q}}\,du$。`,
            formulas: [
              {
                eqNum: '(4.104)',
                name: String.raw`ガンマ関数（オイラーの第2積分）`,
                lhs: String.raw`\Gamma(z)`,
                rhs: String.raw`\int_0^\infty e^{-t}t^{z-1}\,dt \quad (\operatorname{Re}(z)>0)`,
                full: String.raw`\Gamma(z) = \int_0^\infty e^{-t}t^{z-1}\,dt \quad (\operatorname{Re}(z)>0)`,
                hint: String.raw`遇到 $\int_0^\infty x^a e^{-bx^c}\,dx$ 立刻换元 $t=bx^c$ 化归为伽马函数；记住 $\Gamma(1/2)=\sqrt{\pi}$。`
              },
              {
                eqNum: '(4.105)',
                name: String.raw`ベータ関数（オイラーの第1積分）`,
                lhs: String.raw`B(p,q)`,
                rhs: String.raw`\int_0^1 x^{p-1}(1-x)^{q-1}\,dx \quad (p,q>0)`,
                full: String.raw`B(p,q) = \int_0^1 x^{p-1}(1-x)^{q-1}\,dx \quad (p,q>0)`,
                hint: String.raw`三角形式 $B(p,q)=2\int_0^{\pi/2}\sin^{2p-1}\theta\cos^{2q-1}\theta\,d\theta$ 与关系 $B(p,q)=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ 是高频送分工具！`
              }
            ]
          }
        ]
      }
    ]
  },
  {
    chapterId: 'ch4-4',
    book: '数学II',
    module: 'M4',
    pdf: '演習_大学院入試問題_数学II_文字版.pdf',
    chapterTitle: String.raw`4編 第4章 変分法`,
    sections: [
      {
        secCode: '§1',
        title: String.raw`オイラーの方程式`,
        pdfPage: 102,
        examStatus: 'skip',
        examNote: String.raw`战略跳过：东北大不考，东大数学极罕见；欧拉-拉格朗日方程仅作东大物理顺带了解。`,
        items: [
          {
            code: '1.1',
            title: String.raw`1従属変数・1独立変数・1階導関数の変分問題`,
            examStatus: 'skip',
            examNote: String.raw`战略跳过：东北大不考，东大数学极罕见；欧拉-拉格朗日方程 (4.108) 仅作东大物理（分析力学）顺带了解。`,
            summary: String.raw`在固定端点条件 $y(x_1)=y_1,\;y(x_2)=y_2$ 下，求使泛函 $J[y]$ 取驻值（停留値）的函数 $y(x)$。由一阶变分 $\delta J[y]=0$ 及分部积分导出欧拉-拉格朗日方程。`,
            formulas: [
              {
                eqNum: '(4.106)',
                name: String.raw`基本汎関数`,
                lhs: String.raw`J[y]`,
                rhs: String.raw`\int_{x_1}^{x_2} F(x,y,y')\,dx`,
                full: String.raw`J[y] = \int_{x_1}^{x_2} F(x,y,y')\,dx`,
                hint: String.raw`边界条件固定：$y(x_1)=y_1,\;y(x_2)=y_2$，故端点变分 $\delta y(x_1)=\delta y(x_2)=0$。`
              },
              {
                eqNum: '(4.107)',
                name: String.raw`第1変分`,
                lhs: String.raw`\delta J[y]`,
                rhs: String.raw`[F_{y'}\delta y]_{x_1}^{x_2} + \int_{x_1}^{x_2}\left(F_y - \frac{d}{dx}F_{y'}\right)\delta y\,dx`,
                full: String.raw`\delta J[y] = \int_{x_1}^{x_2}(F_y\delta y + F_{y'}\delta y')\,dx = [F_{y'}\delta y]_{x_1}^{x_2} + \int_{x_1}^{x_2}\left(F_y - \frac{d}{dx}F_{y'}\right)\delta y\,dx`,
                hint: String.raw`由端点固定，边界项为零，再由变分法基本引理令被积括号恒为零。`
              },
              {
                eqNum: '(4.108)',
                name: String.raw`オイラーの方程式（オイラー・ラグランジュ方程式）`,
                lhs: String.raw`\frac{\partial F}{\partial y} - \frac{d}{dx}\left(\frac{\partial F}{\partial y'}\right)`,
                rhs: String.raw`0`,
                full: String.raw`\frac{\partial F}{\partial y} - \frac{d}{dx}\left(\frac{\partial F}{\partial y'}\right) = 0`,
                hint: String.raw`物理顺带了解：若 $F$ 不显含 $x$，有贝尔特拉米恒等式 $F - y'\frac{\partial F}{\partial y'}=\text{const}$。`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`高階導関数を含む場合`,
            examStatus: 'skip',
            examNote: String.raw`战略跳过：东北大不考，东大数学极罕见。`,
            summary: String.raw`当被积函数含直至 $n$ 阶导数 $y^{(n)}$ 时，反复分部积分 $n$ 次得广义欧拉-泊松方程，各项正负号交替。`,
            formulas: [
              {
                eqNum: '(4.109)',
                name: String.raw`高階導関数を含む汎関数`,
                lhs: String.raw`J[y]`,
                rhs: String.raw`\int_{x_1}^{x_2} F(x,y,y',y'',\dots,y^{(n)})\,dx`,
                full: String.raw`J[y] = \int_{x_1}^{x_2} F(x,y,y',y'',\dots,y^{(n)})\,dx \qquad \left(y^{(n)}=\frac{d^n y}{dx^n}\right)`,
                hint: String.raw`战略跳过项。`
              },
              {
                eqNum: '(4.110)',
                name: String.raw`高階オイラー・ポアソン方程式`,
                lhs: String.raw`\frac{\partial F}{\partial y} - \frac{d}{dx}\left(\frac{\partial F}{\partial y'}\right) + \frac{d^2}{dx^2}\left(\frac{\partial F}{\partial y''}\right) - \cdots + (-1)^n\frac{d^n}{dx^n}\left(\frac{\partial F}{\partial y^{(n)}}\right)`,
                rhs: String.raw`0`,
                full: String.raw`\frac{\partial F}{\partial y} - \frac{d}{dx}\left(\frac{\partial F}{\partial y'}\right) + \frac{d^2}{dx^2}\left(\frac{\partial F}{\partial y''}\right) - \cdots + (-1)^n\frac{d^n}{dx^n}\left(\frac{\partial F}{\partial y^{(n)}}\right) = 0`,
                hint: String.raw`符号按 $(-1)^k$ 交替出现。`
              }
            ]
          },
          {
            code: '1.3',
            title: String.raw`$n$ 個の従属変数と1階導関数を含む場合`,
            examStatus: 'skip',
            examNote: String.raw`战略跳过：东北大不考，东大数学极罕见；多自由度拉格朗日方程仅作东大物理参考。`,
            summary: String.raw`含 $n$ 个独立未知函数 $y_1(x),\dots,y_n(x)$ 时，对每个 $y_k$ 各自满足一条欧拉-拉格朗日方程。`,
            formulas: [
              {
                eqNum: '(4.111)',
                name: String.raw`多従属変数の汎関数`,
                lhs: String.raw`J[y_1,y_2,\dots,y_n]`,
                rhs: String.raw`\int_{x_1}^{x_2} F(x,y_1,y_2,\dots,y_n,y_1',y_2',\dots,y_n')\,dx`,
                full: String.raw`J[y_1,y_2,\dots,y_n] = \int_{x_1}^{x_2} F(x,y_1,y_2,\dots,y_n,y_1',y_2',\dots,y_n')\,dx`,
                hint: String.raw`分析力学中即多自由度系统的作用量 $S=\int L(t,q_k,\dot{q}_k)\,dt$。`
              },
              {
                eqNum: '(4.112)',
                name: String.raw`連立オイラー方程式`,
                lhs: String.raw`\frac{\partial F}{\partial y_k} - \frac{d}{dx}\left(\frac{\partial F}{\partial y_k'}\right)`,
                rhs: String.raw`0 \quad (k=1,2,\dots,n)`,
                full: String.raw`\frac{\partial F}{\partial y_k} - \frac{d}{dx}\left(\frac{\partial F}{\partial y_k'}\right) = 0 \quad (k=1,2,\dots,n)`,
                hint: String.raw`由于各 $\delta y_k$ 相互独立，每条方程独立成立。`
              }
            ]
          },
          {
            code: '1.4',
            title: String.raw`$n$ 個の従属変数と高階導関数を含む場合`,
            examStatus: 'skip',
            examNote: String.raw`战略跳过：东北大不考，东大数学极罕见。`,
            summary: String.raw`综合 1.2 与 1.3：多未知函数且含高阶导数时，每个未知函数各自满足高阶欧拉-泊松方程。`,
            formulas: [
              {
                eqNum: '(4.113)',
                name: String.raw`多従属変数・高階導関数の汎関数`,
                lhs: String.raw`J[y,z,\dots]`,
                rhs: String.raw`\int_{x_1}^{x_2} F(x,y,z,\dots,y',z',\dots,y^{(n)},z^{(n)},\dots)\,dx`,
                full: String.raw`J[y,z,\dots] = \int_{x_1}^{x_2} F(x,y,z,\dots,y',z',\dots,y^{(n)},z^{(n)},\dots)\,dx`,
                hint: String.raw`战略跳过项。`
              },
              {
                eqNum: '(4.114)',
                name: String.raw`多従属変数・高階オイラー方程式`,
                lhs: String.raw`\frac{\partial F}{\partial y}-\frac{d}{dx}\frac{\partial F}{\partial y'}+\cdots+(-1)^n\frac{d^n}{dx^n}\frac{\partial F}{\partial y^{(n)}}`,
                rhs: String.raw`0,\;\text{および }z,\dots\text{ についても同様}`,
                full: String.raw`\frac{\partial F}{\partial y}-\frac{d}{dx}\left(\frac{\partial F}{\partial y'}\right)+\frac{d^2}{dx^2}\left(\frac{\partial F}{\partial y''}\right)-\cdots+(-1)^n\frac{d^n}{dx^n}\left(\frac{\partial F}{\partial y^{(n)}}\right)=0,\qquad \frac{\partial F}{\partial z}-\frac{d}{dx}\left(\frac{\partial F}{\partial z'}\right)+\frac{d^2}{dx^2}\left(\frac{\partial F}{\partial z''}\right)-\cdots+(-1)^n\frac{d^n}{dx^n}\left(\frac{\partial F}{\partial z^{(n)}}\right)=0`,
                hint: String.raw`对每个従属変数分别列写高阶欧拉方程。`
              }
            ]
          },
          {
            code: '1.5',
            title: String.raw`1従属変数・2独立変数・偏導関数を含む場合`,
            examStatus: 'skip',
            examNote: String.raw`战略跳过：东北大不考，东大数学极罕见。`,
            summary: String.raw`对二元函数 $u(x,y)$ 的重积分泛函，由二维格林/高斯分部积分导出偏微分形式的欧拉-奥斯特罗格拉茨基方程。`,
            formulas: [
              {
                eqNum: '(4.115)',
                name: String.raw`多独立変数の重積分汎関数`,
                lhs: String.raw`J[u]`,
                rhs: String.raw`\int_{x_1}^{x_2}\!\int_{y_1}^{y_2} F(x,y,u,u_x,u_y,u_{xx},u_{xy},u_{yy})\,dx\,dy`,
                full: String.raw`J[u] = \int_{x_1}^{x_2}\!\int_{y_1}^{y_2} F(x,y,u,u_x,u_y,u_{xx},u_{xy},u_{yy})\,dx\,dy`,
                hint: String.raw`战略跳过项。`
              },
              {
                eqNum: '(4.116)',
                name: String.raw`2独立変数のオイラー・オストログラツキー方程式`,
                lhs: String.raw`F_u - \frac{\partial}{\partial x}F_{u_x} - \frac{\partial}{\partial y}F_{u_y} + \frac{\partial^2}{\partial x^2}F_{u_{xx}} + \frac{\partial^2}{\partial x\partial y}F_{u_{xy}} + \frac{\partial^2}{\partial y^2}F_{u_{yy}}`,
                rhs: String.raw`0`,
                full: String.raw`F_u - \frac{\partial}{\partial x}F_{u_x} - \frac{\partial}{\partial y}F_{u_y} + \frac{\partial^2}{\partial x^2}F_{u_{xx}} + \frac{\partial^2}{\partial x\partial y}F_{u_{xy}} + \frac{\partial^2}{\partial y^2}F_{u_{yy}} = 0`,
                hint: String.raw`其中 $F_u=\frac{\partial F}{\partial u},\; F_{u_x}=\frac{\partial F}{\partial u_x},\; F_{u_{xx}}=\frac{\partial F}{\partial u_{xx}}$ 等。`
              }
            ]
          },
          {
            code: '1.6',
            title: String.raw`等周問題（条件付き変分問題）`,
            examStatus: 'skip',
            examNote: String.raw`战略跳过：东北大不考，东大数学极罕见。`,
            summary: String.raw`在附加积分约束 $I[y]=C$ 下求泛函 $J[y]$ 的驻值，称为等周问题。引入拉格朗日乘子 $\lambda$ 构造辅助被积函数 $H=F-\lambda G$，对其列欧拉方程并结合约束条件确定 $y(x)$ 与 $\lambda$。`,
            formulas: [
              {
                eqNum: '(4.117)',
                name: String.raw`積分付加条件（制約汎関数）`,
                lhs: String.raw`I[y]`,
                rhs: String.raw`\int_{x_1}^{x_2} G(x,y,y')\,dx = C \quad (C:\text{定数})`,
                full: String.raw`I[y] = \int_{x_1}^{x_2} G(x,y,y')\,dx = C \quad (C:\text{定数})`,
                hint: String.raw`如周长固定求最大面积、悬链线长度固定求势能最小。`
              },
              {
                eqNum: '(4.118)',
                name: String.raw`目的汎関数`,
                lhs: String.raw`J[y]`,
                rhs: String.raw`\int_{x_1}^{x_2} F(x,y,y')\,dx`,
                full: String.raw`J[y] = \int_{x_1}^{x_2} F(x,y,y')\,dx`,
                hint: String.raw`在满足边界条件及 (4.117) 的函数类中求驻值。`
              },
              {
                eqNum: '(4.119)',
                name: String.raw`ラグランジュ乗数付き補助関数`,
                lhs: String.raw`H(x,y,y')`,
                rhs: String.raw`F(x,y,y') - \lambda G(x,y,y')`,
                full: String.raw`H(x,y,y') \equiv F(x,y,y') - \lambda G(x,y,y')`,
                hint: String.raw`类比多元微积分的条件极值拉格朗日乘数法。`
              },
              {
                eqNum: '(4.120)',
                name: String.raw`等周問題のオイラー方程式`,
                lhs: String.raw`\frac{\partial H}{\partial y} - \frac{d}{dx}\left(\frac{\partial H}{\partial y'}\right)`,
                rhs: String.raw`0`,
                full: String.raw`\frac{\partial H}{\partial y} - \frac{d}{dx}\left(\frac{\partial H}{\partial y'}\right) = 0`,
                hint: String.raw`由本方程与边界条件、积分约束 (4.117) 联立解出 $y(x)$ 与乘子 $\lambda$。`
              }
            ]
          }
        ]
      },
      {
        secCode: '§2',
        title: String.raw`直接法`,
        pdfPage: 103,
        examStatus: 'skip',
        examNote: String.raw`战略跳过：东北大不考，东大数学极罕见（直接法/里茨法两校数学均不考）。`,
        items: [
          {
            code: '2.1',
            title: String.raw`リッツの方法（直接法）`,
            examStatus: 'skip',
            examNote: String.raw`战略跳过：东北大不考，东大数学极罕见。`,
            summary: String.raw`不求解欧拉微分方程，而直接假设含变分参数 $c_j$ 的试探函数 $y(x)=\sum_{j=0}^{n}c_j\varphi_j(x)$，将泛函驻值问题转化为关于参数 $c_j$ 的多元函数极值问题，此法称为里茨（Ritz）法；另有伽辽金（Galerkin）法等直接法。`,
            formulas: [
              {
                eqNum: '(4.121)',
                name: String.raw`リッツ法の試行関数展開`,
                lhs: String.raw`y(x)`,
                rhs: String.raw`\sum_{j=0}^{n} c_j \varphi_j(x) \quad (c_j:\text{変分パラメータ})`,
                full: String.raw`y(x) = \sum_{j=0}^{n} c_j \varphi_j(x) \quad (c_j:\text{変分パラメータ})`,
                hint: String.raw`基函数系 $\{\varphi_j(x)\}$ 需预先满足给定的几何边界条件。`
              },
              {
                eqNum: '(4.122)',
                name: String.raw`リッツ法の停留条件`,
                lhs: String.raw`\frac{\partial J[y]}{\partial c_j}`,
                rhs: String.raw`0 \quad (j=0,1,2,\dots,n)`,
                full: String.raw`\frac{\partial J[y]}{\partial c_j} = 0 \quad (j=0,1,2,\dots,n)`,
                hint: String.raw`求解该代数联立方程组确定最优变分参数 $c_j$。`
              }
            ]
          }
        ]
      }
    ]
  }
];
