# imp.euler-maclaurin · implication · draft translation

$1/2$ at the right endpoint and $-1/2$ at the left endpoint. Changing values at endpoints does not affect the integral.) Rearrangement gives
$$f(k)=\int_k^{k+1}f(x)\,dx+\frac{f(k)-f(k+1)}{2}+\int_k^{k+1}P_1(x)f'(x)\,dx .$$
**Step 2.** Sum over $k=a,\ldots,b-1$ and add $f(b)$ to the left side to get
$$\sum_{k=a}^{b}f(k)=\int_a^bf(x)\,dx+\frac{f(a)+f(b)}{2}+\int_a^bP_1(x)f'(x)\,dx .$$
**Step 3 (iterated integration by parts).** Write $I_j:=\int_a^b\frac{P_j(x)}{j!}f^{(j)}(x)\,dx$ ($1\le j\le 2m$), so the last term in Step 2 is $I_1$. For $1\le j<2m$, away from the integers we have $P_j/j!=P_{j+1}'/(j+1)!$. The function $P_{j+1}$ ($j+1\ge2$) is continuous at integers; integrating by parts interval 

> continued in proofs/imp.euler-maclaurin.en.4.md
