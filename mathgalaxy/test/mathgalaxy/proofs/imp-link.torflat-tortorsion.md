# 用局部化识别张量映射的核
`imp-link.torflat-tortorsion` · 推出 · strong 边 · 根 `../`

`def.flat-module` 平坦模 + `thm.module-localization-exact` 局部化是正合的 + `prop.tor-flat-vanishing` 平坦与挠积消失 + `prop.tor-balanced` 挠积的双边算法 + `prop.module-localization-tensor` 模局部化与标量扩张 + `prop.module-localization-universal` 模局部化的良定义与泛性质 → `thm.tor-torsion` 挠积给出挠元

设 $S=R\setminus\{0\}$，$K=S^{-1}R$。由模局部化的张量积描述，局部化 $S^{-1}M$ 可用张量积计算。自然同构 $K\otimes_R M\to S^{-1}M$ 把 $(r/s)\otimes m$ 送到 $(rm)/s$。由局部化的正合性，函子 $K\otimes_R-$ 正合，故 $K$ 平坦。

> 续见 proofs/imp-link.torflat-tortorsion.2.md
