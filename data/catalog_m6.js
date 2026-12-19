window.MATH_CATALOG = window.MATH_CATALOG || {};
window.MATH_CATALOG['M6'] = [
  {
    chapterId: 'ch6-1',
    book: '数学II',
    module: 'M6',
    pdf: '演習_大学院入試問題_数学II_文字版.pdf',
    chapterTitle: String.raw`6編 第1–2章 排列组合与概率`,
    sections: [
      {
        secCode: '1.§1',
        title: String.raw`1. 順列・組合せ §1 排列（順列）`,
        pdfPage: 186,
        examStatus: 'skip',
        examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
        items: [
          {
            code: '1.1',
            title: String.raw`$r$ 排列（$r$ 順列）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`从 $n$ 个不同元素中不放回（不允许重复）取出 $r$ 个并排成一列，称为 $n$ 个元素的 $r$ 排列，其总数为 $\mathrm{}_n P_r = \frac{n!}{(n-r)!}$。`,
            formulas: [
              {
                eqNum: '(6.1)',
                name: String.raw`不重复 $r$ 排列数`,
                lhs: String.raw`{}_n P_r`,
                rhs: String.raw`\frac{n!}{(n-r)!} = n(n-1)\cdots(n-r+1)`,
                full: String.raw`{}_n P_r = \frac{n!}{(n-r)!} = n(n-1)\cdots(n-r+1)`,
                hint: String.raw`共 $r$ 个递减因子相乘，从 $n$ 开始至 $n-r+1$。`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`全排列与 $0!$ 的规定`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`当 $r=n$ 时得到全排列数 $n!$，并约定 $\mathrm{}_n P_0 = 1$ 与 $\mathrm{}_0 P_0 = 0! = 1$ 以保持阶乘与组合公式统一。`,
            formulas: [
              {
                eqNum: '(6.2)',
                name: String.raw`全排列与 $0!$`,
                lhs: String.raw`{}_n P_n,\; {}_n P_0,\; 0!`,
                rhs: String.raw`{}_n P_n = n!,\quad {}_n P_0 = 1,\quad {}_0 P_0 = 0! = 1`,
                full: String.raw`{}_n P_n = n(n-1)\cdots 2\cdot 1 = n!,\quad {}_n P_0 = 1,\quad {}_0 P_0 = 0! = 1`,
                hint: String.raw`约定 $0!=1$ 可使公式 $\frac{n!}{(n-r)!}$ 在 $r=0,n$ 时均成立。`
              }
            ]
          },
          {
            code: '1.3',
            title: String.raw`重复排列（重複順列）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`从 $n$ 个不同元素中允许重复取出 $r$ 个排成一列，每个位置各有 $n$ 种选法，总数为 $n^r$。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`重复排列数`,
                lhs: String.raw`{}_n \Pi_r`,
                rhs: String.raw`n^r`,
                full: String.raw`{}_n \Pi_r = n^r`,
                hint: String.raw`$r$ 个位置各自独立地从 $n$ 个元素中任选。`
              }
            ]
          },
          {
            code: '1.4',
            title: String.raw`含相同元素的全排列（同じものを含む順列）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`在 $n$ 个元素中，若含 $n_1$ 个 $a$、$n_2$ 个 $b$、$n_3$ 个 $c$……（满足 $n_1+n_2+n_3+\cdots=n$），则将这 $n$ 个元素排成一列的排列数为多项系数 $\frac{n!}{n_1! n_2! n_3!\cdots}$。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`含相同元素的排列数`,
                lhs: String.raw`\binom{n}{n_1,n_2,n_3,\dots}`,
                rhs: String.raw`\frac{n!}{n_1! n_2! n_3!\cdots}`,
                full: String.raw`\frac{n!}{n_1! n_2! n_3!\cdots}\quad (n_1+n_2+n_3+\cdots=n)`,
                hint: String.raw`总全排列 $n!$ 除以各相同元素内部的重复排列数 $n_i!$。`
              }
            ]
          }
        ]
      },
      {
        secCode: '1.§2',
        title: String.raw`1. 順列・組合せ §2 组合（組合せ）`,
        pdfPage: 186,
        examStatus: 'skip',
        examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
        items: [
          {
            code: '2.1',
            title: String.raw`$r$ 组合（$r$ 組合せ）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`从 $n$ 个不同元素中不计顺序、不重复取出 $r$ 个组成一组，称为 $r$ 组合，其数量为二项系数 $\mathrm{}_n C_r = \binom{n}{r}$。`,
            formulas: [
              {
                eqNum: '(6.3)',
                name: String.raw`组合数公式`,
                lhs: String.raw`{}_n C_r = \binom{n}{r}`,
                rhs: String.raw`\frac{n(n-1)\cdots(n-r+1)}{1\cdot 2\cdots r} = \frac{n!}{(n-r)!r!}`,
                full: String.raw`{}_n C_r = \binom{n}{r} = \frac{n(n-1)\cdots(n-r+1)}{1\cdot 2\cdots r} = \frac{n!}{(n-r)!r!}`,
                hint: String.raw`由 $\mathrm{}_n P_r$ 除以所选 $r$ 个元素的内部排列数 $r!$ 即得。`
              }
            ]
          },
          {
            code: '2.2',
            title: String.raw`组合数的端点值`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`全选与全不选的组合数均为 $1$：$\mathrm{}_n C_n = 1,\; {}_n C_0 = 1$。`,
            formulas: [
              {
                eqNum: '(6.4)',
                name: String.raw`组合端点值`,
                lhs: String.raw`{}_n C_n,\; {}_n C_0`,
                rhs: String.raw`1`,
                full: String.raw`{}_n C_n = 1,\quad {}_n C_0 = 1`,
                hint: String.raw`与对称性 $\mathrm{}_n C_r = {}_n C_{n-r}$ 一致。`
              }
            ]
          },
          {
            code: '2.3',
            title: String.raw`重复组合（重複組合せ）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`从 $n$ 个不同元素中允许重复取出 $r$ 个（不计顺序）的组合数为 $\mathrm{}_n H_r = {}_{n+r-1} C_r$，等价于 $x_1+\cdots+x_n=r$ 的非负整数解个数（隔板法）。`,
            formulas: [
              {
                eqNum: '(6.5)',
                name: String.raw`重复组合数`,
                lhs: String.raw`{}_{n+r-1} C_r`,
                rhs: String.raw`\frac{n(n+1)\cdots(n+r-1)}{r!}`,
                full: String.raw`{}_{n+r-1} C_r = \frac{n(n+1)\cdots(n+r-1)}{r!}`,
                hint: String.raw`把 $r$ 个相同球与 $n-1$ 个隔板排成一列，共选出 $r$ 个球位。`
              }
            ]
          }
        ]
      },
      {
        secCode: '1.§3',
        title: String.raw`1. 順列・組合せ §3 二项式定理与多项式定理（2項定理と多項定理）`,
        pdfPage: 186,
        examStatus: 'skip',
        examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
        items: [
          {
            code: '3.1',
            title: String.raw`二项式定理（2項定理）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`对任意数 $a,b$ 和正整数 $n$，$(a+b)^n$ 可按组合数展开为 $n+1$ 项之和。`,
            formulas: [
              {
                eqNum: '(6.6)',
                name: String.raw`二项式定理`,
                lhs: String.raw`(a+b)^n`,
                rhs: String.raw`\sum_{r=0}^{n} {}_n C_r a^{n-r} b^r`,
                full: String.raw`(a+b)^n = \sum_{r=0}^{n} {}_n C_r a^{n-r} b^r = {}_n C_0 a^n + {}_n C_1 a^{n-1} b + \cdots + {}_n C_n b^n`,
                hint: String.raw`二项分布概率求和 $\sum p_k = (p+q)^n = 1$ 的代数基础。`
              }
            ]
          },
          {
            code: '3.2',
            title: String.raw`$(1+x)^n$ 的二项展开`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`在二项式定理中取 $a=1,\; b=x$，得到组合数的母函数形式。`,
            formulas: [
              {
                eqNum: '(6.7)',
                name: String.raw`$(1+x)^n$ 展开式`,
                lhs: String.raw`(1+x)^n`,
                rhs: String.raw`\sum_{r=0}^{n} {}_n C_r x^r`,
                full: String.raw`(1+x)^n = \sum_{r=0}^{n} {}_n C_r x^r = {}_n C_0 + {}_n C_1 x + \cdots + {}_n C_n x^n`,
                hint: String.raw`代入 $x=1$ 得 $\sum {}_n C_r = 2^n$，代入 $x=-1$ 得交错和为 $0$。`
              }
            ]
          },
          {
            code: '3.3',
            title: String.raw`广义二项式定理（任意实指数 $\alpha$）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`对任意实数 $\alpha$ 及 $|x|<1$，$(1+x)^\alpha$ 可展开为无穷二项级数，其中广义二项系数 $\mathrm{}_\alpha C_r = \frac{\alpha(\alpha-1)\cdots(\alpha-r+1)}{r!}$。`,
            formulas: [
              {
                eqNum: '(6.8)',
                name: String.raw`广义二项式展开`,
                lhs: String.raw`(1+x)^\alpha`,
                rhs: String.raw`\sum_{r=0}^{\infty} {}_\alpha C_r x^r = 1 + \alpha x + \frac{\alpha(\alpha-1)}{2!}x^2 + \cdots + \frac{\alpha(\alpha-1)\cdots(\alpha-r+1)}{r!}x^r + \cdots`,
                full: String.raw`(1+x)^\alpha = \sum_{r=0}^{\infty} {}_\alpha C_r x^r = 1 + \alpha x + \frac{\alpha(\alpha-1)}{2!}x^2 + \cdots + \frac{\alpha(\alpha-1)\cdots(\alpha-r+1)}{r!}x^r + \cdots\quad (|x|<1)`,
                hint: String.raw`收敛条件为 $|x|<1$；取 $\alpha=-r$ 即对应负二项分布的归一化展开。`
              }
            ]
          },
          {
            code: '3.4',
            title: String.raw`多项式定理（多項定理）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`对任意数 $t_1,\dots,t_k$ 及正整数 $n,k$，$(t_1+\cdots+t_k)^n$ 按所有满足 $r_1+\cdots+r_k=n$ 的非负整数组 $(r_1,\dots,r_k)$ 求和展开。`,
            formulas: [
              {
                eqNum: '(6.9)',
                name: String.raw`多项式定理`,
                lhs: String.raw`(t_1+t_2+\cdots+t_k)^n`,
                rhs: String.raw`\sum_{r_1+\cdots+r_k=n} \frac{n!}{r_1! r_2!\cdots r_k!} t_1^{r_1} t_2^{r_2}\cdots t_k^{r_k}`,
                full: String.raw`(t_1+t_2+\cdots+t_k)^n = \sum_{r_1+r_2+\cdots+r_k=n} \frac{n!}{r_1! r_2!\cdots r_k!} t_1^{r_1} t_2^{r_2}\cdots t_k^{r_k}`,
                hint: String.raw`求和遍及所有满足 $r_1+\cdots+r_k=n$ 的非负整数组 $(r_1,\dots,r_k)$。`
              }
            ]
          }
        ]
      },
      {
        secCode: '2.§1',
        title: String.raw`2. 確率 §1 事件（事象）`,
        pdfPage: 187,
        examStatus: 'skip',
        examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
        items: [
          {
            code: '1',
            title: String.raw`事件与集合运算记号`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`基本记号：$\Omega$ 为全事件（样本空间 / 標本空間），$\phi$ 为空事件（空事象），$A$ 为事件，$A^c$ 为余事件（补事件）；$A_1\cup A_2$ 为和事件，$A_1\cap A_2$ 为积事件；当 $A_1\cap A_2=\phi$ 时称两事件互斥（排反事象）；$A\subset B$ 表示 $A$ 发生则 $B$ 必发生。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`互斥事件与包含关系`,
                lhs: String.raw`A_1\cap A_2 = \phi,\quad A\subset B`,
                rhs: String.raw`\text{互斥（排反）},\quad A\text{ 发生蕴含 }B\text{ 发生}`,
                full: String.raw`\Omega:\text{全事件},\; \phi:\text{空事件},\; A^c:\text{余事件},\; A_1\cap A_2=\phi:\text{互斥},\; A\subset B`,
                hint: String.raw`事件运算完全对应集合的并、交、补与包含运算。`
              }
            ]
          }
        ]
      },
      {
        secCode: '2.§2',
        title: String.raw`2. 確率 §2 概率的基本定理（確率の基本定理）`,
        pdfPage: 187,
        examStatus: 'skip',
        examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
        items: [
          {
            code: '2',
            title: String.raw`概率公理、对立事件与加法定理`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`概率 $P(A)$ 满足非负有界性 $0\le P(A)\le 1$、规范性 $P(\Omega)=1, P(\phi)=0$、余事件公式 $P(A^c)=1-P(A)$，以及一般和事件容斥公式与互斥事件的加法定理。`,
            formulas: [
              {
                eqNum: '(6.10)',
                name: String.raw`概率的有界性`,
                lhs: String.raw`P(A)`,
                rhs: String.raw`0 \le P(A) \le 1`,
                full: String.raw`0 \le P(A) \le 1`,
                hint: String.raw`任意事件的概率均落在闭区间 $[0,1]$ 内。`
              },
              {
                eqNum: '(6.11)',
                name: String.raw`全事件与空事件的概率`,
                lhs: String.raw`P(\Omega),\; P(\phi)`,
                rhs: String.raw`P(\Omega)=1,\quad P(\phi)=0`,
                full: String.raw`P(\Omega) = 1,\quad P(\phi) = 0`,
                hint: String.raw`必然事件概率为 $1$，不可能事件概率为 $0$。`
              },
              {
                eqNum: '(6.12)',
                name: String.raw`余事件概率公式`,
                lhs: String.raw`P(A^c)`,
                rhs: String.raw`1 - P(A)`,
                full: String.raw`P(A^c) = 1 - P(A)`,
                hint: String.raw`计算“至少发生一次”时常用余事件求补。`
              },
              {
                eqNum: '(6.13)',
                name: String.raw`一般两事件的和事件概率（容斥原理）`,
                lhs: String.raw`P(A_1 \cup A_2)`,
                rhs: String.raw`P(A_1) + P(A_2) - P(A_1 \cap A_2)`,
                full: String.raw`P(A_1 \cup A_2) = P(A_1) + P(A_2) - P(A_1 \cap A_2)`,
                hint: String.raw`减去重复计入的交事件概率 $P(A_1\cap A_2)$。`
              },
              {
                eqNum: '(6.14)',
                name: String.raw`两互斥事件的加法公式`,
                lhs: String.raw`P(A_1 \cup A_2)`,
                rhs: String.raw`P(A_1) + P(A_2)`,
                full: String.raw`P(A_1 \cup A_2) = P(A_1) + P(A_2)\quad (A_1\cap A_2=\phi)`,
                hint: String.raw`当 $A_1,A_2$ 互斥时 $P(A_1\cap A_2)=0$。`
              },
              {
                eqNum: '(6.15)',
                name: String.raw`多个互斥事件的加法定理`,
                lhs: String.raw`P(A_1 \cup A_2 \cup \cdots \cup A_k)`,
                rhs: String.raw`P(A_1) + P(A_2) + \cdots + P(A_k)`,
                full: String.raw`P(A_1 \cup A_2 \cup \cdots \cup A_k) = P(A_1) + P(A_2) + \cdots + P(A_k)\quad (A_i\cap A_j=\phi,\; i\neq j)`,
                hint: String.raw`要求 $A_1,\dots,A_k$ 两两互斥（排反）。`
              }
            ]
          }
        ]
      },
      {
        secCode: '2.§3',
        title: String.raw`2. 確率 §3 条件概率与独立性（条件付き確率と独立性）`,
        pdfPage: 187,
        examStatus: 'skip',
        examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
        items: [
          {
            code: '3.1',
            title: String.raw`条件概率的定义（条件付き確率）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`当 $P(A_1)>0$ 时，在条件 $A_1$ 发生的条件下 $A_2$ 发生的条件概率定义为 $P(A_2\mid A_1)=\frac{P(A_1\cap A_2)}{P(A_1)}$。`,
            formulas: [
              {
                eqNum: '(6.16)',
                name: String.raw`条件概率定义式`,
                lhs: String.raw`P(A_2 \mid A_1)`,
                rhs: String.raw`\frac{P(A_1 \cap A_2)}{P(A_1)}`,
                full: String.raw`P(A_2 \mid A_1) = \frac{P(A_1 \cap A_2)}{P(A_1)}\quad (P(A_1)>0)`,
                hint: String.raw`将样本空间缩小至条件事件 $A_1$ 后重新归一化。`
              }
            ]
          },
          {
            code: '3.2',
            title: String.raw`独立事件的条件概率`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`若 $A_1$ 与 $A_2$ 相互独立且 $P(A_1)>0$，则 $A_1$ 的发生不改变 $A_2$ 的概率，即 $P(A_2\mid A_1)=P(A_2)$。`,
            formulas: [
              {
                eqNum: '(6.17)',
                name: String.raw`独立时的条件概率`,
                lhs: String.raw`P(A_2 \mid A_1)`,
                rhs: String.raw`P(A_2)`,
                full: String.raw`P(A_2 \mid A_1) = P(A_2)\quad (A_1,A_2\text{ 独立},\; P(A_1)>0)`,
                hint: String.raw`独立意味着已知 $A_1$ 不会提供关于 $A_2$ 的额外信息。`
              }
            ]
          },
          {
            code: '3.3',
            title: String.raw`两事件的乘法公式`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`由条件概率定义变形得两事件交的概率等于边际概率与条件概率之积（也是贝叶斯公式的直接来源）。`,
            formulas: [
              {
                eqNum: '(6.18)',
                name: String.raw`两事件乘法公式`,
                lhs: String.raw`P(A_1 \cap A_2)`,
                rhs: String.raw`P(A_1)P(A_2\mid A_1) = P(A_2)P(A_1\mid A_2)`,
                full: String.raw`P(A_1 \cap A_2) = P(A_1)P(A_2\mid A_1) = P(A_2)P(A_1\mid A_2)`,
                hint: String.raw`两式相等即推出贝叶斯公式的分子变形。`
              }
            ]
          },
          {
            code: '3.4',
            title: String.raw`两事件独立的乘积公式`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`当 $A_1$ 与 $A_2$ 相互独立时，积事件的概率等于各自概率之积。`,
            formulas: [
              {
                eqNum: '(6.19)',
                name: String.raw`两事件独立性判据`,
                lhs: String.raw`P(A_1 \cap A_2)`,
                rhs: String.raw`P(A_1)P(A_2)`,
                full: String.raw`P(A_1 \cap A_2) = P(A_1)P(A_2)`,
                hint: String.raw`注意区分“独立”（积等于乘积）与“互斥”（交为空集）。`
              }
            ]
          },
          {
            code: '3.5',
            title: String.raw`一般乘法定理（乗法定理）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`当 $P(A_1\cap\cdots\cap A_{k-1})>0$ 时，$k$ 个事件同时发生的概率可按链式条件概率逐级相乘。`,
            formulas: [
              {
                eqNum: '(6.20)',
                name: String.raw`多事件乘法定理（链式法则）`,
                lhs: String.raw`P(A_1 \cap A_2 \cap \cdots \cap A_k)`,
                rhs: String.raw`P(A_1)P(A_2\mid A_1)P(A_3\mid A_1\cap A_2)\cdots P(A_k\mid A_1\cap\cdots\cap A_{k-1})`,
                full: String.raw`P(A_1 \cap A_2 \cap \cdots \cap A_k) = P(A_1)P(A_2\mid A_1)P(A_3\mid A_1\cap A_2)\cdots P(A_k\mid A_1\cap A_2\cap\cdots\cap A_{k-1})`,
                hint: String.raw`按时间或抽样顺序逐步展开条件概率即可。`
              }
            ]
          },
          {
            code: '3.6',
            title: String.raw`多事件相互独立的乘积公式`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`当 $A_1,\dots,A_k$ 相互独立时，交事件的概率直接等于各事件概率的连乘积。`,
            formulas: [
              {
                eqNum: '(6.21)',
                name: String.raw`多事件独立乘积公式`,
                lhs: String.raw`P(A_1 \cap A_2 \cap \cdots \cap A_k)`,
                rhs: String.raw`P(A_1)\cdots P(A_k)`,
                full: String.raw`P(A_1 \cap A_2 \cap \cdots \cap A_k) = P(A_1)P(A_2)\cdots P(A_k)`,
                hint: String.raw`相互独立要求任意子集均满足乘积公式，强于两两独立。`
              }
            ]
          }
        ]
      },
      {
        secCode: '2.§4',
        title: String.raw`2. 確率 §4 随机变量与概率分布（確率変数）`,
        pdfPage: 188,
        examStatus: 'skip',
        examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
        items: [
          {
            code: '4.1',
            title: String.raw`一维概率分布（1次元確率分布）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`对任意实数 $x$，分布函数定义为 $F(x)=P(X\le x)$。离散型随机变量取值 $x_1,x_2,\dots$，概率分布 $p_i=P(X=x_i)\ge 0$ 满足 $\sum_i p_i=1$；连续型随机变量由概率密度函数 $f(x)\ge 0$（满足 $\int_{-\infty}^{\infty} f(x)\,dx=1$，$P(a<X\le b)=\int_a^b f(x)\,dx$）刻画。`,
            formulas: [
              {
                eqNum: '(6.22)',
                name: String.raw`离散型分布函数`,
                lhs: String.raw`F(x)`,
                rhs: String.raw`\sum_{x_i \le x} p_i`,
                full: String.raw`F(x) = P(X\le x) = \sum_{x_i \le x} p_i\quad \left(p_i\ge 0,\; \sum_i p_i = 1\right)`,
                hint: String.raw`离散分布函数为右连续阶梯函数。`
              },
              {
                eqNum: '(6.23)',
                name: String.raw`连续型分布函数与密度函数关系`,
                lhs: String.raw`F(x)`,
                rhs: String.raw`\int_{-\infty}^{x} f(t)\,dt`,
                full: String.raw`F(x) = \int_{-\infty}^{x} f(t)\,dt\quad \left(f(x)\ge 0,\; \int_{-\infty}^{\infty} f(x)\,dx = 1\right)`,
                hint: String.raw`在连续点处有 $F'(x)=f(x)$。`
              }
            ]
          },
          {
            code: '4.2.1',
            title: String.raw`联合（同时）分布函数（結合分布関数）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`二维随机变量 $(X_1,X_2)$ 的联合分布函数定义为同时满足 $X_1\le x_1$ 且 $X_2\le x_2$ 的概率。`,
            formulas: [
              {
                eqNum: '(6.24)',
                name: String.raw`二维联合分布函数`,
                lhs: String.raw`F(x_1, x_2)`,
                rhs: String.raw`P(-\infty < X_1 \le x_1,\; -\infty < X_2 \le x_2)`,
                full: String.raw`F(x_1, x_2) = P(-\infty < X_1 \le x_1,\; -\infty < X_2 \le x_2)`,
                hint: String.raw`可自然推广至 $k$ 维联合分布函数 $F(x_1,\dots,x_k)$。`
              }
            ]
          },
          {
            code: '4.2.2',
            title: String.raw`联合概率密度函数（結合確率密度関数）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`离散型联合分布满足 $p_{ij}=P(X_1=x_{1i},X_2=x_{2j})\ge 0,\; \sum_{i,j}p_{ij}=1$；连续型联合密度 $f(x_1,x_2)\ge 0$ 满足全平面二重积分为 $1$。`,
            formulas: [
              {
                eqNum: '(6.25)',
                name: String.raw`离散型二维联合分布函数`,
                lhs: String.raw`F(x_1, x_2)`,
                rhs: String.raw`\sum_{x_{1i} \le x_1} \sum_{x_{2j} \le x_2} p_{ij}`,
                full: String.raw`F(x_1, x_2) = \sum_{x_{1i} \le x_1} \sum_{x_{2j} \le x_2} p_{ij}\quad \left(p_{ij}\ge 0,\; \sum_{i,j} p_{ij}=1\right)`,
                hint: String.raw`对左下象限内所有网格点的联合概率求和。`
              },
              {
                eqNum: '(6.26)',
                name: String.raw`连续型二维联合分布函数`,
                lhs: String.raw`F(x_1, x_2)`,
                rhs: String.raw`\int_{-\infty}^{x_1}\!\int_{-\infty}^{x_2} f(t_1,t_2)\,dt_1\,dt_2`,
                full: String.raw`F(x_1, x_2) = \int_{-\infty}^{x_1}\!\int_{-\infty}^{x_2} f(t_1,t_2)\,dt_1\,dt_2\quad \left(\int_{-\infty}^{\infty}\!\int_{-\infty}^{\infty} f(x_1,x_2)\,dx_1\,dx_2=1\right)`,
                hint: String.raw`在连续点处有 $\frac{\partial^2 F}{\partial x_1\partial x_2}=f(x_1,x_2)$。`
              }
            ]
          },
          {
            code: '4.2.3',
            title: String.raw`边缘分布函数（周辺分布関数）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`令另一变量趋于 $+\infty$ 即得边缘分布函数：$F_1(x_1)=F(x_1,\infty)$，$F_2(x_2)=F(\infty,x_2)$。`,
            formulas: [
              {
                eqNum: '(6.27)',
                name: String.raw`离散型边缘分布函数`,
                lhs: String.raw`F_1(x_1),\; F_2(x_2)`,
                rhs: String.raw`\sum_{x_{1i}\le x_1}\sum_j p_{ij},\quad \sum_i\sum_{x_{2j}\le x_2} p_{ij}`,
                full: String.raw`F_1(x_1) = \sum_{x_{1i}\le x_1}\sum_j p_{ij},\quad F_2(x_2) = \sum_i\sum_{x_{2j}\le x_2} p_{ij}`,
                hint: String.raw`对不需要的维度指标作全求和即可消元。`
              },
              {
                eqNum: '(6.28)',
                name: String.raw`连续型边缘分布函数`,
                lhs: String.raw`F_1(x_1),\; F_2(x_2)`,
                rhs: String.raw`\int_{-\infty}^{x_1}\!\int_{-\infty}^{\infty} f(t_1,t_2)\,dt_2\,dt_1,\quad \int_{-\infty}^{x_2}\!\int_{-\infty}^{\infty} f(t_1,t_2)\,dt_1\,dt_2`,
                full: String.raw`F_1(x_1) = \int_{-\infty}^{x_1}\!\int_{-\infty}^{\infty} f(t_1,t_2)\,dt_2\,dt_1,\quad F_2(x_2) = \int_{-\infty}^{x_2}\!\int_{-\infty}^{\infty} f(t_1,t_2)\,dt_1\,dt_2`,
                hint: String.raw`把另一变量从 $-\infty$ 积分到 $+\infty$。`
              }
            ]
          },
          {
            code: '4.2.4',
            title: String.raw`边缘密度函数（周辺密度関数）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`对联合概率分布（或联合密度）关于另一变量求和（或积分）即得边缘概率分布（或边缘密度函数）。`,
            formulas: [
              {
                eqNum: '(6.29)',
                name: String.raw`离散型边缘概率分布`,
                lhs: String.raw`P(X_1=x_{1i}),\; P(X_2=x_{2j})`,
                rhs: String.raw`p_{i\cdot} = \sum_j p_{ij},\quad p_{\cdot j} = \sum_i p_{ij}`,
                full: String.raw`P(X_1=x_{1i}) = p_{i\cdot} = \sum_j p_{ij},\quad P(X_2=x_{2j}) = p_{\cdot j} = \sum_i p_{ij}`,
                hint: String.raw`即联合分布表的行和与列和。`
              },
              {
                eqNum: '(6.30)',
                name: String.raw`连续型边缘概率密度函数`,
                lhs: String.raw`f_1(x_1),\; f_2(x_2)`,
                rhs: String.raw`\int_{-\infty}^{\infty} f(x_1,x_2)\,dx_2,\quad \int_{-\infty}^{\infty} f(x_1,x_2)\,dx_1`,
                full: String.raw`f_1(x_1) = \int_{-\infty}^{\infty} f(x_1,x_2)\,dx_2,\quad f_2(x_2) = \int_{-\infty}^{\infty} f(x_1,x_2)\,dx_1`,
                hint: String.raw`求 $X_1$ 边缘密度就对 $x_2$ 积分，注意积分上下限随支撑域变化。`
              }
            ]
          },
          {
            code: '4.2.5',
            title: String.raw`条件概率密度函数（条件付き確率密度関数）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`在给定 $Y=y$（且 $p_Y(y)>0$ 或 $f_Y(y)>0$）的条件下，$X$ 的条件概率分布或条件概率密度函数等于联合分布除以 $Y$ 的边缘分布。`,
            formulas: [
              {
                eqNum: '(6.31)',
                name: String.raw`离散型条件概率分布`,
                lhs: String.raw`p_{X\mid Y}(x\mid y)`,
                rhs: String.raw`P(X=x\mid Y=y) = \frac{p(x,y)}{p_Y(y)}`,
                full: String.raw`p_{X\mid Y}(x\mid y) = P(X=x\mid Y=y) = \frac{p(x,y)}{p_Y(y)}\quad (p_Y(y)>0)`,
                hint: String.raw`与事件条件概率公式 (6.16) 形式完全一致。`
              },
              {
                eqNum: '(6.32)',
                name: String.raw`连续型条件概率密度函数`,
                lhs: String.raw`f_{X\mid Y}(x\mid y)`,
                rhs: String.raw`\frac{f(x,y)}{f_Y(y)}`,
                full: String.raw`f_{X\mid Y}(x\mid y) = \frac{f(x,y)}{f_Y(y)}\quad (f_Y(y)>0)`,
                hint: String.raw`固定 $y$ 后关于 $x$ 积分恒等于 $1$。`
              }
            ]
          },
          {
            code: '4.2.6',
            title: String.raw`条件分布函数（条件付き分布関数）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`在给定 $Y=y$ 的条件下，对条件概率分布求和或对条件概率密度积分即得 $X$ 的条件分布函数 $F_{X\mid Y}$。`,
            formulas: [
              {
                eqNum: '(6.33)',
                name: String.raw`离散型条件分布函数`,
                lhs: String.raw`F_{X\mid Y}(x\mid y)`,
                rhs: String.raw`P(X\le x\mid Y=y) = \sum_{a\le x} p_{X\mid Y}(a\mid y)`,
                full: String.raw`F_{X\mid Y}(x\mid y) = P(X\le x\mid Y=y) = \sum_{a\le x} p_{X\mid Y}(a\mid y)`,
                hint: String.raw`对所有不超过 $x$ 的取值累积条件概率。`
              },
              {
                eqNum: '(6.34)',
                name: String.raw`连续型条件分布函数`,
                lhs: String.raw`F_{X\mid Y}(a\mid y)`,
                rhs: String.raw`P(X\le a\mid Y=y) = \int_{-\infty}^{a} f_{X\mid Y}(x\mid y)\,dx`,
                full: String.raw`F_{X\mid Y}(a\mid y) = P(X\le a\mid Y=y) = \int_{-\infty}^{a} f_{X\mid Y}(x\mid y)\,dx`,
                hint: String.raw`对条件密度函数从 $-\infty$ 积分至 $a$。`
              }
            ]
          },
          {
            code: '4.2.7',
            title: String.raw`随机变量的独立性（独立性）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`若对任意实数 $x_1,\dots,x_k$，联合分布函数恒等于各边缘分布函数的乘积，则称 $X_1,\dots,X_k$ 相互独立（离散与连续情形均适用，等价于联合密度/分布可分解为边缘之积）。`,
            formulas: [
              {
                eqNum: '(6.35)',
                name: String.raw`随机变量相互独立的充要条件`,
                lhs: String.raw`F(x_1,\dots,x_k)`,
                rhs: String.raw`F_1(x_1)\cdots F_k(x_k)`,
                full: String.raw`F(x_1,\dots,x_k) = F_1(x_1)\cdots F_k(x_k)`,
                hint: String.raw`必须对所有 $(x_1,\dots,x_k)\in\mathbb{R}^k$ 恒成立。`
              }
            ]
          },
          {
            code: '4.2.8',
            title: String.raw`卷积 / 合成积（たたみ込み）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`设 $X,Y$ 相互独立，分别具有概率分布 $p,q$（离散）或概率密度 $f,g$（连续），则和变量 $Z\equiv X+Y$ 的分布（或密度）由卷积 $p*q$（或 $f*g$）给出。`,
            formulas: [
              {
                eqNum: '(6.36)',
                name: String.raw`离散独立随机变量之和的卷积`,
                lhs: String.raw`r(x_k)`,
                rhs: String.raw`\sum_{x_l} p(x_k - x_l) q(x_l) = (p * q)(x_k)`,
                full: String.raw`r(x_k) = \sum_{x_l} p(x_k - x_l) q(x_l) = (p * q)(x_k)`,
                hint: String.raw`枚举 $Y=x_l$ 与 $X=x_k-x_l$ 的所有配对求和。`
              },
              {
                eqNum: '(6.37)',
                name: String.raw`连续独立随机变量之和的卷积`,
                lhs: String.raw`r(z)`,
                rhs: String.raw`\int_{-\infty}^{\infty} f(z-x)g(x)\,dx = \int_{-\infty}^{\infty} f(z-y)g(y)\,dy = (f * g)(z)`,
                full: String.raw`r(z) = \int_{-\infty}^{\infty} f(z-x)g(x)\,dx = \int_{-\infty}^{\infty} f(z-y)g(y)\,dy = (f * g)(z)`,
                hint: String.raw`在傅里叶/特征函数域下，卷积直接变为普通乘积！`
              }
            ]
          }
        ]
      },
      {
        secCode: '2.§5',
        title: String.raw`2. 確率 §5 期望、方差、标准差与矩（平均，分散，標準偏差，積率）`,
        pdfPage: 190,
        examStatus: 'skip',
        examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
        items: [
          {
            code: '5.1',
            title: String.raw`平均值 / 期望（平均値・期待値）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`随机变量 $X$ 及函数 $g(X)$ 的期望按加权求和（离散）或加权积分（连续）定义。期望具有**线性性**（无需独立性）；若 $X_1,\dots,X_k$ 相互独立，则乘积的期望等于期望的乘积。`,
            formulas: [
              {
                eqNum: '(6.38)',
                name: String.raw`期望的定义`,
                lhs: String.raw`m = E(X)`,
                rhs: String.raw`\begin{cases}\sum_i x_i p_i & (\text{离散})\\ \int_{-\infty}^{\infty} x f(x)\,dx & (\text{连续})\end{cases}`,
                full: String.raw`m = E(X) = \begin{cases}\sum_i x_i p_i & (\text{离散})\\ \int_{-\infty}^{\infty} x f(x)\,dx & (\text{连续})\end{cases}`,
                hint: String.raw`要求级数或广义积分绝对收敛，否则期望不存在（如柯西分布）。`
              },
              {
                eqNum: '(6.39)',
                name: String.raw`随机变量函数 $g(X)$ 的期望`,
                lhs: String.raw`E\bigl(g(X)\bigr)`,
                rhs: String.raw`\begin{cases}\sum_i g(x_i) p_i & (\text{离散})\\ \int_{-\infty}^{\infty} g(x) f(x)\,dx & (\text{连续})\end{cases}`,
                full: String.raw`E\bigl(g(X)\bigr) = \begin{cases}\sum_i g(x_i) p_i & (\text{离散})\\ \int_{-\infty}^{\infty} g(x) f(x)\,dx & (\text{连续})\end{cases}`,
                hint: String.raw`无需先求出 $g(X)$ 的分布，直接用原分布 $p_i$ 或 $f(x)$ 计算。`
              },
              {
                eqNum: '(6.40)',
                name: String.raw`期望的线性性`,
                lhs: String.raw`E(a_1 X_1 + \cdots + a_k X_k + b)`,
                rhs: String.raw`a_1 E(X_1) + \cdots + a_k E(X_k) + b`,
                full: String.raw`E(a_1 X_1 + \cdots + a_k X_k + b) = a_1 E(X_1) + \cdots + a_k E(X_k) + b`,
                hint: String.raw`其中 $a_1,\dots,a_k,b$ 为常数；线性性**不需要**变量相互独立。`
              },
              {
                eqNum: '(6.41)',
                name: String.raw`独立随机变量乘积的期望`,
                lhs: String.raw`E(X_1 X_2 \cdots X_k)`,
                rhs: String.raw`E(X_1)E(X_2)\cdots E(X_k)`,
                full: String.raw`E(X_1 X_2 \cdots X_k) = E(X_1)E(X_2)\cdots E(X_k)\quad (X_1,\dots,X_k\text{ 独立})`,
                hint: String.raw`此性质严格依赖独立性（或至少不相关，对两变量而言）。`
              }
            ]
          },
          {
            code: '5.2',
            title: String.raw`方差与标准差（分散，標準偏差）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`方差衡量随机变量偏离期望的离散程度，$\sigma^2=V(X)=E(X^2)-E^2(X)$；标准差 $\sigma=\sqrt{V(X)}\ge 0$ 与原变量同量纲。平移不改方差，缩放呈平方倍；独立随机变量线性组合的方差等于各方差加权和。`,
            formulas: [
              {
                eqNum: '(6.42)',
                name: String.raw`方差的定义与速算公式`,
                lhs: String.raw`\sigma^2 = V(X)`,
                rhs: String.raw`E\bigl[(X - E(X))^2\bigr] = E(X^2) - \bigl(E(X)\bigr)^2`,
                full: String.raw`\sigma^2 = V(X) = E\bigl[(X - E(X))^2\bigr] = E(X^2) - E^2(X)`,
                hint: String.raw`实战计算几乎总是用“平方的期望减期望的平方”。`
              },
              {
                eqNum: '(6.43)',
                name: String.raw`标准差`,
                lhs: String.raw`\sigma`,
                rhs: String.raw`\sqrt{V(X)} = \sqrt{E(X^2) - E^2(X)}`,
                full: String.raw`\sigma = \sqrt{V(X)} = \sqrt{E(X^2) - E^2(X)} \ge 0`,
                hint: String.raw`取方差的非负平方根。`
              },
              {
                eqNum: '(6.44)',
                name: String.raw`线性变换的方差`,
                lhs: String.raw`V(aX + b)`,
                rhs: String.raw`a^2 V(X)`,
                full: String.raw`V(aX + b) = a^2 V(X)`,
                hint: String.raw`常数平移 $b$ 消去，系数 $a$ 提出后变为平方 $a^2$。`
              },
              {
                eqNum: '(6.45)',
                name: String.raw`独立随机变量线性组合的方差`,
                lhs: String.raw`V(a_1 X_1 + \cdots + a_k X_k + b)`,
                rhs: String.raw`a_1^2 V(X_1) + \cdots + a_k^2 V(X_k)`,
                full: String.raw`V(a_1 X_1 + \cdots + a_k X_k + b) = a_1^2 V(X_1) + \cdots + a_k^2 V(X_k)\quad (X_1,\dots,X_k\text{ 独立})`,
                hint: String.raw`独立使所有交叉协方差项为 $0$；注意 $V(X_1-X_2)=V(X_1)+V(X_2)$。`
              }
            ]
          },
          {
            code: '5.3',
            title: String.raw`矩 / 积率（積率・モーメント）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`原点 $k$ 阶矩 $\alpha_k=E(X^k)$ 可通过矩母函数 $\phi(t)$ 或特征函数 $\varphi(t)$ 在 $t=0$ 处的 $k$ 阶导数直接求出；中心 $k$ 阶矩 $\mu_k=E[(X-E(X))^k]$ 描述分布形状（$\mu_2$ 即方差）。`,
            formulas: [
              {
                eqNum: '(6.46)',
                name: String.raw`原点 $k$ 阶矩与母函数导数关系`,
                lhs: String.raw`\alpha_k = \alpha_k(X) = E(X^k)`,
                rhs: String.raw`\phi^{(k)}(0) = \frac{1}{i^k}\varphi^{(k)}(0)`,
                full: String.raw`\alpha_k = \alpha_k(X) = E(X^k) = \phi^{(k)}(0) = \frac{1}{i^k}\varphi^{(k)}(0)`,
                hint: String.raw`将 $e^{tX}$ 或 $e^{itX}$ 展开求 $k$ 阶导并令 $t=0$ 即得。`
              },
              {
                eqNum: '(6.47)',
                name: String.raw`中心 $k$ 阶矩（关于均值的矩）`,
                lhs: String.raw`\mu_k = \mu_k(X)`,
                rhs: String.raw`E\bigl[(X - E(X))^k\bigr]`,
                full: String.raw`\mu_k = \mu_k(X) = E\bigl[(X - E(X))^k\bigr]`,
                hint: String.raw`$\mu_1=0$，$\mu_2=V(X)$，$\mu_3/\sigma^3$ 为偏度。`
              }
            ]
          },
          {
            code: '5.4',
            title: String.raw`矩母函数与特征函数（積率母関数と特性関数）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`矩母函数 $\phi(t)=E(e^{tX})$ 与特征函数 $\varphi(t)=E(e^{itX})$（对一切分布均存在，本质是密度的傅里叶变换）把独立随机变量之和的卷积转化为普通乘积，是研究可加性与极限定理的利器。`,
            formulas: [
              {
                eqNum: '(6.48)',
                name: String.raw`矩母函数（積率母関数）`,
                lhs: String.raw`\phi(t) = E(e^{tX})`,
                rhs: String.raw`1 + tE(X) + \frac{t^2}{2!}E(X^2) + \cdots + \frac{t^n}{n!}E(X^n) + \cdots = \begin{cases}\sum_j e^{tx_j} p_j & (\text{离散})\\ \int_{-\infty}^{\infty} e^{tx} f(x)\,dx & (\text{连续})\end{cases}`,
                full: String.raw`\phi(t) = E(e^{tX}) = 1 + tE(X) + \frac{t^2}{2!}E(X^2) + \cdots + \frac{t^n}{n!}E(X^n) + \cdots = \begin{cases}\sum_j e^{tx_j} p_j & (\text{离散})\\ \int_{-\infty}^{\infty} e^{tx} f(x)\,dx & (\text{连续})\end{cases}`,
                hint: String.raw`也常记作 $M_X(t)$；某些重尾分布（如柯西分布）的矩母函数不存在。`
              },
              {
                eqNum: '(6.49)',
                name: String.raw`特征函数（特性関数）`,
                lhs: String.raw`\varphi(t) = E(e^{itX})`,
                rhs: String.raw`E(\cos tX) + iE(\sin tX) = \begin{cases}\sum_j e^{itx_j} p_j & (\text{离散})\\ \int_{-\infty}^{\infty} e^{itx} f(x)\,dx & (\text{连续})\end{cases}`,
                full: String.raw`\varphi(t) = E(e^{itX}) = E(\cos tX) + iE(\sin tX) = \begin{cases}\sum_j e^{itx_j} p_j & (\text{离散})\\ \int_{-\infty}^{\infty} e^{itx} f(x)\,dx & (\text{连续})\end{cases}`,
                hint: String.raw`因为 $|e^{itX}|=1$，特征函数对任何概率分布恒存在且唯一决定分布。`
              },
              {
                eqNum: '(6.50)',
                name: String.raw`独立和的矩母函数与特征函数乘积律`,
                lhs: String.raw`\phi(t),\; \varphi(t)`,
                rhs: String.raw`\phi_1(t)\cdots\phi_n(t),\quad \varphi_1(t)\cdots\varphi_n(t)`,
                full: String.raw`\phi(t) = \phi_1(t)\cdots\phi_n(t),\quad \varphi(t) = \varphi_1(t)\cdots\varphi_n(t)\quad (X_1,\dots,X_n\text{ 独立})`,
                hint: String.raw`用于两行秒证独立正态/泊松/伽马/卡方随机变量之和的再生性。`
              }
            ]
          },
          {
            code: '5.5',
            title: String.raw`协方差、相关系数与协方差矩阵（共分散，相関係数）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`协方差 $\operatorname{Cov}(X_1,X_2)$ 度量两变量的线性关联，标准化后得相关系数 $\rho\in[-1,1]$。两变量独立必有协方差为 $0$（反之一般不成立）。多维随机向量的二阶矩信息集中于对称矩阵——协方差矩阵 $(\sigma_{ij})$ 与相关矩阵 $(\rho_{ij})$（其中 $\sigma_{ii}=V(X_i),\;\sigma_{ij}=\sigma_{ji}=\operatorname{Cov}(X_i,X_j),\;\rho_{ii}=1$）。`,
            formulas: [
              {
                eqNum: '(6.51)',
                name: String.raw`协方差（共分散）`,
                lhs: String.raw`\operatorname{Cov}(X_1, X_2) = \sigma_{X_1 X_2}`,
                rhs: String.raw`E\bigl[(X_1 - E(X_1))(X_2 - E(X_2))\bigr] = E(X_1 X_2) - E(X_1)E(X_2)`,
                full: String.raw`\operatorname{Cov}(X_1, X_2) = \sigma_{X_1 X_2} = E\bigl[(X_1 - E(X_1))(X_2 - E(X_2))\bigr] = E(X_1 X_2) - E(X_1)E(X_2)`,
                hint: String.raw`当 $X_1=X_2$ 时退化为方差 $V(X_1)$。`
              },
              {
                eqNum: '(6.52)',
                name: String.raw`相关系数（相関係数）`,
                lhs: String.raw`\rho = \rho_{X_1 X_2}`,
                rhs: String.raw`\frac{\sigma_{X_1 X_2}}{\sigma_{X_1}\sigma_{X_2}} = \frac{\operatorname{Cov}(X_1, X_2)}{\sigma_{X_1}\sigma_{X_2}}`,
                full: String.raw`\rho = \rho_{X_1 X_2} = \frac{\sigma_{X_1 X_2}}{\sigma_{X_1}\sigma_{X_2}} = \frac{\operatorname{Cov}(X_1, X_2)}{\sigma_{X_1}\sigma_{X_2}}\quad (|\rho|\le 1)`,
                hint: String.raw`由柯西-施瓦茨不等式立得 $|\rho|\le 1$；无量纲。`
              },
              {
                eqNum: '(6.53)',
                name: String.raw`一般两变量之和的方差`,
                lhs: String.raw`V(X_1 + X_2)`,
                rhs: String.raw`V(X_1) + V(X_2) + 2\operatorname{Cov}(X_1, X_2)`,
                full: String.raw`V(X_1 + X_2) = V(X_1) + V(X_2) + 2\operatorname{Cov}(X_1, X_2)`,
                hint: String.raw`类似 $(a+b)^2 = a^2+b^2+2ab$，交叉项为 $2\operatorname{Cov}(X_1,X_2)$。`
              },
              {
                eqNum: '(6.54)',
                name: String.raw`独立时的协方差与和方差`,
                lhs: String.raw`\operatorname{Cov}(X_1,X_2),\; V(X_1+X_2)`,
                rhs: String.raw`\operatorname{Cov}(X_1,X_2)=0,\quad V(X_1+X_2)=V(X_1)+V(X_2)`,
                full: String.raw`X_1,X_2\text{ 独立} \implies \operatorname{Cov}(X_1,X_2)=0,\quad V(X_1+X_2)=V(X_1)+V(X_2)`,
                hint: String.raw`独立推不相关，但除联合正态等特例外，不相关不一定独立。`
              },
              {
                eqNum: '(6.55)',
                name: String.raw`协方差矩阵与相关矩阵`,
                lhs: String.raw`(\sigma_{ij}),\; (\rho_{ij})`,
                rhs: String.raw`\begin{pmatrix}\sigma_{11}&\sigma_{12}&\cdots&\sigma_{1n}\\ \sigma_{21}&\sigma_{22}&\cdots&\sigma_{2n}\\ \vdots&\vdots&\ddots&\vdots\\ \sigma_{n1}&\sigma_{n2}&\cdots&\sigma_{nn}\end{pmatrix},\quad \begin{pmatrix}\rho_{11}&\rho_{12}&\cdots&\rho_{1n}\\ \rho_{21}&\rho_{22}&\cdots&\rho_{2n}\\ \vdots&\vdots&\ddots&\vdots\\ \rho_{n1}&\rho_{n2}&\cdots&\rho_{nn}\end{pmatrix}`,
                full: String.raw`(\sigma_{ij}) = \begin{pmatrix}\sigma_{11}&\sigma_{12}&\cdots&\sigma_{1n}\\ \sigma_{21}&\sigma_{22}&\cdots&\sigma_{2n}\\ \vdots&\vdots&\ddots&\vdots\\ \sigma_{n1}&\sigma_{n2}&\cdots&\sigma_{nn}\end{pmatrix},\quad (\rho_{ij}) = \begin{pmatrix}\rho_{11}&\rho_{12}&\cdots&\rho_{1n}\\ \rho_{21}&\rho_{22}&\cdots&\rho_{2n}\\ \vdots&\vdots&\ddots&\vdots\\ \rho_{n1}&\rho_{n2}&\cdots&\rho_{nn}\end{pmatrix}`,
                hint: String.raw`两者均为实对称半正定矩阵，且相关矩阵主对角元恒为 $\rho_{ii}=1$。`
              }
            ]
          }
        ]
      },
      {
        secCode: '2.§6',
        title: String.raw`2. 確率 §6 主要概率分布（主要な確率分布 6.1–6.13）`,
        pdfPage: 192,
        examStatus: 'skip',
        examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
        items: [
          {
            code: '6.1',
            title: String.raw`二项分布（2項分布 $B(n,p)$）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`$n$ 次独立伯努利试验成功次数的分布（$p,q>0,\; p+q=1$）。均值 $E(X)=np$，方差 $V(X)=npq$，矩母函数 $\phi(t)=(q+pe^t)^n$，特征函数 $\varphi(t)=(q+pe^{it})^n$。`,
            formulas: [
              {
                eqNum: '(6.56)',
                name: String.raw`二项分布概率律`,
                lhs: String.raw`p_k`,
                rhs: String.raw`\binom{n}{k} p^k q^{n-k}`,
                full: String.raw`p_k = \binom{n}{k} p^k q^{n-k}\quad (p,q>0,\; p+q=1,\; k=0,1,\dots,n)`,
                hint: String.raw`均值 $np$，方差 $npq$，矩母函数 $(q+pe^t)^n$，特征函数 $(q+pe^{it})^n$。`
              },
              {
                eqNum: '(6.57)',
                name: String.raw`二项分布的分布函数`,
                lhs: String.raw`F(x)`,
                rhs: String.raw`\sum_{k\le x} \binom{n}{k} p^k q^{n-k}`,
                full: String.raw`F(x) = \sum_{k\le x} \binom{n}{k} p^k q^{n-k}`,
                hint: String.raw`对所有满足 $0\le k\le x$ 的整数 $k$ 求和。`
              }
            ]
          },
          {
            code: '6.2',
            title: String.raw`泊松分布（ポアッソン分布 $P(\lambda)$）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`描述单位时间/空间内稀有事件发生次数的分布（$\lambda>0$，是 $B(n,p)$ 在 $n\to\infty, np\to\lambda$ 时的极限）。均值 $E(X)=\lambda$，方差 $V(X)=\lambda$，矩母函数 $\exp\{\lambda(e^t-1)\}$，特征函数 $\exp\{\lambda(e^{it}-1)\}$。`,
            formulas: [
              {
                eqNum: '(6.58)',
                name: String.raw`泊松分布概率律`,
                lhs: String.raw`p_k`,
                rhs: String.raw`e^{-\lambda}\frac{\lambda^k}{k!}`,
                full: String.raw`p_k = e^{-\lambda}\frac{\lambda^k}{k!}\quad (\lambda>0,\; k=0,1,2,\dots)`,
                hint: String.raw`均值与方差均为 $\lambda$；独立泊松变量之和仍服从泊松分布。`
              },
              {
                eqNum: '(6.59)',
                name: String.raw`泊松分布的分布函数`,
                lhs: String.raw`F(x)`,
                rhs: String.raw`\sum_{k\le x} e^{-\lambda}\frac{\lambda^k}{k!}`,
                full: String.raw`F(x) = \sum_{k\le x} e^{-\lambda}\frac{\lambda^k}{k!}`,
                hint: String.raw`当 $x\to\infty$ 时利用 $e^\lambda=\sum_{k=0}^\infty \lambda^k/k!$ 得 $F(\infty)=1$。`
              }
            ]
          },
          {
            code: '6.3',
            title: String.raw`超几何分布（超幾何分布 $H(N_1,N_2,n)$）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`从含 $N_1$ 个正品与 $N_2$ 个次品的总体中**不放回**抽取 $n$ 个，抽得正品数 $k$ 的分布。均值 $E(X)=n\frac{N_1}{N_1+N_2}$，方差 $V(X)=n\frac{N_1 N_2}{(N_1+N_2)^2}\frac{N_1+N_2-n}{N_1+N_2-1}$。`,
            formulas: [
              {
                eqNum: '(6.60)',
                name: String.raw`超几何分布概率律`,
                lhs: String.raw`p_k`,
                rhs: String.raw`\frac{{}_{N_1} C_k\, {}_{N_2} C_{n-k}}{{}_{N_1+N_2} C_n} = \frac{\binom{N_1}{k}\binom{N_2}{n-k}}{\binom{N_1+N_2}{n}}`,
                full: String.raw`p_k = \frac{{}_{N_1} C_k\, {}_{N_2} C_{n-k}}{{}_{N_1+N_2} C_n} = \frac{\binom{N_1}{k}\binom{N_2}{n-k}}{\binom{N_1+N_2}{n}}\quad (N_1+N_2 \ge n,\; k=0,1,\dots,\min(N_1,n))`,
                hint: String.raw`当总体 $N_1+N_2\to\infty$ 且比例 $p=\frac{N_1}{N_1+N_2}$ 固定时趋近二项分布 $B(n,p)$。`
              }
            ]
          },
          {
            code: '6.4',
            title: String.raw`负二项分布 / 帕斯卡分布（負の2項分布 $NB(r,p)$）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`独立伯努利试验中累计成功 $r$ 次前的失败次数 $k$ 的分布（推广到实参数 $r>0$）。均值 $rq/p$，方差 $rq/p^2$，矩母函数 $\left(\frac{p}{1-qe^t}\right)^r$，特征函数 $\left(\frac{p}{1-qe^{it}}\right)^r$。特例：(iv) $r=1$ 时为**几何分布** $p_k=pq^k\;(k=0,1,\dots)$；(v) $r=h/d,\; p=1/(1+d)$ 时为**波利亚-埃根伯格分布** $p_k=\frac{\Gamma(h/d+k)}{k!\,\Gamma(h/d)}\frac{d^k}{(1+d)^{h/d+k}}$。`,
            formulas: [
              {
                eqNum: '(6.61)',
                name: String.raw`负二项分布概率律`,
                lhs: String.raw`p_k`,
                rhs: String.raw`\frac{\Gamma(r+k)}{k!\,\Gamma(r)} p^r q^k = \binom{r+k-1}{k} p^r q^k = \binom{-r}{k} p^r (-q)^k`,
                full: String.raw`p_k = \frac{\Gamma(r+k)}{k!\,\Gamma(r)} p^r q^k = \binom{r+k-1}{k} p^r q^k = \binom{-r}{k} p^r (-q)^k\quad (r>0,\; p>0,\; p+q=1,\; k=0,1,2,\dots)`,
                hint: String.raw`$r=1$ 退化为几何分布 $p_k=pq^k$；均值 $rq/p$，方差 $rq/p^2$。`
              }
            ]
          },
          {
            code: '6.5',
            title: String.raw`均匀分布 / 矩形分布（一様分布 $U(a,b)$）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`在有限区间 $[a,b]$ 上密度恒为常数的连续分布。均值 $\frac{a+b}{2}$，方差 $\frac{(b-a)^2}{12}$，矩母函数 $\frac{e^{bt}-e^{at}}{(b-a)t}$，特征函数 $\frac{e^{ibt}-e^{iat}}{i(b-a)t}$。`,
            formulas: [
              {
                eqNum: '(6.62)',
                name: String.raw`均匀分布概率密度函数`,
                lhs: String.raw`f(x)`,
                rhs: String.raw`\begin{cases}\dfrac{1}{b-a} & (a \le x \le b)\\ 0 & (\text{其他})\end{cases}`,
                full: String.raw`f(x) = \begin{cases}\dfrac{1}{b-a} & (a \le x \le b)\\ 0 & (\text{其他})\end{cases}`,
                hint: String.raw`均值 $(a+b)/2$，方差 $(b-a)^2/12$。`
              },
              {
                eqNum: '(6.63)',
                name: String.raw`均匀分布的分布函数`,
                lhs: String.raw`F(x)`,
                rhs: String.raw`\begin{cases}0 & (-\infty < x < a)\\ \dfrac{x-a}{b-a} & (a \le x \le b)\\ 1 & (b < x < +\infty)\end{cases}`,
                full: String.raw`F(x) = \begin{cases}0 & (-\infty < x < a)\\ \dfrac{x-a}{b-a} & (a \le x \le b)\\ 1 & (b < x < +\infty)\end{cases}`,
                hint: String.raw`在 $[a,b]$ 上从 $0$ 线性增长到 $1$。`
              }
            ]
          },
          {
            code: '6.6',
            title: String.raw`正态分布（正規分布 $N(\mu,\sigma^2)$）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`概率论与数理统计中最核心的钟形连续分布（$-\infty<\mu<\infty,\;\sigma>0$）。均值 $\mu$，方差 $\sigma^2$，矩母函数 $\exp(\mu t + \sigma^2 t^2/2)$，特征函数 $\exp(i\mu t - \sigma^2 t^2/2)$。`,
            formulas: [
              {
                eqNum: '(6.64)',
                name: String.raw`正态分布概率密度函数`,
                lhs: String.raw`f(x)`,
                rhs: String.raw`\frac{1}{\sqrt{2\pi}\,\sigma}\exp\left\{-\frac{(x-\mu)^2}{2\sigma^2}\right\}`,
                full: String.raw`f(x) = \frac{1}{\sqrt{2\pi}\,\sigma}\exp\left\{-\frac{(x-\mu)^2}{2\sigma^2}\right\}\quad (-\infty<\mu<\infty,\; \sigma>0,\; -\infty<x<\infty)`,
                hint: String.raw`归一化由高斯积分 $\int_{-\infty}^{\infty} e^{-u^2/2}\,du = \sqrt{2\pi}$ 保证。`
              },
              {
                eqNum: '(6.65)',
                name: String.raw`正态分布的分布函数`,
                lhs: String.raw`F(x)`,
                rhs: String.raw`\frac{1}{\sqrt{2\pi}\,\sigma}\int_{-\infty}^{x} e^{-(t-\mu)^2/(2\sigma^2)}\,dt`,
                full: String.raw`F(x) = \frac{1}{\sqrt{2\pi}\,\sigma}\int_{-\infty}^{x} e^{-(t-\mu)^2/(2\sigma^2)}\,dt`,
                hint: String.raw`作标准化 $u=(t-\mu)/\sigma$ 即可化为标准正态分布 $N(0,1)$。`
              }
            ]
          },
          {
            code: '6.7',
            title: String.raw`指数分布（指数分布 $\mathrm{Exp}(\lambda)$）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`描述泊松过程相邻事件等待时间（寿命）的无记忆连续分布（$\lambda>0$）。均值 $1/\lambda$，方差 $1/\lambda^2$，矩母函数 $(1-t/\lambda)^{-1}$，特征函数 $(1-it/\lambda)^{-1}$。`,
            formulas: [
              {
                eqNum: '(6.66)',
                name: String.raw`指数分布概率密度函数`,
                lhs: String.raw`f(x)`,
                rhs: String.raw`\begin{cases}\lambda e^{-\lambda x} & (x > 0)\\ 0 & (x \le 0)\end{cases}`,
                full: String.raw`f(x) = \begin{cases}\lambda e^{-\lambda x} & (x > 0)\\ 0 & (x \le 0)\end{cases}`,
                hint: String.raw`即伽马分布 $\Gamma(1,\lambda)$ 的特例；均值 $1/\lambda$，方差 $1/\lambda^2$。`
              },
              {
                eqNum: '(6.67)',
                name: String.raw`指数分布的分布函数`,
                lhs: String.raw`F(x)`,
                rhs: String.raw`\begin{cases}1 - e^{-\lambda x} & (x > 0)\\ 0 & (x \le 0)\end{cases}`,
                full: String.raw`F(x) = \begin{cases}1 - e^{-\lambda x} & (x > 0)\\ 0 & (x \le 0)\end{cases}`,
                hint: String.raw`尾概率 $P(X>x)=e^{-\lambda x}$ 满足无记忆性 $P(X>s+t\mid X>s)=P(X>t)$。`
              }
            ]
          },
          {
            code: '6.8',
            title: String.raw`柯西分布（コーシー分布 $C(\lambda,\alpha)$）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`典型重尾分布（位置参数 $\lambda\in\mathbb{R}$，尺度参数 $\alpha>0$）。**均值、方差与矩母函数均不存在**，但特征函数存在且为 $\varphi(t)=e^{i\lambda t - \alpha|t|}$。`,
            formulas: [
              {
                eqNum: '(6.68)',
                name: String.raw`柯西分布概率密度函数`,
                lhs: String.raw`f(x)`,
                rhs: String.raw`\frac{1}{\pi}\frac{\alpha}{\alpha^2 + (x-\lambda)^2}`,
                full: String.raw`f(x) = \frac{1}{\pi}\frac{\alpha}{\alpha^2 + (x-\lambda)^2}\quad (\alpha>0,\; -\infty<\lambda<\infty,\; -\infty<x<\infty)`,
                hint: String.raw`均值、方差与矩母函数均不存在；特征函数为 $e^{i\lambda t-\alpha|t|}$。`
              }
            ]
          },
          {
            code: '6.9',
            title: String.raw`伽马分布（ガンマ分布 $\Gamma(\lambda,\alpha)$）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`由伽马函数归一化的正半轴分布（形状参数 $\lambda>0$，速率参数 $\alpha>0$）。均值 $\lambda/\alpha$，方差 $\lambda/\alpha^2$，矩母函数 $(1-t/\alpha)^{-\lambda}$，特征函数 $(1-it/\alpha)^{-\lambda}$。`,
            formulas: [
              {
                eqNum: '(6.69)',
                name: String.raw`伽马分布概率密度函数`,
                lhs: String.raw`f(x)`,
                rhs: String.raw`\begin{cases}\dfrac{\alpha^\lambda}{\Gamma(\lambda)} x^{\lambda-1} e^{-\alpha x} & (x > 0)\\ 0 & (x \le 0)\end{cases}`,
                full: String.raw`f(x) = \begin{cases}\dfrac{\alpha^\lambda}{\Gamma(\lambda)} x^{\lambda-1} e^{-\alpha x} & (x > 0)\\ 0 & (x \le 0)\end{cases}\quad (\alpha>0,\; \lambda>0)`,
                hint: String.raw`$\lambda=1$ 为指数分布，$\lambda=n/2,\;\alpha=1/2$ 为 $\chi^2(n)$ 分布。`
              }
            ]
          },
          {
            code: '6.10',
            title: String.raw`贝塔分布（ベータ分布 $B_e(p,q)$）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`定义在 $(0,1)$ 区间上、以贝塔函数 $B(p,q)=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ 归一化的连续分布（$p>0,q>0$）。均值 $\frac{p}{p+q}$，方差 $\frac{pq}{(p+q)^2(p+q+1)}$。`,
            formulas: [
              {
                eqNum: '(6.70)',
                name: String.raw`贝塔分布概率密度函数`,
                lhs: String.raw`f(x)`,
                rhs: String.raw`\begin{cases}\dfrac{1}{B(p,q)} x^{p-1}(1-x)^{q-1} & (0 < x < 1)\\ 0 & (\text{其他})\end{cases}`,
                full: String.raw`f(x) = \begin{cases}\dfrac{1}{B(p,q)} x^{p-1}(1-x)^{q-1} & (0 < x < 1)\\ 0 & (\text{其他})\end{cases}\quad (p>0,\; q>0)`,
                hint: String.raw`$p=q=1$ 时退化为均匀分布 $U(0,1)$；均值 $\frac{p}{p+q}$。`
              }
            ]
          },
          {
            code: '6.11',
            title: String.raw`卡方分布（$\chi^2$ 分布 $\chi^2(n)$）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`$n$ 个独立标准正态变量平方和所服从的分布（自由度 $n$，即伽马分布 $\Gamma(n/2, 1/2)$）。均值 $n$，方差 $2n$，矩母函数 $(1-2t)^{-n/2}$，特征函数 $(1-2it)^{-n/2}$。`,
            formulas: [
              {
                eqNum: '(6.71)',
                name: String.raw`$\chi^2$ 分布概率密度函数`,
                lhs: String.raw`f(x)`,
                rhs: String.raw`\begin{cases}\dfrac{1}{2^{n/2}\Gamma(n/2)} x^{n/2-1} e^{-x/2} & (x > 0)\\ 0 & (x \le 0)\end{cases}`,
                full: String.raw`f(x) = \begin{cases}\dfrac{1}{2^{n/2}\Gamma(n/2)} x^{n/2-1} e^{-x/2} & (x > 0)\\ 0 & (x \le 0)\end{cases}\quad (\text{自由度 } n)`,
                hint: String.raw`均值 $n$，方差 $2n$；独立卡方变量之和自由度直接相加。`
              }
            ]
          },
          {
            code: '6.12',
            title: String.raw`$t$ 分布 / 司徒登分布（$t$ 分布・スチューデント分布 $t(n)$）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`标准正态变量除以独立 $\sqrt{\chi^2(n)/n}$ 所得的对称重尾抽样分布（自由度 $n$）。均值 $0\;(n>1)$，方差 $\frac{n}{n-2}\;(n>2)$；当 $n=1$ 时为标准柯西分布，$n\to\infty$ 时趋近 $N(0,1)$。`,
            formulas: [
              {
                eqNum: '(6.72)',
                name: String.raw`$t$ 分布概率密度函数`,
                lhs: String.raw`f(x)`,
                rhs: String.raw`\frac{1}{\sqrt{n}\, B\!\left(\frac{1}{2}, \frac{n}{2}\right)}\left(1 + \frac{x^2}{n}\right)^{-(n+1)/2}`,
                full: String.raw`f(x) = \frac{1}{\sqrt{n}\, B\!\left(\frac{1}{2}, \frac{n}{2}\right)}\left(1 + \frac{x^2}{n}\right)^{-(n+1)/2}\quad (-\infty<x<\infty,\; \text{自由度 } n)`,
                hint: String.raw`均值 $0\;(n>1)$，方差 $\frac{n}{n-2}\;(n>2)$。`
              }
            ]
          },
          {
            code: '6.13',
            title: String.raw`$F$ 分布 / 斯内德克分布（$F$ 分布・スネデッカー分布 $F(m,n)$）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`两个独立卡方变量各自除以自由度之比 $\frac{\chi^2(m)/m}{\chi^2(n)/n}$ 的分布（自由度 $m,n$）。均值 $\frac{n}{n-2}\;(n>2)$，方差 $\frac{2n^2(m+n-2)}{m(n-2)^2(n-4)}\;(n>4)$。`,
            formulas: [
              {
                eqNum: '(6.73)',
                name: String.raw`$F$ 分布概率密度函数`,
                lhs: String.raw`f(x)`,
                rhs: String.raw`\begin{cases}\dfrac{m^{m/2} n^{n/2}}{B\!\left(\frac{m}{2},\frac{n}{2}\right)} \dfrac{x^{m/2-1}}{(mx+n)^{(m+n)/2}} & (x > 0)\\ 0 & (x \le 0)\end{cases}`,
                full: String.raw`f(x) = \begin{cases}\dfrac{m^{m/2} n^{n/2}}{B\!\left(\frac{m}{2},\frac{n}{2}\right)} \dfrac{x^{m/2-1}}{(mx+n)^{(m+n)/2}} & (x > 0)\\ 0 & (x \le 0)\end{cases}\quad (\text{自由度 } m,n)`,
                hint: String.raw`若 $X\sim F(m,n)$，则 $1/X\sim F(n,m)$；$t(n)$ 的平方服从 $F(1,n)$。`
              }
            ]
          }
        ]
      },
      {
        secCode: '2.§7',
        title: String.raw`2. 確率 §7 切比雪夫不等式与极限定理（その他の定理）`,
        pdfPage: 195,
        examStatus: 'skip',
        examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
        items: [
          {
            code: '7.1',
            title: String.raw`切比雪夫不等式（チェビシェフの不等式）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`对任意具有有限均值 $\mu=E(X)$ 与方差 $\sigma^2=V(X)$ 的随机变量 $X$，偏离均值超过 $\varepsilon>0$ 的尾概率上界为 $\sigma^2/\varepsilon^2$，不依赖具体分布形态。`,
            formulas: [
              {
                eqNum: '(6.74)',
                name: String.raw`切比雪夫不等式`,
                lhs: String.raw`P(|X - \mu| \ge \varepsilon)`,
                rhs: String.raw`\frac{\sigma^2}{\varepsilon^2}`,
                full: String.raw`P(|X - \mu| \ge \varepsilon) \le \frac{\sigma^2}{\varepsilon^2}\quad (\varepsilon > 0)`,
                hint: String.raw`证明弱大数定律的直接工具。`
              }
            ]
          },
          {
            code: '7.2',
            title: String.raw`弱大数定律（大数の（弱）法則）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`设 $X_1,\dots,X_n$ 相互独立且 $E(X_i)=\mu,\; V(X_i)=\sigma^2$，则样本均值 $\bar{X}=\frac{1}{n}\sum_{i=1}^n X_i$ 依概率收敛于总体均值 $\mu$。`,
            formulas: [
              {
                eqNum: '(6.75)',
                name: String.raw`弱大数定律`,
                lhs: String.raw`\lim_{n\to\infty} P(|\bar{X} - \mu| \ge \varepsilon)`,
                rhs: String.raw`0`,
                full: String.raw`\lim_{n\to\infty} P(|\bar{X} - \mu| \ge \varepsilon) = 0\quad \left(\bar{X} = \frac{1}{n}\sum_{i=1}^{n} X_i,\; \varepsilon > 0\right)`,
                hint: String.raw`因 $V(\bar{X})=\sigma^2/n$，对 $\bar{X}$ 套用切比雪夫不等式即可立证。`
              }
            ]
          },
          {
            code: '7.3',
            title: String.raw`中心极限定理（中心極限定理）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`设 $\{X_i\}$ 独立同分布且具有有限期望 $\mu$ 与方差 $\sigma^2$，则无论单变量原分布如何，标准化后的部分和 $\frac{\sum_{i=1}^n X_i - n\mu}{\sqrt{n}\,\sigma}$ 当 $n\to\infty$ 时依分布收敛于标准正态分布 $N(0,1)$。`,
            formulas: [
              {
                eqNum: '(6.76)',
                name: String.raw`独立同分布中心极限定理（CLT）`,
                lhs: String.raw`\lim_{n\to\infty} P\!\left(\frac{X_1+X_2+\cdots+X_n - n\mu}{\sqrt{n}\,\sigma} \le x\right)`,
                rhs: String.raw`\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{x} e^{-t^2/2}\,dt`,
                full: String.raw`\lim_{n\to\infty} P\!\left(\frac{X_1+X_2+\cdots+X_n - n\mu}{\sqrt{n}\,\sigma} \le x\right) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{x} e^{-t^2/2}\,dt`,
                hint: String.raw`等价写作标准化样本均值 $\frac{\bar{X}-\mu}{\sigma/\sqrt{n}}\xrightarrow{d} N(0,1)$。`
              }
            ]
          }
        ]
      }
    ]
  },
  {
    chapterId: 'ch6-2',
    book: '数学II',
    module: 'M6',
    pdf: '演習_大学院入試問題_数学II_文字版.pdf',
    chapterTitle: String.raw`6編 第3–4章 统计与随机过程`,
    sections: [
      {
        secCode: '3.§1',
        title: String.raw`3. 統計 §1 数据的整理（資料の整理）`,
        pdfPage: 209,
        examStatus: 'skip',
        examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
        items: [
          {
            code: '1.1',
            title: String.raw`频数分布表（度数分布表）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`将观测/测定值 $x_i$ 与其对应出现次数（频数 / 度数）$f_i\;(i=1,\dots,n)$ 整理成表格形式，称为频数分布表（度数分布表），总样本量为 $N=\sum_{i=1}^n f_i$。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`总频数（总样本量）`,
                lhs: String.raw`N`,
                rhs: String.raw`\sum_{i=1}^{n} f_i`,
                full: String.raw`N = \sum_{i=1}^{n} f_i`,
                hint: String.raw`频数分布表中各组频数之和等于观测总次数 $N$。`
              }
            ]
          },
          {
            code: '1.2',
            title: String.raw`样本均值（平均）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`未分组测定值的算术平均记作 $\bar{x}$（有时记为 $\langle x\rangle$）；给定频数分布表时按频数加权平均。`,
            formulas: [
              {
                eqNum: '(6.77)',
                name: String.raw`测定值的算术平均`,
                lhs: String.raw`\bar{x}`,
                rhs: String.raw`\frac{1}{n}\sum_{i=1}^{n} x_i`,
                full: String.raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i`,
                hint: String.raw`物理学与统计力学中也常记作 $\langle x\rangle$。`
              },
              {
                eqNum: '(6.78)',
                name: String.raw`频数分布表的加权平均`,
                lhs: String.raw`\bar{x}`,
                rhs: String.raw`\frac{1}{N}\sum_{i=1}^{n} f_i x_i`,
                full: String.raw`\bar{x} = \frac{1}{N}\sum_{i=1}^{n} f_i x_i,\quad N = \sum_{i=1}^{n} f_i`,
                hint: String.raw`各测定值按相对频率 $f_i/N$ 加权求和。`
              }
            ]
          },
          {
            code: '1.3',
            title: String.raw`中位数、众数与极差（メジアン，モード，レンジ）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`将测定值按升序排为 $y_1\le y_2\le\cdots\le y_n$，中间值称为**中位数** $M_e$；对应最大频数 $f_m=\max(f_1,\dots,f_n)$ 的测定值 $x_m$ 称为**众数**（最頻度）$M_0$；最大值与最小值之差称为**极差**（範囲）$R$。`,
            formulas: [
              {
                eqNum: '(6.79)',
                name: String.raw`中位数（メジアン）`,
                lhs: String.raw`M_e`,
                rhs: String.raw`\begin{cases}y_{(n+1)/2} & (n\text{ 为奇数})\\ \dfrac{y_{n/2} + y_{n/2+1}}{2} & (n\text{ 为偶数})\end{cases}`,
                full: String.raw`M_e = \begin{cases}y_{(n+1)/2} & (n\text{ 为奇数})\\ \dfrac{y_{n/2} + y_{n/2+1}}{2} & (n\text{ 为偶数})\end{cases}`,
                hint: String.raw`须先将样本从小到大排序为 $y_1\le y_2\le\cdots\le y_n$。`
              },
              {
                eqNum: '(6.80)',
                name: String.raw`极差（レンジ・範囲）`,
                lhs: String.raw`R`,
                rhs: String.raw`\max(x_1,x_2,\dots,x_n) - \min(x_1,x_2,\dots,x_n)`,
                full: String.raw`R = \max(x_1,x_2,\dots,x_n) - \min(x_1,x_2,\dots,x_n)`,
                hint: String.raw`亦即次序统计量之差 $y_n - y_1$。`
              }
            ]
          },
          {
            code: '1.4',
            title: String.raw`样本方差与标准差（分散，標準偏差）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`描述数据的离散度：样本方差 $s^2$ 等于离差平方的均值，亦等于平方均值减均值的平方；标准差 $s=\sqrt{s^2}\ge 0$。（注：此处教材用 $1/n$ 定义描述性方差；作无偏估计时除以 $n-1$。）`,
            formulas: [
              {
                eqNum: '(6.81)',
                name: String.raw`测定值的方差与标准差`,
                lhs: String.raw`s^2`,
                rhs: String.raw`\frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})^2 = \frac{1}{n}\sum_{i=1}^{n} x_i^2 - \bar{x}^2`,
                full: String.raw`s^2 = \frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})^2 = \frac{1}{n}\sum_{i=1}^{n} x_i^2 - \bar{x}^2,\quad s = \sqrt{s^2} \ge 0`,
                hint: String.raw`手算优先用“平方平均减平均的平方”形式。`
              },
              {
                eqNum: '(6.82)',
                name: String.raw`频数分布表的方差与标准差`,
                lhs: String.raw`s^2`,
                rhs: String.raw`\frac{1}{N}\sum_{i=1}^{n} f_i(x_i - \bar{x})^2 = \frac{1}{N}\sum_{i=1}^{n} f_i x_i^2 - \bar{x}^2`,
                full: String.raw`s^2 = \frac{1}{N}\sum_{i=1}^{n} f_i(x_i - \bar{x})^2 = \frac{1}{N}\sum_{i=1}^{n} f_i x_i^2 - \bar{x}^2,\quad s = \sqrt{s^2} \ge 0`,
                hint: String.raw`其中 $N = \sum_{i=1}^n f_i$。`
              }
            ]
          },
          {
            code: '1.5',
            title: String.raw`相关表与样本相关系数（相関）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`将二元测定值 $(x_i,y_j)$ 与对应频数 $f_{ij}$ 列表称为**相关表**。对 $N$ 组数据 $(x_i,y_i)$，定义样本协方差 $s_{xy}=\frac{1}{N}\sum(x_i-\bar{x})(y_i-\bar{y})$ 与样本方差 $s_x^2,s_y^2$，则样本相关系数为 $r=\frac{s_{xy}}{s_x s_y}$。`,
            formulas: [
              {
                eqNum: '(6.83)',
                name: String.raw`样本相关系数（原始数据）`,
                lhs: String.raw`r`,
                rhs: String.raw`\frac{s_{xy}}{s_x s_y} = \frac{\sum_{i=1}^{N}(x_i-\bar{x})(y_i-\bar{y})}{\sqrt{\sum_{i=1}^{N}(x_i-\bar{x})^2}\sqrt{\sum_{i=1}^{N}(y_i-\bar{y})^2}} = \frac{\sum_{i=1}^{N} x_i y_i - N\bar{x}\bar{y}}{\sqrt{\sum_{i=1}^{N} x_i^2 - N\bar{x}^2}\sqrt{\sum_{i=1}^{N} y_i^2 - N\bar{y}^2}}`,
                full: String.raw`r = \frac{s_{xy}}{s_x s_y} = \frac{\sum_{i=1}^{N}(x_i-\bar{x})(y_i-\bar{y})}{\sqrt{\sum_{i=1}^{N}(x_i-\bar{x})^2}\sqrt{\sum_{i=1}^{N}(y_i-\bar{y})^2}} = \frac{\sum_{i=1}^{N} x_i y_i - N\bar{x}\bar{y}}{\sqrt{\sum_{i=1}^{N} x_i^2 - N\bar{x}^2}\sqrt{\sum_{i=1}^{N} y_i^2 - N\bar{y}^2}}`,
                hint: String.raw`满足 $-1\le r\le 1$；可视为去均值向量之间的余弦相似度。`
              },
              {
                eqNum: '(6.84)',
                name: String.raw`样本相关系数（相关表形式）`,
                lhs: String.raw`r`,
                rhs: String.raw`\frac{\sum_{i=1}^{l}\sum_{j=1}^{m}(x_i-\bar{x})(y_j-\bar{y})f_{ij}}{\sqrt{\sum_{i=1}^{l}(x_i-\bar{x})^2 f_{i\cdot}}\sqrt{\sum_{j=1}^{m}(y_j-\bar{y})^2 f_{\cdot j}}}`,
                full: String.raw`r = \frac{\sum_{i=1}^{l}\sum_{j=1}^{m}(x_i-\bar{x})(y_j-\bar{y})f_{ij}}{\sqrt{\sum_{i=1}^{l}(x_i-\bar{x})^2 f_{i\cdot}}\sqrt{\sum_{j=1}^{m}(y_j-\bar{y})^2 f_{\cdot j}}}\quad \left(f_{i\cdot}=\sum_{j=1}^{m}f_{ij},\; f_{\cdot j}=\sum_{i=1}^{l}f_{ij}\right)`,
                hint: String.raw`边缘频数 $f_{i\cdot}$ 与 $f_{\cdot j}$ 分别为相关表的行和与列和。`
              }
            ]
          },
          {
            code: '1.6',
            title: String.raw`最小二乘法与回归直线（最小2乗法と回帰直線）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`用直线 $y=a+bx$ 拟合 $N$ 组数据 $(x_i,y_i)$，极小化残差平方和 $S=\sum_{i=1}^{N}(y_i-a-bx_i)^2$，由正规方程 $\frac{\partial S}{\partial a}=0,\;\frac{\partial S}{\partial b}=0$ 解得斜率 $b$ 与截距 $a$，所得直线必过样本质心 $(\bar{x},\bar{y})$。`,
            formulas: [
              {
                eqNum: '(6.85)',
                name: String.raw`最小二乘回归系数 $b,a$`,
                lhs: String.raw`b,\; a`,
                rhs: String.raw`b = \frac{s_{xy}}{s_x^2} = \frac{\sum_{i=1}^{N}(x_i-\bar{x})(y_i-\bar{y})}{\sum_{i=1}^{N}(x_i-\bar{x})^2} = \frac{\sum_{i=1}^{N} x_i y_i - N\bar{x}\bar{y}}{\sum_{i=1}^{N} x_i^2 - N\bar{x}^2},\quad a = \bar{y} - b\bar{x}`,
                full: String.raw`b = \frac{s_{xy}}{s_x^2} = \frac{\sum_{i=1}^{N}(x_i-\bar{x})(y_i-\bar{y})}{\sum_{i=1}^{N}(x_i-\bar{x})^2} = \frac{\sum_{i=1}^{N} x_i y_i - N\bar{x}\bar{y}}{\sum_{i=1}^{N} x_i^2 - N\bar{x}^2},\quad a = \bar{y} - b\bar{x}`,
                hint: String.raw`亦满足 $b = r\frac{s_y}{s_x}$。`
              },
              {
                eqNum: '(6.86)',
                name: String.raw`$Y$ 对 $X$ 的回归直线方程`,
                lhs: String.raw`y - \bar{y}`,
                rhs: String.raw`b(x - \bar{x})`,
                full: String.raw`y - \bar{y} = b(x - \bar{x})`,
                hint: String.raw`回归直线恒过中心点 $(\bar{x},\bar{y})$。`
              }
            ]
          }
        ]
      },
      {
        secCode: '3.§2',
        title: String.raw`3. 統計 §2 抽样分布与次序统计量（標本分布）`,
        pdfPage: 211,
        examStatus: 'skip',
        examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
        items: [
          {
            code: '2.1',
            title: String.raw`样本随机变量与统计量（標本確率変数と統計量）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`将从分布函数为 $F(x)$ 的总体中抽取的容量 $n$ 的观测值 $x_1,\dots,x_n$ 视为同分布（通常独立同分布）随机变量 $X_1,\dots,X_n$ 的实现值时，称 $X_1,\dots,X_n$ 为**样本随机变量**，$x_1,\dots,x_n$ 为**样本值**；样本随机变量的任意函数 $T(X_1,\dots,X_n)$（不含未知参数）称为**统计量**。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`统计量的一般形式`,
                lhs: String.raw`T`,
                rhs: String.raw`T(X_1, X_2, \dots, X_n)`,
                full: String.raw`T = T(X_1, X_2, \dots, X_n)\quad (X_i \stackrel{\text{i.i.d.}}{\sim} F)`,
                hint: String.raw`样本均值 $\bar{X}$、样本方差 $s^2$ 与次序统计量都是常见统计量。`
              }
            ]
          },
          {
            code: '2.2',
            title: String.raw`次序统计量与样本极差分布（順序統計量）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`将来自总体 $F(x)$（密度 $f(x)$）的独立样本 $X_1,\dots,X_n$ 按大小升序重排为 $X_{(1)}\le X_{(2)}\le\cdots\le X_{(n)}$，称为**次序统计量**。对任意 $1\le r_1<r_2<\cdots<r_k\le n$ 可写出其联合密度微元，并由此导出样本极差 $R=X_{(n)}-X_{(1)}$ 的概率密度 $h(r)$。`,
            formulas: [
              {
                eqNum: '(6.87)',
                name: String.raw`次序统计量 $X_{(r_1)},\dots,X_{(r_k)}$ 的联合概率微元`,
                lhs: String.raw`g(x_{r_1},\dots,x_{r_k})\,dx_{r_1}\cdots dx_{r_k}`,
                rhs: String.raw`\frac{n!}{(r_1-1)!(r_2-r_1-1)!\cdots(r_k-r_{k-1}-1)!(n-r_k)!}\left(\int_{-\infty}^{x_{r_1}} f(x)\,dx\right)^{r_1-1}\left(\int_{x_{r_1}}^{x_{r_2}} f(x)\,dx\right)^{r_2-r_1-1}\cdots\left(\int_{x_{r_k}}^{\infty} f(x)\,dx\right)^{n-r_k} f(x_{r_1})\cdots f(x_{r_k})\,dx_{r_1}\cdots dx_{r_k}`,
                full: String.raw`g(x_{r_1},\dots,x_{r_k})\,dx_{r_1}\cdots dx_{r_k} = \frac{n!}{(r_1-1)!(r_2-r_1-1)!\cdots(r_k-r_{k-1}-1)!(n-r_k)!}\left(\int_{-\infty}^{x_{r_1}} f(x)\,dx\right)^{r_1-1}\left(\int_{x_{r_1}}^{x_{r_2}} f(x)\,dx\right)^{r_2-r_1-1}\cdots\left(\int_{x_{r_k}}^{\infty} f(x)\,dx\right)^{n-r_k} f(x_{r_1})f(x_{r_2})\cdots f(x_{r_k})\,dx_{r_1}\cdots dx_{r_k}\quad (-\infty < x_{r_1}\le\cdots\le x_{r_k} < \infty)`,
                hint: String.raw`多项系数对应把 $n$ 个样本分配到各区间与 $k$ 个邻域微元的组合数。`
              },
              {
                eqNum: '(6.88)',
                name: String.raw`样本极差 $R=X_{(n)}-X_{(1)}$ 的概率密度函数`,
                lhs: String.raw`h(r)`,
                rhs: String.raw`n(n-1)\int_{a}^{b-r} f(u)\,f(u+r)\left(\int_{u}^{u+r} f(x)\,dx\right)^{n-2} du`,
                full: String.raw`h(r) = n(n-1)\int_{a}^{b-r} f(u)\,f(u+r)\left(\int_{u}^{u+r} f(x)\,dx\right)^{n-2} du\quad (0 < r < b-a)`,
                hint: String.raw`其中 $(a,b)$ 为总体分布的支撑域；由 $(X_{(1)},X_{(n)})$ 的联合密度对最小值 $u$ 积分得到。`
              }
            ]
          }
        ]
      },
      {
        secCode: '4.§1',
        title: String.raw`4. 確率過程 随机过程与马尔可夫链（確率過程・マルコフ連鎖）`,
        pdfPage: 211,
        examStatus: 'skip',
        examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
        items: [
          {
            code: '4.1',
            title: String.raw`随机过程与离散马尔可夫链（確率過程・マルコフ連鎖）`,
            examStatus: 'skip',
            examNote: String.raw`建议战略省略：东北大不考；东大6选3已有4~5道重合度更高模块，留时间复习物理学`,
            summary: String.raw`教材定义：随着时间的推移，变动大小呈不确定性变化的现象称为**随机过程**（確率過程，数学上表示为时间指标族 $\{X_t\}$）。其中工科考研（如东大第 6 问）最常见的是**齐次离散马尔可夫链**：下一步状态仅依赖当前状态（无后效性），由一步转移概率矩阵 $P=(p_{ij})$（每行元素非负且行和为 $1$）完全刻画；$n$ 步转移矩阵为 $P^n$，状态行分布满足 $\pi^{(n)}=\pi^{(0)}P^n$，平稳分布满足 $\pi P = \pi$ 与 $\sum_i \pi_i = 1$。`,
            formulas: [
              {
                eqNum: '',
                name: String.raw`马尔可夫性（无后效性）与一步转移概率`,
                lhs: String.raw`P(X_{n+1}=j \mid X_n=i, X_{n-1},\dots,X_0)`,
                rhs: String.raw`P(X_{n+1}=j \mid X_n=i) = p_{ij}`,
                full: String.raw`P(X_{n+1}=j \mid X_n=i, X_{n-1},\dots,X_0) = P(X_{n+1}=j \mid X_n=i) = p_{ij}\quad \left(\sum_j p_{ij}=1\right)`,
                hint: String.raw`给定现在，未来与过去条件独立。`
              },
              {
                eqNum: '',
                name: String.raw`$n$ 步状态演化与平稳分布（定常分布）`,
                lhs: String.raw`\pi^{(n)},\; \pi`,
                rhs: String.raw`\pi^{(n)} = \pi^{(0)} P^n,\quad \pi P = \pi\;\left(\sum_i \pi_i = 1\right)`,
                full: String.raw`\pi^{(n)} = \pi^{(0)} P^n,\quad \pi P = \pi\;\left(\sum_i \pi_i = 1\right)`,
                hint: String.raw`求 $P^n$ 直接联动线性代数的特征值对角化；平稳分布即 $P^{\mathsf T}$ 特征值 $1$ 的归一化特征向量。`
              }
            ]
          }
        ]
      }
    ]
  }
];
