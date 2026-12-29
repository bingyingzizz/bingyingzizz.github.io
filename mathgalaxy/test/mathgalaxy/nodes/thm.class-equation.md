# 类方程　`thm.class-equation`
定理（类方程）：$|G| = |Z(G)| + \sum [G : C_G(x_i)]$
layer 22 · 定理 · 群作用与置换 · 抽象代数
[在星图里打开](../#n=thm.class-equation)　·　[节点索引](../index.md)

设 $G$ 是有限群，$Z(G)$ 是它的中心，$x_1, \ldots, x_r$ 是**非中心共轭类**的一组代表元，$C_G(x)$ 是 $x$ 的中心化子（见 `def.centralizer`）。则

$$|G| = |Z(G)| + \sum_{i=1}^{r} \bigl[ G : C_G(x_i) \bigr]$$

其中每一项 $[G : C_G(x_i)]$ 都整除 $|G|$，且 $\ge 2$。

## 它能推出什么 / 谁在用它
- ⇒ [`cor.p-group-center`](../nodes/cor.p-group-center.md) 非平凡有限 p 群的中心非平凡

- …另有出边，续页见 [第 4 页](./thm.class-equation.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.class-equation.2.md)

refs: J. S. Milne, Group Theory, v4.01, Proposition 4.12, p. 62

## 说明
单点共轭类恰好来自中心。应用见 `cor.p-group-center`。

引用：`thm.class-equation`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
