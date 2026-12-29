# Taylor Formula in Several Variables　`thm.taylor-multi`
English entry · root `../`
[in graph](../#n=thm.taylor-multi)　·　[Chinese page (authoritative)](./thm.taylor-multi.md)

$$f(a + h) = \sum_{|\alpha| \le k} \frac{D^{\alpha} f(a)}{\alpha!}\, h^{\alpha} + R_k(h)$$

where the remainder can be written, for some $\theta \in (0,1)$, as

$$R_k(h) = \sum_{|\alpha| = k+1} \frac{D^{\alpha} f(a + \theta h)}{\alpha!}\, h^{\alpha} = O\bigl(\|h\|^{k+1}\bigr)$$

## Notes · **draft**
Applying the one-variable Taylor formula along the line segment gives the very same intermediate parameter $\theta$. Expanding the iterated directional derivative into multi-indices leaves all partial derivatives of the same remainder order evaluated at the same point.

> continued in nodes/thm.taylor-multi.en.3.md
