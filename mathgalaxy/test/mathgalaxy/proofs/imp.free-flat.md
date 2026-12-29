# 自由模张量与投射模的收缩
`imp.free-flat` · 推出 · strong 边 · 根 `../`

`prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `prop.tensor-preserves-direct-sums` 张量积保持直和 + `prop.tensor-unit` 张量积的左右单位同构 + `def.flat-module` 平坦模 + `prop.projective-module-summand` 投射模的直和项判据 → `prop.free-flat` 自由模平坦

对右模 $A$，由张量与直和交换及单位同构，$A\otimes_R R^{(I)}\cong A^{(I)}$，映射如题。直和中每个元素只有有限个非零分量，逐分量求核和像可见直和保持正合，故自由左模平坦。对投射左模 $P$，由`prop.projective-module-summand`取自由模满射 $q:L\to P$，提升恒等得到 $s:P\to L$ 且 $qs=1$。张量任一短正合列后，$s$ 和 $q$ 使与 $P$ 张量的序列成为与 $L$ 张量的序列的收缩。其同调群为零群的收缩，故也是零。右模情形对反环应用同一论证。
