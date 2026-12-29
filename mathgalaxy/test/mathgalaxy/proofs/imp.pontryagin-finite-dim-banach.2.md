# 在原点附近取辐角，再由倍乘延拓
`imp.pontryagin-finite-dim-banach` · 推出 · strong 边 · 根 `../`

`def.pontryagin-dual` Pontryagin 对偶 + `def.compact-open-topology` 紧开拓扑 + `thm.norm-equiv-finite-dim` 有限维范数等价 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.topological-group-translations` 拓扑群的平移是同胚 + `prop.circle-group-quotient` 圆群的指数商表示 → `prop.pontryagin-finite-dim-banach` 有限维实空间的 Pontryagin 对偶

对每个 $x$，取足够大的正整数 $n$，定义 $\ell(x)=n a(x/n)$。比较两个可用的整数 $n,m$ 时，在球内沿线段把 $x/(nm)$ 连加 $m$ 次或 $n$ 次，得到同一个值 $nm a(x/(nm))$。对 $x,y,x+y$ 取共同的 $n$，可知 $\ell$ 可加。它在 $B$ 上等于 $a$，因而连续，并由有理齐次性和连续性得到实线性。显然 $\chi(x)=e^{2\pi i\ell(x)}$。两种提升之差线性且只取整数值，故为零。

> 续见 proofs/imp.pontryagin-finite-dim-banach.3.md
