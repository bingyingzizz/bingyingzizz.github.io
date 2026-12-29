# Lagrange 定理　`thm.lagrange`
定理（Lagrange）：$|H|$ 整除 $|G|$
layer 18 · 定理 · 群作用与置换 · 抽象代数
[在星图里打开](../#n=thm.lagrange)　·　[节点索引](../index.md)

设 $H$ 是有限群 $G$ 的子群。则不同的左陪集构成 $G$ 的划分，且子群指数满足
$$|G|=[G:H]\,|H|.$$
特别地，$|H|$ 整除 $|G|$。

## 为什么成立（入边，证明在 proofs/）
- [`def.subgroup`](../nodes/def.subgroup.md) 子群 + [`prop.quotient-partition`](../nodes/prop.quotient-partition.md) 等价类与划分 + [`prop.group-basic`](../nodes/prop.group-basic.md) 群的基本性质：按等大的左陪集划分有限群　[proofs/imp.lagrange.md](../proofs/imp.lagrange.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.lagrange.4.md)

refs: Lang, Algebra, Ch. I §4；Dummit–Foote, Abstract Algebra, §3.2

- …另有入边，续页见 [第 2 页](./thm.lagrange.2.md)

## 说明
例如在加法群 $\mathbb Z/6\mathbb Z$ 中，子群 $\{0,3\}$ 的三个陪集分别是 $\{0,3\}$、$\{1,4\}$、$\{2,5\}$。

引用：`thm.lagrange`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
