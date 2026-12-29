# 平衡性与预层像的核对商
`imp.sheaf-epi-regular` · 推出 · strong 边 · 根 `../`

`prop.site-properties` 层范畴的极限与余极限 + `thm.sheafification` 层化 + `prop.cech-properties` Čech 函子的性质 + `lem.yoneda` 米田引理 + `prop.set-effective-quotient` 集合的有效商与正则满射 + `def.regular-epi` 正则满态射 + `def.mono` 单态射与满态射 + `def.equalizer` 等化子 + `def.fibered-product` 纤维积 / 纤维余积 + `def.image` 像 / 余像 + `def.kernel-pair` 态射的核对 + `def.coequalizer` 余等化子 → `prop.sheaf-epi-regular` 层范畴的满态射是正则满态射

**满态射正则。** 设 $u : F \to G$ 是层的满态射，$F \to J \to G$ 是预层中的像分解。由 `prop.set-effective-quotient` 逐点计算，预层中 $F \to J$ 是其核对 $F \times_{J} F = F \times_{G} F$ 的余等化子。作用 $a$：$F \to aJ$ 是 $F \times_{G} F \rightrightarrows F$ 在层范畴的余等化子，$aJ \to G$ 单。因 $u$ 满，$aJ \to G$ 也满，由上一段它是同构。故 $u$ 是正则满态射。$\blacksquare$
