# l'Hôpital's rule　`thm.lhopital`
English entry · root `../`
[in graph](../#n=thm.lhopital)　·　[Chinese page (authoritative)](./thm.lhopital.md)

$$\lim_{x\to x_0}\frac{f(x)}{g(x)}=L=\lim_{x\to x_0}\frac{f'(x)}{g'(x)}.$$

If the hypotheses hold on both sides and the resulting limits agree, the two-sided conclusion follows.

## Notes · **reviewed**
If the ratio of the derivatives has no limit, the rule does not apply, yet the original ratio may converge. For example, set $f(x)=x+x^2\sin(1/x)$ and $g(x)=x$. As $x\to0^+$ we have $f(x)/g(x)\to1$, while $f'(x)/g'(x)=1+2x\sin(1/x)-\cos(1/x)$ has no limit.

## Incoming relations and proofs

- [dep.onesided-lhopital](../proofs/dep.onesided-lhopital.en.md) · definition (reviewed)

> continued in nodes/thm.lhopital.en.3.md
