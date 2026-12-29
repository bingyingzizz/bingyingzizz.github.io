# 逐次应用相邻项正合判据
`imp.k-acyclic-acyclic` · 推出 · strong 边 · 根 `../`

`prop.k-bounded-implies-exact` 相邻两条 K-有界 推出 正合 + `def.k-bounded-exact` K-有界正合 → `cor.k-acyclic-acyclic` K-有界零调 推出 零调

由 `def.k-bounded-exact` 中有界零调的定义，对任意整数 $n$，复形在 $M^{n-1}$ 和 $M^n$ 两处均 $K$-有界正合。由 `prop.k-bounded-implies-exact` 得 $\ker d^n=\operatorname{im}d^{n-1}$。故各次上同调均为零。
