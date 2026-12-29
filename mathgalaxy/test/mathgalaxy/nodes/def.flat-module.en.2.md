# Flat Module　`def.flat-module`
English entry · root `../`
[in graph](../#n=def.flat-module)　·　[Chinese page (authoritative)](./def.flat-module.md)

## Abstract · **draft**
Let $R$ be a unital ring. A right $R$-module $F$ is called a **flat module** if the functor $F\otimes_R-:R\text{-}\mathbf{Mod}\to\mathbf{Ab}$ is exact. It is additive (see `prop.tensor-bifunctor`), and by `prop.exact-functor-short-exact` this is equivalent to saying that every short exact sequence of left modules $0\to A\to B\to C\to0$ gives an exact sequence
$$0\to F\otimes_R A\to F\otimes_R B\to F\otimes_R C\to0.$$
Flatness of a left $R$-module $M$ means that $(-)\otimes_R M$ is exact on the category of right modules.
The tensor functor is always right exact; the additional requirement is preservation of monomorphisms, 

> continued in nodes/def.flat-module.en.3.md
