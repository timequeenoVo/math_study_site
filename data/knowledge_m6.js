window.MATH_KNOWLEDGE = window.MATH_KNOWLEDGE || {};
window.MATH_KNOWLEDGE['M6'] = [
  {
    id: 'ch6-1',
    book: '数学II',
    module: 'M6',
    chapterNum: '6編 第1–2章',
    title: String.raw`排列组合与概率论（条件概率、贝叶斯、随机变量与常用分布）`,
    sections: '1. 順列・組合せ & 2. 確率 §1–§7',
    examBadge: '东大 ★★★（第6问·考纲建议战略放弃）｜东北大 ☆（不考）',
    priority: 'skip',
    linkedSubtopics: ['M6-1'],
    overview: String.raw`根据考纲策略：东北大完全不考概率统计，东大 6 选 3 已有 4～5 道重合度更高的必选模块，因此建议战略跳过；本章仍提供完整精要与例题以备按需查阅。`,
    levels: {
      basic: [
        {
          title: String.raw`条件概率、全概率公式与贝叶斯定理（条件付き確率・ベイズの定理）`,
          summary: String.raw`- 条件概率 $P(A|B)=\frac{P(A\cap B)}{P(B)}$；独立性 $P(A\cap B)=P(A)P(B)$。
- **全概率公式**：对样本空间划分 $\{B_i\}$，$P(A) = \sum_i P(B_i)P(A|B_i)$。
- **贝叶斯公式**：$P(B_k|A) = \frac{P(B_k)P(A|B_k)}{\sum_i P(B_i)P(A|B_i)}$。`,
          examTip: String.raw`若日后扩展备考东大第6问，条件概率与递推期望是最常见起手式。`,
          example: {
            q: String.raw`甲箱有 2 红 1 白球，乙箱有 1 红 2 白球。等概率任选一箱摸出一球，已知摸出的是红球，求它来自甲箱的概率。`,
            a: String.raw`设 $B_1,B_2$ 为选甲、乙箱，$A$ 为摸出红球。则 $P(B_1)=P(B_2)=\frac{1}{2}$，$P(A|B_1)=\frac{2}{3},\; P(A|B_2)=\frac{1}{3}$。
由贝叶斯公式：$P(B_1|A) = \frac{\frac{1}{2}\cdot\frac{2}{3}}{\frac{1}{2}\cdot\frac{2}{3}+\frac{1}{2}\cdot\frac{1}{3}} = \frac{2}{3}$。`
          }
        }
      ],
      standard: [
        {
          title: String.raw`期望、方差与六大核心概率分布（期待値・分散・主要確率分布）`,
          summary: String.raw`方差速算公式 $V(X)=E[X^2]-(E[X])^2$。六大分布：
- **二项分布** $B(n,p)$：$E=np,\; V=np(1-p)$；
- **泊松分布** $\operatorname{Po}(\lambda)$：$P(X=k)=\frac{\lambda^k e^{-\lambda}}{k!}$，$E=V=\lambda$；
- **几何分布** $\operatorname{Geo}(p)$：$E=1/p,\; V=(1-p)/p^2$；
- **指数分布** $\operatorname{Exp}(\lambda)$：$f(x)=\lambda e^{-\lambda x}\;(x\ge 0)$，$E=1/\lambda,\; V=1/\lambda^2$（无记忆性）；
- **正态分布** $N(\mu,\sigma^2)$：线性组合仍服从正态分布。`,
          examTip: String.raw`记住“独立随机变量之和的方差等于方差之和”，且期望的线性性 $E[X+Y]=E[X]+E[Y]$ **无需独立性**！`,
          example: {
            q: String.raw`设 $X\sim\operatorname{Po}(\lambda)$，计算 $E[X]$ 与 $E[X(X-1)]$ 并求方差 $V(X)$。`,
            a: String.raw`$$E[X] = \sum_{k=1}^{\infty} k\frac{\lambda^k e^{-\lambda}}{k!} = \lambda e^{-\lambda}\sum_{k=1}^{\infty}\frac{\lambda^{k-1}}{(k-1)!} = \lambda.$$
$$E[X(X-1)] = \sum_{k=2}^{\infty} k(k-1)\frac{\lambda^k e^{-\lambda}}{k!} = \lambda^2 e^{-\lambda}\sum_{k=2}^{\infty}\frac{\lambda^{k-2}}{(k-2)!} = \lambda^2.$$
故 $E[X^2] = E[X(X-1)] + E[X] = \lambda^2 + \lambda$，方差 $V(X) = (\lambda^2+\lambda)-\lambda^2 = \lambda$。`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`概率母函数与特征函数（確率母関数・特性関数）`,
          summary: String.raw`- 离散随机变量**概率母函数**：$G_X(s)=E[s^X]$，满足 $G'(1)=E[X]$，$G''(1)=E[X(X-1)]$。
- **特征函数**：$\phi_X(t)=E[e^{itX}]$（即概率密度的傅里叶变换！）。独立随机变量之和的特征函数等于乘积：$\phi_{X+Y}(t)=\phi_X(t)\phi_Y(t)$。`,
          examTip: String.raw`用特征函数证明独立正态/泊松变量之和的可加性，只需两行乘法！`,
          example: {
            q: String.raw`设独立随机变量 $X\sim\operatorname{Po}(\lambda_1),\; Y\sim\operatorname{Po}(\lambda_2)$，用特征函数证明 $X+Y\sim\operatorname{Po}(\lambda_1+\lambda_2)$。`,
            a: String.raw`计算泊松分布特征函数：
$$\phi_X(t) = \sum_{k=0}^{\infty} e^{itk}\frac{\lambda_1^k e^{-\lambda_1}}{k!} = \exp\bigl(\lambda_1(e^{it}-1)\bigr).$$
因 $X,Y$ 独立，$\phi_{X+Y}(t) = \phi_X(t)\phi_Y(t) = \exp\bigl((\lambda_1+\lambda_2)(e^{it}-1)\bigr)$，由特征函数唯一性即知 $X+Y\sim\operatorname{Po}(\lambda_1+\lambda_2)$。`
          }
        }
      ]
    }
  },
  {
    id: 'ch6-2',
    book: '数学II',
    module: 'M6',
    chapterNum: '6編 第3–4章',
    title: String.raw`数理统计与随机过程（中心极限定理、极大似然估计与马尔可夫链）`,
    sections: '3. 統計 & 4. 確率過程',
    examBadge: '东大 ★★★（第6问·建议战略放弃）｜东北大 ☆',
    priority: 'skip',
    linkedSubtopics: ['M6-2'],
    overview: String.raw`涵盖大数定律、中心极限定理、极大似然估计以及东大第6问近年偏爱的马尔可夫链平稳分布与首达期望递推。`,
    levels: {
      basic: [
        {
          title: String.raw`切比雪夫不等式、大数定律与中心极限定理（大数の法則・中心極限定理）`,
          summary: String.raw`- **切比雪夫不等式**：$P(|X-\mu|\ge \varepsilon) \le \frac{\sigma^2}{\varepsilon^2}$。
- **中心极限定理**：i.i.d. 序列 $X_1,\dots,X_n$（均值 $\mu$、方差 $\sigma^2$），标准化样本均值 $\frac{\bar{X}_n-\mu}{\sigma/\sqrt{n}} \xrightarrow{d} N(0,1)$。`,
          examTip: String.raw`样本方差 $S^2 = \frac{1}{n-1}\sum(X_i-\bar{X})^2$ 除以 $n-1$ 才是总体方差 $\sigma^2$ 的无偏估计量。`,
          example: {
            q: String.raw`证明：对独立同分布样本 $X_1,\dots,X_n$（方差 $\sigma^2$），样本均值 $\bar{X}_n$ 的方差为 $\frac{\sigma^2}{n}$，并由切比雪夫不等式推弱大数定律。`,
            a: String.raw`$$V(\bar{X}_n) = \frac{1}{n^2}\sum_{i=1}^{n} V(X_i) = \frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n}.$$
由切比雪夫不等式，对任意 $\varepsilon>0$，$P(|\bar{X}_n-\mu|\ge\varepsilon) \le \frac{\sigma^2}{n\varepsilon^2} \xrightarrow{n\to\infty} 0$，即弱大数定律成立。`
          }
        }
      ],
      standard: [
        {
          title: String.raw`极大似然估计（最尤推定法 MLE）`,
          summary: String.raw`给定独立样本 $x_1,\dots,x_n$，似然函数 $L(\theta)=\prod_{i=1}^{n} f(x_i;\theta)$。
取对数似然 $\ell(\theta)=\ln L(\theta)$，解 $\frac{d\ell}{d\theta}=0$ 即得极大似然估计量 $\hat{\theta}_{\text{MLE}}$。`,
          examTip: String.raw`对数似然化乘积为求和，求导极其清爽；若参数出现在支撑集边界（如均匀分布 $U(0,\theta)$），不能求导，直接看单调性得 $\hat{\theta}=\max x_i$！`,
          example: {
            q: String.raw`设 $x_1,\dots,x_n$ 是来自指数分布 $f(x;\lambda)=\lambda e^{-\lambda x}\;(x\ge 0)$ 的独立样本，求 $\lambda$ 的极大似然估计。`,
            a: String.raw`对数似然函数 $\ell(\lambda) = n\ln\lambda - \lambda\sum_{i=1}^{n} x_i$。
令 $\ell'(\lambda) = \frac{n}{\lambda} - \sum_{i=1}^{n} x_i = 0$，解得 $\hat{\lambda}_{\text{MLE}} = \frac{n}{\sum x_i} = \frac{1}{\bar{x}}$。`
          }
        }
      ],
      advanced: [
        {
          title: String.raw`离散马尔可夫链与平稳分布（マルコフ連鎖・定常分布）`,
          summary: String.raw`设转移概率矩阵 $P=(p_{ij})$（每行之和为 $1$），状态分布行向量 $\pi^{(n+1)}=\pi^{(n)}P$：
- **平稳分布**：满足 $\pi P = \pi$ 且 $\sum_i \pi_i = 1$（本质是 $P^{\mathsf T}$ 对应特征值 $1$ 的归一化特征向量！）。
- **$n$ 步转移概率**：$P^n$（直接与模块 1 的矩阵对角化联动！）。`,
          examTip: String.raw`发现了吗？马尔可夫链 $P^n$ 其实就是线性代数特征值对角化的完美应用，且随机矩阵必有特征值 $\lambda=1$！`,
          example: {
            q: String.raw`求两状态马尔可夫链 $P=\begin{pmatrix}0.7 & 0.3\\ 0.4 & 0.6\end{pmatrix}$ 的平稳分布 $\pi=(\pi_1,\pi_2)$。`,
            a: String.raw`由 $\pi P = \pi$ 得 $0.7\pi_1 + 0.4\pi_2 = \pi_1 \implies 0.3\pi_1 = 0.4\pi_2 \implies \pi_1 = \frac{4}{3}\pi_2$。
结合归一化条件 $\pi_1+\pi_2=1$，解得平稳分布 $\pi = \left(\frac{4}{7},\; \frac{3}{7}\right)$。`
          }
        }
      ]
    }
  }
];
