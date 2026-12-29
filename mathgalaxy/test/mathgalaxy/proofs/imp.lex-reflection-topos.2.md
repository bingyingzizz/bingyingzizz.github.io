# 在预层中逐点验证公理，再施左正合的反射
`imp.lex-reflection-topos` · 推出 · strong 边 · 根 `../`

`prop.reflective-limits` 反射子范畴里的极限 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `lem.yoneda` 米田引理 + `def.topos` 拓扑斯 + `def.generator` 生成元集 + `def.universal-colimit` 万有余极限 + `def.disjoint-coproduct` 不交余积 + `def.universal-effective-equivalence` 万有有效等价关系 + `def.effective-equivalence` 有效等价关系 → `prop.lex-reflection-topos` 预层范畴的左正合反射与拓扑斯公理

给定小图 $D_j\to X$ 和 $Y\to X$，令 $P=\varinjlim_j iD_j$，带诱导箭头 $P\to iX$。预层中逐点有
$$P\times_{iX}iY\simeq\varinjlim_j(iD_j\times_{iX}iY).$$
这是因为集合在固定底上的余极限按纤维计算，拉回只对纤维重新编号。施 $a$ 并用其保拉回及 $ai\simeq1$，得到 `def.universal-colimit` 的万有性。预层余积逐点不交，$a$ 保持始对象与拉回，因而保持单态射（看自身拉回的对角线）以及不同项交为始

> 续见 proofs/imp.lex-reflection-topos.3.md
