# imp.schwarz · implication · reviewed translation

$$|g(z)| \le \frac{1}{r} \qquad (|z| \le r).$$

**Step 3. Let $r \to 1$.** Fix $z \in \mathbb{D}$, choose $r > |z|$ and let $r \to 1$. Then $|g(z)| \le 1$, which means

$$|f(z)| \le |z| \qquad (z \in \mathbb{D}), \qquad |f'(0)| = |g(0)| \le 1.$$

**Step 4. Equality.** If some $z_0 \in \mathbb{D}$ satisfies $|g(z_0)| = 1$ (as happens when $z_0\ne0$ and $|f(z_0)| = |z_0|$), or if $|g(0)| = 1$ (when $|f'(0)| = 1$), the maximum modulus principle forces $g$ to be a constant $c$ with $|c| = 1$. Hence $f(z) = e^{i\theta} z$. ∎

The hypothesis $f(0)=0$ ensures that the Taylor series has no constant term. Dividing by $z$ still gives a power series, so the quotient extends holomorphically across the origin.

[Chinese original](./imp.schwarz.md)
