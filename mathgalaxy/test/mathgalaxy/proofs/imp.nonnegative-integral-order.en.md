# imp.nonnegative-integral-order · implication · reviewed translation

def.integral-nonneg + def.ae + prop.simple-integral-props ⇒ prop.nonnegative-integral-order

Remove the exceptional null set from the simple functions

Choose a measurable null set $N$ such that $f\le g$ holds on $N^c$. For any nonnegative simple function $\varphi\le f$, the intersection of each layer with $N$ is null, so $\int\varphi=\int\varphi\mathbf1_{N^c}\le\int g$. Taking the supremum proves the conclusion. Interchanging $f,g$ gives the equality case. Since $f\mathbf1_E$ equals zero almost everywhere, the final formula follows.

[Chinese original](./imp.nonnegative-integral-order.md)
