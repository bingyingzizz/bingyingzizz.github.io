# 平坦模　`def.flat-module`　·　续页（第 4 页）
[在星图里打开](../#n=def.flat-module)　·　第 1 页 [nodes/def.flat-module.md](./def.flat-module.md)　·　上一页 [nodes/def.flat-module.3.md](./def.flat-module.3.md)

## English abstract · **draft** · machine-drafted, pending author review; Chinese is authoritative（续）
Let $R$ be a unital ring. A right $R$-module $F$ is called a **flat module** if the functor $F\otimes_R-:R\text{-}\mathbf{Mod}\to\mathbf{Ab}$ is exact. It is additive (see `prop.tensor-bifunctor`), and by `prop.exact-functor-short-exact` this is equivalent to saying that every short exact sequence of left modules $0\to A\to B\to C\to0$ gives an exact sequence
$$0\to F\otimes_R A\to F\otimes_R B\to F\otimes_R C\to0.$$
Flatness of a left $R$-module $M$ means that $(-)\otimes_R M$ is exact on the category of right modules.
The tensor functor is always right exact; the addition

> 续见 [nodes/def.flat-module.5.md](./def.flat-module.5.md)
