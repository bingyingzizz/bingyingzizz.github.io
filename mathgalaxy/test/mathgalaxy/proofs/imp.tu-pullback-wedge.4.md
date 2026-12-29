# 逐槽拉回楔积，再用链式法则和外微分平方为零
`imp.tu-pullback-wedge` · 推出 · strong 边 · 根 `../`

`def.differential-form` 微分形式（欧氏开集） + `thm.chain-rule-multi` 多元链式法则 + `def.exterior-derivative` 外微分（欧氏开集） + `prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 → `prop.pullback-forms` 拉回（开集间）

最后，把 $\mathrm d(G\circ F)_p=\mathrm dG_{F(p)}\circ\mathrm dF_p$ 逐槽代入，便得 $(G\circ F)^*=F^*G^*$。恒等映射的微分逐槽保持原向量，故其拉回是恒等。
