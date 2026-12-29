# 把锥短正合列的连接同态识别为原映射诱导的态射
`imp.cohomology-cohomological-functor` · 推出 · strong 边 · 根 `../`

`prop.cohomology-on-homotopy` 上同调的加法性 + `def.cohomological-functor` 上同调函子 + `def.distinguished-triangle` 导出三角 + `def.mapping-cone` 映射锥 + `thm.long-exact` 长正合列 + `prop.cohomological-functor-sequence` 三角的长正合列 → `cor.cohomology-cohomological-functor` 导出三角的上同调长列

由 `prop.cohomology-on-homotopy`，$H^n$ 是 $\mathbf K(\mathcal A)$ 上的加法函子。它把同构送到同构，故按 `def.distinguished-triangle` 与 `def.cohomological-functor`，只需对锥三角 $X\xrightarrow uY\xrightarrow\iota M(u)\xrightarrow\pi X[1]$ 验证 $H^n(X)\to H^n(Y)\to H^n(M(u))$ 在中项正合。

> 续见 proofs/imp.cohomology-cohomological-functor.2.md
