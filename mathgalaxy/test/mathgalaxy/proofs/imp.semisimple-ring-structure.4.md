# 按单模同构类型分块计算自同态环
`imp.semisimple-ring-structure` · 推出 · strong 边 · 根 `../`

`def.opposite-ring` 反环 + `lem.semisimple-ring-finite-left-ideals` 半单环分解为有限个极小左理想 + `thm.schur-lemma-simple-modules` 单模的 Schur 引理 + `prop.endomorphisms-finite-power-matrix` 有限直和的自同态环是矩阵环 + `prop.end-regular-left` 左正则模的自同态环 + `def.simple-module` 单模 → `thm.semisimple-ring-structure` 半单环的结构与左右对称性

对每个矩阵环 $B=M_{n_i}(D_i)$，其右正则模按行分解为右理想的直和。把右模看成反环 $B^{\mathrm{op}}$ 上的左模，作用为 $a^{\mathrm{op}}v=va$，子模不变。任一非零行右乘适当的矩阵都能得到任意指定的行，故每个行理想作为反环上的左模都是单模。从 $R$ 到各因子的投影都是满射，沿投影把这些行理想看成 $R$ 的

> 续见 proofs/imp.semisimple-ring-structure.5.md
