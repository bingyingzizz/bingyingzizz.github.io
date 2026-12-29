# 张量后按直和分量计算核与像
`imp.flat-summand` · 推出 · strong 边 · 根 `../`

`prop.tensor-preserves-direct-sums` 张量积保持直和 + `def.flat-module` 平坦模 → `prop.flat-summand` 平坦的直和项

对任一右模短正合列，与 $\bigoplus_i M_i$ 张量所得的序列自然同构于各条与 $M_i$ 张量所得序列的直和。直和映射的核是核的直和，像也是像的直和，因为只有有限个非零分量需要选取原像。故整个序列正合当且仅当各分量正合。遍历所有短正合列即得直和判据，取 $F=M\oplus M_2$ 得直和项情形。对反环作同样的计算即得右模版本。
