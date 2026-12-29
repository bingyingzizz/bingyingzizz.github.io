# 对照实化与共轭丛的特征类公式
`imp.real-complexification-classes` · 推出 · strong 边 · 根 `../`

`def.pontryagin-class` Pontryagin 类 + `prop.complexification-decomposition` 复化丛的分解 + `prop.euler-class-properties` Euler 类的基本性质 + `def.stiefel-whitney-class` Stiefel–Whitney 类 + `prop.euler-top-chern` 复定向下的顶陈类 + `thm.splitting-principle` 分裂原理 + `def.chern-class` 陈类 → `prop.real-complexification-classes` 复化丛的陈类与 Pontryagin 类

引用 Milnor–Stasheff §§14–15 中的复丛实化公式 $w_{2i}(V_{\mathbb R})=\rho_2c_i(V)$ 及共轭线丛公式 $c_1(\bar L)=-c_1(L)$。由 `prop.complexification-decomposition`，$(E_{\mathbb C})_{\mathbb R}\cong E\oplus E$，总 Stiefel–Whitney 类为 $w(E)^2$，模二平方无交叉项，取 $2i$ 次即得第一式。分裂原理把共轭线丛公式推广到 $c_j(\bar V)=(-1)^jc_j(V)$，而复化丛由标量共轭同构于其共轭丛，故奇指标项被 $2$ 消去。

> 续见 proofs/imp.real-complexification-classes.2.md
