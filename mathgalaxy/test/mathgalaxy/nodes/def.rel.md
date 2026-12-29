# 关系　`def.rel`
关系
layer 2 · 定义 · 关系与函数 · 集合论
[在星图里打开](../#n=def.rel)　·　[节点索引](../index.md)

设 $A$、$B$ 是集合。

**关系** $R$ 由有序对组成；$R \subseteq A \times B$ 表示 $R$ 是 $A$ 到 $B$ 的关系。

- **定义域** $\operatorname{dom} R = \{ a : \exists b (a, b) \in R \}$；
- **值域** $\operatorname{ran} R = \{ b : \exists a (a, b) \in R \}$；
- **逆** $R^{-1} = \{ (b, a) : (a, b) \in R \}$。

## 为什么成立（入边，证明在 proofs/）
- [`def.cartesian-product`](../nodes/def.cartesian-product.md) 笛卡尔积：用到了定义 笛卡尔积　[proofs/dep.sym-product-def-rel.md](../proofs/dep.sym-product-def-rel.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.rel.3.md)

refs: A. Marks, Set Theory (2026-01-31), §2, p. 12, Binary relations

- …另有入边，续页见 [第 2 页](./def.rel.2.md)

## 说明
一个集合上的关系可以满足不同的公理。例如，`def.equivalence-relation` 要求对称性，`def.poset` 要求反对称性。

引用：`def.rel`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
