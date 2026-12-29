# 由张量积泛性质构造
`imp.module-dual-tensor-hom` · 推出 · strong 边 · 根 `../`

`def.module` 模 + `def.module-hom` 模同态 + `def.tensor-module` 张量积 + `def.free-module` 自由模 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.tensor-preserves-direct-sums` 张量积保持直和 + `def.finitely-generated-module` 有限生成模 + `def.projective-object` 投射 / 内射对象 → `prop.module-dual-tensor-hom` 对偶张量到 Hom 的自然映射

**有限生成投射情形。** 对有限生成投射模 $P$，由标准自由模的泛性质，将标准基送到选定的有限生成族，得到满射 $R^d\to P$，投射性给出截面，故 $R^d\cong P\oplus Q$，其中 $Q$ 是满射的核。若 $P=M$，利用 Hom 对有限直和的分解及张量积保持直和，将 $\Phi_{M\oplus Q,N}$ 写成 $\Phi_{M,N}\oplus\Phi_{Q,N}$。分块等式可由定义在纯张量上检验；Hom 的分解是取两限制，逆为两映射相加。整个分块映射属有限自由情形

> 续见 proofs/imp.module-dual-tensor-hom.5.md
