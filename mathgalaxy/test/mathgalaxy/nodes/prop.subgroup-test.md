# 子群判据　`prop.subgroup-test`
子群判据
layer 18 · 命题 · 代数结构 · 抽象代数
[在星图里打开](../#n=prop.subgroup-test)　·　[节点索引](../index.md)

设 $G$ 是群，$H\subseteq G$。则 $H\le G$ 当且仅当 $H\ne\emptyset$ 且对所有 $a,b\in H$ 有 $ab^{-1}\in H$。

## 为什么成立（入边，证明在 proofs/）
- [`def.subgroup`](../nodes/def.subgroup.md) 子群 + [`prop.group-basic`](../nodes/prop.group-basic.md) 群的基本性质：依次取出单位元、逆元和乘积　[proofs/imp.subgroup-test.md](../proofs/imp.subgroup-test.md)
- [`def.subset`](../nodes/def.subset.md) 子集：用到了定义 子集　[proofs/dep.r10-subgroup-test-subset.md](../proofs/dep.r10-subgroup-test-subset.md)

- …另有入边，续页见 [第 2 页](./prop.subgroup-test.2.md)

## 它能推出什么 / 谁在用它
- ⇒ [`prop.cyclic-model`](../nodes/prop.cyclic-model.md) 循环子群与元素的阶

- …另有出边，续页见 [第 3 页](./prop.subgroup-test.3.md)

refs: J. S. Milne, Group Theory, v4.01, Proposition 1.11, p. 12

引用：`prop.subgroup-test`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
