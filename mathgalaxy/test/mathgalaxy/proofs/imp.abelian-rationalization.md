# 将模局部化的张量积公式用于整数环
`imp.abelian-rationalization` · 推出 · strong 边 · 根 `../`

`prop.zmod-is-ab` Z-模就是阿贝尔群 + `thm.int-ring` ℤ 是交换整环 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `thm.rat-ordered-field` ℚ 是有序域 + `prop.module-localization-tensor` 模局部化与标量扩张 → `prop.abelian-rationalization` 阿贝尔群的有理化

阿贝尔群和群同态分别对应整数模和整数线性映射。整数环是整环，故 $S$ 含 $1$ 且对乘法封闭。由分式域的构造，$m/s=n/t$ 当且仅当 $mt=ns$。由 `thm.rat-ordered-field` 及有理数的构造，这就是有理数的相等条件，每个有理数都可如此表示，通分相加和分子分母分别相乘的规则也相同，故此识别为域同构。由模局部化的张量积描述，取 $R=\mathbb Z$ 即得所列同构。任一群同态 $f:A\to B$ 在两侧都把该式右端变为 $mf(a)/s$，故此同构自然。
