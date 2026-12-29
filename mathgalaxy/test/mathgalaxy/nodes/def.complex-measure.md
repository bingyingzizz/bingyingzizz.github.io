# 复测度　`def.complex-measure`
复测度
layer 24 · 定义 · 符号测度与分解 · 实变函数+数学分析
[在星图里打开](../#n=def.complex-measure)　·　[节点索引](../index.md)

可测空间 $(X, \mathcal{M})$ 上的**复测度**是一个映射

$$\nu : \mathcal{M} \to \mathbb{C}$$

满足

$$\nu(\emptyset) = 0, $$

且对两两不交的 $\{E_j\} \subseteq \mathcal{M}$：

$$\nu( \bigsqcup_j E_j ) = \sum_j \nu(E_j)$$

（右边的级数绝对收敛。）

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 3 页](./def.complex-measure.3.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./def.complex-measure.4.md)

## English abstract · **draft** · machine-drafted, pending author review; Chinese is authoritative
> English abstract 续见 [第 2 页](./def.complex-measure.2.md)

refs: Rudi Weikard, Real Analysis, MA 645/646 (2024), §2.5.1, p. 16；G. B. Folland, Real Analysis, 2nd ed., §3.3, p. 93

外部：Wikipedia https://en.wikipedia.org/wiki/Complex_measure

## 说明
实部与虚部分别给出有限符号测度。全变差的有限性见 `prop.total-variation-basics`。

引用：`def.complex-measure`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
