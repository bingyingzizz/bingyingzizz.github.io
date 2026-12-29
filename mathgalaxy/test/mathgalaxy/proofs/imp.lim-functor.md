# 由自然性构造唯一的锥映射
`imp.lim-functor` · 推出 · strong 边 · 根 `../`

`def.limit` 极限/余极限 + `def.natural-transformation` 自然变换 → `thm.lim-functor` 极限的函子性

**锥。** 选定的投影 $\pi^{F}_{i} : \varprojlim F \to F(i)$ 组成 $F$ 的泛锥。对 $I$ 中的 $u:i\to j$，由 `def.natural-transformation` 的自然性等式与锥条件，
$$G(u)\circ\alpha_{i}\circ\pi^{F}_{i} = \alpha_{j}\circ F(u)\circ\pi^{F}_{i} = \alpha_{j}\circ\pi^{F}_{j}.$$
所以各 $\alpha_{i}\circ\pi^{F}_{i}$ 组成以 $\varprojlim F$ 为顶点的 $G$ 上的锥。

**唯一态射。** 由 `def.limit` 中 $\varprojlim G$ 的泛性质，存在唯一的 $\varprojlim\alpha$ 满足 $\pi^{G}_{i}\circ\varprojlim\alpha = \alpha_{i}\circ\pi^{F}_{i}$（对一切 $i$）。

> 续见 proofs/imp.lim-functor.2.md
