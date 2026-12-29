# 减去有限个主部并应用 Liouville 定理
`imp.sphere-meromorphic-rational` · 推出 · strong 边 · 根 `../`

`prop.meromorphic-quotient` 亚纯函数的局部商表示 + `prop.extended-plane-compact` 扩充复平面是紧的 + `prop.laurent-singularity` Laurent 主部判别孤立奇点 + `thm.liouville` Liouville 定理 → `prop.sphere-meromorphic-rational` Riemann 球面上的亚纯函数恰为有理函数

有限点处有理函数已有局部商表示。在无穷远处代入 $z=1/w$，再同乘充分高次的 $w$，仍是多项式之商。

反过来，若球面上有无穷多个极点，取互异极点的收敛子列就与极点无聚点矛盾。对每个有限极点 $a$ 减去其 Laurent 主部。这些主部是 $1/(z-a)$ 的无常数项多项式，在无穷远处全纯且为零。再减去无穷远处关于 $w$ 的主部，即 $z$ 的多项式。所得函数在所有有限点全纯，在无穷远处也全纯，因而在大圆外有界，在闭圆盘上由连续性有界。由 Liouville 定理它是常数。加回有限个主部即得有理函数。
