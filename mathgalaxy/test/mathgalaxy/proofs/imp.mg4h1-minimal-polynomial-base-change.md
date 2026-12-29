# 在较大的系数域上应用求值核的整除判据
`imp.mg4h1-minimal-polynomial-base-change` · 推出 · strong 边 · 根 `../`

`thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 → `lem.minimal-polynomial-base-change` 扩大基域后的极小多项式

因 $m_{\alpha,F}\in F[X]\subseteq E[X]$ 且在 $\alpha$ 处取零，$\alpha$ 在 $E$ 上代数。由代数元的求值核判据，$m_{\alpha,E}\mid m_{\alpha,F}$。商多项式非零，由 $E[X]$ 中的乘积次数公式，$\deg m_{\alpha,E}\le\deg m_{\alpha,F}$。再用单生成代数扩张的次数等于极小多项式次数，得到所述不等式。

> 基域由 $F$ 扩大到 $E$ 后，新的极小多项式整除原来的极小多项式，所以 $[E(\alpha):E]\le[F(\alpha):F]$。
