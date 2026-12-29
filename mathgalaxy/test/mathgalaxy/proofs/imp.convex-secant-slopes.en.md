# imp.convex-secant-slopes · implication · draft translation

def.convex-function ⇒ prop.convex-secant-slopes

Rewriting the convexity inequality and comparing weighted averages

**Conditions 1 and 2.** Given $x<w<z$, put $t=(w-x)/(z-x)$. Then $0<t<1$ and $w=(1-t)x+tz$. Multiplying both sides of the convexity inequality $f(w)\le(1-t)f(x)+tf(z)$ by $z-x$ gives

$$(z-x)f(w)\le(z-w)f(x)+(w-x)f(z).$$

Since $z-x=(z-w)+(w-x)$, rearranging gives the equivalent inequality $(z-w)(f(w)-f(x))\le(w-x)(f(z)-f(w))$. Dividing by the positive number $(z-w)(w-x)$ gives the equivalent condition $R(x,w)\le R(w,z)$.

> continued in proofs/imp.convex-secant-slopes.en.2.md
