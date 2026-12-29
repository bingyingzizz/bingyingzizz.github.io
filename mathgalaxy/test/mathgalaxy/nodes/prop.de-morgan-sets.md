# 集合的 De Morgan 律　`prop.de-morgan-sets`
集合的 De Morgan 律
layer 3 · 命题 · 集合的构造 · 集合论
[在星图里打开](../#n=prop.de-morgan-sets)　·　[节点索引](../index.md)

所属主题 · [差集与补集](./def.diff-complement.md)

设 $A_i\subseteq X$，补集都在 $X$ 内取，空族的交约定为 $X$。则
$$\left(\bigcup_{i\in I} A_i\right)^c=\bigcap_{i\in I}A_i^c,\qquad \left(\bigcap_{i\in I} A_i\right)^c=\bigcup_{i\in I}A_i^c.$$

## 它能推出什么 / 谁在用它
- ⇒ [`prop.closed-closure-laws`](../nodes/prop.closed-closure-laws.md) 闭集运算与闭包的邻域判据

- …另有出边，续页见 [第 4 页](./prop.de-morgan-sets.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.de-morgan-sets.2.md)

refs: Math 521 (UW–Madison, Spring 2010), §4.7, p. 10（空指标集的情形为自证）

## 说明
当 $I=\{1,2\}$ 时，两式成为 $(A\cup B)^c=A^c\cap B^c$ 和 $(A\cap B)^c=A^c\cup B^c$，其中 $A=A_1$，$B=A_2$。

引用：`prop.de-morgan-sets`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
