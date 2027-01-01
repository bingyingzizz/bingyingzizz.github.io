# 把加法等式写成两箭头相等
`imp.internal-hom-representation` · 推出 · strong 边 · 根 `../`

`prop.topos-cartesian-closed` Grothendieck 拓扑斯是笛卡尔闭范畴 + `def.equalizer` 等化子 / 余等化子 + `def.internal-hom` 内 Hom + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `thm.giraud` Giraud 定理 + `lem.yoneda` 米田引理 → `prop.internal-hom-representation` 内 Hom 的等化子构造与自由源公式

这种参数化映射在逐点加法与取负下封闭，因为 $N$ 交换，零映射也满足条件。因而等化子继承阿贝尔群结构。交换变量并转置，得到从 $M$ 到 $N^X$ 的同态；反向转置恢复原映射。这个对应对 $X$ 自然，正是 `def.internal-hom` 的要求。令 $X=\mathbf1$ 得底集合的整体截面及其诱导阿贝尔群结构的公式。

> 续见 proofs/imp.internal-hom-representation.3.md
