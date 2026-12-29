# Koszul 复形 $\implies$ 正则闭浸入的对偶复形
`imp.regular-immersion-dualizing` · 推出 · strong 边 · 根 `../`

`thm.f-shriek-existence` 紧支撑推前的存在性 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `prop.koszul-regular-resolution` 正则序列的 Koszul 消解 + `prop.exterior-complementary-perfect-pairing` 互补次数外幂的完美配对 → `prop.regular-immersion-dualizing` 正则闭浸入的对偶复形

**局部消解。** 由 `prop.solid-shriek-laws` 的固有情形，闭浸入的紧支撑推前是限制标量，所以右伴随给出 $f^!R=\operatorname{RHom}_R(A,R)$。局部写 $I=(s_1,\ldots,s_c)$，取自由模 $E$ 及基 $e_1,\ldots,e_c$。Koszul 复形 $K$ 的第 $-j$ 项是 $\bigwedge^j E$，微分是由 $e_i\mapsto s_i$ 确定的次数一的反导子。

由 `prop.koszul-regular-resolution`，$K$ 的增广是 $A$ 的有限自由消解。

> 续见 proofs/imp.regular-immersion-dualizing.2.md
