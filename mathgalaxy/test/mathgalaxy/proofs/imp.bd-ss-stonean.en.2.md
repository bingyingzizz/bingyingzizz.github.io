# imp.bd-ss-stonean · implication · reviewed translation

By `thm.cond-topos`, the category $\mathcal T$ of condensed sets subject to the fixed size bound is a Grothendieck topos. Take a representable object $S$ within that bound. By `prop.slice-topos` we get the slice topos and projection $j_S:\mathcal T/S\to\mathcal T$; inverse image takes $X$ to $X\times S\to S$. According to `prop.topos-morphism-abelian-adjunction`, $j_S^{-1}$ is exact on abelian group objects. Its left adjoint $j_{S!}$ is likewise exact by `prop.abelian-slice-adjunction`; hence `prop.right-adjoint-injective` implies that $j_S^{-1}$ preserves injective objects. After taking an injective resolution $N\to I^\bullet$, we therefore have an injective resolution $j_S^{-1} I^\bullet$ of $j_S^{-1}N$.

> continued in proofs/imp.bd-ss-stonean.en.3.md
