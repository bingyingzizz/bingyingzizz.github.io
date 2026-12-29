# imp.low-degree-root-test · implication · reviewed translation

thm.factor-theorem + prop.polynomial-ring-domain ⇒ prop.low-degree-root-test

Finding a linear factor by splitting the degree into positive summands

If $a\in K$ is a root, the factor theorem gives $f=(x-a)h$. The product degree formula yields $\deg h=\deg f-1\ge1$, so $f$ is reducible.

Conversely, suppose $f=gh$ with both factors of positive degree. Since their degrees sum to at most three, at least one factor is linear. Write it as $ux+v$ with $u\ne0$. Then $-v/u\in K$ is a root of $f$.

In degree two or three, a linear factor corresponds exactly to a root in the coefficient field, and every nontrivial factorization into factors of positive degree includes a linear factor.

[Chinese original](./imp.low-degree-root-test.md)
