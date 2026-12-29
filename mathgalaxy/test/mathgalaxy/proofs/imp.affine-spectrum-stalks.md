# 用邻域上的分式还原茎
`imp.affine-spectrum-stalks` · 推出 · strong 边 · 根 `../`

`def.affine-spectrum` 仿射谱 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `def.prime-ideal` 素理想 + `def.local-ring` 局部环 + `def.locally-ringed-space` 局部环空间 + `def.ringed-space` 环空间 → `prop.affine-spectrum-stalks` 仿射谱的茎

**拓扑与粘合。** 零环没有真理想，因而没有素理想。此时谱为空，没有茎需要检验。一般地，$D(1)=X$，由素理想的定义，$D(a)\cap D(b)=D(ab)$，所以这些集合构成拓扑基。由 `prop.commutative-ring-localization`，各点局部化中的分式运算良定义。两个局部分式在共同邻域上可用分母的乘积通分，也可直接相乘。常数 $0,1$ 及取负也满足局部条件。限制显然保持运算并满足复合律。覆盖上相容的各族逐点给出唯一的族，每点附近沿用某个覆盖成员上的分式即可，所以它仍是截面。空开集上的空族是唯一截面，组成零环，故空覆盖也满足唯一粘合

> 续见 proofs/imp.affine-spectrum-stalks.2.md
