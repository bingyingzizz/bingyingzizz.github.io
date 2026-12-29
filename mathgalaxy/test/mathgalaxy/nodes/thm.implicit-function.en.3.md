# Implicit Function Theorem　`thm.implicit-function`
English entry · root `../`
[in graph](../#n=thm.implicit-function)　·　[Chinese page (authoritative)](./thm.implicit-function.md)

$$g(a) = b, \qquad F(x,y)=0\iff y=g(x)\qquad ((x,y)\in V\times W)$$

and

$$Dg(x) = - \bigl( D_y F(x, g(x)) \bigr)^{-1} D_x F(x, g(x))$$

## Notes · **reviewed**
Uniqueness concerns only solutions within the chosen neighborhood $V\times W$. Other solutions may exist far from $b$. For example, $y^2=1+x$ has two branches near $x=0$, and specifying $b=1$ selects the positive branch.

If the partial derivative is not invertible, local uniqueness may fail. For example, $x^2-y^2=0$ has two branches $y=x$ and $y=-x$ at the origin. But $y^3=0$ still has only the zero solution, so invertibility is merely sufficient.

> continued in nodes/thm.implicit-function.en.4.md
