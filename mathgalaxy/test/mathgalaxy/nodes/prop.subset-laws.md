# 包含关系与两边互包判据　`prop.subset-laws`
包含关系与两边互包判据
layer 1 · 命题 · 集合的构造 · 集合论
[在星图里打开](../#n=prop.subset-laws)　·　[节点索引](../index.md)

所属主题 · [子集](./def.subset.md)

对任意集合 $A,B,C$，有 $A\subseteq A$。若 $A\subseteq B$ 且 $B\subseteq C$，则 $A\subseteq C$。又 $A=B$ 当且仅当 $A\subseteq B$ 且 $B\subseteq A$。空集包含于每个集合。$A\subset B$ 当且仅当 $A\subseteq B$ 且存在 $x\in B$ 使 $x\notin A$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.subset-laws.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.subset-laws.3.md)

refs: Math 521 (UW–Madison, Spring 2010), §4.2, p. 8（包含关系与集合相等；各条的完整验证为自证）

## 说明
前三条依次说明，包含关系具有自反性、传递性和反对称性。因此，任取一个集合族，它的成员按包含关系构成偏序集。全体集合不组成集合，见 `prop.no-universal-set`，所以不能把它们合在一起称为偏序集。

引用：`prop.subset-laws`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
