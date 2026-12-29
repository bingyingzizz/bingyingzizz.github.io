# Euler–Maclaurin formula　`thm.euler-maclaurin`
English entry · root `../`
[in graph](../#n=thm.euler-maclaurin)　·　[Chinese page (authoritative)](./thm.euler-maclaurin.md)

## Notes · **reviewed**
When integrating by parts on each subinterval, take one-sided endpoint limits from inside the interval because the first periodic Bernoulli function jumps at integers. The higher periodic Bernoulli functions are continuous at integers, so internal endpoint terms cancel between adjacent intervals.

**Check for $m=1$.** Take $f(x)=x^2$ on $[a,b]=[0,2]$. The left side is $0+1+4=5$ and the right side is $\frac83+\frac{0+4}{2}+\frac{1}{12}(4-0)=5$, with remainder $R_1=-\int_0^2\frac{B_2(\{x\})}{2}\cdot2\,\mathrm{d}x=0$ because $B_2$ integrates to zero over $[0,1]$.

> continued in nodes/thm.euler-maclaurin.en.4.md
