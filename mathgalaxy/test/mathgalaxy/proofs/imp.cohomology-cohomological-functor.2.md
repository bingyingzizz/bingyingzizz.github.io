# 把锥短正合列的连接同态识别为原映射诱导的态射
`imp.cohomology-cohomological-functor` · 推出 · strong 边 · 根 `../`

`prop.cohomology-on-homotopy` 上同调的加法性 + `def.cohomological-functor` 上同调函子 + `def.distinguished-triangle` 导出三角 + `def.mapping-cone` 映射锥 + `thm.long-exact` 长正合列 + `prop.cohomological-functor-sequence` 三角的长正合列 → `cor.cohomology-cohomological-functor` 导出三角的上同调长列

含入 $\iota$ 与投影 $\pi$ 给出复形的短正合列 $0\to Y\to M(u)\to X[1]\to0$。由 `thm.long-exact` 得正合段
$$H^{n-1}(X[1])\xrightarrow{\ \delta\ }H^n(Y)\xrightarrow{H^n(\iota)}H^n(M(u)).$$
平移只改变微分的符号，所以 $Z^{n-1}(X[1])=Z^n(X)$，$H^{n-1}(X[1])=H^n(X)$。

> 续见 proofs/imp.cohomology-cohomological-functor.3.md
