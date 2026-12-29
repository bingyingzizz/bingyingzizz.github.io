# 在单位球面上极大化二次型，再对正交补归纳
`imp.spectral-theorem` · 推出 · strong 边 · 根 `../`

`def.self-adjoint-operator` 自伴算子 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.orthogonal-splitting` 有限维子空间的正交分解 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `thm.spectral-theorem` 谱定理（实对称）

由有限维子空间的正交分解，$V = E_{\lambda} \oplus U^{\perp}$ 是所有特征子空间的正交直和。
4. 在每个 $E_{\lambda_i}$ 里取标准正交基（Gram–Schmidt），拼起来就是 $V$ 的标准正交基，$T$ 在其中是对角阵。

设对角元为 $\mu_1,\ldots,\mu_n\in\mathbb R$。由分块三角矩阵的行列式公式，$T$ 的特征多项式为 $\prod_{i=1}^n(x-\mu_i)$，故它的根全是实数。∎

> 自伴性使二次型展开中的两个交叉项相等，也保证特征空间的正交补不变。
