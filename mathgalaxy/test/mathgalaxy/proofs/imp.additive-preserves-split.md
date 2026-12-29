# 将分裂列写成双积的含入与投影
`imp.additive-preserves-split` · 推出 · strong 边 · 根 `../`

`def.split-exact` 分裂短正合列 + `prop.additive-iff-preserves-biproduct` 加法函子的刻画 + `def.additive-functor` 加法函子 → `prop.additive-preserves-split` 加法函子保分裂列

按 `def.split-exact`，给定列已经同构于标准双积列。函子保持这组同构。由`prop.additive-iff-preserves-biproduct`，施以 $F$ 后仍为双积列，故分裂正合。逐次应用即可处理复形，因为只需各次分裂，截面无需与微分交换。
