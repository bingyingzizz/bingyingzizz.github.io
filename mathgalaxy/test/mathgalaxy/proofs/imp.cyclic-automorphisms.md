# 用一个生成元的像确定整个自同构
`imp.cyclic-automorphisms` · 推出 · strong 边 · 根 `../`

`prop.order-of-power` 幂的阶与循环群的生成元 + `prop.zmodn-units` 剩余类环的单位群 + `prop.cyclic-model` 循环子群与元素的阶 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 + `prop.automorphism-group` 自同构群的复合与取逆 + `prop.group-basic` 群的基本性质 → `prop.cyclic-automorphisms` 有限循环群的自同构群

若 $n=1$，单位群按模一约定为平凡群，单点群也只有恒等自同构。以下设 $n>1$。由自同构群的复合与取逆性质，可把复合作为群运算。由 `prop.cyclic-model`，取生成元 $g$ 后，$g$ 的阶为 $n$。每个元素都是 $g$ 的幂，故由整数幂运算律任意两个元素交换，$x\mapsto x^a$ 保持乘法。又 $x^n=e$，所以映射只取决于 $[a]$。两个幂映射复合对应指数相乘。

> 续见 proofs/imp.cyclic-automorphisms.2.md
