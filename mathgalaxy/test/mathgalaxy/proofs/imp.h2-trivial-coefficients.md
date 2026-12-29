# 在标准链复形上分离闭链与边界
`imp.h2-trivial-coefficients` · 推出 · strong 边 · 根 `../`

`prop.group-cohom-compute` 用标准消解计算群上同调 + `prop.coinvariants-tensor` 余不变量的张量表达 + `prop.group-homology-bar` 标准消解计算群同调 + `thm.ext-balanced` 扩展群的双边算法 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `ax.choice` 选择公理 → `prop.h2-trivial-coefficients` 平凡系数的二次群上同调

按 `prop.group-cohom-compute`，二次群上同调由等变上链计算。因 $A$ 的作用平凡，由 `prop.coinvariants-tensor`，等变的整数线性映射唯一经余不变量群 $C_n$ 分解，因此该群上同调由 $\operatorname{Hom}_{\mathbb Z}(C_\bullet,A)$ 计算。由 `prop.group-homology-bar`，$C_n$ 自由生成于 $[g_1|\ldots|g_n]$，$d_1=0$，$H_1(C)=G^{\mathrm{ab}}$、$H_2(C)=H_2(G,\mathbb Z)$。

令 $D=\operatorname{im}d_2$。它是自由阿贝尔群 $C_1$ 的子群。整数环是主理想整环，由 `thm.pid-free-submodule`，$D$ 也是自由阿贝尔群。

> 续见 proofs/imp.h2-trivial-coefficients.2.md
