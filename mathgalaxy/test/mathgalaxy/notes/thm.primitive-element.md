# 本原元定理　`thm.primitive-element`　·　说明
根 `../`

定理只断言本原元存在，不断言唯一。若 $\gamma$ 是本原元，则对任意 $c\in F$ 与 $a\in F^\times$，$a\gamma+c$ 也是本原元，因为 $\gamma=((a\gamma+c)-c)/a$。在无限基域上，`prop.primitive-element-one-separable` 说明每次把已有生成元 $\gamma_i$ 与下一个可分元 $\alpha_{i+1}$ 合并时，只有有限多个 $t\in F$ 可能使 $\gamma_i+t\alpha_{i+1}$ 不能生成这两个元素生成的域。

允许两个生成元不可分时，结论可能失效。一个反例是扩张次数为 $p^2$、每个元素却至多生成 $p$ 次扩张的有理函数域。

可分情形另有一条路线：由正规闭包和 Galois 对应得到中间域只有有限多个（`cor.separable-finite-intermediate-fields` 的补充证明），再用 `thm.simple-iff-finite-intermediate-fields` 的反向蕴含得到单扩张。
