# imp.cauchy-mvt · implication · draft translation

thm.rolle + thm.derivative-rules + prop.continuous-arithmetic ⇒ thm.cauchy-mvt

Rolle's theorem $\implies$ Cauchy's mean value theorem

Write $A=f(b)-f(a)$ and $B=g(b)-g(a)$, and set $h(t)=Ag(t)-Bf(t)$. By the arithmetic of continuous functions, $h$ is continuous on $[a,b]$. By the differentiation rules, $h$ is differentiable on $(a,b)$ with $h'(t)=Ag'(t)-Bf'(t)$. Also $h(b)-h(a)=AB-BA=0$. Rolle's theorem gives an interior point $\xi$ with $0=h'(\xi)=Ag'(\xi)-Bf'(\xi)$, which is the cross-multiplied form.

If $g'$ never vanishes, then $B\ne0$, since otherwise applying Rolle's theorem to $g$ would give a zero of $g'$. We can therefore divide both sides by $Bg'(\xi)$ to obtain the ratio form. ∎

**Conclusion.**

> continued in proofs/imp.cauchy-mvt.en.2.md
