# 欧氏空间中紧集上有限的 Borel 测度正则　`prop.regular-borel-euclidean`
欧氏空间中紧集上有限的 Borel 测度正则
layer 29 · 命题 · 微分定理 · 实变函数+数学分析
[在星图里打开](../#n=prop.regular-borel-euclidean)　·　[节点索引](../index.md)

所属主题 · [正则 Borel 测度](./def.regular-measure.md)

若 $\mathbb R^n$ 上的正 Borel 测度 $\nu$ 在紧集上有限，则它 $\sigma$-有限，且每个 Borel 集 $E$ 都满足下式，其中 $U$ 遍历开集，$K$ 遍历紧集：
$$\nu(E)=\inf_{U\supset E}\nu(U)=\sup_{K\subset E}\nu(K).$$
事实上，对任意 $\varepsilon>0$，存在开集 $U\supset E$ 使 $\nu(U\setminus E)<\varepsilon$，即使 $\nu(E)=\infty$ 也成立。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.regular-borel-euclidean.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.regular-borel-euclidean.4.md)

refs: G. B. Folland, Real Analysis, 2nd ed., §7.2, Proposition 7.7 and Theorem 7.8, pp. 216–217（欧氏空间情形）

引用：`prop.regular-borel-euclidean`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
