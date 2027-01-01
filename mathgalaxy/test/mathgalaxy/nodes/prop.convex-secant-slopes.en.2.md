# Secant-slope criterion for convex functions　`prop.convex-secant-slopes`
English entry · root `../`
[in graph](../#n=prop.convex-secant-slopes)　·　[Chinese page (authoritative)](./prop.convex-secant-slopes.md)

1. $f$ is convex.
2. For all triples in $I$ with $x<w<z$, we have $R(x,w)\le R(w,z)$.
3. For all triples in $I$ with $x<w<z$, we have $R(x,w)\le R(x,z)\le R(w,z)$.

The equivalence still holds if we replace convexity by strict convexity and every $\le$ by $<$.

## Notes · **reviewed**
This characterization does not require $f$ to be differentiable. The third condition says that with one endpoint fixed, the secant slope is nondecreasing as the other endpoint increases. If $f$ is differentiable, letting the endpoints approach each other gives `thm.convex-criterion`.

> continued in nodes/prop.convex-secant-slopes.en.3.md
