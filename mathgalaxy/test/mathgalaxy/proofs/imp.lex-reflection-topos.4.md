# 在预层中逐点验证公理，再施左正合的反射
`imp.lex-reflection-topos` · 推出 · strong 边 · 根 `../`

`prop.reflective-limits` 反射子范畴里的极限 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `lem.yoneda` 米田引理 + `def.topos` 拓扑斯 + `def.generator` 生成元集 + `def.universal-colimit` 万有余极限 + `def.disjoint-coproduct` 不交余积 + `def.universal-effective-equivalence` 万有有效等价关系 + `def.effective-equivalence` 有效等价关系 → `prop.lex-reflection-topos` 预层范畴的左正合反射与拓扑斯公理

若 $R\rightrightarrows U$ 为 $\mathcal T$ 中的等价关系，以 $a h_c$ 测试可知 $iR(c)$ 逐点是 $iU(c)$ 上的等价关系。在预层中逐点取商 $Q$，则 $iR\simeq iU\times_Q iU$。施 $a$ 得 $R\simeq U\times_{aQ}U$，且 $aQ$ 为余等化子，故该关系有效。上述余极限的万有性保证商箭头的任意拉回仍为余等化子，因而为正则满态射。
