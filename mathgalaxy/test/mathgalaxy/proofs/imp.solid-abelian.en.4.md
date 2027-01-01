# imp.solid-abelian · implication · reviewed translation

**Identifying the subcategory and the generators.** The subcategory given by `lem.solid-completion-criterion` only requires the extension condition for extremally disconnected spaces. Given a profinite set $S$, use `prop.chaus-quotient-of-free` to take surjections from extremally disconnected spaces $E\to S$ and $E'\to E\times_S E$. By descent along covers and because the free group functor preserves colimits,
$$P_{E'}\longrightarrow P_E\longrightarrow P_S\to0$$
is exact, where the first arrow is the difference of the maps induced by the two projections. Applying `prop.solid-hypercover` to the Čech nerves of the two surjections, one first obtains a cokernel presentation of $L_S$, and then, using 

> continued in proofs/imp.solid-abelian.en.5.md
