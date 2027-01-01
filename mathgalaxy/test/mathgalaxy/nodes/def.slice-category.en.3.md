# slice category　`def.slice-category`
English entry · root `../`
[in graph](../#n=def.slice-category)　·　[Chinese page (authoritative)](./def.slice-category.md)

## Notes · **draft**
Take the Yoneda embedding $h:\mathcal C\to\widehat{\mathcal C}$ and view $T$ as a functor from the one-object terminal category. By `prop.slice-cartesian`, the Yoneda bijection associates a section $s\in T(X)$ to a natural transformation $\alpha:h_X\to T$; the morphism condition $T(f)(s')=s$ is precisely $\alpha=\alpha'\circ h_f$. Identities and composition retain the underlying arrows, so $\mathcal C/T\cong(h\downarrow T)$, a special case of `def.comma-category`. If $T=h_X$, a section is an arrow $Y\to X$, giving `def.object-slice-category`: $\mathcal C/h_X\cong\mathcal C/X$. A general $T$ need not be represe

> continued in nodes/def.slice-category.en.4.md
