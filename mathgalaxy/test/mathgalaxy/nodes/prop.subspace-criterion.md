# 子空间判据　`prop.subspace-criterion`
子空间的封闭性判据
layer 19 · 命题 · 向量空间与基 · 抽象代数
[在星图里打开](../#n=prop.subspace-criterion)　·　[节点索引](../index.md)

所属主题 · [子空间](./def.subspace.md)

设 $U$ 是向量空间 $V$ 的非空子集。以下条件等价。

- $U$ 是 $V$ 的线性子空间。
- 对所有 $u,v\in U$ 和标量 $c$，都有 $cu+v\in U$。
- $U$ 对减法和数乘封闭。
- 限制 $V$ 的加法与数乘后，$U$ 本身是向量空间。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.subspace-criterion.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.subspace-criterion.3.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 1.33–1.34（原书为实、复数域；本处子空间定义与判据适用于任意域）

## 说明
不能只要求对减法封闭。例如 $\mathbb Z$ 对减法封闭，却不对实数乘法封闭。

引用：`prop.subspace-criterion`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
