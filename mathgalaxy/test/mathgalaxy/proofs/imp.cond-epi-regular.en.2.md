# imp.cond-epi-regular · implication · draft translation

Suppose $f:X\to Y$ is epic and $g:X\to Z$ agrees on the two kernel pair projections. Take any $y\in Y(T)$. By `prop.sheaf-epi-criterion` and `def.condensed-set`, lift it along a cover to $x_i$. By `prop.cond-limits-colimits` the kernel pair is computed pointwise, so on overlaps the two lifts form a section of the kernel pair, and $g(x_i)$ agree and glue uniquely to $z\in Z(T)$. Given any two choices, take their common pullback cover; the same argument gives the same $z$. Pulling back the cover and lifts together shows naturality, giving a morphism by `def.condensed-set-category`, namely $h:Y\to Z$. For $y=f(x)$ a global lift gives $hf=g$. Uniqueness follows from epicity.

[Chinese original](./imp.cond-epi-regular.md)
