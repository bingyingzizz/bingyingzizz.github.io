# dep.ringhom-ideal · implication · draft translation

def.ring-hom + def.ideal + def.ring ⇒ prop.ring-kernel-image

Checking closure under differences and products

Additivity gives $f(0)=f(0)+f(0)$, so $f(0)=0$ and hence $f(x-y)=f(x)-f(y)$. The kernel contains zero and is closed under subtraction. It is therefore also closed under negation and addition, since $-x=0-x$ and $x+y=x-(-y)$. If $x$ is in the kernel, then every $a\in R$ satisfies $f(ax)=f(a)f(x)=0=f(xa)$, so the kernel is a two-sided ideal. The image contains $f(1_R)=1_S$ and is closed under differences and products, because $f(x)f(y)=f(xy)$. It is therefore a unital subring. Finally, $f(x)=f(y)\iff x-y\in\ker f$, so injectivity is equivalent to the kernel being zero.

> continued in proofs/dep.ringhom-ideal.en.2.md
