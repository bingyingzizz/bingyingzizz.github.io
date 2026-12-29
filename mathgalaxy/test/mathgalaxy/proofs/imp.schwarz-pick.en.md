# imp.schwarz-pick · implication · draft translation

lem.schwarz + prop.disk-automorphisms ⇒ thm.schwarz-pick

Schwarz lemma and disk automorphisms $\implies$ Schwarz–Pick theorem

**Step one: Disk automorphisms.** For $|a| < 1$ define

$$\varphi_a(z) := \frac{z - a}{1 - \overline{a}\, z}.$$

By `prop.disk-automorphisms` this is a biholomorphic map from $\mathbb{D}$ to itself, with $\varphi_a(a) = 0$.

**Step two: Move the two points to the origin.** Put

$$F := \varphi_{f(z_0)} \circ f \circ \varphi_{z_0}^{-1}.$$

This is a holomorphic map $\mathbb{D} \to \mathbb{D}$, with $F(0) = \varphi_{f(z_0)}(f(z_0)) = 0$.

**Step three: Apply Schwarz's lemma.** We obtain $|F(w)| \le |w|$. Substituting $w = \varphi_{z_0}(z)$ gives

> continued in proofs/imp.schwarz-pick.en.2.md
