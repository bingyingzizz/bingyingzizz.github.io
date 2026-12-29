# 只有顶点数的修正项进入交错和
`dep.eulerchar-riemannhurwitz` · 推出 · strong 边 · 根 `../`

`prop.branched-cover-triangulation` 分支覆盖下的适配剖分 + `prop.branched-cover-degree` 分支覆盖的次数与纤维重数 + `thm.euler-characteristic` Euler 示性数 + `prop.eulerchar-genus` Euler 示性数与亏格 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.homotopy-invariance` 同伦不变性 + `def.topological-orientability` 拓扑可定向性 + `def.riemann-surface` Riemann 曲面 → `thm.riemann-hurwitz` Riemann–Hurwitz 公式

**提升计数。** 取分支覆盖的适配剖分，记底剖分的单形数为 $a_j$。正维单形各有 $d$ 个提升。由纤维重数公式，对每个顶点 $r$ 有
$$\#p^{-1}(r)=d-\sum_{p(q)=r}(e_q-1).$$
所有分歧点的像都是底顶点，故上方顶点数正好为 $da_0-R$。按剖分计算 Euler 示性数得
$$\chi(Y)=(da_0-R)+d\sum_{j\ge1}(-1)^j a_j=d\chi(X)-R.$$

> 续见 proofs/dep.eulerchar-riemannhurwitz.2.md
