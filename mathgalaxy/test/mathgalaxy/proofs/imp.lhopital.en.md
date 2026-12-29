# imp.lhopital · implication · draft translation

thm.cauchy-mvt + prop.differentiable-implies-continuous + def.function-limit-onesided ⇒ thm.lhopital

Cauchy's mean value theorem $\implies$ L'Hôpital's rule

By differentiability, $f,g$ are continuous on the given punctured one-sided neighborhood. Write $q=f'/g'$. By hypothesis $q$ tends from this side to $L$.

**Both functions tend to zero.** Set $f(x_0)=g(x_0)=0$. Then $f,g$ are continuous on the closed interval with endpoints $x,x_0$. By Cauchy's mean value theorem, $g(x)\ne g(x_0)=0$ and

$$\frac{f(x)}{g(x)}=\frac{f(x)-f(x_0)}{g(x)-g(x_0)}=q(\xi),$$

> continued in proofs/imp.lhopital.en.2.md
