# 对可数余积的递减尾部取极限
`imp.ab5-dual-zero` · 推出 · strong 边 · 根 `../`

`def.ab-axioms` Grothendieck 的 AB 公理 + `def.abelian-category` 阿贝尔范畴 + `def.product` 积 / 余积 + `def.limit` 极限/余极限 + `def.cat-equivalence` 范畴等价 → `prop.ab5-dual-zero` AB5 与其对偶同时成立的情形

任取 $X$，写 $S=\bigoplus_{i\ge0}X$，前 $n$ 项之和为 $F_n$，其余项之和为 $T_n$。每个 $T_n$ 是投影 $S\to F_n$ 的核。取 $L=\varprojlim_n T_n$，各腿复合含入得到同一个单态射 $L\to S$，因为这些腿共同为单。故 $L\cap F_n=0$。由 AB5 对正合列 $0\to F_n\to S\to S/F_n\to0$ 取滤过余极限，因 $\varinjlim F_n=S$（余积泛性质），得 $\varinjlim S/F_n=0$。每个 $L\to S/F_n$ 单，故再次用 AB5 得 $L=0$。

另一方面，各 $T_n\to X$ 在每个分量上取恒等，形成到常图的相容满态射族。由 AB5*，$L\to X$ 满，故 $X=0$。所有对象都是零对象，任意两对象间恰有一个态射，因而等价于零范畴。
