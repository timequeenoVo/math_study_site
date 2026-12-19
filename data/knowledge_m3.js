window.MATH_KNOWLEDGE = window.MATH_KNOWLEDGE || {};
window.MATH_KNOWLEDGE['M3'] = [
  {
    id: 'ch3-1',
    book: '数学I',
    module: 'M3',
    chapterNum: '3編 第1章',
    title: String.raw`常微分方程式（一阶、高阶线性、欧拉方程与联立方程组）`,
    sections: '§1–§5（跳过 §6 龙格-库塔数值法）',
    examBadge: '东大 ★★★（固定第1问）｜东北大 ★★★（数学B核心必考）',
    priority: 'core',
    linkedSubtopics: ['M3-1', 'M3-2'],
    overview: String.raw`常微分方程是两校最容易拿满分的模块！一阶各类标准方程、二阶常系数/变系数线性方程（常数变易法与欧拉方程）以及联立微分方程组是核心中的核心。`,
    levels: {
      basic: [
        {
          title: String.raw`一阶变量分离形、齐次形与一阶线性方程（変数分離・同次・1階線形）`,
          summary: String.raw`- **变量分离**：$y'=f(x)g(y) \implies \int\frac{dy}{g(y)}=\int f(x)\,dx$（别漏特解 $g(y)=0$！）。
- **齐次形（同次形）**：$y'=f(y/x)$，令 $u=y/x \implies y'=u+xu'$，化为变量分离。
- **一阶线性**：$y'+P(x)y=Q(x)$，乘以积分因子 $\mu(x)=e^{\int P(x)dx}$ 得 $(\mu y)'=\mu Q$，通解
$$y = e^{-\int P\,dx}\left(\int Q e^{\int P\,dx}\,dx + C\right).$$`,
          examTip: String.raw`做一阶线性方程时，**不要死背通解公式正负号**，直接乘积分因子 $\mu=e^{\int Pdx}$ 凑出 $(\mu y)'$，又快又绝对不会搞反符号！`,
          example: {
            q: String.raw`求初值问题 $xy' + 2y = x^3,\; y(1)=1$ 的解。`,
            a: String.raw`化为标准形 $y' + \frac{2}{x}y = x^2$。积分因子 $\mu(x) = e^{\int \frac{2}{x}dx} = x^2$。
两边同乘 $x^2$ 得 $(x^2 y)' = x^4$，积分得 $x^2 y = \frac{x^5}{5} + C$。
代入 $y(1)=1$ 得 $C=\frac{4}{5}$，故 $y = \frac{x^3}{5} + \frac{4}{5x^2}$。`
          }
        },
        {
          title: String.raw`伯努利方程与全微分方程/积分因子（ベルヌーイ・完全微分方程式）`,
          summary: String.raw`- **伯努利方程**：$y'+P(x)y = Q(x)y^n\;(n\neq 0,1)$。令 $z = y^{1-n}$，则 $z' + (1-n)Pz = (1-n)Q$，化为一阶线性！
- **全微分方程**：$M(x,y)dx+N(x,y)dy=0$ 满足 $M_y = N_x$ 时，存在势函数 $U(x,y)=C$ 使 $U_x=M, U_y=N$。
- **积分因子**：若 $\frac{M_y-N_x}{N}=p(x)$ 仅含 $x$，则 $\mu(x)=e^{\int p(x)dx}$ 为积分因子。`,
          examTip: String.raw`看到方程中出现 $y^2$ 或 $\sqrt{y}$ 的非线性项时，第一时间检查是否伯努利方程或里卡蒂方程！`,
          example: {
            q: String.raw`求伯努利方程 $y' + \frac{y}{x} = x^2 y^3$ 的通解。`,
            a: String.raw`若 $y\equiv 0$ 为一特解。对 $y\neq 0$，令 $z = y^{-2}$，则 $z' = -2y^{-3}y'$。
原方程乘 $-2y^{-3}$ 得 $z' - \frac{2}{x}z = -2x^2$。
积分因子 $\mu = x^{-2}$，得 $(x^{-2}z)' = -2 \implies x^{-2}z = -2x + C \implies z = Cx^2 - 2x^3$。
回代得 $y^2 = \frac{1}{Cx^2 - 2x^3}$（及特解 $y=0$）。`
          }
        },
        {
          title: String.raw`定系数线性常微分方程（定数係数線形常微分方程式）`,
          summary: String.raw`对 $y''+ay'+by=r(x)$，特征方程 $\lambda^2+a\lambda+b=0$：
1. **齐次通解**：相异实根 $C_1e^{\lambda_1 x}+C_2e^{\lambda_2 x}$；重根 $(C_1+C_2x)e^{\lambda x}$；共轭复根 $\alpha\pm i\beta \implies e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$。
2. **待定系数法求特解**：当 $r(x)=P_m(x)e^{kx}$ 时，设 $y_p = x^s Q_m(x)e^{kx}$，其中 $s\in\{0,1,2\}$ 为 $k$ 作为特征根的重数（共振因子 $x^s$ 切勿遗漏！）。`,
          examTip: String.raw`处理 $r(x)=\cos\omega x$ 或 $\sin\omega x$ 时，改写为 $\operatorname{Re}(e^{i\omega x})$ 用复指数法求特解再取实/虚部，计算量直接减半！`,
          example: {
            q: String.raw`求 $y'' - 2y' + y = 2e^x$ 的通解。`,
            a: String.raw`特征方程 $(\lambda-1)^2=0$ 有二重根 $\lambda=1$，齐次通解 $y_h = (C_1+C_2x)e^x$。
因右端 $k=1$ 是二重特征根（$s=2$），设特解 $y_p = A x^2 e^x$。
代入原方程（利用 $(D-1)^2(x^2 e^x) = e^x D^2(x^2) = 2e^x$），立得 $2A=2 \implies A=1$。
故通解为 $y = (C_1 + C_2 x + x^2)e^x$。`
          }
        }
      ],
      standard: [
        {
          title: String.raw`常数变易法与朗斯基行列式（定数変化法・ロンスキアン）`,
          summary: String.raw`已知二阶线性齐次方程 $y''+p(x)y'+q(x)y=0$ 的两个线性无关解 $y_1,y_2$（朗斯基行列式 $W=y_1y_2'-y_1'y_2\neq 0$），求非齐次方程 $y''+py'+qy=r(x)$ 的特解：
设 $y_p = u_1(x)y_1 + u_2(x)y_2$，解线性方程组
$$\begin{cases} u_1'y_1 + u_2'y_2 = 0,\\ u_1'y_1' + u_2'y_2' = r(x), \end{cases} \implies u_1' = -\frac{y_2 r}{W},\quad u_2' = \frac{y_1 r}{W}.$$`,
          examTip: String.raw`当右端 $r(x)$ 出现 $\tan x, \sec x, \frac{e^x}{x}, \ln x$ 等无法用待定系数法的函数时，常数变易法是唯一通解大杀器！别忘了首项系数必须先化为 $1$！`,
          example: {
            q: String.raw`用常数变易法求 $y'' + y = \frac{1}{\cos x}$ 的通解。`,
            a: String.raw`齐次基础解系 $y_1=\cos x,\; y_2=\sin x$，朗斯基行列式 $W = \cos^2 x + \sin^2 x = 1$。
由常数变易法：
$$u_1' = -\frac{\sin x}{\cos x} \implies u_1 = \ln|\cos x|,\qquad u_2' = \frac{\cos x}{\cos x} = 1 \implies u_2 = x.$$
故通解为 $y = C_1\cos x + C_2\sin x + \cos x\ln|\cos x| + x\sin x$。`
          }
        },
        {
          title: String.raw`柯西-欧拉方程与已知一解降阶法（オイラー型・階数低下法）`,
          summary: String.raw`- **柯西-欧拉方程**：$x^2 y'' + axy' + by = r(x)\;(x>0)$。令 $x = e^t$（$t=\ln x$），则 $xy' = \dot{y}$，$x^2y'' = \ddot{y}-\dot{y}$，化为关于 $t$ 的常系数方程！
- **Liouville 降阶法**：若已知变系数齐次方程 $y''+p(x)y'+q(x)y=0$ 的一个特解 $y_1$，令 $y=u(x)y_1$ 即可消去 $u$ 项，化为关于 $u'$ 的一阶变量分离方程。`,
          examTip: String.raw`欧拉方程也可以直接试解 $y=x^r$，得特征方程 $r(r-1)+ar+b=0$，重根时乘 $\ln x$，复根 $\alpha\pm i\beta$ 得 $x^\alpha\cos(\beta\ln x)$！`,
          example: {
            q: String.raw`求欧拉方程 $x^2 y'' - 3xy' + 4y = x^2\;(x>0)$ 的通解。`,
            a: String.raw`令 $x=e^t$，方程变为 $(\ddot{y}-\dot{y}) - 3\dot{y} + 4y = e^{2t}$，即 $\ddot{y} - 4\dot{y} + 4y = e^{2t}$。
特征根 $\lambda=2$（二重根），齐次通解 $(C_1+C_2 t)e^{2t}$；特解设 $A t^2 e^{2t}$，代入得 $2A=1\implies A=\frac{1}{2}$。
回代 $t=\ln x$，通解为 $y = x^2\left(C_1 + C_2\ln x + \frac{1}{2}(\ln x)^2\right)$。`
          }
        },
        {
          title: String.raw`联立常微分方程组（連立常微分方程式）`,
          summary: String.raw`对 $\frac{dx}{dt} = Ax + b(t)$：
1. **消元法**：对 $2\times 2$ 方程组直接消去一个未知函数化为二阶 ODE；
2. **矩阵特征值 / 指数法**：齐次通解为 $x(t) = e^{tA}c$；非齐次初值问题通解由**杜哈梅尔公式（常数变易）**给出：
$$x(t) = e^{tA}x(0) + \int_0^t e^{(t-s)A}b(s)\,ds.$$`,
          examTip: String.raw`东大第1问和东北大数学B都非常喜欢把 3 阶联立方程组与矩阵对角化/若尔当标准形联动考查！`,
          example: {
            q: String.raw`求解联立方程组 $\begin{cases}x' = x + 2y,\\ y' = 2x + y,\end{cases}$ 满足 $x(0)=3,\; y(0)=1$。`,
            a: String.raw`系数矩阵 $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$，特征值 $\lambda_1=3$（特征向量 $(1,1)^{\mathsf T}$），$\lambda_2=-1$（特征向量 $(1,-1)^{\mathsf T}$）。
通解为 $\begin{pmatrix}x(t)\\y(t)\end{pmatrix} = C_1 e^{3t}\begin{pmatrix}1\\1\end{pmatrix} + C_2 e^{-t}\begin{pmatrix}1\\-1\end{pmatrix}$。
代入初值 $C_1+C_2=3,\; C_1-C_2=1 \implies C_1=2,\; C_2=1$。
故 $x(t)=2e^{3t}+e^{-t},\; y(t)=2e^{3t}-e^{-t}$。`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`克莱罗方程、奇解与幂级数解法（クレロー型・特異解・べき級数解法）`,
          summary: String.raw`- **克莱罗（Clairaut）方程**：$y = xy' + f(y')$。通解是一族直线 $y = Cx + f(C)$；该直线族的包络线（由 $x+f'(C)=0$ 消去 $C$）构成**奇解（特異解）**。
- **幂级数解法**：对 $x=0$ 为常点的变系数线性方程，设 $y=\sum_{n=0}^{\infty}a_n x^n$ 代入比较同次幂系数，建立 $a_n$ 递推式（正则奇点时用 Frobenius 级数 $y=x^r\sum a_n x^n$）。`,
          examTip: String.raw`克莱罗方程是《数学I》3編-1 与东大第1问的经典“杀手锏”，看到 $y=xy'+f(y')$ 一定要同时写出“一般解”与“特異解”！`,
          example: {
            q: String.raw`求微分方程 $y = xy' - (y')^2$ 的通解与奇解。`,
            a: String.raw`记 $p=y'$，两边对 $x$ 求导：$p = p + (x - 2p)\frac{dp}{dx} \implies (x-2p)\frac{dp}{dx}=0$。
1. $\frac{dp}{dx}=0 \implies p=C$，得通解（一般解）$y = Cx - C^2$。
2. $x-2p=0 \implies p=\frac{x}{2}$，代入原方程得奇解（特異解）$y = \frac{x^2}{4}$（正是通解直线族的包络抛物线）。`
          }
        }
      ]
    }
  },
  {
    id: 'ch3-2',
    book: '数学I',
    module: 'M3',
    chapterNum: '3編 第2章',
    title: String.raw`偏微分方程式（三大经典PDE、特征线法与变量分离法）`,
    sections: '§1–§2（跳过 §3 差分数值法）',
    examBadge: '东大 ★★★（第5问与傅里叶融合）｜东北大 ★★★（数学B必考）',
    priority: 'core',
    linkedSubtopics: ['M3-3'],
    overview: String.raw`重点掌握热传导方程、波动方程与拉普拉斯方程（直角坐标与极坐标圆盘/圆环）的变量分离法，以及一维波动方程的达朗贝尔行波公式。`,
    levels: {
      basic: [
        {
          title: String.raw`一阶线性偏微分方程与特征线法（1階偏微分方程式・特性曲線法）`,
          summary: String.raw`一阶拟线性方程 $P(x,y,u)u_x + Q(x,y,u)u_y = R(x,y,u)$ 对应特征方程：
$$\frac{dx}{P} = \frac{dy}{Q} = \frac{du}{R}.$$
求出两个独立首次积分 $\varphi(x,y,u)=C_1,\; \psi(x,y,u)=C_2$，一般解即为 $\Phi(\varphi,\psi)=0$（或 $u$ 的显式任意函数形式）。`,
          examTip: String.raw`最常考的常系数对流方程 $u_t + c u_x = 0$ 的通解为 $u(x,t)=f(x-ct)$，物理意义是波速为 $c$ 的右行波。`,
          example: {
            q: String.raw`求偏微分方程 $u_t + 3u_x = 0$ 满足初始条件 $u(x,0)=\sin x$ 的解。`,
            a: String.raw`特征方程 $\frac{dt}{1}=\frac{dx}{3}=\frac{du}{0}$，得特征不变量 $x-3t=C_1,\; u=C_2$。
故一般解为 $u(x,t)=f(x-3t)$。代入初始条件 $f(x)=\sin x$，得 $u(x,t)=\sin(x-3t)$。`
          }
        },
        {
          title: String.raw`一维波动方程的达朗贝尔公式（ダランベールの公式）`,
          summary: String.raw`无界弦振动问题 $u_{tt} = c^2 u_{xx}\;(-\infty<x<\infty)$，初始位移 $u(x,0)=\varphi(x)$，初始速度 $u_t(x,0)=\psi(x)$。
作特征坐标变换 $\xi = x-ct,\; \eta = x+ct$，方程化为 $u_{\xi\eta}=0$，得通解 $u = F(x-ct)+G(x+ct)$ 及 **d'Alembert 公式**：
$$u(x,t) = \frac{1}{2}\bigl(\varphi(x-ct)+\varphi(x+ct)\bigr) + \frac{1}{2c}\int_{x-ct}^{x+ct}\psi(s)\,ds.$$`,
          examTip: String.raw`遇到 $u_{tt}=c^2u_{xx}$ 要求化简为标准形或求无界区域解时，直接套 $\xi=x-ct,\;\eta=x+ct$！`,
          example: {
            q: String.raw`求 $u_{tt} = 4u_{xx}$ 满足 $u(x,0)=0,\; u_t(x,0)=\cos x$ 的解。`,
            a: String.raw`这里 $c=2,\;\varphi(x)=0,\;\psi(x)=\cos x$。由达朗贝尔公式：
$$u(x,t) = \frac{1}{4}\int_{x-2t}^{x+2t}\cos s\,ds = \frac{1}{4}\bigl(\sin(x+2t)-\sin(x-2t)\bigr) = \frac{1}{2}\cos x\sin(2t).$$`
          }
        }
      ],
      standard: [
        {
          title: String.raw`变量分离法解热传导方程（熱伝導方程式の変数分離法）`,
          summary: String.raw`有限长杆热传导：$u_t = \kappa u_{xx}\;(0<x<L,\; t>0)$，齐次边界条件 $u(0,t)=u(L,t)=0$，初始温度 $u(x,0)=f(x)$。
标准四步法：
1. 设 $u(x,t)=X(x)T(t)$，分离变量得 $\frac{T'}{\kappa T}=\frac{X''}{X}=-\lambda$；
2. 由边界条件 $X(0)=X(L)=0$ 求出特征值 $\lambda_n = \left(\frac{n\pi}{L}\right)^2$ 与特征函数 $X_n(x)=\sin\frac{n\pi x}{L}\;(n=1,2,\dots)$；
3. 解 $T_n(t)=e^{-\kappa(n\pi/L)^2 t}$，线性叠加得 $u(x,t)=\sum_{n=1}^{\infty} b_n e^{-\kappa(n\pi/L)^2 t}\sin\frac{n\pi x}{L}$；
4. 用正弦级数匹配初始条件：$b_n = \frac{2}{L}\int_0^L f(x)\sin\frac{n\pi x}{L}\,dx$。`,
          examTip: String.raw`务必讨论 $\lambda<0,\; \lambda=0,\; \lambda>0$ 三种情形说明为何只有 $\lambda>0$ 有非平凡解（若是绝热边界 $u_x(0,t)=u_x(L,t)=0$，则 $\lambda=0$ 也有常数解 $a_0/2$，千万别漏！）。`,
          example: {
            q: String.raw`求热传导方程 $u_t = u_{xx}\;(0<x<\pi, t>0)$ 满足 $u(0,t)=u(\pi,t)=0$ 及 $u(x,0)=3\sin x - \sin 2x$ 的解。`,
            a: String.raw`变量分离得特征函数 $\sin(nx)$ 及对应时间衰减 $e^{-n^2 t}$，叠加通解为
$$u(x,t) = \sum_{n=1}^{\infty} b_n e^{-n^2 t}\sin(nx).$$
对比初始条件 $u(x,0)=3\sin x - \sin 2x$，直接读出 $b_1=3,\; b_2=-1$，其余 $b_n=0$。
故 $u(x,t) = 3e^{-t}\sin x - e^{-4t}\sin(2x)$。`
          }
        },
        {
          title: String.raw`极坐标拉普拉斯方程与圆盘狄利克雷问题（極座標ラプラス方程式）`,
          summary: String.raw`圆盘 $r<a$ 内 $\Delta u = u_{rr}+\frac{1}{r}u_r+\frac{1}{r^2}u_{\theta\theta}=0$，边界 $u(a,\theta)=f(\theta)$。
设 $u(r,\theta)=R(r)\Theta(\theta)$，由 $2\pi$ 周期性得 $\Theta_n(\theta)=a_n\cos n\theta + b_n\sin n\theta\;(n\ge 0)$；
径向欧拉方程 $r^2R''+rR'-n^2R=0$ 解为 $r^n$ 与 $r^{-n}$（$n=0$ 时为 $1$ 与 $\ln r$）。
因圆盘内部 $r=0$ 处有界，舍去 $r^{-n}$ 与 $\ln r$，得通解：
$$u(r,\theta) = \frac{a_0}{2} + \sum_{n=1}^{\infty}\left(\frac{r}{a}\right)^n(a_n\cos n\theta + b_n\sin n\theta).$$`,
          examTip: String.raw`如果是**圆盘外部 $r>a$** 且无穷远处有界，则保留 $r^{-n}$ 舍去 $r^n$；如果是**圆环 $a<r<b$**，则 $r^n$ 和 $r^{-n}$（及 $1,\ln r$）全部保留！`,
          example: {
            q: String.raw`求单位圆盘 $r<1$ 内调和函数满足边界条件 $u(1,\theta) = 1 + 2\cos\theta - \sin 3\theta$。`,
            a: String.raw`由圆盘内有界调和函数通解形式，直接按傅里叶基匹配边界条件 $r=1$：
$$u(r,\theta) = 1 + 2r\cos\theta - r^3\sin 3\theta.$$`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`非齐次边界条件的稳态分解法（非同次境界条件の定常解分離）`,
          summary: String.raw`若热传导方程边界非齐次，例如 $u(0,t)=T_1,\; u(L,t)=T_2$（或含与时间无关的热源项 $q(x)$）：
将解拆为 **稳态解 $v(x)$ + 瞬态齐次解 $w(x,t)$**：$u(x,t) = v(x) + w(x,t)$。
- $v(x)$ 满足 $v''(x)=0$ 及非齐次边界 $v(0)=T_1, v(L)=T_2 \implies v(x)=T_1+\frac{T_2-T_1}{L}x$；
- $w(x,t)$ 满足齐次方程 $w_t=\kappa w_{xx}$、**齐次边界** $w(0,t)=w(L,t)=0$，以及修正初值 $w(x,0)=f(x)-v(x)$！`,
          examTip: String.raw`这一技巧在东北大数学B和东大第5问中出现频率极高——只要边界非零，先减去稳态特解 $v(x)$ 齐次化边界，立刻回归标准变量分离！`,
          example: {
            q: String.raw`将非齐次热传导问题 $u_t = u_{xx}\;(0<x<1)$，$u(0,t)=1,\; u(1,t)=3$，$u(x,0)=1+2x+\sin(\pi x)$ 求解。`,
            a: String.raw`1. 求稳态解：$v''(x)=0,\; v(0)=1,\; v(1)=3 \implies v(x)=1+2x$。
2. 令 $w(x,t)=u(x,t)-v(x)$，则 $w_t=w_{xx}$，齐次边界 $w(0,t)=w(1,t)=0$，初值 $w(x,0)=(1+2x+\sin\pi x)-(1+2x)=\sin(\pi x)$。
3. 直接得 $w(x,t)=e^{-\pi^2 t}\sin(\pi x)$，故 $u(x,t) = 1 + 2x + e^{-\pi^2 t}\sin(\pi x)$。`
          }
        }
      ]
    }
  }
];
