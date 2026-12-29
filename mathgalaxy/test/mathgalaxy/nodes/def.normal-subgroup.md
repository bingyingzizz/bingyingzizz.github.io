# 正规子群　`def.normal-subgroup`
正规子群与陪集
layer 7 · 定义 · 代数结构 · 抽象代数
[在星图里打开](../#n=def.normal-subgroup)　·　[节点索引](../index.md)

相关性质与结果 · [左右陪集的划分与对应](./prop.coset-partition.md)

设 $H \le G$，$g \in G$。**左陪集**与**右陪集**分别是

$$gH := \{\, gh : h \in H \,\}, \qquad Hg := \{\, hg : h \in H \,\}.$$

称 $H$ 是 $G$ 的**正规子群**（记 $H \trianglelefteq G$），如果对一切 $g \in G$ 有 $gH = Hg$，等价地 $gHg^{-1} = H$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.normal-subgroup.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.normal-subgroup.3.md)

refs: J. S. Milne, Group Theory, v4.01, §1, Cosets and normal subgroups, pp. 16–19

## 说明
任意子群的陪集怎样划分群，见 `prop.coset-partition`。要在陪集上按代表元相乘，还须核对代表元无关性，见 `prop.quotient-group-construction`。

引用：`def.normal-subgroup`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
