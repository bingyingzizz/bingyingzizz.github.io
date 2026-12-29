# 在预层中逐点验证公理，再施左正合的反射
`imp.lex-reflection-topos` · 推出 · strong 边 · 根 `../`

`prop.reflective-limits` 反射子范畴里的极限 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `lem.yoneda` 米田引理 + `def.topos` 拓扑斯 + `def.generator` 生成元集 + `def.universal-colimit` 万有余极限 + `def.disjoint-coproduct` 不交余积 + `def.universal-effective-equivalence` 万有有效等价关系 + `def.effective-equivalence` 有效等价关系 → `prop.lex-reflection-topos` 预层范畴的左正合反射与拓扑斯公理

小范畴上的预层范畴局部小，故它的满子范畴 $\mathcal T$ 也局部小。由 `thm.presheaf-limits-colimits` 和 `prop.reflective-limits`，$\mathcal T$ 有有限极限与小余极限。前者由含入保持，后者在预层中算完再施 $a$。由伴随与 `lem.yoneda`，
$$\operatorname{Hom}_{\mathcal T}(a h_c,X)\simeq(iX)(c).$$
不同自然变换必在某个对象的某个元素上不同，故全体 $a h_c$ 满足 `def.generator` 的条件，构成小生成元集。

> 续见 proofs/imp.lex-reflection-topos.2.md
