# Arc Length　`def.arc-length`
English entry · root `../`
[in graph](../#n=def.arc-length)　·　[Chinese page (authoritative)](./def.arc-length.md)

For $a\le\alpha\le\beta\le b$, the arc length of $\gamma$ on the subinterval $[\alpha,\beta]$ is the integral of the norm of the original velocity, $\int_\alpha^\beta\lVert\gamma'(t)\rVert\,\mathrm dt$. When $\alpha=\beta$, the integral is defined to be zero, so the length on a singleton subinterval is zero. This is only a convention about integrals; no separate parametrized curve or derivative is defined on a singleton.

On a general interval $I$, for a $C^1$ parametrized curve, the **arc-length function** measured from $t_{0}\in I$ is

$$s(t) := \int_{t_{0}}^{t}\lVert\gamma'(u)\rVert\,\mathrm{d}u ,\qquad t\in I.$$

> continued in nodes/def.arc-length.en.3.md
