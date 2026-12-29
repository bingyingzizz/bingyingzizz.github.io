# 半开区间缩向单点并取有限全变差
`imp.nbv-atom` · 推出 · strong 边 · 根 `../`

`thm.borel-measure-nbv` 测度与规范有界变差函数的一一对应 + `prop.total-variation-basics` 全变差的基本性质 + `def.measure-total-variation` 测度的全变差 + `prop.measure-basic` 测度的基本性质 → `prop.nbv-atom` 规范有界变差函数的跳跃与复测度的单点质量

单点的可测划分至多有一个非空部分，所以按全变差定义，$|\mu_F|(\{x\})=|\mu_F(\{x\})|$。由于 $F$ 右连续且左极限存在，它在 $x$ 连续当且仅当 $F(x)=F(x^-)$。逐点应用第一式即得判别。
