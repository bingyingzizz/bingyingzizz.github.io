# imp.schroder-bernstein · implication · draft translation

def.bijection + thm.induction + prop.image-operations + prop.image-preimage-laws ⇒ thm.schroder-bernstein

Iterate the two injections alternately and divide the domain into two parts

Let $f : A \to B$ and $g : B \to A$ both be injections. Divide $A$ into two parts, using $f$ on one and $g^{-1}$ on the other to form a bijection.

**① Construct a sequence of sets.** Put

$$A_0 := A \setminus g(B), \qquad A_{n+1} := g(f(A_n))$$

The recursion rule $D\mapsto g(f(D))$ is a self-map of the power set $\mathcal P(A)$, so `thm.induction` determines the sequence. Put

$$A^{*} := \bigcup_{n=0}^{\infty} A_n, \qquad A^{\sharp} := A \setminus A^{*}$$

> continued in proofs/imp.schroder-bernstein.en.2.md
