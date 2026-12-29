# Taylor 公式（Peano 余项）　`prop.taylor-peano`
Taylor 公式的 Peano 余项形式
layer 32 · 命题 · 微分中值定理与 Taylor · 数学分析
[在星图里打开](../#n=prop.taylor-peano)　·　[节点索引](../index.md)

设整数 $n\ge1$，实值函数 $f$ 在 $x_0$ 的邻域内有 $n-1$ 阶导数，且 $f^{(n-1)}$ 在 $x_0$ 处可导，则当 $x \to x_0$ 时

$$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^{k} + o\bigl( (x - x_0)^{n} \bigr)$$

这里 $o\bigl((x-x_0)^n\bigr)$ 表示除以 $(x-x_0)^n$ 后随 $x\to x_0$ 趋于零的函数，即余项关于 $(x - x_0)^{n}$ 是**高阶无穷小**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.taylor-peano.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.taylor-peano.4.md)

refs: O. Caligaris and P. Oliva, Analisi Matematica, §12, Teorema 12.1, p. 105, (12.6)–(12.9)（先用最高阶导数在展开点的定义，再逐次应用 L’Hôpital 法则），https://web.inge.unige.it/DidRes/Analisi/AN133p.pdf#page=105

> 说明见 `notes/prop.taylor-peano.md`

引用：`prop.taylor-peano`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
