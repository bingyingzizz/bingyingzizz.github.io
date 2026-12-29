# 从生成元出发的所有锥构造极限
`imp.grothendieck-complete` · 推出 · strong 边 · 根 `../`

`def.grothendieck-category` Grothendieck 范畴 + `prop.generator-coproduct-epi` 生成元的余积刻画 + `def.limit` 极限/余极限 + `def.abelian-category` 阿贝尔范畴 + `def.fibered-product` 纤维积 / 纤维余积 + `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出 + `def.kernel-cokernel` 核与余核 + `def.mono` 单态射与满态射 + `def.product` 积 / 余积 → `prop.grothendieck-complete` Grothendieck 范畴的完备性

设 $G$ 为生成元，$D$ 为小图。从 $G$ 到 $D$ 的所有锥组成集合（各腿取自一族小 Hom 集）。按此集合取 $G$ 的余积 $S$，得到锥 $p_i:S\to D_i$。再取所有满足每个 $p_i u=0$ 的 $u:G\to S$ 的余积映射，令 $q:S\to L$ 为其余核。于是 $p_i=l_iq$ 给出 $L$ 上的锥。任何被全部 $p_i$ 消去的映射也被 $q$ 消去，因为其源可由若干 $G$ 的余积满射覆盖。

> 续见 proofs/imp.grothendieck-complete.2.md
