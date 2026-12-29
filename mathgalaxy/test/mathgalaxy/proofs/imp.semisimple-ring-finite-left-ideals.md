# 由单位元的有限支撑
`imp.semisimple-ring-finite-left-ideals` · 推出 · strong 边 · 根 `../`

`def.simple-module` 单模 + `def.submodule` 子模 + `def.ideal` 理想 + `def.module-internal-direct-sum` 模的内直和 + `def.ring` 环 → `lem.semisimple-ring-finite-left-ideals` 半单环分解为有限个极小左理想

设 $R=\bigoplus_{\alpha}I_\alpha$，各 $I_\alpha$ 是单子模。左自模的子模就是左理想，所以单子模正是极小左理想，即不真包含其他非零左理想的非零左理想。由内直和的定义，元素 $1$ 只在有限多个直和项中有非零分量，设这些项的指标为有限集 $S$。

对任意 $r\in R$ 有 $r=r\cdot1\in\sum_{\alpha\in S}I_\alpha$。独立子模族的子族仍独立，故 $R=\bigoplus_{\alpha\in S}I_\alpha$。 ∎

> 若含幺环 $R$ 的左正则模是单子模的内直和，则 $R$ 是有限多个极小左理想的内直和。
