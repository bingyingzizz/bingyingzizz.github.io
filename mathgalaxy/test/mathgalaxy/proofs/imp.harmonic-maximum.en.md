# imp.harmonic-maximum · implication · reviewed translation

thm.harmonic-mean-value + prop.connected-clopen ⇒ thm.harmonic-maximum

Use the mean-value property to show that the maximum set is both open and closed

**Step 1: The set of maxima.** Suppose $u$ is harmonic on $\Omega$ and attains a maximum $M$ at some point. Set

$$E := \{\, z \in \Omega : u(z) = M \,\} \ne \emptyset.$$

**Step 2: Closedness of $E$.** Since $u$ is continuous, $E$ is the preimage of the closed set $\{M\}$ in $\Omega$.

**Step 3: Openness of $E$.** Choose $a \in E$ and choose $r > 0$ such that $\overline{B(a, r)} \subset \Omega$. The mean-value property gives

$$M = u(a) = \frac{1}{2\pi}\int_0^{2\pi} u(a + r e^{i\theta})\,\mathrm{d}\theta.$$

> continued in proofs/imp.harmonic-maximum.en.2.md
