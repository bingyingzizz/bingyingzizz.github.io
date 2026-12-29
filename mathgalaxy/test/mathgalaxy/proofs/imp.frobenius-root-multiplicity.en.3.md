# imp.frobenius-root-multiplicity · implication · draft translation

**Multiplicity.** $M[X]$ is a commutative ring with identity satisfying $p\cdot1=0$. Iterating the Frobenius homomorphism $e$ times gives $(X-\beta)^q=X^q-\beta^q=X^q-\gamma$. Substituting $Y=X^q$ gives
$$f(X)=g(X^q)=(X-\beta)^q\,h(X^q).$$
The value of $h(X^q)$ at $\beta$ is $h(\gamma)\ne0$, so by `thm.factor-theorem` $X-\beta$ does not divide $h(X^q)$. If $(X-\beta)^{q+1}\mid f$, then by `prop.polynomial-ring-domain` in the integral domain $M[X]$ we can cancel $(X-\beta)^q$ and obtain $X-\beta\mid h(X^q)$, a contradiction. Therefore the multiplicity of $\beta$ is exactly $q=p^e$. When $e=0$, we have $q=1$ and the argument is unchanged. ∎

> continued in proofs/imp.frobenius-root-multiplicity.en.4.md
