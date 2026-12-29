# 距离函数的 Lipschitz 性、补集分支中的定半径小球
`imp.q23-runge-exhaustion` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `def.compact` 紧 + `def.connected` 连通与连通分量 → `prop.planar-runge-exhaustion` 平面开集的 Runge 穷竭

取 $K_n=\{z\in\Omega: |z|\le n,\ \operatorname{dist}(z,\mathbb{C}\setminus\Omega)\ge1/n\}$（$\Omega=\mathbb{C}$ 时 $\operatorname{dist}(z,\emptyset)=+\infty$，$K_n=\overline{B}(0,n)$）。若 $\mathbb{C}\setminus\Omega$ 非空，由三角不等式，对补集中每一点取距离再取下确界可知，到补集的距离函数是 $1$-Lipschitz 的。因此这两个非严格不等式给出闭集；把它们改成严格不等式就得到开集。全平面情形只需考虑第一个不等式。于是各集合有界且闭，由 `cor.heine-borel` 知 $K_n$ 紧。又有 $K_n\subset\operatorname{int}K_{n+1}$、$\bigcup K_n=\Omega$。

$\mathbb{C}\setminus K_n$ 的每个**有界**连通分支都含 $\mathbb{C}\setminus\Omega$ 的点，并且这样的分支只有有限个。

> 续见 proofs/imp.q23-runge-exhaustion.2.md
