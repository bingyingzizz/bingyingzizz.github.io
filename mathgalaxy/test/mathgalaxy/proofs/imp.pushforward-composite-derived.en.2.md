# imp.pushforward-composite-derived · implication · draft translation

Inverse image is exact, so by `prop.right-adjoint-injective` the functor $f_*$ preserves injective objects: inverse image preserves monomorphisms, and extension of maps holds in the source topos. Take a bounded-below injective replacement $I^\bullet$. Then $f_*I^\bullet$ is termwise injective, so compute the second derived functor directly. The natural isomorphism follows from $f'_*f_*I^\bullet\cong(f'\circ f)_*I^\bullet$. For a single sheaf $M$, both direct image functors are left exact and $f_*$ sends injective objects to objects acyclic for $f'_*$. Apply `cor.grothendieck-spectral`.

[Chinese original](./imp.pushforward-composite-derived.md)
