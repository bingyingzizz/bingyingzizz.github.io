# 在每条奇异边两端接上通往基点的道路，构造逆同态
`imp.hurewicz-one` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `prop.pi1-group` π₁ 是群 + `lem.path-product` 道路拼接的算律 + `def.singular-homology` 奇异同调群 + `def.path-connected` 道路连通 + `prop.abelianization` 交换化 → `thm.hurewicz-one` 一维 Hurewicz 定理

对可拼接的 $a,b$，取仿射函数 $\Delta^2\to[0,1]$，在三个顶点处依次取 $0,1/2,1$，再接 $a*b$。所得奇异单形的边界是 $b-(a*b)+a$，故 $a*b\equiv a+b$。由 `lem.path-product`，$a*\bar a$ 道路同伦于常值道路，于是 $\bar a\equiv-a$。闭道路的边界为零，故按 `prop.pi1-group` 的乘法，$h$ 良定义且为群同态。目标交换，由 `prop.abelianization` 得到 $\bar h:G^{\mathrm{ab}}\to H_1(X;\mathbb Z)$。

> 续见 proofs/imp.hurewicz-one.3.md
