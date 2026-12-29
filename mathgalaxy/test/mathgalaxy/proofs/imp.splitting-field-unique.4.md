# 选定一对对应的根，延拓后对余因子归纳
`imp.splitting-field-unique` · 推出 · strong 边 · 根 `../`

`lem.isomorphism-extension` 同构延拓 + `thm.poly-ufd` K[x] 是唯一分解整环 + `thm.factor-theorem` 因式定理与根 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `prop.generated-field-iterated` 多个元素生成域的逐步构造 → `thm.splitting-field-unique` 分裂域的唯一性

由乘积次数公式得 $\deg h=n-1$，归纳假设将 $\sigma_1$ 延拓为 $K\to K'$ 的同构。选择不同的对应根可能给出不同的同构。

> 结论：设 $0\ne f\in F[x]$。域同构 $\sigma:F\to F'$ 可延拓为 $f$ 与 $f^\sigma$ 的分裂域之间的同构 $K\to K'$。取 $\sigma$ 为恒等映射，便知 $f$ 在 $F$ 上的任意两个分裂域 $F$-同构。延拓本身不必唯一。
