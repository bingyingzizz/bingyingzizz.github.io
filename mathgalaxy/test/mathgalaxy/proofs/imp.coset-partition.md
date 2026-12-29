# 按共同元素重写陪集，再取逆
`imp.coset-partition` · 推出 · strong 边 · 根 `../`

`def.normal-subgroup` 正规子群 + `def.subgroup` 子群 + `prop.group-basic` 群的基本性质 + `def.subgroup-index` 子群指数 → `prop.coset-partition` 左右陪集的划分与对应

每个左陪集 $aH$ 与 $H$ 等势，因为左乘 $a$ 的逆映射是左乘 $a^{-1}$。对 $h\in H$，有 $hH=H$，因为左乘 $h$ 与左乘 $h^{-1}$ 都保持 $H$ 且互逆。若 $b=ah$，则 $bH=aH$。反过来若两陪集相等，则 $b\in bH=aH$，即 $a^{-1}b\in H$。所以每个元素 $b$ 所在的左陪集只能是 $bH$，这证明了划分。

取逆是 $G$ 上的自逆双射。由 $(gh)^{-1}=h^{-1}g^{-1}$ 及 $H$ 对取逆封闭，它把 $gH$ 恰好送到 $Hg^{-1}$，所有右陪集都这样得到。故右陪集也构成划分，其数目等于按左陪集定义的子群指数。
