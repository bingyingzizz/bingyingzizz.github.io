# 比较局部重数，再取逆映射差商
`imp.univalent-inverse` · 推出 · strong 边 · 根 `../`

`thm.open-mapping` 开映射定理 + `prop.zero-isolated` 零点的孤立性与阶 + `thm.rouche` Rouché 定理 + `thm.evt` 最值定理 → `prop.univalent-inverse` 全纯单射到像上双全纯

任取 $z_0\in U$，令 $F(z)=f(z)-f(z_0)$。由 `prop.zero-isolated`，局部有 $F(z)=(z-z_0)^m g(z)$，其中 $m\ge1$ 且 $g(z_0)\ne0$。由于
$$F'(z)=(z-z_0)^{m-1}\bigl(mg(z)+(z-z_0)g'(z)\bigr),$$
括号在中心非零。取充分小的闭圆盘，使 $F$ 与 $F'$ 在去心盘及边界上都不为零。由 `thm.evt`，边界上 $|F|$ 的最小值 $\delta$ 为正。

取 $0<|w|<\delta$。由 `thm.rouche`，$F-w$ 在盘内有 $m$ 个零点，按重数计。这些点不在中心，导数都非零，故都是单零点。单射性迫使 $m=1$，即 $f'(z_0)\ne0$。

> 续见 proofs/imp.univalent-inverse.2.md
