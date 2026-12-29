# 共始函子不改变极限　`thm.coinitial-limit`
共始 $\implies$ 沿 $F$ 算极限与沿 $I$ 算同构
layer 15 · 定理 · 图与极限 · 范畴论
[在星图里打开](../#n=thm.coinitial-limit)　·　[节点索引](../index.md)

设 $F:J\to I$ 是小范畴之间的**共始**函子，$D:I\to\mathcal C$ 是图。沿 $F$ 限制，给出 $D$ 上的锥与 $D\circ F$ 上的锥之间的双射，它保持锥的顶点，并对顶点自然。

因此 $\varprojlim_{j\in J}D(F(j))$ 存在当且仅当 $\varprojlim_{i\in I}D(i)$ 存在。此时由投影诱导的典范态射是同构：

$$\varprojlim_{i\in I}D(i)\;\cong\;\varprojlim_{j\in J}D\bigl(F(j)\bigr).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.coinitial-limit.2.md)

refs: The Stacks Project, Lemma 4.17.4 (Tag 002R)；M. Kashiwara, P. Schapira, Categories and Sheaves (Springer, 2006), Proposition 2.5.2, pp. 57–58

> 说明见 `notes/thm.coinitial-limit.md`

引用：`thm.coinitial-limit`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
