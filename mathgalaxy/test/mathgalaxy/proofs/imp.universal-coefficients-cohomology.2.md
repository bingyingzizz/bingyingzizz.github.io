# 限制到闭链并用自由消解识别 Ext 核
`imp.universal-coefficients-cohomology` · 推出 · strong 边 · 根 `../`

`def.cochain-complex` 上链复形 + `def.cohomology` 同调 + `def.pid` 主理想整环 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `thm.ext-balanced` 扩展群的双边算法 + `ax.choice` 选择公理 + `def.resolution` 消解 → `thm.universal-coefficients-cohomology` 上同调万有系数定理

由上列分裂可选投影 $p_n:C_n\to Z_n$，于是每个 $\varphi:H_n(C)\to A$ 可延拓为 $\varphi q_np_n$，其中 $q_n:Z_n\to H_n(C)$ 为商映射。这个延拓是闭上链，因为它消去 $B_n$；限制恰为 $\varphi$。故 $\rho$ 满射，并且这一选择给出线性截面。

> 续见 proofs/imp.universal-coefficients-cohomology.3.md
