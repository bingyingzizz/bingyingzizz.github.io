# imp.bd-ss-stonean · implication · draft translation

By `thm.cond-topos`, the category of condensed sets $\mathcal T$ at the fixed size bound is a Grothendieck topos. Take the representable object $S$ within the bound; by `prop.slice-topos` there is a slice topos with projection $j_S:\mathcal T/S\to\mathcal T$, whose inverse image sends $X$ to $X\times S\to S$. By `prop.topos-morphism-abelian-adjunction`, $j_S^{-1}$ is exact on abelian group objects. By `prop.abelian-slice-adjunction`, its left adjoint $j_{S!}$ is also exact, so by `prop.right-adjoint-injective`, $j_S^{-1}$ preserves injective objects. Thus after choosing an injective resolution $N\to I^\bullet$, $j_S^{-1} I^\bullet$ is an injective resolution of $j_S^{-1}N$.

> continued in proofs/imp.bd-ss-stonean.en.3.md
