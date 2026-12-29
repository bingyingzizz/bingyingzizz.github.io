# 中心化子　`def.centralizer`
中心化子：与给定集合逐元素交换的元素
layer 6 · 定义 · 群作用与置换 · 抽象代数
[在星图里打开](../#n=def.centralizer)　·　[节点索引](../index.md)

设 $G$ 是群，$S \subseteq G$。集合
$$C_G(S) := \{\, g \in G : g s = s g \quad\forall s \in S \,\}$$
称为 $S$ 在 $G$ 中的**中心化子**；$C_G(x) := C_G(\{x\})$。约定 $C_G(\emptyset) = G$。

$C_G(G)=Z(G)$ 称为群的中心。

## 为什么成立（入边，证明在 proofs/）
- [`def.group`](../nodes/def.group.md) 群：用到了定义 群　[proofs/dep.centralizer-action.md](../proofs/dep.centralizer-action.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./def.centralizer.2.md)

refs: Lang, Algebra, Ch. I §6；Dummit–Foote, Abstract Algebra, §4.3

## 说明
中心化子的子群性质见 `prop.centralizer-subgroup`，单个元素与共轭作用的关系见 `prop.centralizer-stabilizer`。

引用：`def.centralizer`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
