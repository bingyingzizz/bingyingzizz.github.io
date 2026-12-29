# 直接验证局部化后的核与像
`imp.module-localization-exact` · 推出 · strong 边 · 根 `../`

`prop.module-localization-universal` 模局部化的良定义与泛性质 + `def.module-localization` 模的局部化 + `def.exact-sequence` 一般正合列 + `def.module-hom` 模同态 + `def.multiplicative-subset` 乘性子集 → `thm.module-localization-exact` 局部化是正合的

记两个映射为 $f,g$。由模局部化的诱导映射公式和 $gf=0$ 知局部化后复合仍为零。反之设 $g(m)/s=0$。由零判据，存在 $u\in S$ 使 $ug(m)=0$，即 $g(um)=0$。原序列正合给出 $m'$ 使 $f(m')=um$。因 $S$ 是乘性子集，$u,s\in S$ 保证 $us\in S$，故可通分得到
$$\frac{m}{s}=\frac{f(m')}{us}$$
落在局部化后 $f$ 的像中。

> 所证结论：若 $M'\to M\to M''$ 在 $M$ 处正合，则局部化后的序列在 $S^{-1}M$ 处正合。
