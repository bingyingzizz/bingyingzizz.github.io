# L'Hôpital 法则 $\implies$ Peano 余项
`imp.taylor-peano` · 推出 · strong 边 · 根 `../`

`thm.lhopital` L'Hôpital 法则 + `def.derivative` 导数 + `def.higher-derivative` 高阶导数与 C^k + `thm.derivative-rules` 求导法则 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `def.factorial` 阶乘 → `prop.taylor-peano` Taylor 公式（Peano 余项）

对各单项式反复使用乘积法则，$(x-x_0)^j$ 求 $k$ 次导数后，$j<k$ 时已为零，$j>k$ 时仍含正次幂，$j=k$ 时等于 $k!$。因此在 $x_0$ 处只有 $j=k$ 项贡献 $f^{(k)}(x_0)$，即 

> 续见 proofs/imp.taylor-peano.4.md
