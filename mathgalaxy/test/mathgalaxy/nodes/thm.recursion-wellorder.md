# 超限递归　`thm.recursion-wellorder`
良序集上的递归定理
layer 8 · 定理 · 序数与超限 · 集合论
[在星图里打开](../#n=thm.recursion-wellorder)　·　[节点索引](../index.md)

设 $(W,\preceq)$ 是良序集，记 $W_{<w}=\{v\in W:v\prec w\}$。设 $G$ 是由公式给出的运算，允许带固定集合参数。对每个 $w\in W$ 及每个定义域为 $W_{<w}$ 的函数 $g$，都要求 $G(g)$ 是唯一确定的集合。那么存在唯一的函数 $F$，其定义域为 $W$，且
$$F(w)=G(F\upharpoonright W_{<w})\qquad(w\in W).$$

## 它能推出什么 / 谁在用它
- ⇒ [`lem.zorn`](../nodes/lem.zorn.md) Zorn 引理

- …另有出边，续页见 [第 4 页](./thm.recursion-wellorder.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.recursion-wellorder.2.md)

refs: K. Kunen, Set Theory (1980), I.9, Theorems 9.2–9.3, pp. 24–25, 27；I.7, Theorem 7.6, p. 17（良序与序数同构，图中另证）；Jech, Set Theory, 2.3

> 说明见 `notes/thm.recursion-wellorder.md`

引用：`thm.recursion-wellorder`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
