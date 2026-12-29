# maximal function　`def.maximal-function`
English entry · root `../`
[in graph](../#n=def.maximal-function)　·　[Chinese page (authoritative)](./def.maximal-function.md)

This is the centered **Hardy–Littlewood maximal function** of $f$. The supremum may be infinite or unattained at any radius. In the centered case, unlike the uncentered case, every ball must be centered at $x$, not just contain $x$. Lower semicontinuity is established in `prop.maximal-lsc`, and the maximal function dominates the absolute value of the original function almost everywhere, as shown in `cor.maximal-dominates`.

## Statement · **draft**
Let $f \in L^1_{loc}$. Define

$$Hf(x) := \sup_{r > 0} \frac{1}{m(B(x, r))} \int_{B(x, r)} |f(y)| dy = \sup_{r > 0} A_r |f|(x)$$

> continued in nodes/def.maximal-function.en.3.md
