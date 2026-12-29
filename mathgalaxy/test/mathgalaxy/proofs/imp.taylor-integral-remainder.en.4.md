# imp.taylor-integral-remainder · implication · draft translation

For $x<x_0$, again integrate by parts on $[x,x_0]$ first and then change signs. After division by $(n-1)!$, the first term is exactly the term of degree $n$ in the expansion, namely $f^{(n)}(x_0)(x-x_0)^n/n!$, and the second is the desired remainder. ∎

**Conclusion.**

Let $a<b$ and let $n\ge0$ be an integer. Consider a real-valued function $f\in C^{n+1}([a,b])$, with one-sided derivatives understood at the endpoints. Then for any $x_0,x\in[a,b]$,

$$f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}\,(x-x_0)^{k}+\frac1{n!}\int_{x_0}^{x}(x-t)^{n}f^{(n+1)}(t)\,dt.$$

> continued in proofs/imp.taylor-integral-remainder.en.5.md
