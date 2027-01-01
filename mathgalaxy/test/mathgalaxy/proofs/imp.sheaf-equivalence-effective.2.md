# 逐点有效商与左正合层化
`imp.sheaf-equivalence-effective` · 推出 · strong 边 · 根 `../`

`prop.site-properties` 层范畴的极限与余极限 + `thm.sheafification` 层化 + `prop.cech-properties` Čech 函子的性质 + `lem.yoneda` 米田引理 + `prop.set-effective-quotient` 集合的有效商与正则满射 + `def.effective-equivalence` 有效等价关系 + `def.fibered-product` 纤维积 / 纤维余积 + `def.kernel-pair` 态射的核对 + `def.equalizer` 等化子 / 余等化子 → `prop.sheaf-equivalence-effective` 层范畴的等价关系有效

由伴随及米田引理，层的求值可写成 $F(X)\cong\operatorname{Hom}(a h_X,F)$，故层的单态射逐点单，内部等价关系逐点给出集合上的等价关系。

**等价关系有效。** 层的等价关系 $R \rightrightarrows F$ 逐点是集合的等价关系。记 $Q_{0}$ 为预层商，则 $F \times_{Q_{0}} F = R$。作用 $a$ 得 $F \times_{aQ_{0}} F = R$，而 $aQ_{0}$ 是 $R \rightrightarrows F$ 在层范畴的余等化子，故 $R$ 有效。$\blacksquare$
