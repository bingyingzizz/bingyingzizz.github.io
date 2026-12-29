# Bolzano–Weierstrass + 紧的三个等价刻画 $\implies$ Heine–Borel
`imp.bw-heineborel` · 推出 · strong 边 · 根 `../`

`thm.bolzano-weierstrass` Bolzano–Weierstrass 定理 + `thm.metric-compact-equiv` 紧的三个等价刻画 + `prop.compact-subset-closed` 紧子集是闭的 + `def.compact` 紧 → `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ）

**($\implies$)** 设 $K$ 紧。空集闭且有界，以下设 $K$ 非空。紧集在度量空间里总是闭的（见「紧子集是闭的」）。开球 $B(0, k)$（$k = 1, 2, \ldots$）的并是整个 $\mathbb{R}^{n}$，因而覆盖 $K$。由紧的定义，可取有限子覆盖。若 $K$ 为空集则已显然。以下设 $K$ 非空。这些球随半径递增而嵌套，故 $K \subseteq B(0, k_0)$，其中 

> 续见 proofs/imp.bw-heineborel.3.md
