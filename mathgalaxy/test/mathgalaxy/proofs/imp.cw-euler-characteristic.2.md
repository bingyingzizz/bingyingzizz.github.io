# 用穿孔胞腔覆盖计算逐次粘接的贡献
`imp.cw-euler-characteristic` · 推出 · strong 边 · 根 `../`

`def.cw-complex` CW 复形 + `prop.homology-path-components` 同调的分支直和 + `prop.point-homology` 一点的奇异同调 + `prop.abelian-group-rank-sum` 直和与挠群的秩 + `prop.mv-euler-additivity` 开覆盖下的 Euler 示性数 + `thm.homotopy-invariance` 同伦不变性 + `thm.sphere-homology` 球面的同调 + `thm.quotient-product` 商映射与局部紧空间作积 → `thm.cw-euler-characteristic` 胞腔 Euler 公式

**添一个胞腔。** 按维数依次粘接，设 $Y=A\cup_\varphi D^m$，$m\ge1$。取 $U$ 为删去新圆盘中心后的空间，$V$ 为新开胞腔。它们在粘接前的原像都开，故构成开覆盖。$V$ 可缩，$U\cap V$ 是穿孔开圆盘，径向收缩到半径 $1/2$ 的球面。$U$ 在 $A$ 上固定，在穿孔闭圆盘上沿半径将 $r$ 变为 $(1-t)r+t$，终点按粘贴映射落到 $A$。这给出到 $A$ 的形变收缩。为检验连续性，先将粘接商映射限制在 $U$ 的原像上。因 $U$ 开，限制

> 续见 proofs/imp.cw-euler-characteristic.3.md
