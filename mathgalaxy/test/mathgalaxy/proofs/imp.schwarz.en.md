# imp.schwarz · implication · reviewed translation

def.holomorphic + thm.max-modulus + thm.taylor-complex ⇒ lem.schwarz

Holomorphicity and the maximum modulus principle $\implies$ Schwarz lemma

**Step 1. Factor out $z$.** Since $f(0) = 0$ and $f$ is holomorphic, the Taylor series of $f$ has no constant term. Thus $f(z) = z\,g(z)$, where

$$g(z) := \begin{cases} \dfrac{f(z)}{z}, & z \ne 0, \\ f'(0), & z = 0 \end{cases}$$

is holomorphic on $\mathbb{D}$. The singularity at $0$ is **removable**, with the missing value $f'(0)$.

**Step 2. Apply the maximum modulus principle on the disk bounded by $|z| = r$.** For $0 < r < 1$, on $|z| = r$ we have $|g(z)| = |f(z)|/r \le 1/r$ because $|f| \le 1$. The maximum modulus principle gives

> continued in proofs/imp.schwarz.en.2.md
