# imp.integral-ac-continuity · implication · reviewed translation

prop.integral-gives-ac + thm.ac-epsilon-delta + prop.integral-abs-ineq ⇒ cor.ac-integral-continuity

Integration defines an absolutely continuous measure $\implies$ absolute continuity of the integral

Set $\lambda(E)=\int_E|f|\,d\mu$. This is a finite positive measure with $\lambda\ll\mu$. Given $\varepsilon>0$, apply the criterion for absolute continuity with tolerance $\varepsilon/2$ to obtain $\delta>0$. If $\mu(E)<\delta$, then $|\int_E f\,d\mu|\le\lambda(E)\le\varepsilon/2<\varepsilon$.

[Chinese original](./imp.integral-ac-continuity.md)
