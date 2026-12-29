# 在每条奇异边两端接上通往基点的道路，构造逆同态
`imp.hurewicz-one` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `prop.pi1-group` π₁ 是群 + `lem.path-product` 道路拼接的算律 + `def.singular-homology` 奇异同调群 + `def.path-connected` 道路连通 + `prop.abelianization` 交换化 → `thm.hurewicz-one` 一维 Hurewicz 定理

**从道路到链。** 把 $[0,1]$ 看成标准 $1$-单形。以下 $a\equiv b$ 表示两条奇异 $1$-链之差是边界。常值道路是常值 $2$-单形的边界。把端点固定的道路同伦方形沿左下到右上的对角线剖开，两个三角形分别按「左下、右下、右上」和「左下、左上、右上」排列顶点。按 `def.singular-homology` 取两者之差的边界，对角线项抵消，剩下底边减顶边及两条常值边的差。因此道路同伦的两条道路模边界相等。

> 续见 proofs/imp.hurewicz-one.2.md
