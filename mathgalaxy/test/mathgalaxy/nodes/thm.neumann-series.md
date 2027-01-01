# Neumann 级数　`thm.neumann-series`
$\|u\| < 1 \implies I - u$ 可逆（Neumann 级数）
layer 27 · 定理 · 赋范空间与有界算子 · 泛函分析
[在星图里打开](../#n=thm.neumann-series)　·　[节点索引](../index.md)

设 $E$ Banach，$u \in B(E)$，$\|u\| < 1$。则 $I - u$ 可逆，且

$$(I - u)^{-1} = \sum_{k=0}^{\infty} u^k , \qquad \|(I - u)^{-1}\| \le \frac{1}{1 - \|u\|} ,$$

其中部分和按算子范数收敛，且 $\sum_{k=0}^{\infty}\|u^k\|<\infty$。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.inverse-function-banach`](../nodes/thm.inverse-function-banach.md) 逆映射定理（Banach 版）

- …另有出边，续页见 [第 3 页](./thm.neumann-series.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.neumann-series.2.md)

refs: W. Rudin, Functional Analysis, 2nd ed., Theorem 10.7 and proof, pp. 249–250（取算子代数，级数论证同样适用于实空间）

> 说明见 `notes/thm.neumann-series.md`

引用：`thm.neumann-series`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
