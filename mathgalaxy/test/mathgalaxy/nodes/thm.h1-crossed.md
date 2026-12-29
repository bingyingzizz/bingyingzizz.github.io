# 一维上同调与交叉同态　`thm.h1-crossed`
$H^{1}(G, M)$ 是交叉同态模主交叉同态
layer 31 · 定理 · 群上同调 · 同调代数+抽象代数
[在星图里打开](../#n=thm.h1-crossed)　·　[节点索引](../index.md)

设 $R$ 是交换含幺环，$G$ 为群，$M$ 为左 $R[G]$-模。交叉同态组成 $R$-模 $Z^1(G,M)$，主交叉同态组成子模 $B^1(G,M)$，以逐点加法和数乘运算。则有自然同构
$$H^1(G,M)\cong Z^1(G,M)/B^1(G,M).$$
若作用平凡，则 $H^1(G,M)\cong\operatorname{Hom}_{\mathbf{Grp}}(G,M)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.h1-crossed.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.h1-crossed.4.md)

refs: C. A. Weibel, An Introduction to Homological Algebra (1994), Definition 6.4.1, p. 174 and Theorem 6.4.5, p. 175；Serre, Galois Cohomology —— 一维上同调与交叉同态

## 说明
若 $G$ 有限而 $M$ 作为阿贝尔群无挠且作用平凡，则此 Hom 群为零。一般作用下交叉同态的乘积公式不能省略第一个群元素对第二项的作用。定义见 `def.crossed-homomorphism`。

引用：`thm.h1-crossed`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
