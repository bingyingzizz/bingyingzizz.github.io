# imp.strict-c0-renorming · implication · draft translation

s complete as well.
By the triangle inequality and $(a+b)^2\le2(a^2+b^2)$, we have $\|(x+y)/2\|_\infty^2\le(\|x\|_\infty^2+\|y\|_\infty^2)/2$. Applying the parallelogram identity to $Tx,Ty$ gives
$$N((x+y)/2)^2\le (N(x)^2+N(y)^2)/2-\|T(x-y)\|_2^2/4.$$
Since $T$ is injective, the midpoint of two distinct unit vectors lies in the open unit ball.
For $n\ge2$, let $d_n=\sqrt{3/2+2^{-n}}$, $x_n=(e_1+e_n)/d_n$, and $y_n=(e_1-e_n)/d_n$. Both have $N$ norm one, their distance is at least $2/d_n>1$, and the midpoint norm is $\sqrt{3/2}/d_n\to1$. Hence for $\varepsilon=1$ there is no positive $\delta$ as required for uniform convexity.

[Chinese original](./imp.strict-c0-renorming.md)
