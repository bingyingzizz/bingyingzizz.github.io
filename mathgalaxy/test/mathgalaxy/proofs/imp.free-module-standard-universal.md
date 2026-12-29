# 比较坐标，再按基元的像线性延拓
`imp.free-module-standard-universal` · 推出 · strong 边 · 根 `../`

`def.free-module-standard` 标准自由模 + `def.module-hom` 模同态 → `prop.free-module-standard-universal` 标准自由模的坐标与泛性质

有限个有限支撑向量的和仍为有限支撑，左数乘也不会增大支撑。逐坐标使用环的加法、分配律、结合律和单位律便得模公理。有限和 $\sum_i a_i e_i$ 在第 $j$ 个坐标恰为 $a_j$，所以取向量自身的坐标就得到表示，逐坐标比较也给出唯一性。

定义 $u((a_i))=\sum_i a_i m_i$，此和有限。加法由分配律保持，且 $u((ra_i))=\sum_i(ra_i)m_i=r\sum_i a_i m_i$，这里不交换任何因子的次序。该同态取 $e_i$ 为 $m_i$，反过来任一满足要求的同态都由线性和坐标表示强制取上述值。$I$ 为空时得到零模及其唯一的出射同态。

> 所证结论：$R^{(I)}$ 的每个向量有唯一的有限支撑坐标展开，任意指定各 $e_i$ 的像都唯一延拓为模同态。
