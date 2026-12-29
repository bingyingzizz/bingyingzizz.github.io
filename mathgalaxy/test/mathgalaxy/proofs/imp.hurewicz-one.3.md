# 在每条奇异边两端接上通往基点的道路，构造逆同态
`imp.hurewicz-one` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `prop.pi1-group` π₁ 是群 + `lem.path-product` 道路拼接的算律 + `def.singular-homology` 奇异同调群 + `def.path-connected` 道路连通 + `prop.abelianization` 交换化 → `thm.hurewicz-one` 一维 Hurewicz 定理

**从链返回。** 由 `def.path-connected`，每一点都可由基点经道路到达。用选择公理为每一点 $x$ 取从 $x_0$ 到 $x$ 的道路 $p_x$，其中 $p_{x_0}$ 取常值。将奇异边 $a:x\to y$ 送到闭道路 $p_x*a*\bar p_y$ 在 $G^{\mathrm{ab}}$ 中的类，按整数线性延拓为 $T$。对奇异三角形的有向边 $a_{ij}$，在标准三角形内由折线到直线作固定端点的线性同伦，再与该奇异三角形复合，得到 $a_{01}*a_{12}\simeq_p a_{02}$。拼接对应的两条闭道路时中间的反向道路与正向道路抵消，故 $T(a_{01})+T(a_{12})=T(a_{02})$。于是 $T$ 消去所有边界，限制到闭链后给出 

> 续见 proofs/imp.hurewicz-one.4.md
