# Hilbert 空间的正交基坐标　`thm.separable-hilbert-is-l2`
Hilbert 空间等距同构于 $\ell^2(I)$
layer 33 · 定理 · Hilbert 空间 · 泛函分析
[在星图里打开](../#n=thm.separable-hilbert-is-l2)　·　[节点索引](../index.md)

每个 Hilbert 空间 $H$ 都有标准正交基。选定任意一组这样的基 $(e_i)_{i\in I}$ 后，坐标映射 $U\colon H\to\ell^2(I)$，$Ux=(\langle x,e_i\rangle)_{i\in I}$，是保内积的线性等距同构。特别地，若 $H$ 可分且无穷维，则 $H$ 等距同构于 $\ell^2(\mathbb N)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.separable-hilbert-is-l2.2.md)

refs: W. Rudin, Real and Complex Analysis, §§4.17–4.19（任意指标集的坐标同构）

## 说明
坐标映射依赖所选正交基。比较有限下标集 $J,J'$ 上的正交部分和时，差的范数平方为 $\sum_{i\in J\triangle J'}|\lambda_i|^2$。不可数正交族的单位向量两两相距 $\sqrt 2$，故相应空间不可分。

引用：`thm.separable-hilbert-is-l2`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
