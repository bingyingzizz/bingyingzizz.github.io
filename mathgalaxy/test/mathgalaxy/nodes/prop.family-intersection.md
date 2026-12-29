# 非空族的交集存在　`prop.family-intersection`
非空族的交集存在且唯一
layer 3 · 命题 · 集合的构造 · 集合论
[在星图里打开](../#n=prop.family-intersection)　·　[节点索引](../index.md)

所属主题 · [并集与交集](./def.union-inter.md)

每个非空集合族 $\mathcal A$ 的交集 $\bigcap\mathcal A$ 存在且唯一。它是 $\mathcal A$ 的每个成员的子集，并且包含每个具有这一性质的集合。特别地，任意两个集合 $A,B$ 的交 $A\cap B$ 存在。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.family-intersection.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.family-intersection.3.md)

refs: A. Marks, Set Theory (2026-01-31), §2, pp. 11–12（非空族的交；最大公共子集与二元情形为自证）

## 说明
若 $\mathcal A$ 的成员都是某个集合 $X$ 的子集，则在按包含关系排序的 $\mathcal P(X)$ 中，$\bigcap\mathcal A$ 就是 $\mathcal A$ 的下确界。

非空条件不能省去，见 `def.union-inter` 中关于空族的约定。

引用：`prop.family-intersection`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
