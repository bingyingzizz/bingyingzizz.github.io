# 极化恒等式　`thm.polarization`
极化恒等式：内积由范数恢复
layer 23 · 定理 · Hilbert 空间 · 泛函分析
[在星图里打开](../#n=thm.polarization)　·　[节点索引](../index.md)

在实内积空间：

$$\langle x, y\rangle = \tfrac{1}{4}\bigl( \|x + y\|^2 - \|x - y\|^2 \bigr) .$$

在复内积空间：

$$\langle x, y\rangle = \tfrac{1}{4}\sum_{k=0}^{3} i^k \,\| x + i^k y \|^2 .$$

## 它能推出什么 / 谁在用它
- ⇒ [`prop.linear-isometry-inner-product`](../nodes/prop.linear-isometry-inner-product.md) 内积空间线性等距的判据

- …另有出边，续页见 [第 3 页](./thm.polarization.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.polarization.2.md)

refs: S. Treil, Linear Algebra Done Wrong, Ch. 5, Lemma 1.9, p. 114

## 说明
复公式采用第一变元线性的约定。对于同一标量域上内积空间之间的线性映射，保范与保内积等价。复共轭在 $\mathbb C$ 上保范且实线性，却不保持复内积。

引用：`thm.polarization`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
