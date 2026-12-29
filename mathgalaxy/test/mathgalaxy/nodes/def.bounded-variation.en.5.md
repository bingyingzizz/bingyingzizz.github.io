# bounded variation　`def.bounded-variation`
English entry · root `../`
[in graph](../#n=def.bounded-variation)　·　[Chinese page (authoritative)](./def.bounded-variation.md)

For partition refinement and concatenation, see `prop.variation-additive`; for restriction and constant extension, see `prop.bv-extension`.

## Statement · **draft**
Let $F : \mathbb{R} \to \mathbb{C}$. Define its **total variation function**

$$T_F(x) := \sup \{ \sum_{j=1}^{n} |F(x_j) - F(x_{j-1})| : n \ge 0, -\infty < x_0 < \cdots < x_n = x \}$$

Write $T_F(+\infty)=\sup_{x\in\mathbb R}T_F(x)$. If this quantity is finite, then $F$ is a **function of bounded variation**, and the space of such functions is denoted by $BV$.

> continued in nodes/def.bounded-variation.en.6.md
