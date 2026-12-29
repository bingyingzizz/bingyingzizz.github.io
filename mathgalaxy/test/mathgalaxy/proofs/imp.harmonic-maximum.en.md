# imp.harmonic-maximum · implication · draft translation

thm.harmonic-mean-value + prop.connected-clopen ⇒ thm.harmonic-maximum

Use the mean value property to show that the set of maximum points is both open and closed

**Step 1: Define the set of maximum points.** Suppose $u$ is harmonic on $\Omega$ and attains its maximum $M$ at a point. Put

$$E := \{\, z \in \Omega : u(z) = M \,\} \ne \emptyset.$$

**Step 2: $E$ is closed.** $u$ is continuous and $E$ is the preimage in $\Omega$ of the closed set $\{M\}$.

**Step 3: $E$ is open.** Take $a \in E$ and choose $r > 0$ such that $\overline{B(a, r)} \subset \Omega$. By the mean value property,

$$M = u(a) = \frac{1}{2\pi}\int_0^{2\pi} u(a + r e^{i\theta})\,\mathrm{d}\theta.$$

> continued in proofs/imp.harmonic-maximum.en.2.md
