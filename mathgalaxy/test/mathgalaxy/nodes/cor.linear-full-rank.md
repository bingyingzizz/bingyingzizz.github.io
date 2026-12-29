# 秩与单满射判据　`cor.linear-full-rank`
秩与单满射判据
layer 25 · 推论 · 线性映射与秩 · 抽象代数
[在星图里打开](../#n=cor.linear-full-rank)　·　[节点索引](../index.md)

所属主题 · [秩](./def.rank.md)

设 $T:V\to W$ 是线性映射。$T$ 单射当且仅当零化度为零。若 $V,W$ 都有限维，则
- $T$ 单射当且仅当 $\operatorname{rank}T=\dim V$。
- $T$ 满射当且仅当 $\operatorname{rank}T=\dim W$。

当 $\dim V=\dim W<\infty$ 时，单射、满射与线性同构等价。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./cor.linear-full-rank.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./cor.linear-full-rank.5.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 3.15, 3.21, 3.63, 3.65

## 说明
在 $K[x]$ 上，$p\mapsto xp$ 单射，却取不到常数 $1$。反向的移位 $p\mapsto (p-p(0))/x$ 把 $xq$ 送到 $q$，因而满射，却把所有常数送到零。

引用：`cor.linear-full-rank`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
