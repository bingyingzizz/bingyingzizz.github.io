# imp.cech-cochain-formula · implication · draft translation

By `def.topos`, coproducts are preserved by pullback. Expand the coproduct in each factor, then use `prop.associated-sheaf-finite-limits`, since the associated-sheaf functor preserves these existing finite fiber products, to obtain
$$P_n\cong\coprod_{i_0,\ldots,i_n}h_{X_{i_0}\times_X\cdots\times_X X_{i_n}}^\sharp.$$
By `def.free-abelian-sheaf`, group homomorphisms from $\mathbb Z[P_n]$ to $M$ correspond to maps from $P_n$ to the underlying set sheaf of $M$. The coproduct universal property identifies these with families of maps out of the summands. By `prop.associated-sheaf-sections`, each component naturally corresponds to sections of $M$ on the corresponding fiber product, with addition compone

> continued in proofs/imp.cech-cochain-formula.en.3.md
