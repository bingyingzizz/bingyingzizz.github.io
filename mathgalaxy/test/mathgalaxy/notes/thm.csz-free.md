# 整值连续函数群的自由性　`thm.csz-free`　·　说明
根 `../`

这是 Nöbeling 的自由性定理，适用于任意投射有限集 $S$，例如 $\mathbb{Z}_p$。

反直觉的地方：$C(S,\mathbb{Z})$ 看起来像「每点给一个整数」的无穷乘积，却**总是自由**的 —— 而它的对偶 $M(S,\mathbb{Z}) = \prod_I \mathbb{Z}$ 才是大的那一头。

⭐ 它是整个固态理论的支点：没有它，$\mathbb Z[S]^{\blacksquare}$ 就说不成 $\prod_I \mathbb{Z}$，`thm.solid-abelian` 里的「紧投射生成元」也就无从谈起。

⚠ 注意 $C(S,\mathbb{Z})$ 与 $C(S,\mathbb{R})$ 行为完全不同（$S$ 紧、$\mathbb{Z}$ 离散，故 $C(S,\mathbb{Z})$ 的每个函数像有限，自动有界）：这里说的是 $C(S,\mathbb{Z})$ 作为抽象阿贝尔群；$C(S,\mathbb{R})$ 作为抽象向量空间当然有基，不能把前者的自由性直接搬过去。
