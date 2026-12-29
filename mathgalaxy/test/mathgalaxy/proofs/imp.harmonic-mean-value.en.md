# imp.harmonic-mean-value · implication · draft translation

thm.harmonic-conjugate + prop.holomorphic-mean-value + prop.circle-to-area-mean ⇒ thm.harmonic-mean-value

Take real parts of the holomorphic circular mean and use the polar-coordinate mean lemma

**Step 1: Express $u$ as the real part of a holomorphic function.** By the harmonic conjugate existence theorem for a disk, there is a holomorphic function $f$ on $B(a,R)$ such that $u = \operatorname{Re} f$.

**Step 2: Circle average.** Applying `prop.holomorphic-mean-value` on $B(a,R)$ to the holomorphic function $f$ and to $r<R$ gives $f(a)=\frac1{2\pi}\int_0^{2\pi}f(a+r e^{i\theta})\,\mathrm d\theta$. Taking real parts gives the desired circle average for $u(a)$. This identity holds for every $0<r<R$.

> continued in proofs/imp.harmonic-mean-value.en.2.md
