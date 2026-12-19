window.MATH_CATALOG = window.MATH_CATALOG || {};
window.MATH_CATALOG['M1'] = [
  {
    chapterId: 'ch1-1',
    book: '数学I',
    module: 'M1',
    pdf: '演習_大学院入試問題_数学I_文字版.pdf',
    chapterTitle: String.raw`1編 第1章 代数学`,
    sections: [
      {
        secCode: '§1',
        title: String.raw`ベクトル（向量）`,
        pdfPage: 9,
        examStatus: 'must',
        examNote: String.raw`两校核心必考基础`,
        items: [
          {
            code: '1.1',
            title: String.raw`行ベクトル・列ベクトル（行向量与列向量）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`由 $n$ 个有序数 $a_1, \dots, a_n$ 组成的 $n$ 维数向量分为行（横）向量与列（纵）向量；本书默认采用列向量，常用转置记号 $\mathrm{}^t(\cdots)$ 简写。`,
            formulas: [
              {
                eqNum: '(1.1)',
                name: String.raw`n维行（横）向量`,
                lhs: String.raw`a =`,
                rhs: String.raw`(a_1, a_2, \dots, a_n)`,
                full: String.raw`a = (a_1, a_2, \dots, a_n)`,
                hint: String.raw`行向量即 $(1, n)$ 型矩阵`
              },
              {
                eqNum: '(1.2)',
                name: String.raw`n维列（纵）向量`,
                lhs: String.raw`a =`,
                rhs: String.raw`\begin{bmatrix} a_1 \\ a_2 \\ \vdots \\ a_n \end{bmatrix} = {}^t(a_1, a_2, \dots, a_n)`,
                full: String.raw`a = \begin{bmatrix} a_1 \\ a_2 \\ \vdots \\ a_n \end{bmatrix} = {}^t(a_1, a_2, \dots, a_n)`,
                hint: String.raw`本书默认向量为列向量；左标 $\mathrm{}^t$ 表示转置`
              }
            ]
          }
        ]
      },
      {
        secCode: '§2',
        title: String.raw`行列（矩阵）`,
        pdfPage: 9,
        examStatus: 'must',
        examNote: String.raw`两校核心必考基础`,
        items: [
          {
            code: '2.1',
            title: String.raw`行列の定義（矩阵的定义）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`将 $mn$ 个实数或复数 $a_{ij}$ 排成 $m$ 行 $n$ 列构成 $(m, n)$ 型矩阵；$m = n$ 时称为 $n$ 阶方阵（正方行列），亦可按列向量分块表示。`,
            formulas: [
              {
                eqNum: '(1.3)',
                name: String.raw`(m, n)型矩阵定义`,
                lhs: String.raw`A =`,
                rhs: String.raw`\begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix} = (a_{ij})`,
                full: String.raw`A = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix} = (a_{ij})`,
                hint: String.raw`$a_{ij}$ 称为第 $(i, j)$ 分量，$1 \le i \le m,\; 1 \le j \le n$`
              },
              {
                eqNum: '(1.4)',
                name: String.raw`矩阵的列向量表示`,
                lhs: String.raw`A =`,
                rhs: String.raw`(a_1, a_2, \dots, a_n)`,
                full: String.raw`A = (a_1, a_2, \dots, a_n)`,
                hint: String.raw`其中 $a_j = {}^t(a_{1j}, a_{2j}, \dots, a_{mj})$ 为第 $j$ 列向量`
              }
            ]
          },
          {
            code: '2.2',
            title: String.raw`行列の相等（矩阵相等）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`同型矩阵相等当且仅当所有对应位置的元素完全相等。`,
            formulas: [
              {
                eqNum: '(1.5)',
                name: String.raw`矩阵相等条件`,
                lhs: String.raw`A = B \iff`,
                rhs: String.raw`a_{ij} = b_{ij} \quad (1 \le i \le m;\; 1 \le j \le n)`,
                full: String.raw`A = B \iff a_{ij} = b_{ij} \quad (1 \le i \le m;\; 1 \le j \le n)`,
                hint: String.raw`前提是 $A, B$ 均为 $(m, n)$ 同型矩阵`
              }
            ]
          },
          {
            code: '2.3',
            title: String.raw`行列の加（減）法（矩阵的加减法）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`同型矩阵按对应元素逐项相加减，矩阵加法满足交换律与结合律。`,
            formulas: [
              {
                eqNum: '(1.6)',
                name: String.raw`矩阵加减法定义`,
                lhs: String.raw`A + B,\; A - B`,
                rhs: String.raw`A + B = (a_{ij} + b_{ij}) = B + A,\quad A - B = (a_{ij} - b_{ij})`,
                full: String.raw`A + B = (a_{ij} + b_{ij}) = B + A,\quad A - B = (a_{ij} - b_{ij})`,
                hint: String.raw`仅同型矩阵可相加减`
              }
            ]
          },
          {
            code: '2.4',
            title: String.raw`スカラー乗法（数乘）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`标量 $c$ 乘矩阵等于将矩阵中每个元素都乘以 $c$。`,
            formulas: [
              {
                eqNum: '(1.7)',
                name: String.raw`矩阵数乘`,
                lhs: String.raw`cA =`,
                rhs: String.raw`(c a_{ij}) = Ac`,
                full: String.raw`cA = (c a_{ij}) = Ac`,
                hint: String.raw`$c$ 为标量（实数或复数），注意区别行列式数乘 $|cA| = c^n|A|$`
              }
            ]
          },
          {
            code: '2.5',
            title: String.raw`行列の積（矩阵乘法）`,
            examStatus: 'must',
            examNote: String.raw`核心基础`,
            summary: String.raw`$(l, m)$ 型矩阵 $A$ 与 $(m, n)$ 型矩阵 $B$ 相乘得 $(l, n)$ 型矩阵 $AB$；一般不满足交换律，若 $AB = BA$ 则称两者可交换（可換）。`,
            formulas: [
              {
                eqNum: '(1.8)',
                name: String.raw`左乘矩阵 A 的型`,
                lhs: String.raw`A =`,
                rhs: String.raw`\begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1m} \\ a_{21} & a_{22} & \cdots & a_{2m} \\ \vdots & \vdots & \ddots & \vdots \\ a_{l1} & a_{l2} & \cdots & a_{lm} \end{bmatrix} = (a_{ij}) \quad (l, m)\text{型}`,
                full: String.raw`A = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1m} \\ a_{21} & a_{22} & \cdots & a_{2m} \\ \vdots & \vdots & \ddots & \vdots \\ a_{l1} & a_{l2} & \cdots & a_{lm} \end{bmatrix} = (a_{ij}) \quad (l, m)\text{型}`,
                hint: String.raw`左矩阵列数 $m$ 必须等于右矩阵行数`
              },
              {
                eqNum: '(1.9)',
                name: String.raw`右乘矩阵 B 的型`,
                lhs: String.raw`B =`,
                rhs: String.raw`\begin{bmatrix} b_{11} & b_{12} & \cdots & b_{1n} \\ b_{21} & b_{22} & \cdots & b_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ b_{m1} & b_{m2} & \cdots & b_{mn} \end{bmatrix} = (b_{jk}) \quad (m, n)\text{型}`,
                full: String.raw`B = \begin{bmatrix} b_{11} & b_{12} & \cdots & b_{1n} \\ b_{21} & b_{22} & \cdots & b_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ b_{m1} & b_{m2} & \cdots & b_{mn} \end{bmatrix} = (b_{jk}) \quad (m, n)\text{型}`,
                hint: String.raw`右矩阵为 $(m, n)$ 型`
              },
              {
                eqNum: '(1.10)',
                name: String.raw`矩阵乘积的型`,
                lhs: String.raw`AB =`,
                rhs: String.raw`C = (c_{ik}) \quad (l, n)\text{型}`,
                full: String.raw`AB = C = (c_{ik}) \quad (l, n)\text{型}`,
                hint: String.raw`$(l, m) \times (m, n) \to (l, n)$`
              },
              {
                eqNum: '(1.11)',
                name: String.raw`矩阵乘积元素公式`,
                lhs: String.raw`c_{ik} =`,
                rhs: String.raw`\sum_{j=1}^{m} a_{ij} b_{jk} \quad (i = 1, \dots, l;\; k = 1, \dots, n)`,
                full: String.raw`c_{ik} = \sum_{j=1}^{m} a_{ij} b_{jk} \quad (i = 1, \dots, l;\; k = 1, \dots, n)`,
                hint: String.raw`$A$ 的第 $i$ 行与 $B$ 的第 $k$ 列作内积`
              },
              {
                eqNum: '(1.12)',
                name: String.raw`按列分块的矩阵乘法`,
                lhs: String.raw`AB =`,
                rhs: String.raw`(Ab_1, Ab_2, \dots, Ab_n)`,
                full: String.raw`AB = (Ab_1, Ab_2, \dots, Ab_n)`,
                hint: String.raw`其中 $B = (b_1, b_2, \dots, b_n)$；对角化写 $AP = P\Lambda$ 时极常用`
              },
              {
                eqNum: '(1.13)',
                name: String.raw`矩阵乘法的结合律与分配律`,
                lhs: String.raw`(AB)C,\; A(B+C),\; (A+B)C`,
                rhs: String.raw`(AB)C = A(BC),\quad A(B+C) = AB + AC,\quad (A+B)C = AC + BC`,
                full: String.raw`(AB)C = A(BC),\quad A(B+C) = AB + AC,\quad (A+B)C = AC + BC`,
                hint: String.raw`注意一般 $AB \neq BA$，不可随意交换因子顺序`
              }
            ]
          },
          {
            code: '2.6',
            title: String.raw`零行列（零矩阵）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`所有元素全为 $0$ 的矩阵称为零矩阵 $O$，是矩阵加法的零元；注意 $AB = O$ 并不能推出 $A = O$ 或 $B = O$。`,
            formulas: [
              {
                eqNum: '(1.14)',
                name: String.raw`零矩阵定义`,
                lhs: String.raw`O =`,
                rhs: String.raw`\begin{bmatrix} 0 & 0 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & 0 \end{bmatrix}`,
                full: String.raw`O = \begin{bmatrix} 0 & 0 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & 0 \end{bmatrix}`,
                hint: String.raw`全元素为 $0$，尺寸随上下文确定`
              },
              {
                eqNum: '(1.15)',
                name: String.raw`零矩阵运算性质`,
                lhs: String.raw`A + O,\; AO,\; OA`,
                rhs: String.raw`A + O = A,\quad AO = OA = O`,
                full: String.raw`A + O = A,\quad AO = OA = O`,
                hint: String.raw`存在零因子：非零矩阵相乘也可能得 $O$`
              }
            ]
          },
          {
            code: '2.7',
            title: String.raw`単位行列・対角行列（单位矩阵与对角矩阵）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`主对角元为 $1$、其余为 $0$ 的方阵为单位矩阵 $E$（或 $I$），可用克罗内克 $\delta_{ij}$ 表示；仅主对角线有非零元的方阵为对角矩阵。`,
            formulas: [
              {
                eqNum: '(1.16)',
                name: String.raw`单位矩阵与克罗内克符号`,
                lhs: String.raw`E = I =`,
                rhs: String.raw`\begin{bmatrix} 1 & 0 & \cdots & 0 \\ 0 & 1 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & 1 \end{bmatrix} = (\delta_{ij}),\quad \delta_{ij} = \begin{cases} 1 & (i = j) \\ 0 & (i \neq j) \end{cases}`,
                full: String.raw`E = I = \begin{bmatrix} 1 & 0 & \cdots & 0 \\ 0 & 1 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & 1 \end{bmatrix} = (\delta_{ij}),\quad \delta_{ij} = \begin{cases} 1 & (i = j) \\ 0 & (i \neq j) \end{cases}`,
                hint: String.raw`$\delta_{ij}$ 称为克罗内克 $\delta$（クロネッカーのデルタ）`
              },
              {
                eqNum: '(1.17)',
                name: String.raw`单位矩阵乘法单位元`,
                lhs: String.raw`AE = EA =`,
                rhs: String.raw`A`,
                full: String.raw`AE = EA = A`,
                hint: String.raw`矩阵乘法的单位元`
              },
              {
                eqNum: '(1.18)',
                name: String.raw`对角矩阵`,
                lhs: String.raw`\operatorname{diag}(a_1, a_2, \dots, a_n) =`,
                rhs: String.raw`\begin{bmatrix} a_1 & & O \\ & a_2 & \\ & & \ddots & \\ O & & & a_n \end{bmatrix}`,
                full: String.raw`\begin{bmatrix} a_1 & & & O \\ & a_2 & & \\ & & \ddots & \\ O & & & a_n \end{bmatrix} = \operatorname{diag}(a_1, a_2, \dots, a_n)`,
                hint: String.raw`对角矩阵的幂直接对每个对角元取幂`
              }
            ]
          },
          {
            code: '2.8',
            title: String.raw`行列の区分け（分块矩阵）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`用横线与纵线将大矩阵划分为若干子块 $A_{st}$；当相邻维度划分相容时，分块矩阵的乘法形式与普通矩阵完全一致。`,
            formulas: [
              {
                eqNum: '(1.19)',
                name: String.raw`矩阵的分块表示`,
                lhs: String.raw`A =`,
                rhs: String.raw`\begin{bmatrix} A_{11} & A_{12} & \cdots & A_{1q} \\ A_{21} & A_{22} & \cdots & A_{2q} \\ \vdots & \vdots & \ddots & \vdots \\ A_{p1} & A_{p2} & \cdots & A_{pq} \end{bmatrix},\quad l = \sum_{s=1}^{p} l_s,\; m = \sum_{t=1}^{q} m_t`,
                full: String.raw`A = \begin{bmatrix} A_{11} & A_{12} & \cdots & A_{1q} \\ A_{21} & A_{22} & \cdots & A_{2q} \\ \vdots & \vdots & \ddots & \vdots \\ A_{p1} & A_{p2} & \cdots & A_{pq} \end{bmatrix},\quad \begin{cases} l = l_1 + l_2 + \dots + l_p \\ m = m_1 + m_2 + \dots + m_q \end{cases}`,
                hint: String.raw`子块 $A_{st}$ 为 $(l_s, m_t)$ 型矩阵`
              },
              {
                eqNum: '(1.20)',
                name: String.raw`分块矩阵的乘积形式`,
                lhs: String.raw`AB = C =`,
                rhs: String.raw`\begin{bmatrix} C_{11} & C_{12} & \cdots & C_{1r} \\ C_{21} & C_{22} & \cdots & C_{2r} \\ \vdots & \vdots & \ddots & \vdots \\ C_{p1} & C_{p2} & \cdots & C_{pr} \end{bmatrix}`,
                full: String.raw`AB = C = \begin{bmatrix} C_{11} & C_{12} & \cdots & C_{1r} \\ C_{21} & C_{22} & \cdots & C_{2r} \\ \vdots & \vdots & \ddots & \vdots \\ C_{p1} & C_{p2} & \cdots & C_{pr} \end{bmatrix}`,
                hint: String.raw`要求 $A$ 的列分块 $m_t$ 与 $B$ 的行分块 $m_t$ 一致`
              },
              {
                eqNum: '(1.21)',
                name: String.raw`分块乘积子块公式`,
                lhs: String.raw`C_{su} =`,
                rhs: String.raw`\sum_{t=1}^{q} A_{st} B_{tu} = A_{s1} B_{1u} + \dots + A_{sq} B_{qu}`,
                full: String.raw`C_{su} = \sum_{t=1}^{q} A_{st} B_{tu} = A_{s1} B_{1u} + \dots + A_{sq} B_{qu}`,
                hint: String.raw`子块乘法顺序不可颠倒，$C_{su}$ 为 $(l_s, n_u)$ 型`
              }
            ]
          },
          {
            code: '2.9',
            title: String.raw`転置行列・共役転置行列・ノルム（转置、共轭转置与矩阵范数）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`行列互换得转置 $\mathrm{}^t A$，再取共轭得共轭转置（随伴行列）$A^* = {}^t\bar{A}$；乘积取转置或共轭转置时均需倒序。弗罗贝尼乌斯范数 $\|A\|$ 由所有元素模平方和开根定义。`,
            formulas: [
              {
                eqNum: '(1.22)',
                name: String.raw`转置矩阵定义`,
                lhs: String.raw`{}^t A =`,
                rhs: String.raw`(a_{ji}) = \begin{bmatrix} a_{11} & a_{21} & \cdots & a_{m1} \\ a_{12} & a_{22} & \cdots & a_{m2} \\ \vdots & \vdots & \ddots & \vdots \\ a_{1n} & a_{2n} & \cdots & a_{mn} \end{bmatrix}`,
                full: String.raw`{}^t A = (a_{ji}) = \begin{bmatrix} a_{11} & a_{21} & \cdots & a_{m1} \\ a_{12} & a_{22} & \cdots & a_{m2} \\ \vdots & \vdots & \ddots & \vdots \\ a_{1n} & a_{2n} & \cdots & a_{mn} \end{bmatrix}`,
                hint: String.raw`亦记作 $A^T$ 或 $A^t$，$(m, n)$ 型变为 $(n, m)$ 型`
              },
              {
                eqNum: '(1.23)',
                name: String.raw`转置的运算性质`,
                lhs: String.raw`{}^t(A+B),\; {}^t(AB)`,
                rhs: String.raw`{}^t(A+B) = {}^t A + {}^t B,\quad {}^t(AB) = {}^t B\, {}^t A`,
                full: String.raw`{}^t(A+B) = {}^t A + {}^t B,\quad {}^t(AB) = {}^t B\, {}^t A`,
                hint: String.raw`乘积转置要倒序（穿脱原则）`
              },
              {
                eqNum: '(1.24)',
                name: String.raw`共轭转置矩阵性质`,
                lhs: String.raw`A^* = {}^t \bar{A} = (\bar{a}_{ji}),\; (cA)^*,\; (AB)^*`,
                rhs: String.raw`(cA)^* = \bar{c} A^*,\quad (AB)^* = B^* A^*`,
                full: String.raw`A^* = {}^t \bar{A} = (\bar{a}_{ji}),\quad (cA)^* = \bar{c} A^*,\quad (AB)^* = B^* A^*`,
                hint: String.raw`标量 $c$ 提出时必须取复共轭 $\bar{c}$；乘积同样倒序`
              },
              {
                eqNum: '(1.25)',
                name: String.raw`矩阵的范数（弗罗贝尼乌斯范数）`,
                lhs: String.raw`\|A\| =`,
                rhs: String.raw`\sqrt{\sum_{i,j=1}^{n} |a_{ij}|^2}`,
                full: String.raw`\|A\| = \sqrt{\sum_{i,j=1}^{n} |a_{ij}|^2}`,
                hint: String.raw`等于 $\sqrt{\operatorname{tr}(A^* A)}$，一般 $(m, n)$ 矩阵对所有 $i, j$ 求和`
              }
            ]
          },
          {
            code: '2.10',
            title: String.raw`内積（内积与向量范数）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`实/复列向量的标准内积、伴随转移公式 $(Ax, y) = (x, A^*y)$、向量范数 $\|x\|$ 以及施瓦茨不等式与三角不等式。`,
            formulas: [
              {
                eqNum: '(1.26)',
                name: String.raw`列向量的标准内积`,
                lhs: String.raw`(x, y) =`,
                rhs: String.raw`\begin{cases} {}^t x y = a_1 b_1 + a_2 b_2 + \dots + a_n b_n & (\text{实列向量}) \\ {}^t x \bar{y} = a_1 \bar{b}_1 + a_2 \bar{b}_2 + \dots + a_n \bar{b}_n & (\text{复列向量}) \end{cases}`,
                full: String.raw`(x, y) = \overline{(y, x)} = \begin{cases} {}^t x y = a_1 b_1 + a_2 b_2 + \dots + a_n b_n & (\text{实列向量}) \\ {}^t x \bar{y} = a_1 \bar{b}_1 + a_2 \bar{b}_2 + \dots + a_n \bar{b}_n & (\text{复列向量}) \end{cases}`,
                hint: String.raw`本书复内积对第 1 变元线性、第 2 变元共轭线性`
              },
              {
                eqNum: '(1.27)',
                name: String.raw`内积中的伴随矩阵转移`,
                lhs: String.raw`(Ax, y),\; (x, Ay)`,
                rhs: String.raw`(Ax, y) = (x, A^* y),\quad (x, Ay) = (A^* x, y)`,
                full: String.raw`(Ax, y) = (x, A^* y),\quad (x, Ay) = (A^* x, y)`,
                hint: String.raw`证明厄米/酉矩阵特征值性质的万能关键公式`
              },
              {
                eqNum: '(1.28)',
                name: String.raw`向量的范数（长度）`,
                lhs: String.raw`\|x\| =`,
                rhs: String.raw`\sqrt{(x, x)} = \sqrt{\sum_{i=1}^{n} |x_i|^2}`,
                full: String.raw`\|x\| = \sqrt{(x, x)} = \sqrt{\sum_{i=1}^{n} |x_i|^2}`,
                hint: String.raw`复向量必须加绝对值平方 $|x_i|^2 = x_i \bar{x}_i$`
              },
              {
                eqNum: '(1.29)',
                name: String.raw`施瓦茨不等式与三角不等式`,
                lhs: String.raw`|(x, y)|,\; \|x + y\|`,
                rhs: String.raw`|(x, y)| \le \|x\|\|y\|,\quad \|x + y\| \le \|x\| + \|y\|`,
                full: String.raw`|(x, y)| \le \|x\|\|y\|,\quad \|x + y\| \le \|x\| + \|y\|`,
                hint: String.raw`施瓦茨不等式等号成立当且仅当 $x, y$ 线性相关`
              }
            ]
          },
          {
            code: '2.11',
            title: String.raw`逆行列（逆矩阵）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`满足 $A^{-1}A = AA^{-1} = E$ 的矩阵为逆矩阵，其存在充要条件为 $A$ 正则（$\det A \neq 0$）；乘积的逆倒序，转置与求逆可交换。`,
            formulas: [
              {
                eqNum: '(1.30)',
                name: String.raw`逆矩阵定义`,
                lhs: String.raw`A^{-1} A = A A^{-1} =`,
                rhs: String.raw`E`,
                full: String.raw`A^{-1} A = A A^{-1} = E`,
                hint: String.raw`逆矩阵若存在则唯一`
              },
              {
                eqNum: '(1.31)',
                name: String.raw`逆矩阵存在的充要条件`,
                lhs: String.raw`A^{-1} \text{ 存在} \iff`,
                rhs: String.raw`A \text{ 为正则矩阵 } (\det A \neq 0)`,
                full: String.raw`A^{-1} \text{ 存在} \iff A \text{ 为正则矩阵 } (\det A \neq 0)`,
                hint: String.raw`等价于 $\operatorname{rank} A = n$`
              },
              {
                eqNum: '(1.32)',
                name: String.raw`逆矩阵运算性质`,
                lhs: String.raw`(AB)^{-1},\; ({}^t A)^{-1}`,
                rhs: String.raw`(AB)^{-1} = B^{-1} A^{-1},\quad ({}^t A)^{-1} = {}^t(A^{-1})`,
                full: String.raw`(AB)^{-1} = B^{-1} A^{-1},\quad ({}^t A)^{-1} = {}^t(A^{-1})`,
                hint: String.raw`同样满足 $(A^*)^{-1} = (A^{-1})^*$`
              }
            ]
          },
          {
            code: '2.12',
            title: String.raw`対称行列（对称矩阵）`,
            examStatus: 'must',
            examNote: String.raw`核心高频`,
            summary: String.raw`满足 $\mathrm{}^t A = A$ 的方阵称为对称矩阵，实对称矩阵特征值全为实数且必可正交对角化。`,
            formulas: [
              {
                eqNum: '(1.33)',
                name: String.raw`对称矩阵定义`,
                lhs: String.raw`{}^t A =`,
                rhs: String.raw`A \quad (\text{即 } a_{ij} = a_{ji})`,
                full: String.raw`{}^t A = A \iff (a_{ij}) = (a_{ji})`,
                hint: String.raw`关于主对角线对称`
              }
            ]
          },
          {
            code: '2.13',
            title: String.raw`交代行列（反对称矩阵 / 歪対称行列）`,
            examStatus: 'must',
            examNote: String.raw`常考`,
            summary: String.raw`满足 $\mathrm{}^t A = -A$ 的方阵称为交代行列（反对称/斜对称矩阵），其主对角元必全为 $0$，奇数阶反对称矩阵行列式恒为 $0$。`,
            formulas: [
              {
                eqNum: '(1.34)',
                name: String.raw`反对称矩阵定义`,
                lhs: String.raw`{}^t A =`,
                rhs: String.raw`-A`,
                full: String.raw`{}^t A = -A`,
                hint: String.raw`推论：$a_{ii} = 0$，且奇数阶时 $|A| = (-1)^n |A| \Rightarrow |A| = 0$`
              }
            ]
          },
          {
            code: '2.14',
            title: String.raw`直交行列（正交矩阵）`,
            examStatus: 'must',
            examNote: String.raw`核心高频`,
            summary: String.raw`满足 $\mathrm{}^t A A = E$ 的实方阵称为正交矩阵，等价于 $\mathrm{}^t A = A^{-1}$ 或各列向量构成标准正交基；正交矩阵行列式为 $\pm 1$，保内积与长度。`,
            formulas: [
              {
                eqNum: '(1.35)',
                name: String.raw`正交矩阵定义`,
                lhs: String.raw`{}^t A A =`,
                rhs: String.raw`E`,
                full: String.raw`{}^t A A = E`,
                hint: String.raw`前提为实方阵，推得 $\det A = \pm 1$`
              },
              {
                eqNum: '(1.36)',
                name: String.raw`正交矩阵与逆矩阵等价条件`,
                lhs: String.raw`A \text{ 为正交矩阵} \iff`,
                rhs: String.raw`A \text{ 正则且 } {}^t A = A^{-1}`,
                full: String.raw`A \text{ 为正交矩阵} \iff A \text{ 正则},\; {}^t A = A^{-1}`,
                hint: String.raw`求正交矩阵的逆只需直接转置`
              },
              {
                eqNum: '(1.37)',
                name: String.raw`正交矩阵的列向量正交性`,
                lhs: String.raw`A = (a_1, \dots, a_n) \text{ 为正交矩阵} \iff`,
                rhs: String.raw`(a_i, a_j) = {}^t a_i a_j = \delta_{ij}`,
                full: String.raw`A = (a_1, a_2, \dots, a_n) \text{ 为正交矩阵} \iff (a_i, a_j) = {}^t a_i a_j = \delta_{ij}`,
                hint: String.raw`各列向量（亦各行向量）构成 $\mathbb{R}^n$ 的标准正交基`
              }
            ]
          },
          {
            code: '2.15',
            title: String.raw`随伴行列・エルミート行列・エルミート交代行列（厄米与反厄米矩阵）`,
            examStatus: 'must',
            examNote: String.raw`两校高频`,
            summary: String.raw`满足 $A^* = A$ 的复方阵为厄米矩阵（实对称矩阵的复推广，特征值全为实数）；满足 $A^* = -A$ 的为反厄米矩阵（特征值全为纯虚数或 $0$）。`,
            formulas: [
              {
                eqNum: '(1.38)',
                name: String.raw`厄米矩阵定义`,
                lhs: String.raw`A^* = {}^t \bar{A} =`,
                rhs: String.raw`A`,
                full: String.raw`A^* = {}^t \bar{A} = A`,
                hint: String.raw`对角元必为实数；实厄米矩阵即实对称矩阵`
              },
              {
                eqNum: '(1.39)',
                name: String.raw`反厄米矩阵（歪厄米矩阵）定义`,
                lhs: String.raw`A^* = {}^t \bar{A} =`,
                rhs: String.raw`-A`,
                full: String.raw`A^* = {}^t \bar{A} = -A`,
                hint: String.raw`对角元必为纯虚数或 $0$；若 $A$ 反厄米则 $iA$ 厄米`
              }
            ]
          },
          {
            code: '2.16',
            title: String.raw`ユニタリー行列（酉矩阵）`,
            examStatus: 'must',
            examNote: String.raw`两校高频`,
            summary: String.raw`满足 $A^* A = E$ 的复方阵称为酉矩阵（正交矩阵的复推广），等价于 $A^* = A^{-1}$ 或列向量构成 $\mathbb{C}^n$ 的标准正交基，且 $|\det A| = 1$。`,
            formulas: [
              {
                eqNum: '(1.40)',
                name: String.raw`酉矩阵定义`,
                lhs: String.raw`A^* A =`,
                rhs: String.raw`E`,
                full: String.raw`A^* A = E`,
                hint: String.raw`酉变换保持复内积 $(Ax, Ay) = (x, y)$ 与范数`
              },
              {
                eqNum: '(1.41)',
                name: String.raw`酉矩阵与逆矩阵等价条件`,
                lhs: String.raw`A \text{ 为酉矩阵} \iff`,
                rhs: String.raw`A \text{ 正则且 } A^* = A^{-1}`,
                full: String.raw`A \text{ 为酉矩阵} \iff A \text{ 正则},\; A^* = A^{-1}`,
                hint: String.raw`酉矩阵求逆直接取共轭转置`
              },
              {
                eqNum: '(1.42)',
                name: String.raw`酉矩阵列向量标准正交性`,
                lhs: String.raw`A = (a_1, \dots, a_n) \text{ 为酉矩阵} \iff`,
                rhs: String.raw`(a_i, a_j) = {}^t a_i \bar{a}_j = \delta_{ij}`,
                full: String.raw`A = (a_1, a_2, \dots, a_n) \text{ 为酉矩阵} \iff (a_i, a_j) = {}^t a_i \bar{a}_j = \delta_{ij}`,
                hint: String.raw`实酉矩阵即正交矩阵`
              }
            ]
          },
          {
            code: '2.17',
            title: String.raw`正規行列（正规矩阵）`,
            examStatus: 'must',
            examNote: String.raw`两校高频`,
            summary: String.raw`满足 $AA^* = A^*A$ 的复方阵称为正规矩阵；实对称、反对称、正交、厄米、反厄米、酉矩阵全都是正规矩阵，且正规性是可酉对角化的充要条件。`,
            formulas: [
              {
                eqNum: '(1.43)',
                name: String.raw`正规矩阵定义`,
                lhs: String.raw`A A^* =`,
                rhs: String.raw`A^* A`,
                full: String.raw`A A^* = A^* A`,
                hint: String.raw`复方阵可酉对角化 $\iff A$ 是正规矩阵`
              }
            ]
          },
          {
            code: '2.18',
            title: String.raw`トレース（迹 / シュプール）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`方阵主对角元素之和称为迹（$\operatorname{tr} A$ 或 $\operatorname{Sp} A$），具有线性性、循环不变性 $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ 以及相似不变性，且等于所有特征值之和。`,
            formulas: [
              {
                eqNum: '(1.44)',
                name: String.raw`矩阵的迹定义`,
                lhs: String.raw`\operatorname{tr} A = \operatorname{Sp} A =`,
                rhs: String.raw`\sum_{i=1}^{n} a_{ii}`,
                full: String.raw`\operatorname{tr} A = \operatorname{Sp} A = \sum_{i=1}^{n} a_{ii}`,
                hint: String.raw`等于 $A$ 的全部特征值之和 $\sum \lambda_i$`
              },
              {
                eqNum: '(1.45)',
                name: String.raw`迹的线性性、交换性与相似不变性`,
                lhs: String.raw`\operatorname{tr}(\alpha A + \beta B),\; \operatorname{tr}(AB),\; \operatorname{tr}(P^{-1}AP)`,
                rhs: String.raw`\alpha\operatorname{tr} A + \beta\operatorname{tr} B;\quad \operatorname{tr}(BA);\quad \operatorname{tr}(A) \; (|P| \neq 0)`,
                full: String.raw`\text{(i) }\operatorname{tr}(\alpha A + \beta B) = \alpha\operatorname{tr} A + \beta\operatorname{tr} B,\quad \text{(ii) }\operatorname{tr}(AB) = \operatorname{tr}(BA),\quad \text{(iii) }\operatorname{tr}(P^{-1}AP) = \operatorname{tr}(A)\; (|P| \neq 0)`,
                hint: String.raw`东大/东北大证明题常考 $\operatorname{tr}(AB) = \operatorname{tr}(BA)$（如证 $AB - BA = E$ 无解）`
              }
            ]
          },
          {
            code: '2.19',
            title: String.raw`行列の多項式（矩阵多项式）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`将标量多项式中的 $x$ 换为方阵 $A$（常数项配单位矩阵 $E$）即得矩阵多项式 $f(A)$；多项式运算与代入同态相容，且与相似变换可交换。`,
            formulas: [
              {
                eqNum: '(1.46)',
                name: String.raw`矩阵多项式定义`,
                lhs: String.raw`f(A) =`,
                rhs: String.raw`a_0 A^k + a_1 A^{k-1} + \dots + a_{k-1} A + a_k E`,
                full: String.raw`f(A) = a_0 A^k + a_1 A^{k-1} + \dots + a_{k-1} A + a_k E`,
                hint: String.raw`对应 $f(x) = a_0 x^k + \dots + a_k$，约定 $A^0 = E$`
              },
              {
                eqNum: '(1.47)',
                name: String.raw`矩阵多项式的运算与相似变换性质`,
                lhs: String.raw`f(P^{-1} A P) =`,
                rhs: String.raw`P^{-1} f(A) P \quad (|P| \neq 0)`,
                full: String.raw`h = f + g \Rightarrow h(A) = f(A) + g(A),\quad h = fg \Rightarrow h(A) = f(A)g(A),\quad f(P^{-1}AP) = P^{-1}f(A)P\; (|P| \neq 0)`,
                hint: String.raw`同矩阵的多项式彼此可交换：$f(A)g(A) = g(A)f(A)$`
              }
            ]
          }
        ]
      },
      {
        secCode: '§3',
        title: String.raw`行列式（行列式）`,
        pdfPage: 14,
        examStatus: 'must',
        examNote: String.raw`两校核心必考`,
        items: [
          {
            code: '3.1',
            title: String.raw`行列式の定義（行列式定义与低阶展开）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`$n$ 阶行列式是按全排列奇偶符号 $\varepsilon$ 加权的 $n!$ 项齐次多项式；2 阶与 3 阶可直接用对角线法则（萨吕法则）展开。`,
            formulas: [
              {
                eqNum: '(1.48)',
                name: String.raw`n阶行列式的全排列定义`,
                lhs: String.raw`\det(x_{ij}) =`,
                rhs: String.raw`\sum_{(i_1, i_2, \dots, i_n)} \varepsilon\binom{1\ 2\ \cdots\ n}{i_1\ i_2\ \cdots\ i_n} x_{1 i_1} x_{2 i_2} \cdots x_{n i_n}`,
                full: String.raw`\det(x_{ij}) = \sum_{(i_1, i_2, \dots, i_n)} \varepsilon\binom{1\ 2\ \cdots\ n}{i_1\ i_2\ \cdots\ i_n} x_{1 i_1} x_{2 i_2} \cdots x_{n i_n},\quad \varepsilon = \begin{cases} 1 & (\text{偶置換}) \\ -1 & (\text{奇置換}) \end{cases}`,
                hint: String.raw`共有 $n!$ 项，每项取自不同行与不同列`
              },
              {
                eqNum: '(1.49)',
                name: String.raw`1阶、2阶与3阶行列式展开（萨吕法则）`,
                lhs: String.raw`\begin{vmatrix} x_{11} & x_{12} & x_{13} \\ x_{21} & x_{22} & x_{23} \\ x_{31} & x_{32} & x_{33} \end{vmatrix} =`,
                rhs: String.raw`x_{11}x_{22}x_{33} + x_{12}x_{23}x_{31} + x_{13}x_{21}x_{32} - x_{11}x_{23}x_{32} - x_{12}x_{21}x_{33} - x_{13}x_{22}x_{31}`,
                full: String.raw`|x_{11}| = x_{11},\quad \begin{vmatrix} x_{11} & x_{12} \\ x_{21} & x_{22} \end{vmatrix} = x_{11}x_{22} - x_{12}x_{21},\quad \begin{vmatrix} x_{11} & x_{12} & x_{13} \\ x_{21} & x_{22} & x_{23} \\ x_{31} & x_{32} & x_{33} \end{vmatrix} = x_{11}x_{22}x_{33} + x_{12}x_{23}x_{31} + x_{13}x_{21}x_{32} - x_{11}x_{23}x_{32} - x_{12}x_{21}x_{33} - x_{13}x_{22}x_{31}`,
                hint: String.raw`4 阶及以上不可直接套萨吕法则，需用化简或余因子展开`
              }
            ]
          },
          {
            code: '3.2',
            title: String.raw`行列式の性質（行列式的性质）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`行列式关于各行/各列具有多重线性性、交替性（换两行/列变号）、转置不变性以及倍加不变性，是化简高阶行列式的直接工具。`,
            formulas: [
              {
                eqNum: '(1.50)',
                name: String.raw`转置不变性`,
                lhs: String.raw`|{}^t A| =`,
                rhs: String.raw`|A|`,
                full: String.raw`|{}^t A| = |A|`,
                hint: String.raw`因此对行成立的性质对列同样成立`
              },
              {
                eqNum: '(1.51)',
                name: String.raw`数乘行列式与单位阵行列式`,
                lhs: String.raw`|cA|,\; |E|`,
                rhs: String.raw`|cA| = c^n |A|,\quad |E| = 1`,
                full: String.raw`|cA| = c^n |A|,\quad |E| = 1`,
                hint: String.raw`易错点：$n$ 阶方阵整体乘 $c$，行列式提出 $c^n$ 而非 $c$`
              },
              {
                eqNum: '(1.52)',
                name: String.raw`按列（行）可加性`,
                lhs: String.raw`\det(\dots, a_j' + a_j'', \dots) =`,
                rhs: String.raw`\det(\dots, a_j', \dots) + \det(\dots, a_j'', \dots)`,
                full: String.raw`\begin{vmatrix} a_{11} & \cdots & a_{1j}' + a_{1j}'' & \cdots & a_{1n} \\ \vdots & & \vdots & & \vdots \\ a_{n1} & \cdots & a_{nj}' + a_{nj}'' & \cdots & a_{nn} \end{vmatrix} = \begin{vmatrix} a_{11} & \cdots & a_{1j}' & \cdots & a_{1n} \\ \vdots & & \vdots & & \vdots \\ a_{n1} & \cdots & a_{nj}' & \cdots & a_{nn} \end{vmatrix} + \begin{vmatrix} a_{11} & \cdots & a_{1j}'' & \cdots & a_{1n} \\ \vdots & & \vdots & & \vdots \\ a_{n1} & \cdots & a_{nj}'' & \cdots & a_{nn} \end{vmatrix}`,
                hint: String.raw`仅拆分单列（或单行），其余列保持不变`
              },
              {
                eqNum: '(1.53)',
                name: String.raw`单列（行）数乘齐次性`,
                lhs: String.raw`\det(\dots, c a_j, \dots) =`,
                rhs: String.raw`c \det(\dots, a_j, \dots)`,
                full: String.raw`\begin{vmatrix} a_{11} & \cdots & c a_{1j} & \cdots & a_{1n} \\ \vdots & & \vdots & & \vdots \\ a_{n1} & \cdots & c a_{nj} & \cdots & a_{nn} \end{vmatrix} = c \begin{vmatrix} a_{11} & \cdots & a_{1j} & \cdots & a_{1n} \\ \vdots & & \vdots & & \vdots \\ a_{n1} & \cdots & a_{nj} & \cdots & a_{nn} \end{vmatrix}`,
                hint: String.raw`某列/行公因子可直接提到行列式外`
              },
              {
                eqNum: '(1.54)',
                name: String.raw`两列（行）互换变号`,
                lhs: String.raw`\det(\dots, a_j, \dots, a_k, \dots) =`,
                rhs: String.raw`-\det(\dots, a_k, \dots, a_j, \dots)`,
                full: String.raw`\begin{vmatrix} a_{11} & \cdots & a_{1j} & \cdots & a_{1k} & \cdots & a_{1n} \\ \vdots & & \vdots & & \vdots & & \vdots \\ a_{n1} & \cdots & a_{nj} & \cdots & a_{nk} & \cdots & a_{nn} \end{vmatrix} = -\begin{vmatrix} a_{11} & \cdots & a_{1k} & \cdots & a_{1j} & \cdots & a_{1n} \\ \vdots & & \vdots & & \vdots & & \vdots \\ a_{n1} & \cdots & a_{nk} & \cdots & a_{nj} & \cdots & a_{nn} \end{vmatrix}`,
                hint: String.raw`推论：两列/两行相同或成比例时行列式为 $0$`
              },
              {
                eqNum: '(1.55)',
                name: String.raw`列（行）倍加不变性`,
                lhs: String.raw`\det\Bigl(\dots, a_j + \sum_{\nu \neq j} c_\nu a_\nu, \dots\Bigr) =`,
                rhs: String.raw`\det(\dots, a_j, \dots)`,
                full: String.raw`\begin{vmatrix} a_{11} & \cdots & a_{1j} + \sum_{\nu \neq j} c_\nu a_{1\nu} & \cdots & a_{1n} \\ \vdots & & \vdots & & \vdots \\ a_{n1} & \cdots & a_{nj} + \sum_{\nu \neq j} c_\nu a_{n\nu} & \cdots & a_{nn} \end{vmatrix} = \begin{vmatrix} a_{11} & \cdots & a_{1j} & \cdots & a_{1n} \\ \vdots & & \vdots & & \vdots \\ a_{n1} & \cdots & a_{nj} & \cdots & a_{nn} \end{vmatrix}`,
                hint: String.raw`消元化三角或造零元的核心操作，行列式值不变`
              }
            ]
          },
          {
            code: '3.3',
            title: String.raw`行列式の展開（行列式乘积、分块与余因子展开）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`行列式满足乘法公式 $|AB|=|A||B|$、分块三角与对称分块公式以及按任意行/列的拉普拉斯余因子展开公式。`,
            formulas: [
              {
                eqNum: '(1.56)',
                name: String.raw`行列式乘法定理`,
                lhs: String.raw`|AB| =`,
                rhs: String.raw`|A||B| = |B||A|`,
                full: String.raw`|AB| = |A||B| = |B||A|`,
                hint: String.raw`仅对同阶方阵 $A, B$ 成立`
              },
              {
                eqNum: '(1.57)',
                name: String.raw`分块三角行列式`,
                lhs: String.raw`\begin{vmatrix} A & B \\ O & D \end{vmatrix} = \begin{vmatrix} A & O \\ C & D \end{vmatrix} =`,
                rhs: String.raw`|A||D|`,
                full: String.raw`\begin{vmatrix} A & B \\ O & D \end{vmatrix} = \begin{vmatrix} A & O \\ C & D \end{vmatrix} = |A||D|`,
                hint: String.raw`要求对角块 $A, D$ 均为方阵；求特征多项式时极高频`
              },
              {
                eqNum: '(1.58)',
                name: String.raw`三角行列式`,
                lhs: String.raw`\begin{vmatrix} a_{11} & \cdots & a_{1n} \\ & \ddots & \vdots \\ O & & a_{nn} \end{vmatrix} = \begin{vmatrix} a_{11} & & O \\ \vdots & \ddots & \\ a_{n1} & \cdots & a_{nn} \end{vmatrix} =`,
                rhs: String.raw`a_{11} a_{22} \cdots a_{nn}`,
                full: String.raw`\begin{vmatrix} a_{11} & \cdots & a_{1n} \\ & \ddots & \vdots \\ O & & a_{nn} \end{vmatrix} = \begin{vmatrix} a_{11} & & O \\ \vdots & \ddots & \\ a_{n1} & \cdots & a_{nn} \end{vmatrix} = a_{11} a_{22} \cdots a_{nn}`,
                hint: String.raw`上/下三角矩阵行列式等于主对角元连乘`
              },
              {
                eqNum: '(1.59)',
                name: String.raw`对称分块行列式`,
                lhs: String.raw`\begin{vmatrix} A & B \\ B & A \end{vmatrix} =`,
                rhs: String.raw`|A + B||A - B|`,
                full: String.raw`\begin{vmatrix} A & B \\ B & A \end{vmatrix} = |A + B||A - B|`,
                hint: String.raw`$A, B$ 为同阶方阵；证法：第 2 行块加第 1 行块，再第 1 列块减第 2 列块`
              },
              {
                eqNum: '(1.60)',
                name: String.raw`余因子（代数余子式）定义`,
                lhs: String.raw`\Delta_{ij} =`,
                rhs: String.raw`(-1)^{i+j} M_{ij}`,
                full: String.raw`\Delta_{ij} = (-1)^{i+j} \begin{vmatrix} a_{11} & \cdots & \widehat{a_{1j}} & \cdots & a_{1n} \\ \vdots & & \vdots & & \vdots \\ \widehat{a_{i1}} & \cdots & \widehat{a_{ij}} & \cdots & \widehat{a_{in}} \\ \vdots & & \vdots & & \vdots \\ a_{n1} & \cdots & \widehat{a_{nj}} & \cdots & a_{nn} \end{vmatrix}`,
                hint: String.raw`划去第 $i$ 行第 $j$ 列后的 $(n-1)$ 阶子式乘以符号 $(-1)^{i+j}$`
              },
              {
                eqNum: '(1.61)',
                name: String.raw`按列与按行的余因子展开定理`,
                lhs: String.raw`\sum_{i=1}^{n} a_{ij}\Delta_{il},\; \sum_{j=1}^{n} a_{ij}\Delta_{kj}`,
                rhs: String.raw`a_{1j}\Delta_{1l} + \dots + a_{nj}\Delta_{nl} = \delta_{jl}|A|,\quad a_{i1}\Delta_{k1} + \dots + a_{in}\Delta_{kn} = \delta_{ik}|A|`,
                full: String.raw`a_{1j}\Delta_{1l} + a_{2j}\Delta_{2l} + \dots + a_{nj}\Delta_{nl} = \delta_{jl}|A|\; (1 \le j,l \le n),\quad a_{i1}\Delta_{k1} + a_{i2}\Delta_{k2} + \dots + a_{in}\Delta_{kn} = \delta_{ik}|A|\; (1 \le i,k \le n)`,
                hint: String.raw`同列/同行乘余因子得 $|A|$，异列/异行乘余因子恒得 $0$`
              }
            ]
          },
          {
            code: '3.4',
            title: String.raw`逆行列（余因子行列与逆矩阵行列式）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`利用伴随矩阵 $\operatorname{adj} A = (\Delta_{ji})$ 给出逆矩阵的显式公式，且逆矩阵的行列式等于原行列式的倒数。`,
            formulas: [
              {
                eqNum: '(1.62)',
                name: String.raw`伴随矩阵求逆公式`,
                lhs: String.raw`A^{-1} =`,
                rhs: String.raw`\frac{1}{|A|} \begin{bmatrix} \Delta_{11} & \Delta_{21} & \cdots & \Delta_{n1} \\ \Delta_{12} & \Delta_{22} & \cdots & \Delta_{n2} \\ \vdots & \vdots & \ddots & \vdots \\ \Delta_{1n} & \Delta_{2n} & \cdots & \Delta_{nn} \end{bmatrix} = \frac{1}{|A|} (\Delta_{ji}) = \frac{1}{|A|} \operatorname{adj} A`,
                full: String.raw`A^{-1} = \frac{1}{|A|} \begin{bmatrix} \Delta_{11} & \Delta_{21} & \cdots & \Delta_{n1} \\ \Delta_{12} & \Delta_{22} & \cdots & \Delta_{n2} \\ \vdots & \vdots & \ddots & \vdots \\ \Delta_{1n} & \Delta_{2n} & \cdots & \Delta_{nn} \end{bmatrix} = \frac{1}{|A|} (\Delta_{ji}) = \frac{1}{|A|} \operatorname{adj} A`,
                hint: String.raw`切记下标转置：第 $(i, j)$ 位置放 $\Delta_{ji}$ 而非 $\Delta_{ij}$`
              },
              {
                eqNum: '(1.63)',
                name: String.raw`逆矩阵的行列式`,
                lhs: String.raw`|A^{-1}| =`,
                rhs: String.raw`\frac{1}{|A|}`,
                full: String.raw`|A^{-1}| = \frac{1}{|A|}`,
                hint: String.raw`由 $|A||A^{-1}| = |E| = 1$ 直接推出`
              }
            ]
          }
        ]
      },
      {
        secCode: '§4',
        title: String.raw`行列の階数と連立1次方程式（矩阵的秩与线性方程组）`,
        pdfPage: 16,
        examStatus: 'must',
        examNote: String.raw`两校核心必考`,
        items: [
          {
            code: '4.1',
            title: String.raw`行列の基本変形（矩阵初等变换）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`三类初等行/列变换：非零数倍乘某行（列）、将某行（列）的倍数加到另一行（列）、交换两行（列），分别对应左乘（行变换）或右乘（列变换）初等矩阵。`,
            formulas: [
              {
                eqNum: '定义',
                name: String.raw`三种基本变换`,
                lhs: String.raw`\text{基本変形 (I), (II), (III)}`,
                rhs: String.raw`\text{(I) } r_i \leftarrow c r_i\;(c \neq 0),\quad \text{(II) } r_i \leftarrow r_i + c r_j,\quad \text{(III) } r_i \leftrightarrow r_j`,
                full: String.raw`\text{(I) } r_i \leftarrow c r_i\;(c \neq 0),\quad \text{(II) } r_i \leftarrow r_i + c r_j\; (i \neq j),\quad \text{(III) } r_i \leftrightarrow r_j`,
                hint: String.raw`列变换同理；初等变换均保持矩阵的秩不变`
              }
            ]
          },
          {
            code: '4.2',
            title: String.raw`行列の階数（矩阵的秩与可逆等价条件）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`矩阵的秩有 4 种等价刻画（标准形中 $1$ 的个数、非零子式最高阶数、极大线性无关行/列数、像空间维数）；利用初等行变换 $(A \mid E) \to (E \mid A^{-1})$ 可高效求逆矩阵。`,
            formulas: [
              {
                eqNum: '性质',
                name: String.raw`秩的基本性质与初等变换求逆`,
                lhs: String.raw`\operatorname{rank} A = \operatorname{rank}({}^t A),\quad (A \mid E) \to`,
                rhs: String.raw`(E \mid A^{-1})`,
                full: String.raw`\operatorname{rank} A = \operatorname{rank}({}^t A),\quad A \sim B \Rightarrow \operatorname{rank} A = \operatorname{rank} B,\quad (A \mid E) \xrightarrow{\text{行基本変形}} (E \mid A^{-1})`,
                hint: String.raw`亦可用列变换 $\begin{pmatrix} A \\ E \end{pmatrix} \to \begin{pmatrix} E \\ A^{-1} \end{pmatrix}$`
              },
              {
                eqNum: '定理',
                name: String.raw`n阶方阵正则的充要条件`,
                lhs: String.raw`A \text{ 正則} \iff`,
                rhs: String.raw`|A| \neq 0 \iff \operatorname{rank} A = n`,
                full: String.raw`A \text{ が正則} \iff |A| \neq 0 \iff \operatorname{rank} A = n`,
                hint: String.raw`满秩方阵 $\iff$ 可逆 $\iff$ 行列式非零`
              }
            ]
          },
          {
            code: '4.3',
            title: String.raw`連立1次方程式（线性方程组、解结构与克拉默法则）`,
            examStatus: 'must',
            examNote: String.raw`核心高频`,
            summary: String.raw`涵盖 $Ax = b$ 的矩阵/向量/增广矩阵表示、相容性定理 $\operatorname{rank} A = \operatorname{rank}(A, b)$、齐次解空间维数 $n - \operatorname{rank} A$、通解=齐次通解+特解，以及 $|A| \neq 0$ 时的克拉默法则。`,
            formulas: [
              {
                eqNum: '(1.64)',
                name: String.raw`一般联立一次方程组`,
                lhs: String.raw`\sum_{j=1}^{n} a_{ij} x_j = b_i`,
                rhs: String.raw`\begin{cases} a_{11}x_1 + a_{12}x_2 + \dots + a_{1n}x_n = b_1 \\ a_{21}x_1 + a_{22}x_2 + \dots + a_{2n}x_n = b_2 \\ \cdots \\ a_{m1}x_1 + a_{m2}x_2 + \dots + a_{mn}x_n = b_m \end{cases}`,
                full: String.raw`\begin{cases} a_{11}x_1 + a_{12}x_2 + \dots + a_{1n}x_n = b_1 \\ a_{21}x_1 + a_{22}x_2 + \dots + a_{2n}x_n = b_2 \\ \cdots \\ a_{m1}x_1 + a_{m2}x_2 + \dots + a_{mn}x_n = b_m \end{cases}`,
                hint: String.raw`$m$ 个方程，$n$ 个未知数`
              },
              {
                eqNum: '(1.65)',
                name: String.raw`线性方程组的矩阵形式`,
                lhs: String.raw`Ax =`,
                rhs: String.raw`b`,
                full: String.raw`Ax = b`,
                hint: String.raw`$A = (a_{ij})$ 为系数矩阵，$b = o$ 时称齐次方程组`
              },
              {
                eqNum: '(1.66)',
                name: String.raw`线性方程组的列向量线性组合形式`,
                lhs: String.raw`x_1 a_1 + x_2 a_2 + \dots + x_n a_n =`,
                rhs: String.raw`b`,
                full: String.raw`x_1 a_1 + x_2 a_2 + \dots + x_n a_n = b`,
                hint: String.raw`方程有解 $\iff b$ 属于 $A$ 的列空间`
              },
              {
                eqNum: '(1.67)',
                name: String.raw`增广系数矩阵齐次化形式`,
                lhs: String.raw`B \tilde{x} =`,
                rhs: String.raw`o,\quad B = (A, b),\; \tilde{x} = \begin{bmatrix} x \\ -1 \end{bmatrix}`,
                full: String.raw`B \tilde{x} = o \quad \left(B = (A, b),\; \tilde{x} = \begin{bmatrix} x \\ -1 \end{bmatrix}\right)`,
                hint: String.raw`将非齐次方程改写为增广矩阵形式`
              },
              {
                eqNum: '定理',
                name: String.raw`线性方程组解的存在性与维数定理`,
                lhs: String.raw`Ax = b \text{ 有解} \iff`,
                rhs: String.raw`\operatorname{rank} A = \operatorname{rank}(A, b),\quad \dim\ker A = n - \operatorname{rank} A`,
                full: String.raw`\text{斉次 } Ax=o \text{ 有非零解} \iff \operatorname{rank} A < n \;(\text{方陣时 } |A|=0);\quad Ax=b \text{ 有解} \iff \operatorname{rank} A = \operatorname{rank} B;\quad \dim\ker A = n - \operatorname{rank} A`,
                hint: String.raw`非齐次一般解 = 齐次一般解 + 非齐次特殊解`
              },
              {
                eqNum: '(1.68)',
                name: String.raw`克拉默法则（クラーメルの公式）`,
                lhs: String.raw`x_j =`,
                rhs: String.raw`\frac{\begin{vmatrix} a_{11} & \cdots & b_1 & \cdots & a_{1n} \\ \vdots & & \vdots & & \vdots \\ a_{n1} & \cdots & b_n & \cdots & a_{nn} \end{vmatrix}}{\begin{vmatrix} a_{11} & \cdots & a_{1n} \\ \vdots & \ddots & \vdots \\ a_{n1} & \cdots & a_{nn} \end{vmatrix}} \quad (1 \le j \le n)`,
                full: String.raw`x_j = \frac{\begin{vmatrix} a_{11} & \cdots & b_1 & \cdots & a_{1n} \\ \vdots & & \vdots & & \vdots \\ a_{n1} & \cdots & b_n & \cdots & a_{nn} \end{vmatrix}}{\begin{vmatrix} a_{11} & \cdots & a_{1n} \\ \vdots & \ddots & \vdots \\ a_{n1} & \cdots & a_{nn} \end{vmatrix}} \quad (1 \le j \le n)`,
                hint: String.raw`要求 $m = n$ 且 $|A| \neq 0$；分子将第 $j$ 列替换为右端向量 $b$`
              }
            ]
          },
          {
            code: '4.4',
            title: String.raw`ガウスの消去法による連立1次方程式の解法（高斯消元法）`,
            examStatus: 'must',
            examNote: String.raw`基础计算方法`,
            summary: String.raw`对 $n$ 元线性方程组依次进行前进消去（化为上三角）与后退代入（自下而上逐个回代求解 $x_n, \dots, x_1$）。`,
            formulas: [
              {
                eqNum: '(1.69)',
                name: String.raw`n元方阵线性方程组`,
                lhs: String.raw`Ax = b \quad (n \times n)`,
                rhs: String.raw`\begin{cases} a_{11}x_1 + a_{12}x_2 + \dots + a_{1n}x_n = b_1 \\ \cdots \\ a_{n1}x_1 + a_{n2}x_2 + \dots + a_{nn}x_n = b_n \end{cases}`,
                full: String.raw`\begin{cases} a_{11}x_1 + a_{12}x_2 + \dots + a_{1n}x_n = b_1 \\ a_{21}x_1 + a_{22}x_2 + \dots + a_{2n}x_n = b_2 \\ \cdots \\ a_{n1}x_1 + a_{n2}x_2 + \dots + a_{nn}x_n = b_n \end{cases}`,
                hint: String.raw`实际消元时若主元 $a_{kk} = 0$ 需先换行选主元`
              },
              {
                eqNum: '(1.70)',
                name: String.raw`高斯消元法（前进消去与后退代入）`,
                lhs: String.raw`\text{前進消去 / 後退代入}`,
                rhs: String.raw`a_{kj} \leftarrow \frac{a_{kj}}{a_{kk}},\; a_{ij} \leftarrow a_{ij} - a_{ik}a_{kj};\quad x_n = \frac{b_n}{a_{nn}},\; x_k = b_k - \sum_{j=k+1}^{n} a_{kj} x_j`,
                full: String.raw`\text{前進消去 }(k=1,\dots,n-1):\; a_{kj} \leftarrow \frac{a_{kj}}{a_{kk}},\; b_k \leftarrow \frac{b_k}{a_{kk}},\; a_{ij} \leftarrow a_{ij}-a_{ik}a_{kj},\; b_i \leftarrow b_i-a_{ik}b_k;\quad \text{後退代入 }(k=n-1,\dots,1):\; x_n = \frac{b_n}{a_{nn}},\; x_k = b_k - \sum_{j=k+1}^{n} a_{kj}x_j`,
                hint: String.raw`手算解 3～4 元方程组最稳健快速的通用步骤`
              }
            ]
          }
        ]
      },
      {
        secCode: '§5',
        title: String.raw`線形空間（线性空间）`,
        pdfPage: 18,
        examStatus: 'must',
        examNote: String.raw`两校核心必考（东大爱考抽象证明）`,
        items: [
          {
            code: '5.1',
            title: String.raw`線形空間（ベクトル空間）の定義（线性空间的定义）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`定义在数域 $K$（$\mathbb{R}$ 或 $\mathbb{C}$）上，对加法与数乘封闭并满足 8 条运算法则的集合 $V$ 称为线性空间（向量空间）。`,
            formulas: [
              {
                eqNum: '公理',
                name: String.raw`线性空间 8 条公理`,
                lhs: String.raw`\text{加法 (1)-(4) 与 数乗 (5)-(8)}`,
                rhs: String.raw`(x+y)+z=x+(y+z),\; x+y=y+x,\; o+x=x,\; x+(-x)=o;\; (a+b)x=ax+bx,\; a(x+y)=ax+ay,\; (ab)x=a(bx),\; 1x=x`,
                full: String.raw`\text{(I) 加法: }(x+y)+z=x+(y+z),\; x+y=y+x,\; o+x=x,\; x+(-x)=o;\quad \text{(II) 数乗: }(a+b)x=ax+bx,\; a(x+y)=ax+ay,\; (ab)x=a(bx),\; 1x=x`,
                hint: String.raw`$K = \mathbb{R}$ 为实线性空间，$K = \mathbb{C}$ 为复线性空间`
              }
            ]
          },
          {
            code: '5.2',
            title: String.raw`1次結合・1次独立・1次従属（线性组合、线性无关与线性相关）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`若 $c_1x_1 + \dots + c_nx_n = o$ 仅有零解 $c_1 = \dots = c_n = 0$，则称向量组线性无关（1次独立），否则称线性相关（1次従属）。`,
            formulas: [
              {
                eqNum: '(1.71)',
                name: String.raw`线性组合（1次结合）`,
                lhs: String.raw`x =`,
                rhs: String.raw`c_1 x_1 + c_2 x_2 + \dots + c_n x_n \quad (c_1, \dots, c_n \in K)`,
                full: String.raw`x = c_1 x_1 + c_2 x_2 + \dots + c_n x_n \quad (c_1, \dots, c_n \in K)`,
                hint: String.raw`全体线性组合张成子空间 $\operatorname{span}\{x_1, \dots, x_n\}$`
              },
              {
                eqNum: '(1.72)',
                name: String.raw`线性无关判定方程`,
                lhs: String.raw`c_1 x_1 + c_2 x_2 + \dots + c_n x_n =`,
                rhs: String.raw`o \implies c_1 = c_2 = \dots = c_n = 0`,
                full: String.raw`c_1 x_1 + c_2 x_2 + \dots + c_n x_n = o`,
                hint: String.raw`仅存在平凡解时线性无关；存在不全为零的 $c_i$ 时线性相关`
              }
            ]
          },
          {
            code: '5.3',
            title: String.raw`基底と次元・直和（基底、维数与直和）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`同时满足线性无关且能张成整个 $V$ 的向量组称为基底，其所含向量个数为维数 $\dim V$；当 $V = W_1 + W_2$ 且 $W_1 \cap W_2 = \{o\}$ 时称 $V = W_1 \oplus W_2$ 为直和。`,
            formulas: [
              {
                eqNum: '定义',
                name: String.raw`基底、维数与子空间直和`,
                lhs: String.raw`V = W_1 \oplus W_2 \iff`,
                rhs: String.raw`V = W_1 + W_2 \;\text{ かつ }\; W_1 \cap W_2 = \{o\}`,
                full: String.raw`\dim V = |\text{基底}|;\quad V = W_1 \oplus W_2 \iff V = W_1 + W_2 \;\text{ 且 }\; W_1 \cap W_2 = \{o\}`,
                hint: String.raw`常用维数公式：$\dim(W_1 + W_2) = \dim W_1 + \dim W_2 - \dim(W_1 \cap W_2)$`
              }
            ]
          },
          {
            code: '5.4',
            title: String.raw`部分空間（子空间）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`非空子集 $W \subset V$ 只要对向量加法和数乘封闭，即为 $V$ 的线性子空间（必包含零向量 $o$）。`,
            formulas: [
              {
                eqNum: '(1.73)',
                name: String.raw`子空间判定条件`,
                lhs: String.raw`W \text{ 为部分空間} \iff`,
                rhs: String.raw`\text{(i) } x, y \in W \Rightarrow x + y \in W;\quad \text{(ii) } x \in W,\; a \in K \Rightarrow ax \in W`,
                full: String.raw`\text{(i) } x, y \in W \Rightarrow x + y \in W,\quad \text{(ii) } x \in W,\; a \in K \Rightarrow ax \in W`,
                hint: String.raw`可合并为一条检验：$W \neq \varnothing$ 且 $\forall x, y \in W,\; a, b \in K \Rightarrow ax + by \in W$`
              }
            ]
          },
          {
            code: '5.5',
            title: String.raw`線形写像・線形変換（线性映射与线性变换）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`保持加法与数乘的映射 $T: V \to V'$ 称为线性映射；当 $V' = V$ 时称为 $V$ 上的线性变换。核心关联定理为维数定理 $\dim V = \dim\ker T + \dim\operatorname{Im} T$。`,
            formulas: [
              {
                eqNum: '(1.74)',
                name: String.raw`线性映射定义`,
                lhs: String.raw`T(x+y),\; T(ax)`,
                rhs: String.raw`T(x+y) = Tx + Ty,\quad T(ax) = aTx`,
                full: String.raw`\text{(i) } T(x+y) = Tx + Ty\; (x,y \in V),\quad \text{(ii) } T(ax) = aTx\; (a \in K)`,
                hint: String.raw`核 $\ker T = \{x \mid Tx = o\}$，像 $\operatorname{Im} T = T(V)$，均构成子空间`
              }
            ]
          },
          {
            code: '5.6',
            title: String.raw`計量線形空間（内积空间与标准正交系）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`赋予内积的复/实线性空间分别称为酉空间（ユニタリー空間）与欧几里得空间（ユークリッド空間）；$(x, y) = 0$ 称正交，两两正交且单位长的向量组构成标准正交系。`,
            formulas: [
              {
                eqNum: '(1.75)',
                name: String.raw`内积的 4 条公理`,
                lhs: String.raw`(x, y) \text{ 公理 (i)-(iv)}`,
                rhs: String.raw`(x_1+x_2, y)=(x_1,y)+(x_2,y),\; (ax,y)=a(x,y),\; (x,ay)=\bar{a}(x,y),\; (x,y)=\overline{(y,x)},\; (x,x)\ge 0`,
                full: String.raw`\text{(i) 双加法性};\quad \text{(ii) } (ax,y)=a(x,y),\; (x,ay)=\bar{a}(x,y);\quad \text{(iii) } (x,y)=\overline{(y,x)};\quad \text{(iv) } (x,x)\ge 0,\; (x,x)=0 \iff x=o`,
                hint: String.raw`实空间时去掉所有共轭横线`
              },
              {
                eqNum: '定义',
                name: String.raw`向量正交`,
                lhs: String.raw`x \perp y \iff`,
                rhs: String.raw`(x, y) = 0`,
                full: String.raw`(x, y) = 0 \iff x \perp y`,
                hint: String.raw`零向量与任意向量正交`
              },
              {
                eqNum: '(1.76)',
                name: String.raw`标准正交系（正規直交系）`,
                lhs: String.raw`(e_i, e_j) =`,
                rhs: String.raw`\delta_{ij} \quad (1 \le i, j \le n)`,
                full: String.raw`(e_i, e_j) = \delta_{ij} \quad (1 \le i, j \le n)`,
                hint: String.raw`标准正交系必线性无关；展开系数直接为 $c_i = (x, e_i)$`
              }
            ]
          },
          {
            code: '5.7',
            title: String.raw`グラム・シュミットの直交化法（格拉姆-施密特正交化）`,
            examStatus: 'must',
            examNote: String.raw`两校高频必考`,
            summary: String.raw`将任意线性无关向量组 $\{x_1, \dots, x_n\}$ 递推减去在已构造正交向量上的投影，再单位化即可得到标准正交基 $\{e_1, \dots, e_n\}$。`,
            formulas: [
              {
                eqNum: '(1.77)',
                name: String.raw`格拉姆-施密特正交化递推公式`,
                lhs: String.raw`y_k =`,
                rhs: String.raw`x_k - \sum_{j=1}^{k-1} \frac{(y_j, x_k)}{(y_j, y_j)} y_j \quad (y_1 = x_1)`,
                full: String.raw`y_1 = x_1,\quad y_2 = x_2 - \frac{(y_1, x_2)}{(y_1, y_1)} y_1,\quad \dots,\quad y_n = x_n - \frac{(y_{n-1}, x_n)}{(y_{n-1}, y_{n-1})} y_{n-1} - \dots - \frac{(y_1, x_n)}{(y_1, y_1)} y_1`,
                hint: String.raw`复内积且第 1 变元线性时系数须取 $\frac{(x_k, y_j)}{(y_j, y_j)}$ 以保证 $(y_k, y_j) = 0$；实空间二者相同`
              },
              {
                eqNum: '(1.78)',
                name: String.raw`正交向量组的单位化`,
                lhs: String.raw`e_k =`,
                rhs: String.raw`\frac{y_k}{\|y_k\|} \quad (k = 1, 2, \dots, n)`,
                full: String.raw`e_1 = \frac{y_1}{\|y_1\|},\quad e_2 = \frac{y_2}{\|y_2\|},\quad \dots,\quad e_n = \frac{y_n}{\|y_n\|}`,
                hint: String.raw`实对称矩阵重根特征空间构造正交矩阵 $P$ 时必用`
              }
            ]
          },
          {
            code: '5.8',
            title: String.raw`不変部分空間（不变子空间）`,
            examStatus: 'must',
            examNote: String.raw`东大高频抽象考点`,
            summary: String.raw`若子空间 $W \subset V$ 在线性变换 $T$ 作用下仍映入自身（$T(W) \subset W$），则称 $W$ 为 $T$-不变子空间；特征子空间、核与像皆为典型的不变子空间。`,
            formulas: [
              {
                eqNum: '定义',
                name: String.raw`T-不变子空间定义`,
                lhs: String.raw`T(W)`,
                rhs: String.raw`\subset W`,
                full: String.raw`T(W) \subset W \quad (\text{即 } \forall w \in W \Rightarrow Tw \in W)`,
                hint: String.raw`选取 $W$ 的基扩充为 $V$ 的基后，$T$ 的表示矩阵呈分块上三角形式`
              }
            ]
          }
        ]
      },
      {
        secCode: '§6',
        title: String.raw`固有値と固有ベクトル（特征值与特征向量）`,
        pdfPage: 36,
        examStatus: 'must',
        examNote: String.raw`两校绝对核心必考`,
        items: [
          {
            code: '6.1',
            title: String.raw`定義（特征值、特征向量与特征空间）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`满足 $Tx = \lambda x$ 的非零向量 $x$ 称为对应特征值 $\lambda$ 的特征向量；全体解向量（含零向量）组成特征子空间 $W(\lambda) = \ker(T - \lambda I)$。`,
            formulas: [
              {
                eqNum: '(1.79)',
                name: String.raw`特征值与特征向量定义`,
                lhs: String.raw`Tx =`,
                rhs: String.raw`\lambda x \quad (x \neq o)`,
                full: String.raw`Tx = \lambda x \quad (x \neq o)`,
                hint: String.raw`特征向量必非零，但特征值 $\lambda$ 可以为 $0$`
              },
              {
                eqNum: '(1.80)',
                name: String.raw`特征子空间（固有空间）`,
                lhs: String.raw`W(\lambda) =`,
                rhs: String.raw`\{ x \in V \mid Tx = \lambda x \}`,
                full: String.raw`W(\lambda) = \{ x \in V \mid Tx = \lambda x \}`,
                hint: String.raw`$\dim W(\lambda) = n - \operatorname{rank}(\lambda E - A)$ 为几何重数`
              }
            ]
          },
          {
            code: '6.2',
            title: String.raw`固有多項式・固有方程式（特征多项式与特征方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`方阵 $A$ 的特征多项式定义为 $\varphi(\lambda) = |\lambda E - A|$，方程 $|\lambda E - A| = 0$ 的根即为 $A$ 的特征值。`,
            formulas: [
              {
                eqNum: '定义',
                name: String.raw`特征多项式与特征方程`,
                lhs: String.raw`\varphi(\lambda) =`,
                rhs: String.raw`|\lambda E - A| = 0`,
                full: String.raw`\varphi(\lambda) = |\lambda E - A|,\quad |\lambda E - A| = 0`,
                hint: String.raw`$\lambda^n - (\operatorname{tr} A)\lambda^{n-1} + \dots + (-1)^n |A| = 0$，可用于快速验算特征值之和与积`
              }
            ]
          },
          {
            code: '6.3',
            title: String.raw`ハミルトン・ケイリーの定理（哈密顿-凯莱定理）`,
            examStatus: 'must',
            examNote: String.raw`两校高频必考`,
            summary: String.raw`任意方阵 $A$ 均满足自身的特征多项式 $\varphi(A) = O$，是降次计算矩阵高次幂 $A^n$ 与逆矩阵 $A^{-1}$ 的利器。`,
            formulas: [
              {
                eqNum: '定理',
                name: String.raw`哈密顿-凯莱定理`,
                lhs: String.raw`\varphi(A) =`,
                rhs: String.raw`O`,
                full: String.raw`\varphi(x) = |xE - A| \implies \varphi(A) = O`,
                hint: String.raw`2 阶方阵直接背：$A^2 - (\operatorname{tr} A)A + (\det A)E = O$`
              }
            ]
          },
          {
            code: '6.4',
            title: String.raw`固有値の性質（特征值性质与弗罗贝尼乌斯定理）`,
            examStatus: 'must',
            examNote: String.raw`核心高频`,
            summary: String.raw`特征值之和等于迹（特征值之积等于行列式）；若 $A$ 的特征值为 $\lambda_i$，则 $A^k$ 与任意多项式 $f(A)$ 的特征值分别为 $\lambda_i^k$ 与 $f(\lambda_i)$。`,
            formulas: [
              {
                eqNum: '(1.81)',
                name: String.raw`特征值之和等于迹`,
                lhs: String.raw`\lambda_1 + \lambda_2 + \dots + \lambda_n =`,
                rhs: String.raw`\operatorname{tr} A`,
                full: String.raw`\lambda_1 + \lambda_2 + \dots + \lambda_n = \operatorname{tr} A`,
                hint: String.raw`同时有 $\lambda_1 \lambda_2 \cdots \lambda_n = \det A$，做完特征值务必用迹和行列式双检`
              },
              {
                eqNum: '定理',
                name: String.raw`幂次与矩阵多项式的特征值（弗罗贝尼乌斯定理）`,
                lhs: String.raw`\lambda(A^k),\; \lambda(f(A))`,
                rhs: String.raw`\lambda_1^k, \dots, \lambda_n^k;\quad f(\lambda_1), f(\lambda_2), \dots, f(\lambda_n)`,
                full: String.raw`\text{(ii) } A^k\; (k \ge 1) \text{ の固有値: } \lambda_1^k, \dots, \lambda_n^k;\quad \text{(iii) } f(A) = \sum_{k=0}^{m} a_k A^k \text{ の固有値: } f(\lambda_1), f(\lambda_2), \dots, f(\lambda_n)`,
                hint: String.raw`特征向量保持不变；对可逆阵亦对 $A^{-1}$ 有特征值 $\lambda_i^{-1}$`
              }
            ]
          }
        ]
      },
      {
        secCode: '§7',
        title: String.raw`行列の対角化（矩阵的对角化）`,
        pdfPage: 36,
        examStatus: 'must',
        examNote: String.raw`两校绝对核心必考`,
        items: [
          {
            code: '7.1',
            title: String.raw`対角化可能条件と直和分解（可对角化充要条件）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`$n$ 阶方阵 $A$ 可对角化当且仅当每个特征值的几何重数等于代数重数，等价于全空间可直和分解为各相异特征值的特征子空间之和。`,
            formulas: [
              {
                eqNum: '定理',
                name: String.raw`可对角化的维数与直和条件`,
                lhs: String.raw`A \text{ 対角化可能} \iff`,
                rhs: String.raw`\forall i,\; \dim W(\lambda_i) = \lambda_i \text{ の重複度} \iff V = W(\lambda_1) \oplus \dots \oplus W(\lambda_k)`,
                full: String.raw`\text{(i) } \dim W(\lambda_i) = \lambda_i \text{ の重複度} \iff \text{(ii) } V = W(\lambda_1) \oplus W(\lambda_2) \oplus \dots \oplus W(\lambda_k)`,
                hint: String.raw`若 $A$ 有 $n$ 个互异特征值，则必可对角化（充分非必要）`
              }
            ]
          },
          {
            code: '7.2',
            title: String.raw`n次の正方行列の対角化（一般方阵的相似对角化）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`将 $n$ 个线性无关的特征向量按列拼成可逆矩阵 $P$，即实现相似对角化 $P^{-1}AP = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$。`,
            formulas: [
              {
                eqNum: '(1.82)',
                name: String.raw`一般方阵相似对角化`,
                lhs: String.raw`P^{-1} A P =`,
                rhs: String.raw`\begin{bmatrix} \lambda_1 & & & O \\ & \lambda_2 & & \\ & & \ddots & \\ O & & & \lambda_n \end{bmatrix} = \operatorname{diag}(\lambda_1, \lambda_2, \dots, \lambda_n)`,
                full: String.raw`P^{-1} A P = \begin{bmatrix} \lambda_1 & & & O \\ & \lambda_2 & & \\ & & \ddots & \\ O & & & \lambda_n \end{bmatrix} = \operatorname{diag}(\lambda_1, \lambda_2, \dots, \lambda_n)`,
                hint: String.raw`$P = (p_1, p_2, \dots, p_n)$ 的列顺序必须与对角元 $\lambda_1, \dots, \lambda_n$ 一一对应`
              }
            ]
          },
          {
            code: '7.3',
            title: String.raw`n次実対称行列の対角化（实对称矩阵的正交对角化）`,
            examStatus: 'must',
            examNote: String.raw`两校超高频必考`,
            summary: String.raw`实对称矩阵的特征值全为实数，不同特征值的特征向量自动正交，必存在正交矩阵 $P$ 使 $\mathrm{}^t P A P$ 为实对角阵。`,
            formulas: [
              {
                eqNum: '(1.83)',
                name: String.raw`实对称矩阵正交对角化`,
                lhs: String.raw`{}^t P A P =`,
                rhs: String.raw`\begin{bmatrix} \lambda_1 & & & O \\ & \lambda_2 & & \\ & & \ddots & \\ O & & & \lambda_n \end{bmatrix} \quad ({}^t A = A,\; {}^t P P = E)`,
                full: String.raw`{}^t P A P = \begin{bmatrix} \lambda_1 & & & O \\ & \lambda_2 & & \\ & & \ddots & \\ O & & & \lambda_n \end{bmatrix} \quad ({}^t A = A,\; {}^t P P = E)`,
                hint: String.raw`遇重根时在特征空间内用格拉姆-施密特正交化，再将所有特征向量单位化`
              }
            ]
          },
          {
            code: '7.4',
            title: String.raw`n次の正規行列の対角化（正规矩阵的酉对角化）`,
            examStatus: 'must',
            examNote: String.raw`两校高频`,
            summary: String.raw`任意正规矩阵 $A$（$A^*A = AA^*$）必可由某酉矩阵 $U$ 对角化为 $U^*AU = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$。`,
            formulas: [
              {
                eqNum: '(1.84)',
                name: String.raw`正规矩阵酉对角化`,
                lhs: String.raw`U^* A U =`,
                rhs: String.raw`\begin{bmatrix} \lambda_1 & & & O \\ & \lambda_2 & & \\ & & \ddots & \\ O & & & \lambda_n \end{bmatrix} \quad (A^* A = A A^*,\; U^* U = E)`,
                full: String.raw`U^* A U = \begin{bmatrix} \lambda_1 & & & O \\ & \lambda_2 & & \\ & & \ddots & \\ O & & & \lambda_n \end{bmatrix} \quad (A^* A = A A^*,\; U^* U = E)`,
                hint: String.raw`谱定理总纲：7.5、7.6、7.7 皆为正规矩阵酉对角化的特例`
              }
            ]
          },
          {
            code: '7.5',
            title: String.raw`n次のエルミート行列の対角化（厄米矩阵的酉对角化）`,
            examStatus: 'must',
            examNote: String.raw`两校高频必考`,
            summary: String.raw`厄米矩阵 $A^* = A$ 的所有特征值均为实数，必可被酉矩阵 $U$ 对角化为实对角矩阵。`,
            formulas: [
              {
                eqNum: '(1.85)',
                name: String.raw`厄米矩阵酉对角化`,
                lhs: String.raw`U^* A U =`,
                rhs: String.raw`\begin{bmatrix} \lambda_1 & & & O \\ & \lambda_2 & & \\ & & \ddots & \\ O & & & \lambda_n \end{bmatrix} \quad (A^* = A,\; \lambda_j \in \mathbb{R})`,
                full: String.raw`U^* A U = \begin{bmatrix} \lambda_1 & & & O \\ & \lambda_2 & & \\ & & \ddots & \\ O & & & \lambda_n \end{bmatrix} \quad (A^* = A,\; U^* U = E,\; \lambda_j \in \mathbb{R})`,
                hint: String.raw`证明实特征值：$\lambda(x,x) = (Ax,x) = (x,Ax) = \bar{\lambda}(x,x)$`
              }
            ]
          },
          {
            code: '7.6',
            title: String.raw`n次のエルミート交代行列の対角化（反厄米矩阵的酉对角化）`,
            examStatus: 'must',
            examNote: String.raw`常考`,
            summary: String.raw`反厄米矩阵 $A^* = -A$ 可被酉矩阵对角化，且所有特征值均为纯虚数 $i\alpha_j$（$\alpha_j \in \mathbb{R}$）。`,
            formulas: [
              {
                eqNum: '(1.86)',
                name: String.raw`反厄米矩阵酉对角化`,
                lhs: String.raw`U^* A U =`,
                rhs: String.raw`\begin{bmatrix} i\alpha_1 & & & O \\ & i\alpha_2 & & \\ & & \ddots & \\ O & & & i\alpha_n \end{bmatrix} \quad (\alpha_j \in \mathbb{R})`,
                full: String.raw`U^* A U = \begin{bmatrix} i\alpha_1 & & & O \\ & i\alpha_2 & & \\ & & \ddots & \\ O & & & i\alpha_n \end{bmatrix} \quad (A^* = -A,\; \alpha_j \in \mathbb{R},\; j=1,\dots,n)`,
                hint: String.raw`特征值满足 $\lambda + \bar{\lambda} = 0$，故实部必为 $0$`
              }
            ]
          },
          {
            code: '7.7',
            title: String.raw`n次のユニタリー行列の対角化（酉矩阵的酉对角化）`,
            examStatus: 'must',
            examNote: String.raw`常考`,
            summary: String.raw`酉矩阵 $A^* = A^{-1}$ 可被酉矩阵对角化，且所有特征值的模长均等于 $1$，可写为 $e^{i\alpha_j}$。`,
            formulas: [
              {
                eqNum: '(1.87)',
                name: String.raw`酉矩阵酉对角化`,
                lhs: String.raw`U^* A U =`,
                rhs: String.raw`\begin{bmatrix} e^{i\alpha_1} & & & O \\ & e^{i\alpha_2} & & \\ & & \ddots & \\ O & & & e^{i\alpha_n} \end{bmatrix} \quad (\alpha_j \in \mathbb{R})`,
                full: String.raw`U^* A U = \begin{bmatrix} e^{i\alpha_1} & & & O \\ & e^{i\alpha_2} & & \\ & & \ddots & \\ O & & & e^{i\alpha_n} \end{bmatrix} \quad (A^* = A^{-1},\; \alpha_j \in \mathbb{R},\; j=1,\dots,n)`,
                hint: String.raw`由 $\|Ax\| = \|x\|$ 得 $|\lambda| \|x\| = \|x\| \implies |\lambda| = 1$`
              }
            ]
          }
        ]
      },
      {
        secCode: '§8',
        title: String.raw`ヤコビ法による固有値と固有ベクトルの解法（雅可比数值法）`,
        pdfPage: 38,
        examStatus: 'skip',
        examNote: String.raw`可战略省略：两校均不考手算数值迭代`,
        items: [
          {
            code: '8.1',
            title: String.raw`ヤコビ法（雅可比旋转消元迭代法）`,
            examStatus: 'skip',
            examNote: String.raw`可战略省略：两校均不考手算数值迭代`,
            summary: String.raw`通过反复对实对称矩阵 $A$ 施加平面旋转正交相似变换 $A' = {}^t M A M$ 消去最大非对角元 $a_{pq}$，使矩阵逐步收敛到对角阵；笔试不考数值手算，了解原理即可。`,
            formulas: [
              {
                eqNum: '(1.88)',
                name: String.raw`雅可比平面旋转矩阵 M`,
                lhs: String.raw`M =`,
                rhs: String.raw`\begin{bmatrix} 1 & & & & & & \\ & \ddots & & & & & \\ & & \cos\theta & \cdots & -\sin\theta & & \\ & & \vdots & \ddots & \vdots & & \\ & & \sin\theta & \cdots & \cos\theta & & \\ & & & & & \ddots & \\ & & & & & & 1 \end{bmatrix}`,
                full: String.raw`M = \begin{bmatrix} 1 & & & & & & \\ & \ddots & & & & & \\ & & \cos\theta & \cdots & -\sin\theta & & \\ & & \vdots & \ddots & \vdots & & \\ & & \sin\theta & \cdots & \cos\theta & & \\ & & & & & \ddots & \\ & & & & & & 1 \end{bmatrix} \quad (p\text{行/列},\; q\text{行/列})`,
                hint: String.raw`仅在 $(p, p), (p, q), (q, p), (q, q)$ 位置为旋转块，其余对角元为 $1$、非对角元为 $0$`
              },
              {
                eqNum: '迭代式',
                name: String.raw`雅可比旋转角与迭代更新`,
                lhs: String.raw`\theta = \frac{1}{2}\tan^{-1}\frac{2 a_{pq}}{a_{pp} - a_{qq}},\quad A' =`,
                rhs: String.raw`{}^t M A M,\quad V' = V M \quad (-\pi/4 \le \theta \le \pi/4)`,
                full: String.raw`\theta = \frac{1}{2}\tan^{-1}\frac{2 a_{pq}}{a_{pp} - a_{qq}} \;\left(-\frac{\pi}{4} \le \theta \le \frac{\pi}{4}\right),\quad A' = {}^t M A M,\quad V' = V M`,
                hint: String.raw`收敛后 $A$ 的对角元为特征值，$V$ 的各列为对应特征向量`
              }
            ]
          }
        ]
      },
      {
        secCode: '§9',
        title: String.raw`ジョルダンの標準形（若尔当标准形）`,
        pdfPage: 38,
        examStatus: 'must',
        examNote: String.raw`两校核心·东大高频`,
        items: [
          {
            code: '9.1',
            title: String.raw`ジョルダンの標準形とジョルダン細胞（若尔当标准形与若尔当块）`,
            examStatus: 'must',
            examNote: String.raw`两校核心·东大高频`,
            summary: String.raw`任意复方阵 $A$ 即使不能对角化，也必可通过可逆阵 $P$ 相似化为由若干若尔当块（ジョルダン細胞）$J_i$ 拼成的分块对角阵；常用于求不可对角化矩阵的 $A^n$ 与 $e^{tA}$。`,
            formulas: [
              {
                eqNum: '(1.89)',
                name: String.raw`若尔当标准形分块对角化`,
                lhs: String.raw`P^{-1} A P =`,
                rhs: String.raw`\begin{bmatrix} J_1 & & & O \\ & J_2 & & \\ & & \ddots & \\ O & & & J_r \end{bmatrix}`,
                full: String.raw`P^{-1} A P = \begin{bmatrix} J_1 & & & O \\ & J_2 & & \\ & & \ddots & \\ O & & & J_r \end{bmatrix}`,
                hint: String.raw`若尔当块的个数等于对应特征值几何重数之和，不计块排列顺序时唯一`
              },
              {
                eqNum: '(1.90)',
                name: String.raw`若尔当块（ジョルダン細胞）`,
                lhs: String.raw`J_i =`,
                rhs: String.raw`\begin{bmatrix} \lambda_i & 1 & & O \\ & \lambda_i & \ddots & \\ & & \ddots & 1 \\ O & & & \lambda_i \end{bmatrix}`,
                full: String.raw`J_i = \begin{bmatrix} \lambda_i & 1 & & O \\ & \lambda_i & \ddots & \\ & & \ddots & 1 \\ O & & & \lambda_i \end{bmatrix} \quad (i = 1, \dots, r)`,
                hint: String.raw`分解为 $J_i = \lambda_i E + N$（$N$ 幂零）后用二项式定理求 $J_i^n$ 与 $e^{tJ_i}$`
              }
            ]
          }
        ]
      },
      {
        secCode: '§10',
        title: String.raw`2次形式とエルミート形式（二次型与厄米型）`,
        pdfPage: 39,
        examStatus: 'must',
        examNote: String.raw`两校核心必考（正定性与主轴化）`,
        items: [
          {
            code: '10.1',
            title: String.raw`2次形式（实二次型及其正交标准形）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`由实对称矩阵 $A$ 定义的二次齐次多项式 $f(x) = {}^t x A x$ 称为二次型；通过正交变换 $x = Py$ 可化为仅含平方项的标准形，系数即为 $A$ 的特征值。`,
            formulas: [
              {
                eqNum: '(1.91)',
                name: String.raw`二次型定义`,
                lhs: String.raw`f(x) =`,
                rhs: String.raw`\sum_{i,j=1}^{n} a_{ij} x_i x_j = {}^t x A x \equiv A[x] \quad (a_{ij} = a_{ji})`,
                full: String.raw`f(x) = \sum_{i,j=1}^{n} a_{ij} x_i x_j = {}^t x A x \equiv A[x] \quad (a_{ij} = a_{ji})`,
                hint: String.raw`交叉项 $2a_{ij}x_ix_j$ 拆分一半放到 $(i, j)$ 与 $(j, i)$ 构造对称阵 $A$`
              },
              {
                eqNum: '(1.92)',
                name: String.raw`二次型的正交变换标准形`,
                lhs: String.raw`({}^t P A P)[y] =`,
                rhs: String.raw`\lambda_1 y_1^2 + \lambda_2 y_2^2 + \dots + \lambda_n y_n^2`,
                full: String.raw`({}^t P A P)[y] = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \dots + \lambda_n y_n^2 \quad (x = Py,\; {}^t P P = E)`,
                hint: String.raw`正定 $\iff$ 所有特征值 $\lambda_i > 0 \iff$ 各阶顺序主子式全大于 $0$（西尔维斯特判别法）`
              }
            ]
          },
          {
            code: '10.2',
            title: String.raw`エルミート形式（厄米型及其酉标准形）`,
            examStatus: 'must',
            examNote: String.raw`两校常考`,
            summary: String.raw`由厄米矩阵 $A$（$a_{ij} = \bar{a}_{ji}$）定义的复变量二次型 $f(z) = {}^t \bar{z} A z$ 恒取实数值，通过酉变换 $z = Pw$ 可化为实系数平方模之和。`,
            formulas: [
              {
                eqNum: '(1.93)',
                name: String.raw`厄米型定义`,
                lhs: String.raw`f(z) =`,
                rhs: String.raw`\sum_{i,j=1}^{n} a_{ij} \bar{z}_i z_j = {}^t \bar{z} A z = A[z] \quad (a_{ij} = \bar{a}_{ji})`,
                full: String.raw`f(z) = \sum_{i,j=1}^{n} a_{ij} \bar{z}_i z_j = {}^t \bar{z} A z = A[z] \quad (a_{ij} = \bar{a}_{ji})`,
                hint: String.raw`因 $A^* = A$，故 $\overline{f(z)} = f(z)$，厄米型的值恒为实数`
              },
              {
                eqNum: '(1.94)',
                name: String.raw`厄米型的酉变换标准形`,
                lhs: String.raw`(P^* A P)[w] =`,
                rhs: String.raw`\lambda_1 w_1 \bar{w}_1 + \lambda_2 w_2 \bar{w}_2 + \dots + \lambda_n w_n \bar{w}_n`,
                full: String.raw`(P^* A P)[w] = \lambda_1 w_1 \bar{w}_1 + \lambda_2 w_2 \bar{w}_2 + \dots + \lambda_n w_n \bar{w}_n \quad (z = Pw,\; P^* P = E)`,
                hint: String.raw`即 $\sum_{i=1}^n \lambda_i |w_i|^2$，其中 $\lambda_i \in \mathbb{R}$ 为 $A$ 的特征值`
              }
            ]
          }
        ]
      },
      {
        secCode: '§11',
        title: String.raw`行列の解析的取扱い（矩阵的解析处理）`,
        pdfPage: 87,
        examStatus: 'must',
        examNote: String.raw`矩阵幂与指数函数必考`,
        items: [
          {
            code: '11.1',
            title: String.raw`行列の無限列（矩阵序列极限）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`矩阵序列 $\{A^{(k)}\}$ 收敛于 $A$ 定义为每个分量数列分别收敛于对应元素 $a_{ij}$。`,
            formulas: [
              {
                eqNum: '(1.95)',
                name: String.raw`矩阵序列的极限`,
                lhs: String.raw`\lim_{k \to \infty} A^{(k)} =`,
                rhs: String.raw`A \iff \lim_{k \to \infty} a_{ij}^{(k)} = a_{ij} \quad (1 \le i \le m,\; 1 \le j \le n)`,
                full: String.raw`\lim_{k \to \infty} A^{(k)} = A \iff \lim_{k \to \infty} a_{ij}^{(k)} = a_{ij} \quad (1 \le i \le m,\; 1 \le j \le n)`,
                hint: String.raw`特别地，$A^k \to O \iff A$ 所有特征值满足 $|\lambda_i| < 1$`
              }
            ]
          },
          {
            code: '11.2',
            title: String.raw`行列の無限級数（矩阵无穷级数）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`当部分和矩阵序列 $\sum_{k=1}^l A^{(k)}$ 存在极限时，称矩阵级数 $\sum_{k=1}^{\infty} A^{(k)}$ 收敛。`,
            formulas: [
              {
                eqNum: '定义',
                name: String.raw`矩阵无穷级数收敛定义`,
                lhs: String.raw`\sum_{k=1}^{\infty} A^{(k)} =`,
                rhs: String.raw`\lim_{l \to \infty} \sum_{k=1}^{l} A^{(k)}`,
                full: String.raw`\sum_{k=1}^{\infty} A^{(k)} = \lim_{l \to \infty} \sum_{k=1}^{l} A^{(k)}`,
                hint: String.raw`逐元素收敛即矩阵级数收敛`
              }
            ]
          },
          {
            code: '11.3',
            title: String.raw`べき級数（矩阵幂级数）`,
            examStatus: 'must',
            examNote: String.raw`高频必考`,
            summary: String.raw`矩阵幂级数 $\sum_{k=0}^\infty a_k A^k$ 的收敛性由 $A$ 的谱半径（最大特征值模长）与标量幂级数收敛半径 $\rho$ 的大小关系决定。`,
            formulas: [
              {
                eqNum: '定义',
                name: String.raw`矩阵幂级数定义`,
                lhs: String.raw`\sum_{k=0}^{\infty} a_k A^k =`,
                rhs: String.raw`a_0 E + a_1 A + a_2 A^2 + \dots`,
                full: String.raw`\sum_{k=0}^{\infty} a_k A^k = a_0 E + a_1 A + a_2 A^2 + \dots`,
                hint: String.raw`如 $(E - A)^{-1} = \sum_{k=0}^\infty A^k$（当所有 $|\lambda_i| < 1$ 时成立）`
              },
              {
                eqNum: '定理',
                name: String.raw`矩阵幂级数收敛判别准则`,
                lhs: String.raw`\sum_{k=0}^{\infty} a_k A^k \text{ の収束条件}`,
                rhs: String.raw`\max_i |\lambda_i| < \rho \Rightarrow \text{収束};\quad \exists i,\; |\lambda_i| > \rho \Rightarrow \text{発散}`,
                full: String.raw`\forall i,\; |\lambda_i| < \rho \implies \sum_{k=0}^{\infty} a_k A^k \text{ 収束};\quad \exists i,\; |\lambda_i| > \rho \implies \text{発散}`,
                hint: String.raw`其中 $\rho$ 为标量级数 $\sum_{k=0}^\infty a_k x^k$ 的收敛半径`
              }
            ]
          },
          {
            code: '11.4',
            title: String.raw`指数級数（矩阵指数函数）`,
            examStatus: 'must',
            examNote: String.raw`两校超高频（与微分方程组联动）`,
            summary: String.raw`矩阵指数 $\exp A = e^A = \sum_{k=0}^\infty \frac{A^k}{k!}$ 对任意方阵处处绝对收敛，满足 $\det(e^A) = e^{\operatorname{tr} A}$、逆为 $e^{-A}$，且仅当 $AB = BA$ 时满足指数加法定理。`,
            formulas: [
              {
                eqNum: '(1.96)',
                name: String.raw`矩阵指数级数定义`,
                lhs: String.raw`\exp A = e^A =`,
                rhs: String.raw`\sum_{k=0}^{\infty} \frac{1}{k!} A^k = E + A + \frac{1}{2!} A^2 + \dots + \frac{1}{k!} A^k + \dots`,
                full: String.raw`\exp A = \sum_{k=0}^{\infty} \frac{1}{k!} A^k = E + A + \frac{1}{2!} A^2 + \dots + \frac{1}{k!} A^k + \dots`,
                hint: String.raw`相似变换性质：$e^{P^{-1}AP} = P^{-1} e^A P$，对角化或若尔当分解后可直接写出`
              },
              {
                eqNum: '(1.97)',
                name: String.raw`矩阵指数的行列式公式（雅可比公式）`,
                lhs: String.raw`\det(e^A) =`,
                rhs: String.raw`e^{\operatorname{tr} A}`,
                full: String.raw`\det(e^A) = e^{\operatorname{tr} A}`,
                hint: String.raw`推论：对任意方阵 $A$，$e^A$ 恒正则（行列式永不为 $0$）`
              },
              {
                eqNum: '(1.98)',
                name: String.raw`矩阵指数的加法定理`,
                lhs: String.raw`AB = BA \implies \exp(A + B) =`,
                rhs: String.raw`\exp A \cdot \exp B`,
                full: String.raw`AB = BA \implies \exp(A + B) = \exp A \cdot \exp B`,
                hint: String.raw`极高频陷阱：若 $AB \neq BA$，一般 $e^{A+B} \neq e^A e^B$`
              },
              {
                eqNum: '(1.99)',
                name: String.raw`矩阵指数的逆矩阵`,
                lhs: String.raw`e^{-A} =`,
                rhs: String.raw`(e^A)^{-1}`,
                full: String.raw`e^{-A} = (e^A)^{-1}`,
                hint: String.raw`因 $A$ 与 $-A$ 可交换，故 $e^A e^{-A} = e^O = E$`
              }
            ]
          },
          {
            code: '11.5',
            title: String.raw`微分・積分（矩阵函数的微积分）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`含参变量矩阵 $A(t) = (a_{ij}(t))$ 的极限、导数与积分均按各元素分别施行；特别有 $\frac{d}{dt} e^{tA} = A e^{tA} = e^{tA} A$，直接给出常系数线性微分方程组 $\dot{x} = Ax$ 的通解 $x(t) = e^{tA}x(0)$。`,
            formulas: [
              {
                eqNum: '(1.100)',
                name: String.raw`矩阵函数的导数定义`,
                lhs: String.raw`A'(a) = \left.\frac{dA(t)}{dt}\right|_{t=a} =`,
                rhs: String.raw`\lim_{t \to a} \frac{A(t) - A(a)}{t - a}`,
                full: String.raw`\lim_{t \to a} \frac{A(t) - A(a)}{t - a} = A'(a) = \left.\frac{dA(t)}{dt}\right|_{t=a}`,
                hint: String.raw`乘积求导须保持顺序：$(AB)' = A'B + AB'$`
              },
              {
                eqNum: '(1.101)',
                name: String.raw`矩阵逐元素微分`,
                lhs: String.raw`\frac{d}{dt} A(t) =`,
                rhs: String.raw`\left( \frac{d}{dt} a_{ij}(t) \right)`,
                full: String.raw`\frac{d}{dt} A(t) = \left( \frac{d}{dt} a_{ij}(t) \right)`,
                hint: String.raw`特别地，$\frac{d}{dt}(e^{tA}) = A e^{tA}$`
              },
              {
                eqNum: '(1.102)',
                name: String.raw`矩阵逐元素积分`,
                lhs: String.raw`\int A(t)\,dt =`,
                rhs: String.raw`\left( \int a_{ij}(t)\,dt \right)`,
                full: String.raw`\int A(t)\,dt = \left( \int a_{ij}(t)\,dt \right)`,
                hint: String.raw`定积分同样逐元素分别积分`
              }
            ]
          }
        ]
      }
    ]
  },
  {
    chapterId: 'ch1-2',
    book: '数学I',
    module: 'M1',
    pdf: '演習_大学院入試問題_数学I_文字版.pdf',
    chapterTitle: String.raw`1編 第2章 幾何学`,
    sections: [
      {
        secCode: '§1',
        title: String.raw`ベクトル（空间几何向量）`,
        pdfPage: 99,
        examStatus: 'must',
        examNote: String.raw`两校必考（空间几何与向量解析基础）`,
        items: [
          {
            code: '1.1',
            title: String.raw`幾何ベクトル・基本ベクトル・ノルム（空间向量与范数）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`三维空间有向线段构成的几何向量可用标准基 $e_1, e_2, e_3$ 线性展开；零向量、单位向量及欧几里得范数构成空间解析几何的基本对象。`,
            formulas: [
              {
                eqNum: '(1.103)',
                name: String.raw`三维零向量`,
                lhs: String.raw`o =`,
                rhs: String.raw`\begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}`,
                full: String.raw`o = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}`,
                hint: String.raw`长度为 $0$，方向任意`
              },
              {
                eqNum: '(1.104)',
                name: String.raw`单位向量`,
                lhs: String.raw`e =`,
                rhs: String.raw`\frac{a}{\|a\|}`,
                full: String.raw`e = \frac{a}{\|a\|}`,
                hint: String.raw`与非零向量 $a$ 同向且长度为 $1$`
              },
              {
                eqNum: '(1.105)',
                name: String.raw`三维坐标系基本向量`,
                lhs: String.raw`e_1,\; e_2,\; e_3`,
                rhs: String.raw`e_1 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix},\quad e_2 = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix},\quad e_3 = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}`,
                full: String.raw`e_1 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix},\quad e_2 = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix},\quad e_3 = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}`,
                hint: String.raw`右手直角坐标系的标准正交基，亦记作 $i, j, k$`
              },
              {
                eqNum: '(1.106)',
                name: String.raw`三维向量的坐标分量表示`,
                lhs: String.raw`a =`,
                rhs: String.raw`\begin{bmatrix} a_1 \\ a_2 \\ a_3 \end{bmatrix} = a_1 e_1 + a_2 e_2 + a_3 e_3 = {}^t(a_1, a_2, a_3)`,
                full: String.raw`a = \begin{bmatrix} a_1 \\ a_2 \\ a_3 \end{bmatrix} = a_1 e_1 + a_2 e_2 + a_3 e_3 = {}^t(a_1, a_2, a_3)`,
                hint: String.raw`$a_1, a_2, a_3$ 分别为 $x, y, z$ 轴分量`
              },
              {
                eqNum: '(1.107)',
                name: String.raw`三维向量的范数（模长）`,
                lhs: String.raw`\|a\| =`,
                rhs: String.raw`\sqrt{a_1^2 + a_2^2 + a_3^2} = \sqrt{(a, a)}`,
                full: String.raw`\|a\| = \sqrt{a_1^2 + a_2^2 + a_3^2} = \sqrt{(a, a)}`,
                hint: String.raw`欧几里得长度`
              }
            ]
          }
        ]
      },
      {
        secCode: '§2',
        title: String.raw`内積と外積（内积与外积）`,
        pdfPage: 99,
        examStatus: 'must',
        examNote: String.raw`两校核心必考（与向量解析直接衔接）`,
        items: [
          {
            code: '2.1',
            title: String.raw`内積（スカラー積）（数量积 / 点积）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`两三维向量夹角为 $\theta$ 时，内积等于模长乘积与 $\cos\theta$ 之积，亦等于对应坐标乘积之和；内积为零等价于正交。`,
            formulas: [
              {
                eqNum: '(1.108)',
                name: String.raw`三维向量内积公式`,
                lhs: String.raw`a \cdot b = (a, b) =`,
                rhs: String.raw`\|a\|\|b\|\cos\theta = a_1 b_1 + a_2 b_2 + a_3 b_3 = (b, a)`,
                full: String.raw`a \cdot b = (a, b) = \|a\|\|b\|\cos\theta = a_1 b_1 + a_2 b_2 + a_3 b_3 = (b, a)`,
                hint: String.raw`用于求夹角、投影与判断垂直`
              },
              {
                eqNum: '(1.109)',
                name: String.raw`正交条件与基本向量内积`,
                lhs: String.raw`(a, b) = 0 \iff a \perp b,\quad (e_i, e_j) =`,
                rhs: String.raw`\delta_{ij} \quad (i, j = 1, 2, 3)`,
                full: String.raw`(a, b) = 0 \iff a \perp b,\quad (e_i, e_j) = \delta_{ij} \quad (i, j = 1, 2, 3)`,
                hint: String.raw`基本向量两两正交且为单位向量`
              }
            ]
          },
          {
            code: '2.2',
            title: String.raw`外積（ベクトル積）（向量积、三重积与面积体积）`,
            examStatus: 'must',
            examNote: String.raw`两校核心必考`,
            summary: String.raw`外积 $a \times b$ 垂直于 $a, b$ 所在平面并服从右手定则，模长为平行四边形面积；标量三重积的绝对值为平行六面体体积，向量三重积满足 BAC-CAB 公式。`,
            formulas: [
              {
                eqNum: '(1.110)',
                name: String.raw`三维向量外积公式`,
                lhs: String.raw`a \times b = [a, b] =`,
                rhs: String.raw`e\|a\|\|b\|\sin\theta = e_1 \begin{vmatrix} a_2 & a_3 \\ b_2 & b_3 \end{vmatrix} + e_2 \begin{vmatrix} a_3 & a_1 \\ b_3 & b_1 \end{vmatrix} + e_3 \begin{vmatrix} a_1 & a_2 \\ b_1 & b_2 \end{vmatrix}`,
                full: String.raw`a \times b = [a, b] = e\|a\|\|b\|\sin\theta = e_1 \begin{vmatrix} a_2 & a_3 \\ b_2 & b_3 \end{vmatrix} + e_2 \begin{vmatrix} a_3 & a_1 \\ b_3 & b_1 \end{vmatrix} + e_3 \begin{vmatrix} a_1 & a_2 \\ b_1 & b_2 \end{vmatrix}`,
                hint: String.raw`记忆为三阶符号行列式 $\det(e_1, e_2, e_3;\; a_1, a_2, a_3;\; b_1, b_2, b_3)$；$e$ 为右手系法向单位向量`
              },
              {
                eqNum: '(1.111)',
                name: String.raw`外积反交换性与基本向量叉乘`,
                lhs: String.raw`[a, b],\; [a, a],\; e_1 \times e_2`,
                rhs: String.raw`[a, b] = -[b, a],\; [a, a] = o,\; e_1 \times e_2 = e_3,\; e_2 \times e_3 = e_1,\; e_3 \times e_1 = e_2`,
                full: String.raw`[a, b] = -[b, a],\quad [a, a] = o,\quad e_1 \times e_2 = e_3,\quad e_2 \times e_3 = e_1,\quad e_3 \times e_1 = e_2`,
                hint: String.raw`按 $1 \to 2 \to 3 \to 1$ 轮换取正号，逆序取负号`
              },
              {
                eqNum: '(1.112)',
                name: String.raw`平行四边形面积`,
                lhs: String.raw`S = \|a \times b\| =`,
                rhs: String.raw`\|a\|\|b\|\sin\theta = \sqrt{(a, a)(b, b) - (a, b)^2}`,
                full: String.raw`S = \|a \times b\| = \|a\|\|b\|\sin\theta = \sqrt{(a, a)(b, b) - (a, b)^2}`,
                hint: String.raw`三角形面积为 $\frac{1}{2}\|a \times b\|$`
              },
              {
                eqNum: '(1.113)',
                name: String.raw`标量三重积（混合积）`,
                lhs: String.raw`a \cdot (b \times c) =`,
                rhs: String.raw`b \cdot (c \times a) = c \cdot (a \times b) = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}`,
                full: String.raw`a \cdot (b \times c) = b \cdot (c \times a) = c \cdot (a \times b) = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}`,
                hint: String.raw`轮换对称；$a \cdot (b \times c) = 0 \iff a, b, c$ 共面`
              },
              {
                eqNum: '(1.114)',
                name: String.raw`向量三重积（BAC-CAB 公式）`,
                lhs: String.raw`a \times (b \times c) =`,
                rhs: String.raw`(a \cdot c)b - (a \cdot b)c`,
                full: String.raw`a \times (b \times c) = (a \cdot c)b - (a \cdot b)c`,
                hint: String.raw`口诀「中间乘远端减远端乘中间」（BAC-CAB），向量解析化简高频必背`
              },
              {
                eqNum: '(1.115)',
                name: String.raw`平行六面体体积`,
                lhs: String.raw`V =`,
                rhs: String.raw`|(a \times b) \cdot c| = \left|\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}\right|`,
                full: String.raw`V = |(a \times b) \cdot c| = \left|\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}\right|`,
                hint: String.raw`四面体体积为 $\frac{1}{6}|(a \times b) \cdot c|$`
              }
            ]
          }
        ]
      },
      {
        secCode: '§3',
        title: String.raw`直線の方程式（空间直线方程）`,
        pdfPage: 100,
        examStatus: 'must',
        examNote: String.raw`两校必考（空间解析几何）`,
        items: [
          {
            code: '3.1',
            title: String.raw`方向余弦（方向余弦）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`单位向量 $e = a/\|a\| = (l, m, n)$ 与三坐标轴夹角 $\alpha, \beta, \gamma$ 的余弦值称为方向余弦，满足平方和恒为 $1$。`,
            formulas: [
              {
                eqNum: '(1.116)',
                name: String.raw`方向余弦定义`,
                lhs: String.raw`(l, m, n) =`,
                rhs: String.raw`(\cos\alpha,\; \cos\beta,\; \cos\gamma)`,
                full: String.raw`l = \cos\alpha,\quad m = \cos\beta,\quad n = \cos\gamma`,
                hint: String.raw`其中 $e = a/\|a\| = l e_1 + m e_2 + n e_3$`
              },
              {
                eqNum: '(1.117)',
                name: String.raw`方向余弦归一化恒等式`,
                lhs: String.raw`l^2 + m^2 + n^2 =`,
                rhs: String.raw`1`,
                full: String.raw`l^2 + m^2 + n^2 = 1`,
                hint: String.raw`即单位向量模长平方为 $1$`
              }
            ]
          },
          {
            code: '3.2',
            title: String.raw`2点 P_0, P_1 を通る直線（过两点的直线方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`以 $x_1 - x_0$ 为方向向量，写出过 $P_0, P_1$ 的向量方程、参数方程与对称式（标准式）方程。`,
            formulas: [
              {
                eqNum: '(1.118)',
                name: String.raw`两点式直线向量方程`,
                lhs: String.raw`x =`,
                rhs: String.raw`x_0 + t(x_1 - x_0) \quad (t \in \mathbb{R})`,
                full: String.raw`x = x_0 + t(x_1 - x_0) \quad (t\text{: 媒介変数})`,
                hint: String.raw`$t = 0$ 对应 $P_0$，$t = 1$ 对应 $P_1$`
              },
              {
                eqNum: '(1.119)',
                name: String.raw`两点式直线参数方程`,
                lhs: String.raw`(x, y, z) =`,
                rhs: String.raw`\begin{cases} x = x_0 + t(x_1 - x_0) \\ y = y_0 + t(y_1 - y_0) \\ z = z_0 + t(z_1 - z_0) \end{cases}`,
                full: String.raw`\begin{cases} x = x_0 + t(x_1 - x_0) \\ y = y_0 + t(y_1 - y_0) \\ z = z_0 + t(z_1 - z_0) \end{cases}`,
                hint: String.raw`求直线与平面/曲面交点时代入参数式最方便`
              },
              {
                eqNum: '(1.120)',
                name: String.raw`两点式直线对称方程`,
                lhs: String.raw`\frac{x - x_0}{x_1 - x_0} =`,
                rhs: String.raw`\frac{y - y_0}{y_1 - y_0} = \frac{z - z_0}{z_1 - z_0} \quad (= t)`,
                full: String.raw`\frac{x - x_0}{x_1 - x_0} = \frac{y - y_0}{y_1 - y_0} = \frac{z - z_0}{z_1 - z_0} \quad (= t)`,
                hint: String.raw`分母某项为 $0$ 时表示对应分子恒为 $0$`
              }
            ]
          },
          {
            code: '3.3',
            title: String.raw`1点 P_0 を通りベクトル A に平行な直線（点向式直线方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`给定点 $P_0(x_0, y_0, z_0)$ 与方向向量 $A = (a, b, c)$，可直接写出直线方程及方向余弦 $(l, m, n)$。`,
            formulas: [
              {
                eqNum: '(1.121)',
                name: String.raw`点向式直线向量方程`,
                lhs: String.raw`x =`,
                rhs: String.raw`x_0 + t A`,
                full: String.raw`x = x_0 + t A`,
                hint: String.raw`$A = a e_1 + b e_2 + c e_3$ 为方向向量`
              },
              {
                eqNum: '(1.122)',
                name: String.raw`点向式直线参数方程`,
                lhs: String.raw`(x, y, z) =`,
                rhs: String.raw`\begin{cases} x = x_0 + ta \\ y = y_0 + tb \\ z = z_0 + tc \end{cases}`,
                full: String.raw`x = x_0 + ta,\quad y = y_0 + tb,\quad z = z_0 + tc`,
                hint: String.raw`$(a, b, c)$ 称为方向数`
              },
              {
                eqNum: '(1.123)',
                name: String.raw`点向式直线对称方程`,
                lhs: String.raw`\frac{x - x_0}{a} =`,
                rhs: String.raw`\frac{y - y_0}{b} = \frac{z - z_0}{c} \quad (= t)`,
                full: String.raw`\frac{x - x_0}{a} = \frac{y - y_0}{b} = \frac{z - z_0}{c} \quad (= t)`,
                hint: String.raw`最常用的空间直线标准式`
              },
              {
                eqNum: '(1.124)',
                name: String.raw`由方向数求方向余弦`,
                lhs: String.raw`(l, m, n) =`,
                rhs: String.raw`\left( \frac{a}{\sqrt{a^2+b^2+c^2}},\; \frac{b}{\sqrt{a^2+b^2+c^2}},\; \frac{c}{\sqrt{a^2+b^2+c^2}} \right)`,
                full: String.raw`l = \frac{a}{\sqrt{a^2+b^2+c^2}},\quad m = \frac{b}{\sqrt{a^2+b^2+c^2}},\quad n = \frac{c}{\sqrt{a^2+b^2+c^2}}`,
                hint: String.raw`即将方向向量 $A$ 单位化（取反号表示反方向）`
              }
            ]
          },
          {
            code: '3.4',
            title: String.raw`2直線の交角（两直线的夹角）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`两空间直线（含异面直线）的夹角由其方向向量 $A_1, A_2$ 的夹角余弦给出。`,
            formulas: [
              {
                eqNum: '(1.125)',
                name: String.raw`两直线夹角余弦公式`,
                lhs: String.raw`\cos\theta =`,
                rhs: String.raw`\frac{|(A_1, A_2)|}{\|A_1\|\|A_2\|} = \frac{|a_1 a_2 + b_1 b_2 + c_1 c_2|}{\sqrt{a_1^2+b_1^2+c_1^2}\sqrt{a_2^2+b_2^2+c_2^2}}`,
                full: String.raw`\cos\theta = \frac{|(A_1, A_2)|}{\|A_1\|\|A_2\|} = \frac{|a_1 a_2 + b_1 b_2 + c_1 c_2|}{\sqrt{a_1^2+b_1^2+c_1^2}\sqrt{a_2^2+b_2^2+c_2^2}}`,
                hint: String.raw`加绝对值使夹角 $\theta \in [0, \pi/2]$；垂直充要条件 $a_1a_2 + b_1b_2 + c_1c_2 = 0$`
              }
            ]
          },
          {
            code: '3.5',
            title: String.raw`2直線間の最短距離（异面直线与平行直线的最短距离）`,
            examStatus: 'must',
            examNote: String.raw`常考计算题`,
            summary: String.raw`不平行两直线的最短距离等于连线向量 $x_2 - x_1$ 在公垂方向 $A_1 \times A_2$ 上的投影长度；两平行直线距离由勾股定理减去方向投影平方给出。`,
            formulas: [
              {
                eqNum: '(1.126)',
                name: String.raw`两非平行（异面）直线间最短距离`,
                lhs: String.raw`h =`,
                rhs: String.raw`\frac{|(A_1 \times A_2) \cdot (x_2 - x_1)|}{\|A_1 \times A_2\|}`,
                full: String.raw`h = \frac{|(A_1 \times A_2) \cdot (x_2 - x_1)|}{\|A_1 \times A_2\|} = \frac{\left|\begin{vmatrix} x_2-x_1 & y_2-y_1 & z_2-z_1 \\ a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{vmatrix}\right|}{\sqrt{\begin{vmatrix} a_1 & b_1 \\ a_2 & b_2 \end{vmatrix}^2 + \begin{vmatrix} b_1 & c_1 \\ b_2 & c_2 \end{vmatrix}^2 + \begin{vmatrix} c_1 & a_1 \\ c_2 & a_2 \end{vmatrix}^2}}`,
                hint: String.raw`分子为 $0$ 时两直线共面（相交）`
              },
              {
                eqNum: '(1.127)',
                name: String.raw`两平行直线间最短距离`,
                lhs: String.raw`h =`,
                rhs: String.raw`\sqrt{\|x_2 - x_1\|^2 - \left(\frac{a \cdot (x_2 - x_1)}{\|a\|}\right)^2}`,
                full: String.raw`h = \sqrt{\|x_2 - x_1\|^2 - \left(\frac{a \cdot (x_2 - x_1)}{\|a\|}\right)^2} = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2 - \frac{\{l(x_2-x_1)+m(y_2-y_1)+n(z_2-z_1)\}^2}{l^2+m^2+n^2}}`,
                hint: String.raw`等价于 $\frac{\|(x_2 - x_1) \times a\|}{\|a\|}$，其中 $a = (l, m, n)$ 为公共方向向量`
              }
            ]
          }
        ]
      },
      {
        secCode: '§4',
        title: String.raw`平面の方程式（空间平面方程）`,
        pdfPage: 103,
        examStatus: 'must',
        examNote: String.raw`两校必考`,
        items: [
          {
            code: '4.1',
            title: String.raw`3点 P_0, P_1, P_2 を通る平面（过三点的平面方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`不共线三点 $P_0, P_1, P_2$ 唯一确定平面，可用双参数向量式表达，亦可用三向量共面行列式为零直接写出隐式方程。`,
            formulas: [
              {
                eqNum: '(1.128)',
                name: String.raw`三点式平面向量方程`,
                lhs: String.raw`x =`,
                rhs: String.raw`x_0 + u(x_1 - x_0) + v(x_2 - x_0)`,
                full: String.raw`x = x_0 + u(x_1 - x_0) + v(x_2 - x_0) \quad (u, v \in \mathbb{R})`,
                hint: String.raw`$(x_1 - x_0)$ 与 $(x_2 - x_0)$ 为平面内两个线性无关向量`
              },
              {
                eqNum: '(1.129)',
                name: String.raw`三点式平面参数方程`,
                lhs: String.raw`(x, y, z) =`,
                rhs: String.raw`\begin{cases} x = x_0 + u(x_1 - x_0) + v(x_2 - x_0) \\ y = y_0 + u(y_1 - y_0) + v(y_2 - y_0) \\ z = z_0 + u(z_1 - z_0) + v(z_2 - z_0) \end{cases}`,
                full: String.raw`\begin{cases} x = x_0 + u(x_1 - x_0) + v(x_2 - x_0) \\ y = y_0 + u(y_1 - y_0) + v(y_2 - y_0) \\ z = z_0 + u(z_1 - z_0) + v(z_2 - z_0) \end{cases}`,
                hint: String.raw`双参数 $u, v$ 描述二维平面`
              },
              {
                eqNum: '(1.130)',
                name: String.raw`三点式平面行列式方程`,
                lhs: String.raw`\begin{vmatrix} x - x_0 & x_1 - x_0 & x_2 - x_0 \\ y - y_0 & y_1 - y_0 & y_2 - y_0 \\ z - z_0 & z_1 - z_0 & z_2 - z_0 \end{vmatrix} =`,
                rhs: String.raw`0`,
                full: String.raw`\begin{vmatrix} x - x_0 & x_1 - x_0 & x_2 - x_0 \\ y - y_0 & y_1 - y_0 & y_2 - y_0 \\ z - z_0 & z_1 - z_0 & z_2 - z_0 \end{vmatrix} = 0`,
                hint: String.raw`几何意义：向量 $x-x_0,\; x_1-x_0,\; x_2-x_0$ 共面（混合积为 $0$）`
              }
            ]
          },
          {
            code: '4.2',
            title: String.raw`1点 P_0 を通り法線ベクトル A に垂直な平面（点法式与一般式平面方程）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`法向量 $A = (a, b, c)$ 与平面内任意向量 $x - x_0$ 垂直，由此得平面的点法式与一般式 $ax + by + cz + d = 0$。`,
            formulas: [
              {
                eqNum: '(1.131)',
                name: String.raw`点法式平面向量方程`,
                lhs: String.raw`A \cdot (x - x_0) =`,
                rhs: String.raw`0`,
                full: String.raw`A \cdot (x - x_0) = 0`,
                hint: String.raw`$A$ 为平面的法向量`
              },
              {
                eqNum: '(1.132)',
                name: String.raw`点法式平面坐标方程`,
                lhs: String.raw`a(x - x_0) + b(y - y_0) + c(z - z_0) =`,
                rhs: String.raw`0`,
                full: String.raw`a(x - x_0) + b(y - y_0) + c(z - z_0) = 0`,
                hint: String.raw`求曲面切平面时最常用此形式`
              },
              {
                eqNum: '(1.133)',
                name: String.raw`平面一般方程`,
                lhs: String.raw`ax + by + cz + d =`,
                rhs: String.raw`0`,
                full: String.raw`ax + by + cz + d = 0`,
                hint: String.raw`一次项系数 $(a, b, c)$ 直接给出法向量`
              }
            ]
          },
          {
            code: '4.3',
            title: String.raw`2平面のなす角（两平面的夹角）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`两平面的夹角等于两法向量 $(a_1, b_1, c_1)$ 与 $(a_2, b_2, c_2)$ 的夹角。`,
            formulas: [
              {
                eqNum: '(1.134)',
                name: String.raw`两平面法线夹角余弦`,
                lhs: String.raw`\cos\theta =`,
                rhs: String.raw`\pm \frac{a_1 a_2 + b_1 b_2 + c_1 c_2}{\sqrt{a_1^2+b_1^2+c_1^2}\sqrt{a_2^2+b_2^2+c_2^2}}`,
                full: String.raw`\cos\theta = \pm \frac{a_1 a_2 + b_1 b_2 + c_1 c_2}{\sqrt{a_1^2+b_1^2+c_1^2}\sqrt{a_2^2+b_2^2+c_2^2}}`,
                hint: String.raw`取锐角时加绝对值；两平面垂直 $\iff a_1a_2 + b_1b_2 + c_1c_2 = 0$`
              }
            ]
          },
          {
            code: '4.4',
            title: String.raw`直線と平面のなす角（直线与平面的夹角）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`直线方向向量 $(l, m, n)$ 与平面法向量 $(a, b, c)$ 的夹角 $\theta$ 满足如下余弦公式；注意直线与平面本身的夹角 $\phi$ 与 $\theta$ 互余（$\sin\phi = \cos\theta$）。`,
            formulas: [
              {
                eqNum: '(1.135)',
                name: String.raw`直线与平面法线的夹角余弦`,
                lhs: String.raw`\cos\theta =`,
                rhs: String.raw`\frac{|al + bm + cn|}{\sqrt{a^2+b^2+c^2}\sqrt{l^2+m^2+n^2}}`,
                full: String.raw`\cos\theta = \frac{|al + bm + cn|}{\sqrt{a^2+b^2+c^2}\sqrt{l^2+m^2+n^2}} \quad (\text{方向余弦时 } l^2+m^2+n^2 = 1)`,
                hint: String.raw`易错点：$\theta$ 是直线与法线的夹角，直线与平面的夹角 $\phi = \frac{\pi}{2} - \theta$ 满足 $\sin\phi = \cos\theta$`
              }
            ]
          },
          {
            code: '4.5',
            title: String.raw`点 P_0 と平面・直線間の最短距離（点到平面与点到直线的距离）`,
            examStatus: 'must',
            examNote: String.raw`高频必考`,
            summary: String.raw`点到平面的距离直接将点坐标代入平面方程取绝对值除以法向量模长；点到直线的距离由两点距离平方减去在单位方向向量上投影的平方求得。`,
            formulas: [
              {
                eqNum: '(1.136)',
                name: String.raw`点到平面的最短距离`,
                lhs: String.raw`h =`,
                rhs: String.raw`\frac{|a x_0 + b y_0 + c z_0 + d|}{\sqrt{a^2 + b^2 + c^2}}`,
                full: String.raw`h = \frac{|a x_0 + b y_0 + c z_0 + d|}{\sqrt{a^2 + b^2 + c^2}}`,
                hint: String.raw`几何与条件极值大题中高频出现`
              },
              {
                eqNum: '(1.137)',
                name: String.raw`点到空间直线的最短距离`,
                lhs: String.raw`h^2 =`,
                rhs: String.raw`(x_0 - a)^2 + (y_0 - b)^2 + (z_0 - c)^2 - \{l(x_0 - a) + m(y_0 - b) + n(z_0 - c)\}^2`,
                full: String.raw`h^2 = (x_0 - a)^2 + (y_0 - b)^2 + (z_0 - c)^2 - \{l(x_0 - a) + m(y_0 - b) + n(z_0 - c)\}^2`,
                hint: String.raw`直线为 $\frac{x-a}{l} = \frac{y-b}{m} = \frac{z-c}{n}$，须保证 $(l, m, n)$ 已单位化（$l^2+m^2+n^2=1$）`
              }
            ]
          }
        ]
      },
      {
        secCode: '§5',
        title: String.raw`2次曲線と2次曲面（二次曲线与二次曲面）`,
        pdfPage: 104,
        examStatus: 'must',
        examNote: String.raw`两校必考（与实对称矩阵主轴化联动）`,
        items: [
          {
            code: '5.1',
            title: String.raw`2次曲線（二次曲线一般方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`平面二次曲线的一般方程可写为矩阵二次型加一次项与常数项；利用正交旋转消去交叉项 $2hxy$，再配方平移即可化为标准形。`,
            formulas: [
              {
                eqNum: '(1.138)',
                name: String.raw`二次曲线一般方程`,
                lhs: String.raw`F(x, y) =`,
                rhs: String.raw`ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0`,
                full: String.raw`F(x, y) = ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0`,
                hint: String.raw`二次部分对称矩阵为 $\begin{pmatrix} a & h \\ h & b \end{pmatrix}$，判别式 $ab - h^2 > 0$ 为椭圆型、$< 0$ 为双曲型、$= 0$ 为抛物型`
              }
            ]
          },
          {
            code: '5.2',
            title: String.raw`2次曲線の分類（二次曲线的 8 类标准形）`,
            examStatus: 'must',
            examNote: String.raw`核心必考`,
            summary: String.raw`经坐标旋转与平移后，实平面上的二次曲线共分为 8 种标准类型（含椭圆、双曲线、抛物线及 5 种退化/虚情形）。`,
            formulas: [
              {
                eqNum: '分类',
                name: String.raw`二次曲线 8 类标准形`,
                lhs: String.raw`\text{2次曲線標準形 (1)-(8)}`,
                rhs: String.raw`\begin{aligned} &\text{(1) } A^2x^2+B^2y^2+d^2=0\;(\text{虚楕円}),\quad \text{(2) } A^2x^2+B^2y^2=d^2\;(\text{楕円}), \\ &\text{(3) } A^2x^2-B^2y^2=d^2\;(\text{双曲線}),\quad \text{(4) } A^2x^2+B^2y^2=0\;(\text{1点}), \\ &\text{(5) } A^2x^2-B^2y^2=0\;(\text{交わる2直線}),\quad \text{(6) } x^2+2py=0\;(\text{放物線}), \\ &\text{(7) } x^2=d^2\;(\text{平行2直線}),\quad \text{(8) } x^2=0\;(\text{1直線}) \end{aligned}`,
                full: String.raw`\begin{aligned} &\text{(1) } A^2x^2+B^2y^2+d^2=0\;(\text{虚楕円}),\quad \text{(2) } A^2x^2+B^2y^2=d^2\;(\text{楕円}), \\ &\text{(3) } A^2x^2-B^2y^2=d^2\;(\text{双曲線}),\quad \text{(4) } A^2x^2+B^2y^2=0\;(\text{1点}), \\ &\text{(5) } A^2x^2-B^2y^2=0\;(\text{交わる2直線}),\quad \text{(6) } x^2+2py=0\;(\text{放物線}), \\ &\text{(7) } x^2=d^2\;(\text{平行2直線}),\quad \text{(8) } x^2=0\;(\text{1直線}) \end{aligned}`,
                hint: String.raw`考题最常要求正交对角化后指出曲线名称与主轴方向`
              }
            ]
          },
          {
            code: '5.3',
            title: String.raw`2次曲面（二次曲面一般方程）`,
            examStatus: 'must',
            examNote: String.raw`必掌握`,
            summary: String.raw`三维空间二次曲面由三元二次对称矩阵 $A = \begin{pmatrix} a & h & g \\ h & b & f \\ g & f & c \end{pmatrix}$ 决定其主轴方向与类型。`,
            formulas: [
              {
                eqNum: '(1.139)',
                name: String.raw`二次曲面一般方程`,
                lhs: String.raw`F(x, y, z) =`,
                rhs: String.raw`ax^2 + by^2 + cz^2 + 2fyz + 2gzx + 2hxy + 2lx + 2my + 2nz + d = 0`,
                full: String.raw`F(x, y, z) = ax^2 + by^2 + cz^2 + 2fyz + 2gzx + 2hxy + 2lx + 2my + 2nz + d = 0`,
                hint: String.raw`通过 3 阶正交变换消去 $yz, zx, xy$ 交叉项，再平移消去一次项`
              }
            ]
          },
          {
            code: '5.4',
            title: String.raw`2次曲面の分類（二次曲面的 15 类标准形）`,
            examStatus: 'must',
            examNote: String.raw`高频常考（特别记住 5 种非退化曲面）`,
            summary: String.raw`三维二次曲面经正交旋转与平移化简后共分 15 类，其中重点掌握椭球面、单叶双曲面、双叶双曲面、椭圆抛物面与双曲抛物面（马鞍面）的方程特征。`,
            formulas: [
              {
                eqNum: '分类',
                name: String.raw`二次曲面 15 类标准形`,
                lhs: String.raw`\text{2次曲面標準形 (1)-(15)}`,
                rhs: String.raw`\begin{aligned} &\text{(1) } A^2x^2+B^2y^2+C^2z^2+d^2=0\;(\text{虚楕円面}),\quad \text{(2) } A^2x^2+B^2y^2+C^2z^2=d^2\;(\text{楕円面}), \\ &\text{(3) } A^2x^2+B^2y^2-C^2z^2=d^2\;(\text{一葉双曲面}),\quad \text{(4) } A^2x^2+B^2y^2-C^2z^2+d^2=0\;(\text{二葉双曲面}), \\ &\text{(5) } A^2x^2+B^2y^2+C^2z^2=0\;(\text{1点}),\quad \text{(6) } A^2x^2+B^2y^2-C^2z^2=0\;(\text{楕円錐面}), \\ &\text{(7) } A^2x^2+B^2y^2+2pz=0\;(\text{楕円放物面}),\quad \text{(8) } A^2x^2+B^2y^2=d^2\;(\text{楕円柱面}), \\ &\text{(9) } A^2x^2+B^2y^2=0\;(\text{1直線}),\quad \text{(10) } A^2x^2-B^2y^2+2pz=0\;(\text{双曲放物面}), \\ &\text{(11) } A^2x^2-B^2y^2=d^2\;(\text{双曲柱面}),\quad \text{(12) } A^2x^2-B^2y^2=0\;(\text{交わる2平面}), \\ &\text{(13) } x^2+2py=0\;(\text{放物柱面}),\quad \text{(14) } x^2=d^2\;(\text{平行2平面}),\quad \text{(15) } x^2=0\;(\text{1平面}) \end{aligned}`,
                full: String.raw`\begin{aligned} &\text{(1) } A^2x^2+B^2y^2+C^2z^2+d^2=0\;(\text{虚楕円面}),\quad \text{(2) } A^2x^2+B^2y^2+C^2z^2=d^2\;(\text{楕円面}), \\ &\text{(3) } A^2x^2+B^2y^2-C^2z^2=d^2\;(\text{一葉双曲面}),\quad \text{(4) } A^2x^2+B^2y^2-C^2z^2+d^2=0\;(\text{二葉双曲面}), \\ &\text{(5) } A^2x^2+B^2y^2+C^2z^2=0\;(\text{1点}),\quad \text{(6) } A^2x^2+B^2y^2-C^2z^2=0\;(\text{楕円錐面}), \\ &\text{(7) } A^2x^2+B^2y^2+2pz=0\;(\text{楕円放物面}),\quad \text{(8) } A^2x^2+B^2y^2=d^2\;(\text{楕円柱面}), \\ &\text{(9) } A^2x^2+B^2y^2=0\;(\text{1直線}),\quad \text{(10) } A^2x^2-B^2y^2+2pz=0\;(\text{双曲放物面}), \\ &\text{(11) } A^2x^2-B^2y^2=d^2\;(\text{双曲柱面}),\quad \text{(12) } A^2x^2-B^2y^2=0\;(\text{交わる2平面}), \\ &\text{(13) } x^2+2py=0\;(\text{放物柱面}),\quad \text{(14) } x^2=d^2\;(\text{平行2平面}),\quad \text{(15) } x^2=0\;(\text{1平面}) \end{aligned}`,
                hint: String.raw`按特征值正负号与常数项符号区分：$(+,+,+) = d^2$ 椭球面，$(+,+,-) = d^2$ 单叶，$(+,+,-) = -d^2$ 双叶`
              }
            ]
          }
        ]
      }
    ]
  }
];
