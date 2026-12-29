# 严格偏序与非严格偏序的对应　`prop.strict-order`
严格偏序与非严格偏序的对应
layer 6 · 命题 · 序结构 · 序理论
[在星图里打开](../#n=prop.strict-order)　·　[节点索引](../index.md)

所属主题 · [偏序集](./def.poset.md)

对偏序集 $(A,\preceq)$，令 $x\prec y$ 当且仅当 $x\preceq y$ 且 $x\ne y$，得到严格偏序。反之，给严格偏序添上所有相等对，即令 $x\preceq y$ 当且仅当 $x\prec y$ 或 $x=y$，就得到偏序。两种操作互逆。此时 $\preceq$ 是全序，当且仅当任意两个不同的元素 $x,y$ 都满足 $x\prec y$ 或 $y\prec x$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.strict-order.2.md)

refs: A. Marks, Set Theory (2026-01-31), §3, p. 15（严格序与非严格序）

引用：`prop.strict-order`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
