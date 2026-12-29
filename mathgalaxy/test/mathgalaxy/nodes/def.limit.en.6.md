# limit and colimit　`def.limit`
English entry · root `../`
[in graph](../#n=def.limit)　·　[Chinese page (authoritative)](./def.limit.md)

## Statement · **draft**
A limit of a diagram $D : I \to \mathcal{C}$ is a cone on $D$, denoted by $(\varprojlim D,\ p_i)$, satisfying the following universal property: for any cone $(Y,\ g_i)$, there exists a unique morphism $g : Y \to \varprojlim D$ such that

$$p_i \circ g = g_i \qquad (i \in I)$$

Equivalently, the following bijection induced by the projections is natural in $Y$ (see `def.representable`):

$$\operatorname{Hom}_{\mathcal{C}^{I}}(\Delta Y, D) \;\cong\; \operatorname{Hom}_{\mathcal{C}}(Y, \varprojlim D)$$

> continued in nodes/def.limit.en.7.md
