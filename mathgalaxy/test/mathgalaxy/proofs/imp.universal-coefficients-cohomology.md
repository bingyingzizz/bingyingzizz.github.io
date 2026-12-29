# 限制到闭链并用自由消解识别 Ext 核
`imp.universal-coefficients-cohomology` · 推出 · strong 边 · 根 `../`

`def.cochain-complex` 上链复形 + `def.cohomology` 同调 + `def.pid` 主理想整环 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `thm.ext-balanced` 扩展群的双边算法 + `ax.choice` 选择公理 + `def.resolution` 消解 → `thm.universal-coefficients-cohomology` 上同调万有系数定理

记 $Z_i=\ker d_i$、$B_i=\operatorname{im}d_{i+1}\subseteq Z_i$。由 `thm.pid-free-submodule`，主理想整环上自由模的子模自由，故所有 $Z_i,B_i$ 都自由。选取 $B_{i-1}$ 的基并为每个基元选择在 $C_i$ 中的提升，得到分裂
$$0\to Z_i\to C_i\xrightarrow{d_i}B_{i-1}\to0.$$
第 $n$ 次闭上链 $f:C_n\to A$ 恰为消去 $B_n$ 的同态；其限制于 $Z_n$ 唯一经过 $H_n(C)=Z_n/B_n$。上边界 $h\circ d_n$ 在 $Z_n$ 上为零，所以限制给出良定义映射 $\rho:H^n(\operatorname{Hom}_R(C_\bullet,A))\to\operatorname{Hom}_R(H_n(C),A)$。

> 续见 proofs/imp.universal-coefficients-cohomology.2.md
