# 限制到闭链并用自由消解识别 Ext 核
`imp.universal-coefficients-cohomology` · 推出 · strong 边 · 根 `../`

`def.cochain-complex` 上链复形 + `def.cohomology` 同调 + `def.pid` 主理想整环 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `thm.ext-balanced` 扩展群的双边算法 + `ax.choice` 选择公理 + `def.resolution` 消解 → `thm.universal-coefficients-cohomology` 上同调万有系数定理

若 $\rho([f])=0$，则 $f$ 在 $Z_n$ 上为零，故唯一形为 $\psi d_n$，$\psi:B_{n-1}\to A$。在此描述中，上边界对应从 $C_{n-1}$ 限制到 $B_{n-1}$ 的同态。因为 $Z_{n-1}$ 是 $C_{n-1}$ 的直和因子，该限制像恰等于从 $Z_{n-1}$ 限制所得的像。由 `thm.ext-balanced`，自由消解
$$0\to B_{n-1}\hookrightarrow Z_{n-1}\to H_{n-1}(C)\to0$$
表明限制映射 $\operatorname{Hom}_R(Z_{n-1},A)\to\operatorname{Hom}_R(B_{n-1},A)$ 的余核就是 $\operatorname{Ext}^1_R(H_{n-1}(C),A)$。所以该余核经 $\psi\mapsto[\psi d_n]$ 自然嵌入上同调，其像正是 $\ker\rho$。这些构造不依赖

> 续见 proofs/imp.universal-coefficients-cohomology.4.md
