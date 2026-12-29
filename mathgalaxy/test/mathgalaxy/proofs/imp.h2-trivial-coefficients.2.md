# 在标准链复形上分离闭链与边界
`imp.h2-trivial-coefficients` · 推出 · strong 边 · 根 `../`

`prop.group-cohom-compute` 用标准消解计算群上同调 + `prop.coinvariants-tensor` 余不变量的张量表达 + `prop.group-homology-bar` 标准消解计算群同调 + `thm.ext-balanced` 扩展群的双边算法 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `ax.choice` 选择公理 → `prop.h2-trivial-coefficients` 平凡系数的二次群上同调

由 `ax.choice`，可为 $D$ 的每个基元同时选取提升，故 $C_2/\operatorname{im}d_3\to D$ 分裂，核为 $H_2(G,\mathbb Z)$。二次闭上链正是从该商到 $A$ 的同态，分成从核与从 $D$ 出发的两个分量。二次上边界在核上为零，在 $D$ 上恰是从 $C_1$ 限制而来的同态。后一分量取商即为 $\operatorname{Ext}^1_{\mathbb Z}(G^{\mathrm{ab}},A)$，因为 $0\to D\to C_1\to G^{\mathrm{ab}}\to0$ 是自由消解，可用 `thm.ext-balanced`。分裂依赖提升的选择。 不依赖分裂选择的是限制到闭链所得的满射 

> 续见 proofs/imp.h2-trivial-coefficients.3.md
