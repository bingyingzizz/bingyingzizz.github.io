# 覆叠层数的良定义　`prop.covering-sheets`
连通底空间上各纤维的基数相同
layer 8 · 命题 · 基本群 · 拓扑学
[在星图里打开](../#n=prop.covering-sheets)　·　[节点索引](../index.md)

所属主题 · [覆叠空间](./def.covering-space.md)

设 $p:E\to B$ 是覆叠映射，$B$ 连通。则对任意 $b,b'\in B$，纤维 $p^{-1}(b)$ 与 $p^{-1}(b')$ 等势。若 $B$ 非空，因此覆叠的层数良定义，允许为无限基数；若 $B$ 为空，关于纤维的两两等势断言真空成立，不由纤维确定层数。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.covering-sheets.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.covering-sheets.4.md)

refs: A. Hatcher, Algebraic Topology, §1.3, p. 56（覆叠空间的定义，层数的良定义由图内自证）

## 说明
底空间不连通时，各连通分量上的纤维基数可以不同。例如把三个点映到两个点，使一个纤维有两点，另一个纤维有一点，各空间取离散拓扑，这也是覆叠映射。

用基本群计算层数见 `prop.covering-index`。

引用：`prop.covering-sheets`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
