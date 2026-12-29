# 共尾函子不改变余极限　`thm.cofinal-colimit`
共尾 $\implies$ 沿 $F$ 算余极限与沿 $I$ 算同构
layer 14 · 定理 · 图与极限 · 范畴论
[在星图里打开](../#n=thm.cofinal-colimit)　·　[节点索引](../index.md)

设 $F : J \to I$ 是小范畴之间的**共尾**函子，$D : I \to \mathcal{C}$ 是图。沿 $F$ 限制，给出 $D$ 上的余锥与 $D\circ F$ 上的余锥之间的双射，它保持余锥的顶点，并对顶点自然。

因此 $\varinjlim_{j \in J} D(F(j))$ 存在当且仅当 $\varinjlim_{i \in I} D(i)$ 存在。此时由结构态射诱导的典范态射是同构：

$$\varinjlim_{j \in J} D\bigl(F(j)\bigr) \;\cong\; \varinjlim_{i \in I} D(i).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.cofinal-colimit.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.cofinal-colimit.4.md)

refs: The Stacks Project, Lemma 4.17.2 (Tag 04E7)；M. Kashiwara, P. Schapira, Categories and Sheaves (Springer, 2006), Proposition 2.5.2, pp. 57–58

> 说明见 `notes/thm.cofinal-colimit.md`

引用：`thm.cofinal-colimit`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
