# 按单模同构类型分块计算自同态环
`imp.semisimple-ring-structure` · 推出 · strong 边 · 根 `../`

`def.opposite-ring` 反环 + `lem.semisimple-ring-finite-left-ideals` 半单环分解为有限个极小左理想 + `thm.schur-lemma-simple-modules` 单模的 Schur 引理 + `prop.endomorphisms-finite-power-matrix` 有限直和的自同态环是矩阵环 + `prop.end-regular-left` 左正则模的自同态环 + `def.simple-module` 单模 → `thm.semisimple-ring-structure` 半单环的结构与左右对称性

零环的左右正则模均为空直和，结论成立。设 $R$ 非零。由半单环的有限分解引理，它是有限多个单左模之直和，按同构类分组得 $R\cong\bigoplus_{i}V_i^{n_i}$，其中 $V_i$ 两两不同构。由 Schur 引理，不同类之间的同态为零，$\operatorname{End}_R(V_i)=C_i$ 是除环。再由有限直和的自同态矩阵公式，$\operatorname{End}_R(R)$ 是

> 续见 proofs/imp.semisimple-ring-structure.2.md
