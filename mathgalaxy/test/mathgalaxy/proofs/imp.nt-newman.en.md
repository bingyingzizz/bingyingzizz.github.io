# imp.nt-newman · implication · draft translation

def.limsup-filter + lem.newman-tauberian + lem.primorial-bound + prop.zeta-log-derivative + thm.dct + prop.zeta-continuation + thm.zeta-no-zeros-line1 + lem.psi-theta-asymptotic + lem.theta-pi-equivalence ⇒ thm.prime-number-theorem

Apply Newman's theorem to $\psi(e^t)e^{-t}-1$, then use monotonicity to obtain the limit

**Construct a bounded function.** Take $f(t)=\psi(e^{t})e^{-t}-1$. By `lem.primorial-bound` we have $\theta(x)=O(x)$, and `lem.psi-theta-asymptotic` then gives $\psi(x)=O(x)$. Hence $f$ is bounded and locally integrable on $[0,\infty)$.

> continued in proofs/imp.nt-newman.en.2.md
