# imp.sine-harmonic-partial-bound · implication · draft translation

 uniformly as well. Applying `thm.uniform-limit-integral` to its continuous real-valued partial sums gives
$$\sum_{n\ge1}\frac{r^n\sin(nt)}n=\int_0^r\frac{\sin t}{1-2s\cos t+s^2}\,ds=\arctan\frac{r\sin t}{1-r\cos t}.$$
The final equality can be verified by the fundamental theorem of calculus. By `prop.inverse-trig-derivatives`, differentiating the right-hand side with respect to $r$ gives $\sin t/((1-r\cos t)^2+r^2\sin^2t)$, precisely the integrand. Here $1-r\cos t>0$, and when $r=0$ the arctangent equals zero. Hence the Abel means of $c_n=2i\sin(nt)/n$ have modulus at most $\pi$, and $|c_n|\le2/n$. For $N\ge2$, take $r=1-1/N$; by `lem.abel-means-bounded-partial-sums`, the bound 

> continued in proofs/imp.sine-harmonic-partial-bound.en.4.md
