# imp.fubini-integrable · implication · draft translation

thm.tonelli + prop.finite-integral-consequences + prop.nonnegative-integral-order + def.integral-complex + prop.L1-vector-space + prop.integrability-criteria + def.integral-real + prop.integrable-domination ⇒ thm.fubini-tonelli

First control the absolute value, then integrate the positive and negative parts of the real and imaginary components separately

For $|f|$, apply `thm.tonelli`. The function $A(x)=\int_Y|f_x|\,d\nu$ is measurable and $\int_X A\,d\mu=\int |f|\,dm<\infty$. By `prop.finite-integral-consequences`, $Z=\{A=\infty\}$ is a measurable null set. For every $x\notin Z$, $f_x\in L^1(\nu)$.

> continued in proofs/imp.fubini-integrable.en.2.md
