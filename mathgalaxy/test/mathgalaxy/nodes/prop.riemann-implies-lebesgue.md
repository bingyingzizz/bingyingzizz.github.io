# Riemann 可积蕴含 Lebesgue 可积　`prop.riemann-implies-lebesgue`
Riemann 可积 $\implies$ Lebesgue 可积，且积分相等
layer 30 · 命题 · Riemann 积分 · 数学分析
[在星图里打开](../#n=prop.riemann-implies-lebesgue)　·　[节点索引](../index.md)

设 $f : [a, b] \to \mathbb{R}$ 有界且 Riemann 可积。则 $f$ 关于 Lebesgue 测度可测，且 Lebesgue 可积，并且两个积分相等：

$$\int_{[a, b]} f\,\mathrm{d}m = \int_a^b f$$

反过来不成立：存在 Lebesgue 可积而 Riemann 不可积的函数（例如 Dirichlet 函数）。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.change-of-variables-manifold`](../nodes/thm.change-of-variables-manifold.md) 流形上的换元公式

- …另有出边，续页见 [第 5 页](./prop.riemann-implies-lebesgue.5.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.riemann-implies-lebesgue.2.md)

refs: Folland, Real Analysis, Ch. 2；Rudin, Real and Complex Analysis, Ch. 1

> 说明见 `notes/prop.riemann-implies-lebesgue.md`

引用：`prop.riemann-implies-lebesgue`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
