# QR Decomposition　`thm.qr-decomposition`
English entry · root `../`
[in graph](../#n=thm.qr-decomposition)　·　[Chinese page (authoritative)](./thm.qr-decomposition.md)

In floating-point arithmetic, the columns computed using the steps of the proof need not be exactly orthogonal. For instance, take the two columns $a_1=(1,t,0)^{\mathsf T}$ and $a_2=(1,0,0)^{\mathsf T}$, with $t=2^{-27}$. In binary double precision with round-to-nearest, summing the squares and then taking the square root gives $1$ as the computed norm of the first column. Thus $q_1=(1,t,0)^{\mathsf T}$, the computed projection coefficient is $1$, and the remainder of the second column is $(0,-t,0)^{\mathsf T}$, which normalizes to $q_2=(0,-1,0)^{\mathsf T}$. The inner product of the two columns is $-t$. The same example illustrates the round

> continued in nodes/thm.qr-decomposition.en.5.md
