# 每次添入一个根并降低余因子的次数
`imp.splitting-field-exists` · 推出 · strong 边 · 根 `../`

`lem.adjoin-root` 添入一个根的次数上界 + `thm.factor-theorem` 因式定理与根 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `thm.tower-degree` 有限扩张的塔式次数公式 + `prop.generated-field-iterated` 多个元素生成域的逐步构造 + `def.factorial` 阶乘 → `thm.splitting-field-exists` 分裂域的存在性

对 $n=\deg f$ 归纳。若 $n=0$，取 $K=F$，次数为 $1=0!$。

设 $n\ge1$。由添根引理，存在 $F_1=F(\alpha)$ 使 $f(\alpha)=0$ 且 $[F_1:F]\le n$。由因式定理，在 $F_1[x]$ 中有 $f=(x-\alpha)h$，由乘积次数公式得 $\deg h=n-1$。

> 续见 proofs/imp.splitting-field-exists.2.md
