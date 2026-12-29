# 每次添入一个根并降低余因子的次数
`imp.splitting-field-exists` · 推出 · strong 边 · 根 `../`

`lem.adjoin-root` 添入一个根的次数上界 + `thm.factor-theorem` 因式定理与根 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `thm.tower-degree` 有限扩张的塔式次数公式 + `prop.generated-field-iterated` 多个元素生成域的逐步构造 + `def.factorial` 阶乘 → `thm.splitting-field-exists` 分裂域的存在性

归纳假设给出 $h$ 在 $F_1$ 上的分裂域 $K$，满足 $[K:F_1]\le(n-1)!$。设 $S$ 为 $h$ 在 $K$ 中的根集。由生成域的逐步构造，$K=F_1(S)=F(S\cup\{\alpha\})$，所以 $K$ 恰由 $f$ 的根生成。即使 $\alpha$ 是重根，这个集合等式仍成立。

由塔式次数公式，$[K:F]=[K:F_1][F_1:F]\le (n-1)!\,n=n!$。

> 结论：每个 $n$ 次非零多项式 $f\in F[x]$ 在 $F$ 上都有分裂域 $K$，且可取 $[K:F]\le n!$。
