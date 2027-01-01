# 在群元素基中逐个比较共轭系数
`imp.group-algebra-class-sum-basis` · 推出 · strong 边 · 根 `../`

`def.group-ring` 群环 + `def.ring-center` 环的中心 + `prop.ring-center-subring` 环的中心是交换子环 + `def.class-function` 类函数 + `def.vs` 代数基 → `prop.group-algebra-class-sum-basis` 群代数中心的类和基

标量居中；由环中心是交换子环，它在群代数中构成 $F$-子空间。群代数由群元素基线性张成，故 $z=\sum_g a_g g$ 居中，当且仅当对每个 $h\in G$ 有 $hzh^{-1}=z$。比较群元素基的系数得 $a_{hgh^{-1}}=a_g$；反之该等式使 $z$ 与每个群元素交换，从而与全部群代数元素交换。
因此居中恰等价于系数在各共轭类上恒定。每个类和 $z_C$ 属于中心；由于共轭类两两不交、非空，类和线性无关；任意中

> 续见 proofs/imp.group-algebra-class-sum-basis.2.md
