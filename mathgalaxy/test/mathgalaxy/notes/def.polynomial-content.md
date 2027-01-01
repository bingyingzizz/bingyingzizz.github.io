# 多项式的容度与本原多项式　`def.polynomial-content`　·　说明
根 `../`

容度只确定到相伴。提出容度与清分母的步骤见 `prop.primitive-normalization`。本原多项式和域扩张的本原元是不同概念。

一般 gcd 整环中，两元素的最大公因子存在；对非空的有限系数列迭代取最大公因子，即得全体系数的最大公因子；若系数全为零，则取零。唯一分解整环是 gcd 整环的一种情形，见 `prop.ufd-gcd`。这里的定义无需唯一分解；按不可约因子的指数求容度的做法及现有 `lem.gauss-content`、`prop.primitive-normalization` 中的证明仍保留各自的唯一分解整环前提。
