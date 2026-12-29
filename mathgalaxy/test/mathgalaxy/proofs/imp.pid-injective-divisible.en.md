# imp.pid-injective-divisible · implication · draft translation

thm.baer-criterion + prop.injective-divisible + def.divisible-module + def.pid + prop.zmod-is-ab ⇒ thm.pid-injective-divisible

Baer's criterion only needs to test principal ideals

**(Divisible $\implies$ injective.)** Apply `thm.baer-criterion`. Let $J \subseteq R$ be an ideal and $f : J \to M$ an $R$-linear map. In a principal ideal domain, $J = (a)$.
- $a = 0$: $J = 0$; simply take $x = 0$.
- $a \ne 0$: write $y := f(a)$; by divisibility take $x \in M$ with $a x = y$. For $r a \in J$, $f(r a) = r f(a) = r a x = (r a) x$ ✓, meaning that $f$ is multiplication by $x$.
Thus extensions always exist and $M$ is injective. ✓

> continued in proofs/imp.pid-injective-divisible.en.2.md
