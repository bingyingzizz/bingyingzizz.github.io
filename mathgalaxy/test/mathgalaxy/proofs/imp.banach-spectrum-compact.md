# Neumann 展开与 Liouville 定理排除空谱
`imp.banach-spectrum-compact` · 推出 · strong 边 · 根 `../`

`thm.banach-algebra-neumann` Banach 代数的 Neumann 级数 + `thm.complex-power-series-derivative` 复幂级数的逐项求导 + `prop.bidouble-isometry` 到二次对偶的自然映射保范 + `thm.liouville` Liouville 定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.banach-spectrum-compact` Banach 代数的谱非空且紧

记预解函数 $R(\lambda)=(\lambda1-a)^{-1}$。若 $\lambda_0$ 在预解集，且 $|h|\|R(\lambda_0)\|<1$，则
$$(\lambda_0+h)1-a=(\lambda_0 1-a)(1+hR(\lambda_0)).$$
由 `thm.banach-algebra-neumann`，它可逆，且
$$R(\lambda_0+h)=\sum_{k=0}^{\infty}(-h)^k R(\lambda_0)^{k+1}.$$
因此预解集开，预解函数在预解集局部按范数连续。对任意连续复线性泛函 $\varphi\in\mathcal A^*$，逐项应用 $\varphi$ 得到收敛的标量幂级数；由 `thm.complex-power-series-derivative`，函数 $\varphi(R(\lambda))$ 在预解集全纯。

> 续见 proofs/imp.banach-spectrum-compact.2.md
