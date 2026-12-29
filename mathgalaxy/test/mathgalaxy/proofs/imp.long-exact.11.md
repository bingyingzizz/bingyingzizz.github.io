# 对上链复形用两次蛇引理
`imp.long-exact` · 推出 · strong 边 · 根 `../`

`prop.complex-limits` 复形的逐项极限与余极限 + `thm.snake-lemma` 蛇引理 + `prop.cohomology-exact-sequence` 相邻上同调的正合列 + `prop.cohomology-on-homotopy` 上同调的加法性 → `thm.long-exact` 长正合列

类不变。若代表换成 $m+db$，其中 $b\in M^{n-1}$，取 $c\in L^{n-1}$ 使 $p(c)=b$，用 $x+dc$ 作提升，$d(x+dc)=dx$，所以 $y$ 不变。

> 把 $0\to\mathbb Z/2\to\mathbb Z/4\to\mathbb Z/2\to0$ 集中在零次。若它在同伦范畴中给出导出三角，则最后一箭头因次数不同只能为零。由 `prop.cohomological-functor-sequence`，从 $\mathbb Z/2[0]$ 取 Hom 可将第三项的恒等映射提升到第二项。这要求商映射有截面，但 $\mathbb Z/4$ 中被二消去的元素都映到零，矛盾。导出范畴中的结论见 `prop.exact-to-triangle`。
