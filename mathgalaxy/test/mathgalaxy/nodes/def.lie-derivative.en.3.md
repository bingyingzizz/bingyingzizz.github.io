# Lie derivative　`def.lie-derivative`
English entry · root `../`
[in graph](../#n=def.lie-derivative)　·　[Chinese page (authoritative)](./def.lie-derivative.md)

See `prop.lie-derivative-laws` for operation formulas and `prop.flow-lie-derivative` for the derivative at nonzero time.

## Notes · **reviewed**
A local diffeomorphism $F$ pulls back vector fields by $F^*Y=(\mathrm dF)^{-1}\circ Y\circ F$. For example, when $F(x)=2x$, we have $F^*\partial_x=\tfrac12\partial_x$. The differential of a general smooth map need not be invertible.
**The flow need not be globally defined.** The map $\varphi_{t}$ only needs to be defined near $p$ for $|t| < \varepsilon$ (the local existence theorem `thm.flow-local` suffices), since the Lie derivative uses only the derivative at $t = 0$.

> continued in nodes/def.lie-derivative.en.4.md
