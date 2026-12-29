# 平衡性与预层像的核对商
`imp.sheaf-epi-regular` · 推出 · strong 边 · 根 `../`

`prop.site-properties` 层范畴的极限与余极限 + `thm.sheafification` 层化 + `prop.cech-properties` Čech 函子的性质 + `lem.yoneda` 米田引理 + `prop.set-effective-quotient` 集合的有效商与正则满射 + `def.regular-epi` 正则满态射 + `def.mono` 单态射与满态射 + `def.equalizer` 等化子 + `def.fibered-product` 纤维积 / 纤维余积 + `def.image` 像 / 余像 + `def.kernel-pair` 态射的核对 + `def.coequalizer` 余等化子 → `prop.sheaf-epi-regular` 层范畴的满态射是正则满态射

**先证：层范畴中单且满 $\implies$ 同构。** 预层的单态射 $m : A \to G$ 是其余核对 $G \rightrightarrows G \sqcup_{A} G$ 的等化子（在集合中逐点成立）。作用 $a$：层的单态射 $m$ 是层范畴中余核对的等化子。若 $m$ 又满，则余核对的两个态射相等，故 $m$ 是同构。

> 续见 proofs/imp.sheaf-epi-regular.4.md
