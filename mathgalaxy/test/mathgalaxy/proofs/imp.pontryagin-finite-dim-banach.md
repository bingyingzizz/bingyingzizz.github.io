# 在原点附近取辐角，再由倍乘延拓
`imp.pontryagin-finite-dim-banach` · 推出 · strong 边 · 根 `../`

`def.pontryagin-dual` Pontryagin 对偶 + `def.compact-open-topology` 紧开拓扑 + `thm.norm-equiv-finite-dim` 有限维范数等价 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.topological-group-translations` 拓扑群的平移是同胚 + `prop.circle-group-quotient` 圆群的指数商表示 → `prop.pontryagin-finite-dim-banach` 有限维实空间的 Pontryagin 对偶

设 $\chi$ 为连续特征标。由 `prop.circle-group-quotient`，单位圆上实部为正的弧与开区间 $(-1/4,1/4)$ 经指数参数化同胚。由连续性，在原点的某个开球 $B$ 内可写成 $\chi(x)=e^{2\pi i a(x)}$，其中 $a$ 连续且 $|a(x)|<1/4$。若 $x,y,x+y\in B$，则 $a(x+y)-a(x)-a(y)$ 是绝对值小于一的整数，故为零。

> 续见 proofs/imp.pontryagin-finite-dim-banach.2.md
