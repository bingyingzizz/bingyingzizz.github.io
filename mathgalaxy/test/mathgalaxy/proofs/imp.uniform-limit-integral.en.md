# imp.uniform-limit-integral · implication · draft translation

def.riemann-integrable + thm.riemann-criterion + prop.integral-linear + prop.integral-order + prop.uniform-sup-criterion ⇒ thm.uniform-limit-integral

Proving integrability using the oscillation criterion, then estimating the integral error

By `prop.uniform-sup-criterion`, $\delta_n=\sup_{x\in[a,b]}|f_n(x)-f(x)|$ tends to zero. Choose $m$ so that $\delta_m<1$; by `def.riemann-integrable`, $f_m$ is bounded, so $|f|\le |f_m|+1$ also shows that the limiting function is bounded.

> continued in proofs/imp.uniform-limit-integral.en.2.md
