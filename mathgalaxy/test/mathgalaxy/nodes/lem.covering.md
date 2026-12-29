# 覆盖引理　`lem.covering`
覆盖引理：有限不交开球子族的测度下界
layer 34 · 引理 · 微分定理 · 实变函数+数学分析
[在星图里打开](../#n=lem.covering)　·　[节点索引](../index.md)

设 $\mathcal{E}$ 是一族 $\mathbb{R}^{n}$ 中的开球，$U = \bigcup\mathcal{E}$。若 $c < m(U)$，则存在 $\mathcal{E}$ 中**两两不交**的球 $B_1, \ldots , B_k$ 使

$$\sum_{j=1}^{k} m(B_j) > 3^{-n} c$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.covering.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./lem.covering.4.md)

refs: G. B. Folland, Real Analysis, 2nd ed., Lemma 3.15, p. 95；Rudi Weikard, Real Analysis, MA 645/646 (2024), §6.1.1, p. 37

## 说明
原球族不必有限或可数，也无须存在半径最大的球。先以有限子族覆盖足够大的紧集，再按半径递减选取；三倍扩张覆盖的是该有限子族的并（因而覆盖所取紧集），不一定覆盖整个原球族的并。若 $c<0$，允许选取空族。

引用：`lem.covering`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
