# 严格偏序　`def.strict-order`
严格偏序（非自反的序）
layer 3 · 定义 · 序结构 · 序理论
[在星图里打开](../#n=def.strict-order)　·　[节点索引](../index.md)

集合 $A$ 上的二元关系 $\prec$ 称为**严格偏序**，若它满足非自反性 $\forall x\in A,\ \neg(x\prec x)$ 和传递性：若 $x\prec y$ 且 $y\prec z$，则 $x\prec z$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.strict-order.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.strict-order.3.md)

refs: A. Marks, Set Theory (2026-01-31), §3, p. 15（严格偏序与线性序的定义；以非严格序表述见原文相等或严格比较的约定）

## 说明
严格偏序不是通常偏序的附加条件，因为通常偏序要求自反。两种关系可通过去掉或添上对角线互换，见 `prop.strict-order`。严格比较 $x\prec y$ 与 $y\prec x$ 不能同时成立，否则传递性给出 $x\prec x$。

引用：`def.strict-order`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
