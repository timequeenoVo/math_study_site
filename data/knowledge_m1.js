window.MATH_KNOWLEDGE = window.MATH_KNOWLEDGE || {};
window.MATH_KNOWLEDGE['M1'] = [
  {
    id: 'ch1-1',
    book: '数学I',
    module: 'M1',
    chapterNum: '1編 第1章',
    title: String.raw`代数学（矩阵、行列式、线性空间、特征值与矩阵解析）`,
    sections: '§1–§7, §9–§11（跳过 §8 雅可比数值法）',
    examBadge: '东大 ★★★（固定第2问）｜东北大 ★★★（数学A核心）',
    priority: 'core',
    linkedSubtopics: ['M1-1', 'M1-2', 'M1-3', 'M1-4', 'M1-5'],
    overview: String.raw`线性代数是两校共同的绝对拿分支柱。东北大数学A极爱考标准特征值/正交对角化、二次型与厄米矩阵性质；东大第2问常综合考查线性映射核与像、不变子空间、若尔当标准形及矩阵指数函数。`,
    levels: {
      basic: [
        {
          title: String.raw`特殊矩阵与共轭转置（対称・直交・エルミート・ユニタリー・正規行列）`,
          summary: String.raw`设 $A^* = \overline{A}^{\mathsf T}$ 为共轭转置（随伴矩阵），内积满足 $\langle Ax, y\rangle = \langle x, A^*y\rangle$：
- **实对称 / 厄米矩阵**：$A^{\mathsf T}=A$ / $A^*=A$（特征值全为实数）
- **正交 / 酉矩阵**：$A^{\mathsf T}A=I$ / $A^*A=I$（保持内积与范数 $\|Ax\|=\|x\|$）
- **正规矩阵**：$AA^*=A^*A$（可酉对角化的充要条件）
- **迹的性质**：$\operatorname{tr}(AB)=\operatorname{tr}(BA)$，$\operatorname{tr}(P^{-1}AP)=\operatorname{tr}(A)=\sum\lambda_i$。`,
          examTip: String.raw`东北大极爱直接考 $A^*A=I$ 推出特征值模长为 $1$，或用 $\langle Ax, x\rangle$ 证明厄米矩阵特征值为实数。`,
          example: {
            q: String.raw`证明：若 $A$ 为 $n$ 阶厄米矩阵（$A^*=A$），则 $A$ 的所有特征值均为实数，且对应不同特征值的特征向量正交。`,
            a: String.raw`设 $Ax=\lambda x$（$x\neq 0$）。对内积 $\langle Ax,x\rangle$ 计算：
$$\lambda \|x\|^2 = \langle \lambda x, x\rangle = \langle Ax, x\rangle = \langle x, A^*x\rangle = \langle x, Ax\rangle = \langle x, \lambda x\rangle = \bar{\lambda}\|x\|^2.$$
因 $\|x\|^2 > 0$，故 $\lambda = \bar{\lambda}$，即 $\lambda\in\mathbb{R}$。
再设 $Ax=\lambda x, Ay=\mu y$（$\lambda\neq\mu$），则
$$\lambda\langle x,y\rangle = \langle Ax,y\rangle = \langle x,Ay\rangle = \mu\langle x,y\rangle \implies (\lambda-\mu)\langle x,y\rangle = 0 \implies \langle x,y\rangle = 0.$$`
          }
        },
        {
          title: String.raw`行列式性质、分块行列式与矩阵的秩（行列式と階数）`,
          summary: String.raw`行列式核心公式：
- $\det(AB)=\det A\det B$，$\det(cA)=c^n\det A$，$\det(A^{-1})=(\det A)^{-1}$。
- **舒尔补分块公式**（若 $D$ 可逆）：
$$\det\begin{pmatrix}A & C\\ B & D\end{pmatrix} = \det(A - CD^{-1}B)\det D.$$
- **秩的基本不等式**：$\operatorname{rank}(AB)\le\min(\operatorname{rank}A,\operatorname{rank}B)$；若 $P,Q$ 可逆，则 $\operatorname{rank}(PAQ)=\operatorname{rank}A$。`,
          examTip: String.raw`遇到 $n$ 阶对称/循环行列式，优先观察“所有行加到第一行”或“相邻行相减降阶”。`,
          example: {
            q: String.raw`计算 $n$ 阶行列式 $D_n = \det\begin{pmatrix}a & b & \cdots & b\\ b & a & \cdots & b\\ \vdots & \vdots & \ddots & \vdots\\ b & b & \cdots & a\end{pmatrix}$。`,
            a: String.raw`将第 $2,\dots,n$ 列全部加到第 $1$ 列，第 $1$ 列各元素均变为 $a+(n-1)b$，提出公因子：
$$D_n = \bigl(a+(n-1)b\bigr)\det\begin{pmatrix}1 & b & \cdots & b\\ 1 & a & \cdots & b\\ \vdots & \vdots & \ddots & \vdots\\ 1 & b & \cdots & a\end{pmatrix}.$$
再用第 $1$ 行分别减去第 $2,\dots,n$ 行（或第 $2,\dots,n$ 行各减去第 $1$ 行），化为上三角矩阵，对角线元素为 $1, a-b, \dots, a-b$，故
$$D_n = \bigl(a+(n-1)b\bigr)(a-b)^{n-1}.$$`
          }
        },
        {
          title: String.raw`线性方程组解的结构与相容性（連立1次方程式の解空間）`,
          summary: String.raw`对 $m\times n$ 矩阵 $A$ 与方程 $Ax=b$：
- **有解充要条件（Rouché–Capelli）**：$\operatorname{rank}(A)=\operatorname{rank}(A\mid b)$。
- 唯一解 $\iff \operatorname{rank}(A)=\operatorname{rank}(A\mid b)=n$；无穷多解时自由度为 $n-\operatorname{rank}(A)$。
- **通解结构**：$x = x_0 + c_1v_1 + \dots + c_kv_k$，其中 $x_0$ 为非齐次特解，$\{v_i\}$ 为齐次方程 $Ax=0$ 的基础解系。`,
          examTip: String.raw`含参数线性方程组讨论时，先算系数矩阵行列式（方阵时）找出临界参数值，再逐一代入比较增广矩阵的秩。`,
          example: {
            q: String.raw`讨论实参数 $a,b$ 取何值时，方程组 $\begin{pmatrix}1&1&1\\1&2&a\\1&a&2\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}1\\b\\1\end{pmatrix}$ 有唯一解、无穷多解或无解。`,
            a: String.raw`对增广矩阵作初等行变换：
$$\begin{pmatrix}1&1&1&1\\1&2&a&b\\1&a&2&1\end{pmatrix} \to \begin{pmatrix}1&1&1&1\\0&1&a-1&b-1\\0&a-1&1&0\end{pmatrix} \to \begin{pmatrix}1&1&1&1\\0&1&a-1&b-1\\0&0&1-(a-1)^2&-(a-1)(b-1)\end{pmatrix}.$$
因 $1-(a-1)^2 = a(2-a)$：
1. $a\neq 0$ 且 $a\neq 2$ 时，$\operatorname{rank}A=3$，有**唯一解**。
2. $a=0$ 时，第三行为 $(0,0,0,b-1)$：$b=1$ 时无穷多解，$b\neq 1$ 时无解。
3. $a=2$ 时，第三行为 $(0,0,0,1-b)$：$b=1$ 时无穷多解，$b\neq 1$ 时无解。`
          }
        },
        {
          title: String.raw`线性无关、基底、维数与格拉姆-施密特正交化（基底・次元・直交化）`,
          summary: String.raw`- 向量组 $v_1,\dots,v_k$ 线性无关 $\iff c_1v_1+\dots+c_kv_k=0 \implies c_1=\dots=c_k=0$。
- **Gram–Schmidt 正交化**：由线性无关组 $\{x_1,\dots,x_k\}$ 构造标准正交基 $\{e_1,\dots,e_k\}$：
$$y_1 = x_1,\quad e_1=\frac{y_1}{\|y_1\|};\qquad y_j = x_j - \sum_{i=1}^{j-1}\langle x_j, e_i\rangle e_i,\quad e_j = \frac{y_j}{\|y_j\|}.$$`,
          examTip: String.raw`计算正交化时，先不除以模长（保留整数向量 $y_j$）进行正交化，最后统一单位化，可以大幅减少分数运算错误！`,
          example: {
            q: String.raw`对 $x_1=(1,1,0)^{\mathsf T},\; x_2=(1,0,1)^{\mathsf T}$ 进行 Gram–Schmidt 标准正交化。`,
            a: String.raw`1. 取 $y_1 = x_1 = (1,1,0)^{\mathsf T}$，$\|y_1\|=\sqrt{2}$，故 $e_1 = \frac{1}{\sqrt{2}}(1,1,0)^{\mathsf T}$。
2. 计算 $y_2 = x_2 - \frac{\langle x_2, y_1\rangle}{\|y_1\|^2}y_1 = (1,0,1)^{\mathsf T} - \frac{1}{2}(1,1,0)^{\mathsf T} = \left(\frac{1}{2}, -\frac{1}{2}, 1\right)^{\mathsf T}$。
3. 取同向整数向量 $\tilde{y}_2 = (1,-1,2)^{\mathsf T}$，$\|\tilde{y}_2\|=\sqrt{6}$，故 $e_2 = \frac{1}{\sqrt{6}}(1,-1,2)^{\mathsf T}$。`
          }
        }
      ],
      standard: [
        {
          title: String.raw`线性映射、核与像及维数公式（線形写像の核と像・次元定理）`,
          summary: String.raw`对线性映射 $f: V \to W$：
- $\ker f = \{x\in V\mid f(x)=0\}$，$\operatorname{Im} f = \{f(x)\mid x\in V\}$。
- **秩-零度定理（次元定理）**：$\dim V = \dim\ker f + \dim\operatorname{Im} f$。
- **表示矩阵换基公式**：若新基与旧基满足 $(e'_1,\dots,e'_n)=(e_1,\dots,e_n)P$，则同一线性变换的新表示矩阵为 $A' = P^{-1}AP$。`,
          examTip: String.raw`证明 $\operatorname{rank}(A^2)=\operatorname{rank}(A)$ 或直和分解 $V=\ker f \oplus \operatorname{Im} f$ 时，维数公式是最强武器。`,
          example: {
            q: String.raw`设线性变换 $f:V\to V$ 满足 $f^2 = f$（投影算子）。证明 $V = \ker f \oplus \operatorname{Im} f$。`,
            a: String.raw`1. **任意向量可分解**：对任意 $v\in V$，写 $v = (v - f(v)) + f(v)$。因 $f(v-f(v))=f(v)-f^2(v)=0$，故 $v-f(v)\in\ker f$，且 $f(v)\in\operatorname{Im} f$，因此 $V = \ker f + \operatorname{Im} f$。
2. **交集为零**：若 $w\in\ker f \cap \operatorname{Im} f$，则 $f(w)=0$ 且存在 $u$ 使 $w=f(u)$。于是 $w=f(u)=f^2(u)=f(w)=0$。
综上 $V = \ker f \oplus \operatorname{Im} f$。`
          }
        },
        {
          title: String.raw`特征值、特征向量与正交对角化（固有値・直交対角化）`,
          summary: String.raw`- 特征方程 $\det(\lambda I - A)=0$；所有特征值之和 $=\operatorname{tr}A$，之积 $=\det A$。
- **一般矩阵可对角化 $\iff$** 每个特征值的几何重数 $\dim\ker(\lambda I-A)$ 等于代数重数。
- **实对称矩阵正交对角化**：必存在正交矩阵 $P$（各列为标准正交特征向量）使 $P^{\mathsf T}AP = \operatorname{diag}(\lambda_1,\dots,\lambda_n)$。若出现重特征值，在对应特征子空间内用 Gram–Schmidt 正交化即可。`,
          examTip: String.raw`做完对角化务必用两秒心算验算：$\sum \lambda_i = \operatorname{tr} A$ 且 $\prod \lambda_i = \det A$，同时检查特征向量两两内积为 $0$！`,
          example: {
            q: String.raw`求实对称矩阵 $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ 的正交对角化 $P^{\mathsf T}AP=D$，并求 $A^n$。`,
            a: String.raw`1. 特征方程 $(\lambda-2)^2 - 1 = 0 \implies \lambda_1=3,\; \lambda_2=1$（验算：$3+1=4=\operatorname{tr}A$，$3\cdot 1=3=\det A$）。
2. $\lambda_1=3$ 对应单位特征向量 $p_1=\frac{1}{\sqrt{2}}(1,1)^{\mathsf T}$；$\lambda_2=1$ 对应 $p_2=\frac{1}{\sqrt{2}}(1,-1)^{\mathsf T}$。
3. 令 $P=\frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$，则 $P^{\mathsf T}AP = \operatorname{diag}(3,1)$。
4. $A^n = P\operatorname{diag}(3^n,1)P^{\mathsf T} = \frac{1}{2}\begin{pmatrix}3^n+1 & 3^n-1\\ 3^n-1 & 3^n+1\end{pmatrix}$。`
          }
        },
        {
          title: String.raw`二次型、主轴化与正定性判别（2次形式・正定値性）`,
          summary: String.raw`实二次型 $Q(x)=x^{\mathsf T}Ax$（$A^{\mathsf T}=A$）：
- 经正交变换 $x=Py$ 化为标准形 $Q = \lambda_1 y_1^2 + \dots + \lambda_n y_n^2$（主轴化）。
- **正定矩阵（正定値行列）等价条件**：
  1. 对任意 $x\neq 0$，$x^{\mathsf T}Ax > 0$；
  2. $A$ 的全部特征值 $\lambda_i > 0$；
  3. **西尔维斯特判别法**：所有顺序主子式 $\Delta_1,\Delta_2,\dots,\Delta_n > 0$。
- **瑞利商极值**：$\lambda_{\min}\|x\|^2 \le x^{\mathsf T}Ax \le \lambda_{\max}\|x\|^2$。`,
          examTip: String.raw`瑞利商 $\max_{\|x\|=1} x^{\mathsf T}Ax = \lambda_{\max}$ 在东大/东北大中经常与“带约束二次极值”或“矩阵 2-范数 $\|A\|_2 = \sqrt{\lambda_{\max}(A^{\mathsf T}A)}$”联动考查！`,
          example: {
            q: String.raw`求实对称矩阵 $A=\begin{pmatrix}2 & a & 0\\ a & 2 & a\\ 0 & a & 2\end{pmatrix}$ 为正定矩阵的实数 $a$ 的取值范围。`,
            a: String.raw`由西尔维斯特判别法，计算各顺序主子式：
- $\Delta_1 = 2 > 0$；
- $\Delta_2 = 4 - a^2 > 0 \iff |a| < 2$；
- $\Delta_3 = 2(4-a^2) - a(2a) = 8 - 4a^2 > 0 \iff |a| < \sqrt{2}$。
取交集得 $-\sqrt{2} < a < \sqrt{2}$。`
          }
        },
        {
          title: String.raw`凯莱-哈密顿定理与矩阵多项式降次（ケーリー・ハミルトンの定理）`,
          summary: String.raw`设 $p(\lambda)=\det(\lambda I - A)$ 为 $A$ 的特征多项式，则 $p(A)=O$。
应用：
1. 求高次幂 $A^n$：作多项式带余除法 $x^n = q(x)p(x) + r(x)$，代入特征值（重根时对 $x$ 求导）确定余式 $r(x)$ 系数，即得 $A^n = r(A)$。
2. 用 $A$ 的多项式表示 $A^{-1}$。`,
          examTip: String.raw`对于 $2\times 2$ 矩阵，直接背熟 $A^2 - (\operatorname{tr}A)A + (\det A)I = O$，能省下大量对角化时间。`,
          example: {
            q: String.raw`设 $A=\begin{pmatrix}3&-1\\1&1\end{pmatrix}$，用凯莱-哈密顿定理求 $A^n$。`,
            a: String.raw`特征多项式 $p(\lambda)=(\lambda-2)^2$（有重根 $\lambda=2$）。设
$$x^n = q(x)(x-2)^2 + a_n x + b_n.$$
代入 $x=2$ 得 $2^n = 2a_n + b_n$；两边求导再代入 $x=2$ 得 $n2^{n-1} = a_n$。
解得 $b_n = (1-n)2^n$。因此
$$A^n = n2^{n-1}A + (1-n)2^n I = 2^{n-1}\begin{pmatrix}n+2 & -n\\ n & 2-n\end{pmatrix}.$$`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`若尔当标准形与广义特征向量链（ジョルダン標準形）`,
          summary: String.raw`任意复方阵 $A$ 相似于若尔当标准形 $J = P^{-1}AP$，每个若尔当块 $J_k(\lambda)=\lambda I_k + N_k$（上副对角线为 $1$）。
- 特征值 $\lambda$ 对应的大小 $\ge r$ 的若尔当块个数为：
$$d_r = \dim\ker(A-\lambda I)^r - \dim\ker(A-\lambda I)^{r-1} = \operatorname{rank}(A-\lambda I)^{r-1} - \operatorname{rank}(A-\lambda I)^r.$$
- 找过渡矩阵 $P$：从最高阶广义特征向量 $v_k\in\ker(A-\lambda I)^k\setminus\ker(A-\lambda I)^{k-1}$ 出发，反向生成锁链 $v_{k-1}=(A-\lambda I)v_k,\dots,v_1=(A-\lambda I)^{k-1}v_k$。`,
          examTip: String.raw`东大第2问常考“证明不可对角化”并求 Jordan 标准形：记住关键判据 $\ker(A-\lambda I)\neq \ker(A-\lambda I)^2 \implies$ 必有阶数 $\ge 2$ 的若尔当块，故不可对角化！`,
          example: {
            q: String.raw`求矩阵 $A=\begin{pmatrix}2&1&0\\0&2&0\\0&1&2\end{pmatrix}$ 的若尔当标准形 $J$ 与可逆矩阵 $P$ 使 $P^{-1}AP=J$。`,
            a: String.raw`特征值仅有 $\lambda=2$（代数重数 $3$）。令 $N = A - 2I = \begin{pmatrix}0&1&0\\0&0&0\\0&1&0\end{pmatrix}$。
- $\operatorname{rank}N = 1 \implies \dim\ker N = 2$（共有 $2$ 个若尔当块）；
- $N^2 = O \implies$ 最大若尔当块阶数为 $2$。
故 $J = \begin{pmatrix}2&1&0\\0&2&0\\0&0&2\end{pmatrix}$。
取 $v_2=(0,1,0)^{\mathsf T}\notin\ker N$，则 $v_1 = Nv_2 = (1,0,1)^{\mathsf T}$；另取与 $v_1$ 线性无关的 $v_3=(1,0,0)^{\mathsf T}\in\ker N$。
令 $P=(v_1,v_2,v_3)=\begin{pmatrix}1&0&1\\0&1&0\\1&0&0\end{pmatrix}$，即有 $P^{-1}AP=J$。`
          }
        },
        {
          title: String.raw`矩阵指数函数与矩阵微分（行列指数関数 $e^{tA}$）`,
          summary: String.raw`定义 $e^{tA} = \sum_{k=0}^{\infty}\frac{t^k}{k!}A^k$：
- $\frac{d}{dt}e^{tA} = Ae^{tA} = e^{tA}A$，且 $e^{O}=I$，$(e^{tA})^{-1}=e^{-tA}$。
- **交换性陷阱**：仅当 $AB=BA$ 时才有 $e^{A+B}=e^Ae^B$！
- **核心计算法**：
  1. 可对角化：$e^{tA} = P\operatorname{diag}(e^{\lambda_1 t},\dots,e^{\lambda_n t})P^{-1}$；
  2. 若尔当块 $J_k(\lambda)=\lambda I+N$（因 $\lambda I$ 与 $N$ 交换且 $N^k=O$）：
  $$e^{tJ_k(\lambda)} = e^{\lambda t}\left(I + tN + \frac{t^2}{2!}N^2 + \dots + \frac{t^{k-1}}{(k-1)!}N^{k-1}\right).$$
- **行列式公式（Jacobi/Liouville）**：$\det(e^A) = e^{\operatorname{tr} A}$。`,
          examTip: String.raw`矩阵指数函数直接连通“线代”与“联立常微分方程组 $x'(t)=Ax(t)$ 的解 $x(t)=e^{tA}x(0)$”，是两校最高频跨模块考点之一。`,
          example: {
            q: String.raw`设 $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$，求矩阵指数 $e^{tA}$ 及 $\det(e^{tA})$。`,
            a: String.raw`拆分 $A = I + N$，其中 $N=\begin{pmatrix}0&2\\0&0\end{pmatrix}$ 满足 $IN=NI$ 且 $N^2=O$。
于是
$$e^{tA} = e^{tI}e^{tN} = e^t I(I + tN) = \begin{pmatrix}e^t & 2te^t\\ 0 & e^t\end{pmatrix}.$$
行列式 $\det(e^{tA}) = e^{2t} = e^{\operatorname{tr}(tA)}$，验算一致。`
          }
        },
        {
          title: String.raw`不变子空间与同时对角化（不変部分空間・同時対角化）`,
          summary: String.raw`- 若线性变换 $T$ 满足 $T(W)\subset W$，称 $W$ 为 $T$-不变子空间。若在基分解 $V=W\oplus W'$ 下，表示矩阵呈分块上三角；若 $W'$ 也为不变子空间则呈分块对角。
- **同时对角化定理**：两个可对角化矩阵 $A,B$ 可被同一个可逆矩阵 $P$ 同时对角化 $\iff AB = BA$（可交换）。`,
          examTip: String.raw`东大证明题中若给出 $AB=BA$，立刻想到：对 $A$ 的任一特征子空间 $V_\lambda$，有 $A(Bv)=B(Av)=\lambda(Bv)$，即 $V_\lambda$ 是 $B$ 的不变子空间！`,
          example: {
            q: String.raw`设 $n$ 阶矩阵 $A,B$ 满足 $AB=BA$，且 $A$ 有 $n$ 个互不相同的特征值。证明 $B$ 必可对角化。`,
            a: String.raw`设 $A$ 的 $n$ 个互异特征值为 $\lambda_1,\dots,\lambda_n$，对应特征向量 $v_1,\dots,v_n$ 构成 $\mathbb{C}^n$ 的一组基。
对每个 $i$，由 $AB=BA$ 得
$$A(Bv_i) = B(Av_i) = \lambda_i(Bv_i).$$
因为 $\lambda_i$ 的特征子空间是一维的（由 $v_i$ 张成），故必存在常数 $\mu_i$ 使 $Bv_i = \mu_i v_i$。
于是 $v_1,\dots,v_n$ 也是 $B$ 的线性无关特征向量，令 $P=(v_1,\dots,v_n)$ 即有 $P^{-1}BP=\operatorname{diag}(\mu_1,\dots,\mu_n)$。`
          }
        }
      ]
    }
  },
  {
    id: 'ch1-2',
    book: '数学I',
    module: 'M1',
    chapterNum: '1編 第2章',
    title: String.raw`几何学（空间向量、直线平面与二次曲面）`,
    sections: '§1–§5',
    examBadge: '东大 ★★（常并入第4问几何/微积分）｜东北大 ★★（数学A基础工具）',
    priority: 'core',
    linkedSubtopics: ['M1-6'],
    overview: String.raw`三维空间解析几何是理解多元微积分切平面、法向量、曲面积分和旋转体体积的基础，常与二次型主轴化联动考查二次曲面的标准形分类。`,
    levels: {
      basic: [
        {
          title: String.raw`空间向量内积、外积与混合积（内積・外積・スカラー三重積）`,
          summary: String.raw`设 $a=(a_1,a_2,a_3),\; b=(b_1,b_2,b_3)$：
- **内积**：$a\cdot b = \|a\|\|b\|\cos\theta = a_1b_1+a_2b_2+a_3b_3$。
- **外积（叉积）**：$a\times b = \det\begin{pmatrix}i&j&k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{pmatrix}$，垂直于 $a,b$ 所在平面，模长 $\|a\times b\|=\|a\|\|b\|\sin\theta$ 为平行四边形面积。
- **标量三重积**：$(a\times b)\cdot c = \det(a,b,c)$，绝对值为平行六面体体积。`,
          examTip: String.raw`四面体体积 $= \frac{1}{6}|\det(a,b,c)|$；判断三向量共面 $\iff \det(a,b,c)=0$。`,
          example: {
            q: String.raw`求以 $A(1,0,0), B(0,2,0), C(0,0,3)$ 为顶点的三角形面积。`,
            a: String.raw`取边向量 $\overrightarrow{AB}=(-1,2,0),\; \overrightarrow{AC}=(-1,0,3)$。
外积 $\overrightarrow{AB}\times\overrightarrow{AC} = \det\begin{pmatrix}i&j&k\\-1&2&0\\-1&0&3\end{pmatrix} = (6,3,2)$。
三角形面积 $S = \frac{1}{2}\|\overrightarrow{AB}\times\overrightarrow{AC}\| = \frac{1}{2}\sqrt{36+9+4} = \frac{7}{2}$。`
          }
        },
        {
          title: String.raw`空间直线与平面方程（直線と平面の方程式）`,
          summary: String.raw`- **平面方程**（过 $p_0$、法向量 $n=(a,b,c)$）：$n\cdot(r-p_0)=0 \iff ax+by+cz+d=0$。
- **直线方程**（过 $p_0$、方向向量 $u=(l,m,n)$）：$r = p_0 + tu$，即 $\frac{x-x_0}{l}=\frac{y-y_0}{m}=\frac{z-z_0}{n}$。
- **点到平面距离**：$d = \frac{|ax_1+by_1+cz_1+d|}{\sqrt{a^2+b^2+c^2}}$。`,
          examTip: String.raw`两平面交线的方向向量可直接取两平面法向量的外积 $u = n_1\times n_2$。`,
          example: {
            q: String.raw`求过点 $P(1,-1,2)$ 且垂直于两平面 $x+2y-z=1$ 与 $2x-y+z=3$ 的平面方程。`,
            a: String.raw`所求平面的法向量垂直于两个已知法向量 $n_1=(1,2,-1)$ 与 $n_2=(2,-1,1)$，故取
$$n = n_1\times n_2 = (2-1,\; -2-1,\; -1-4) = (1,-3,-5).$$
代入点 $P(1,-1,2)$ 得 $1(x-1)-3(y+1)-5(z-2)=0$，即 $x-3y-5z+6=0$。`
          }
        }
      ],
      standard: [
        {
          title: String.raw`异面直线间最短距离（ねじれの位置にある2直線間の距離）`,
          summary: String.raw`设两异面直线 $L_1: r=p_1+tu_1$ 与 $L_2: r=p_2+su_2$（$u_1\times u_2\neq 0$）：
公垂线方向为 $n = u_1\times u_2$，最短距离等于连线向量 $p_2-p_1$ 在公垂线方向的投影长度：
$$d = \frac{|(p_2-p_1)\cdot(u_1\times u_2)|}{\|u_1\times u_2\|}.$$`,
          examTip: String.raw`若题目进一步求垂足坐标，设 $Q_1=p_1+tu_1, Q_2=p_2+su_2$，联立 $(Q_2-Q_1)\cdot u_1=0$ 与 $(Q_2-Q_1)\cdot u_2=0$ 即可解出 $t,s$。`,
          example: {
            q: String.raw`求两异面直线 $L_1: (x,y,z)=(t, 0, 1)$ 与 $L_2: (x,y,z)=(0, s, -s)$ 之间的最短距离。`,
            a: String.raw`取 $p_1=(0,0,1),\; u_1=(1,0,0)$；$p_2=(0,0,0),\; u_2=(0,1,-1)$。
则 $u_1\times u_2 = (0,1,1)$，$\|u_1\times u_2\|=\sqrt{2}$，$p_2-p_1=(0,0,-1)$。
最短距离 $d = \frac{|(0,0,-1)\cdot(0,1,1)|}{\sqrt{2}} = \frac{1}{\sqrt{2}}$。`
          }
        },
        {
          title: String.raw`二次曲线与二次曲面的正交化分类（2次曲線・2次曲面の標準形）`,
          summary: String.raw`一般二次方程 $x^{\mathsf T}Ax + 2b^{\mathsf T}x + c = 0$（$A^{\mathsf T}=A$）：
1. 对 $A$ 作正交变换 $x=Py$（旋转坐标轴）消去交叉项，得 $\sum \lambda_i y_i^2 + 2\tilde{b}^{\mathsf T}y + c = 0$；
2. 配方平移消去一次项，判断类型：
   - 椭球面：$\frac{X^2}{a^2}+\frac{Y^2}{b^2}+\frac{Z^2}{c^2}=1$；
   - 单叶/双叶双曲面：系数两正一负 / 一正两负；
   - 椭圆抛物面 / 双曲抛物面（马鞍面）：一个特征值为 $0$。`,
          examTip: String.raw`选正交矩阵 $P$ 时务必保证 $\det P = +1$（纯旋转，不改变右手系定向）！`,
          example: {
            q: String.raw`将二次曲线 $5x^2 + 4xy + 2y^2 = 6$ 化为标准形并指出曲线类型。`,
            a: String.raw`二次型矩阵 $A=\begin{pmatrix}5&2\\2&2\end{pmatrix}$，特征方程 $(\lambda-5)(\lambda-2)-4=\lambda^2-7\lambda+6=0$，特征值 $\lambda_1=6,\;\lambda_2=1$。
作旋转变换（$\det P=1$）后方程变为
$$6X^2 + Y^2 = 6 \implies X^2 + \frac{Y^2}{6} = 1,$$
是一个长半轴为 $\sqrt{6}$、短半轴为 $1$ 的椭圆。`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`三维旋转矩阵与罗德里格斯公式（3次元回転行列・Rodriguesの公式）`,
          summary: String.raw`绕单位轴 $u=(u_1,u_2,u_3)^{\mathsf T}$ 按右手法则旋转角 $\theta$ 的正交矩阵 $R\in SO(3)$：
- 性质：$R^{\mathsf T}R=I$，$\det R = 1$，特征值为 $1,\; e^{i\theta},\; e^{-i\theta}$，故 $\operatorname{tr}R = 1 + 2\cos\theta$。
- **Rodrigues 公式**：记反对称矩阵 $K=\begin{pmatrix}0&-u_3&u_2\\u_3&0&-u_1\\-u_2&u_1&0\end{pmatrix}$（满足 $Kv = u\times v$），则
$$R = e^{\theta K} = I + (\sin\theta)K + (1-\cos\theta)K^2.$$`,
          examTip: String.raw`东大精密工学与东北大机器人专攻经常用旋转矩阵考查 $SO(3)$ 性质：看到正交矩阵求旋转轴与转角，直接解 $(R-I)u=0$ 得轴，用 $\operatorname{tr}R=1+2\cos\theta$ 得转角！`,
          example: {
            q: String.raw`已知旋转矩阵 $R=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$，求其旋转轴方向与旋转角 $\theta$。`,
            a: String.raw`1. **旋转轴**：解 $(R-I)u=0$ 得 $u_3=u_1, u_1=u_2, u_2=u_3$，故单位旋转轴为 $u=\frac{1}{\sqrt{3}}(1,1,1)^{\mathsf T}$。
2. **旋转角**：由 $\operatorname{tr}R = 0 = 1 + 2\cos\theta$ 得 $\cos\theta = -\frac{1}{2}$，故 $\theta = \frac{2\pi}{3}$（验证 $Re_1=e_2$ 与右手定则一致）。`
          }
        }
      ]
    }
  }
];
