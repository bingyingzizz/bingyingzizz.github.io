# Borsuk–Ulam 定理（二维）　`thm.borsuk-ulam`
Borsuk–Ulam 定理：$S^{2} \to \mathbb{R}^{2}$ 必有对径点同值
layer 42 · 定理 · 复分析的拓扑应用 · 复变函数
[在星图里打开](../#n=thm.borsuk-ulam)　·　[节点索引](../index.md)

对每个连续映射 $f : S^{2} \to \mathbb{R}^{2}$，存在 $x \in S^{2}$ 使

$$f(x) = f(-x).$$

等价说法：不存在连续映射 $g : S^{2} \to S^{1}$ 使 $g(-x) = -g(x)$ 对一切 $x \in S^{2}$ 成立（这样的映射称为奇映射）。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.borsuk-ulam.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.borsuk-ulam.4.md)

refs: Borsuk (1933), Drei Sätze über die n-dimensionale euklidische Sphäre；Hatcher, Algebraic Topology, §1.1, Theorem 1.10

## 说明
若把地球表面看作球面，且温度与气压都是位置的连续函数，则有一对对径点的温度和气压分别相同。不能把目标换成三维空间：单位球面 $S^2\subset\mathbb R^3$ 的包含映射没有对径同值点。

引用：`thm.borsuk-ulam`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
