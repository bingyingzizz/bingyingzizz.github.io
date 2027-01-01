# 把加法等式写成两箭头相等
`imp.internal-hom-representation` · 推出 · strong 边 · 根 `../`

`prop.topos-cartesian-closed` Grothendieck 拓扑斯是笛卡尔闭范畴 + `def.equalizer` 等化子 / 余等化子 + `def.internal-hom` 内 Hom + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `thm.giraud` Giraud 定理 + `lem.yoneda` 米田引理 → `prop.internal-hom-representation` 内 Hom 的等化子构造与自由源公式

由 `prop.topos-cartesian-closed`，两指数对象存在。把求值映射分别与 $M$ 的加法以及 $N$ 的加法复合，再作指数转置，得到题中两箭头。由 `def.equalizer`，从 $X$ 到等化子的箭头就是在第二变量上可加的映射 $X\times M\to N$。这里的变量表示从同一个测试对象出发的箭头，无须假设整体截面能区分态射。

> 续见 proofs/imp.internal-hom-representation.2.md
