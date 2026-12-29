# 由长正合列计算截面
`imp.condab-quotient-r-disc` · 推出 · strong 边 · 根 `../`

`lem.stone-constant-acyclic` Stone 上常系数零调 + `prop.discrete-iff-constant` 离散即常 + `thm.derived-long-exact` 导出函子的长正合列 + `def.condensed-abelian-group` 凝聚态阿贝尔群 → `prop.condab-quotient-r-disc` R/R_disc 在 Stone 上的截面

按 `def.condensed-abelian-group`，从离散实数加法群到通常实数加法群的恒等映射在各测试对象上单射，余核为 $Q$。由 `prop.discrete-iff-constant`，离散实数群给出常凝聚态群，故由 `lem.stone-constant-acyclic` 知在 Stone 空间 $S$ 上一次上同调为零。用 `thm.derived-long-exact` 对短正合列取截面函子的长正合列，得到 $0\to C(S,\mathbb R^{\mathrm{disc}})\to C(S,\mathbb R)\to Q(S)\to0$，其中第一项恰为局部常值函数群。
