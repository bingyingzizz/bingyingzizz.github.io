# L'Hôpital 法则 $\implies$ Peano 余项
`imp.taylor-peano` · 推出 · strong 边 · 根 `../`

`thm.lhopital` L'Hôpital 法则 + `def.derivative` 导数 + `def.higher-derivative` 高阶导数与 C^k + `thm.derivative-rules` 求导法则 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `def.factorial` 阶乘 → `prop.taylor-peano` Taylor 公式（Peano 余项）

 $D^{(n-1)}(x)=n!(x-x_0)$。对 $k=n-2,\ldots,0$，$R^{(k)}$ 与 $D^{(k)}$ 均在中心可导且取值为零，故由可导性知二者在中心连续，极限都是零。在两侧去心邻域内二者可导，$D^{(k+1)}$ 

> 续见 proofs/imp.taylor-peano.6.md
