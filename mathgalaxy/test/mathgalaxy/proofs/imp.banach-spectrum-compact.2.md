# Neumann 展开与 Liouville 定理排除空谱
`imp.banach-spectrum-compact` · 推出 · strong 边 · 根 `../`

`thm.banach-algebra-neumann` Banach 代数的 Neumann 级数 + `thm.complex-power-series-derivative` 复幂级数的逐项求导 + `prop.bidouble-isometry` 到二次对偶的自然映射保范 + `thm.liouville` Liouville 定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.banach-spectrum-compact` Banach 代数的谱非空且紧

若 $|\lambda|>\|a\|$，再次应用 Neumann 级数于 $a/\lambda$，得
$$R(\lambda)=\lambda^{-1}(1-a/\lambda)^{-1},\qquad
\|R(\lambda)\|\le\frac{1}{|\lambda|-\|a\|}.$$
故谱是闭且有界的复平面子集，由 `cor.heine-borel` 紧。

若谱为空，则对每个 $\varphi\in\mathcal A^*$，$\varphi(R(\lambda))$ 是整函数，在无穷远趋零，在任何固定闭圆盘上又由连续性有界。`thm.liouville` 迫使它恒为零。由 `prop.bidouble-isometry`，连续线性泛函分离 $\mathcal A$ 中的点，故 $R(\lambda)=0$。这与 $(\lambda1-a)R(\lambda)=1\ne0$ 矛盾，因此谱非空。
