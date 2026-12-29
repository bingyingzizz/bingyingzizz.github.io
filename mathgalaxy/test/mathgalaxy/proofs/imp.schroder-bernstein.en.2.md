# imp.schroder-bernstein · implication · draft translation

**② Define $h : A \to B$.**
$$h(a) := \begin{cases} f(a), & a \in A^{*} \\ g^{-1}(a), & a \in A^{\sharp} \end{cases}$$

For $a \in A^{\sharp}$ we have $a \in g(B)$, so $g^{-1}(a)$ is meaningful. Here $g^{-1}$ denotes the inverse map after restricting the codomain to $g(B)$; on sets $g^{-1}(D)$ below denotes preimages. Indeed if $a \notin g(B)$ then $a \in A_0 \subseteq A^{*}$, contradicting $a \in A^{\sharp}$.

**③ $h$ is injective.** There are three cases: both in $A^{*}$, use injectivity of $f$; both in $A^{\sharp}$, use injectivity of $g$; one on each side, $h(A^{*}) = f(A^{*})$ and

$$f(A^{*}) = \bigcup_{n} f(A_n) = \bigcup_{n} g^{-1}(A_{n+1}) \subseteq g^{-1}(A^{*} \setminus A_0)$$

> continued in proofs/imp.schroder-bernstein.en.3.md
