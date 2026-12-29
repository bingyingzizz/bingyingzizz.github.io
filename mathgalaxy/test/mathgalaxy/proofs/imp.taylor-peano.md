# L'Hôpital 法则 $\implies$ Peano 余项
`imp.taylor-peano` · 推出 · strong 边 · 根 `../`

`thm.lhopital` L'Hôpital 法则 + `def.derivative` 导数 + `def.higher-derivative` 高阶导数与 C^k + `thm.derivative-rules` 求导法则 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `def.factorial` 阶乘 → `prop.taylor-peano` Taylor 公式（Peano 余项）

记 $R(x) := f(x) - \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}(x - x_0)^{k}$。要证 $R(x) = o((x - x_0)^{n})$，即

> 续见 proofs/imp.taylor-peano.2.md
