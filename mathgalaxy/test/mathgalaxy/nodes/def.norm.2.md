# 范数　`def.norm`　·　续页（第 2 页）
[在星图里打开](../#n=def.norm)　·　第 1 页 [nodes/def.norm.md](./def.norm.md)

## English abstract · **draft** · machine-drafted, pending author review; Chinese is authoritative（续）
Let $E$ be a vector space over $\mathbb{K}$ ($\mathbb{K} = \mathbb{R}$ or $\mathbb{C}$). A function $\|\cdot\| : E \to [0, +\infty)$ is called a **norm** if

1. $\|x\| = 0 \iff x = 0$;
2. $\|\lambda x\| = |\lambda|\,\|x\|$;
3. $\|x + y\| \le \|x\| + \|y\|$.
That is, a norm is a positive definite seminorm.
A norm gives the length of a vector, and the length of the difference of two vectors gives their distance. Conversely, for when a metric comes from a norm, see `prop.norm-induces-metric`. A vector space with a specified norm is called a `def.normed-space`. Relaxing the third axiom yields `def.quasi-norm`, retaining positive definiteness and absolute homogeneity.

> 续见 [nodes/def.norm.3.md](./def.norm.3.md)
