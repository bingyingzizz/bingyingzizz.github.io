# LU Decomposition　`thm.lu-decomposition`
English entry · root `../`
[in graph](../#n=thm.lu-decomposition)　·　[Chinese page (authoritative)](./thm.lu-decomposition.md)

A nonzero pivot can still be too small. Take $A=\left(\begin{smallmatrix}t&1\\1&1\end{smallmatrix}\right)$, $b=(1,2)^{\mathsf T}$, and $t=2^{-56}$. Without a row interchange, the second row becomes $(1-2^{56})x_2=2-2^{56}$ after elimination. In binary double precision, the floating-point number adjacent to $-2^{56}$ in the direction of zero is $-2^{56}+8$. Under round-to-nearest, both the coefficient and the right-hand side in the second row become $-2^{56}$, so back substitution yields $x_2=1$ and $x_1=0$, although the exact value is $x_1=1/(1-t)$. Interchanging the rows first reduces the first elimination multiplier from $2^{56}$ to 

> continued in nodes/thm.lu-decomposition.en.4.md
