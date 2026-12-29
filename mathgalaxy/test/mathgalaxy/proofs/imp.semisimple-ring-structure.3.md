# 按单模同构类型分块计算自同态环
`imp.semisimple-ring-structure` · 推出 · strong 边 · 根 `../`

`def.opposite-ring` 反环 + `lem.semisimple-ring-finite-left-ideals` 半单环分解为有限个极小左理想 + `thm.schur-lemma-simple-modules` 单模的 Schur 引理 + `prop.endomorphisms-finite-power-matrix` 有限直和的自同态环是矩阵环 + `prop.end-regular-left` 左正则模的自同态环 + `def.simple-module` 单模 → `thm.semisimple-ring-structure` 半单环的结构与左右对称性

由 `prop.end-regular-left`，右乘给出 $R^{\mathrm{op}}\cong\operatorname{End}_R(R)$。对矩阵 $X,Y$，在 $C^{\mathrm{op}}$ 中计算 $X^{\mathsf T}Y^{\mathsf T}$ 的第 $(i,j)$ 项，按 $C$ 的乘法写就是 $\sum_kY_{jk}X_{ki}=(YX)_{ji}$。因此矩阵转置给出 $M_n(C)^{\mathrm{op}}\cong M_n(C^{\mathrm{op}})$，取反环后，$R\cong\prod M_{n_i}(D_i)$，其中 $D_i=C_i^{\mathrm{op}}$。

> 续见 proofs/imp.semisimple-ring-structure.4.md
