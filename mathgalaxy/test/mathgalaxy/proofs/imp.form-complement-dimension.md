# 把正交补送到对偶空间中的零化子
`imp.form-complement-dimension` · 推出 · strong 边 · 根 `../`

`prop.annihilator-dimension` 零化子的维数与二重零化子 + `cor.linear-full-rank` 秩与单满射判据 + `prop.dual-basis-expansion` 对偶基展开与对偶空间的维数 + `prop.alternating-sign` 交错性与置换变号 → `prop.form-complement-dimension` 正交补的维数与二重正交补

由非退化性，$b:V\to V^\ast,\ v\mapsto\beta(v,-)$ 是单射。由对偶基展开，对偶空间 $V^\ast$ 与 $V$ 同维，秩与单满射判据给出 $b$ 是同构。正交补恰是零化子 $W^0$ 在 $b$ 下的原像，故由零化子的维数公式得第一式。

对称性或交错性与置换变号保证正交关系可交换方向，因而 $W$ 包含在二重正交补中。使用两次第一式知二者同维，故相等。
