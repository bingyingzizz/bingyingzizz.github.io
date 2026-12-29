# spectral sequence　`def.spectral-sequence`
English entry · root `../`
[in graph](../#n=def.spectral-sequence)　·　[Chinese page (authoritative)](./def.spectral-sequence.md)

## Statement · **draft**
A cohomological spectral sequence in an abelian category consists of:

1. Bigraded objects $E_r^{p,q}$ on each page ($p,q\in\mathbb Z$, $r\ge r_0$), with differentials satisfying $d_r^2=0$,

$$d^{p,q}_{r} : E^{p,q}_{r} \longrightarrow E^{p+r,\, q-r+1}_{r}$$

2. Specified isomorphisms from each page to the next, $E^{p,q}_{r+1}\cong\ker d^{p,q}_r/\operatorname{im}d^{p-r,q+r-1}_r$.

If the incoming and outgoing differentials at each fixed position are zero from some page onward, the specified isomorphisms give a stable value $E_\infty^{p,q}$.

> continued in nodes/def.spectral-sequence.en.5.md
