# imp.cech-cochain-formula · implication · draft translation

By `def.topos`, coproducts are preserved by pullback. Expand the coproduct in each factor, use that representable functors send fiber products to objectwise fiber products, and apply preservation of finite limits by sheafification in `thm.sheafification` to obtain
$$P_n\cong\coprod_{i_0,\ldots,i_n}h_{X_{i_0}\times_X\cdots\times_X X_{i_n}}^\sharp.$$
The equality for representable presheaves follows directly from the fiber product universal property. By `def.free-abelian-sheaf`, group homomorphisms from $\mathbb Z[P_n]$ to $M$ correspond to maps from $P_n$ to the underlying set sheaf of $M$. The coproduct universal property identifies these with families of maps out of the summands. By 

> continued in proofs/imp.cech-cochain-formula.en.3.md
