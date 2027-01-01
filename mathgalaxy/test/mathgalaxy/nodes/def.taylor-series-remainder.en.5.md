# Taylor series and remainder　`def.taylor-series-remainder`
English entry · root `../`
[in graph](../#n=def.taylor-series-remainder)　·　[Chinese page (authoritative)](./def.taylor-series-remainder.md)

Infinite differentiability alone does not guarantee this. Set $f(0)=0$ and for $x\ne0$ put $f(x)=e^{-1/x^2}$. At $x\ne0$ every derivative is a polynomial in $1/x$ times $e^{-1/x^2}$. Even after division by $x$ each tends to zero as $x\to0$, so all derivatives of $f$ vanish at zero. Its Taylor series is identically zero, whereas $f(x)>0$ for $x\ne0$.

A common bound for all derivatives suffices. See `thm.taylor-series-bounded-derivatives`.

## Incoming relations and proofs

- [dep.mvt33-taylor-polynomial](../proofs/dep.mvt33-taylor-polynomial.en.md) · definition (reviewed)

> continued in nodes/def.taylor-series-remainder.en.6.md
