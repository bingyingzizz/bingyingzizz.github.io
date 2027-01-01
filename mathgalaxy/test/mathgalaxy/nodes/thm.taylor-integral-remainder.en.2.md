# Taylor's formula with integral remainder　`thm.taylor-integral-remainder`
English entry · root `../`
[in graph](../#n=thm.taylor-integral-remainder)　·　[Chinese page (authoritative)](./thm.taylor-integral-remainder.md)

$$f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}\,(x-x_0)^{k}+\frac1{n!}\int_{x_0}^{x}(x-t)^{n}f^{(n+1)}(t)\,dt.$$

When $x<x_0$ we interpret the integral using $\int_{x_0}^{x}=-\int_{x}^{x_0}$. The last term on the right is the **integral remainder**.

## Notes · **reviewed**
The integral remainder is expressed directly in terms of $f$ and involves no unknown intermediate point. The formula also holds for complex-valued $C^{n+1}$ functions by applying it to the real and imaginary parts separately.

> continued in nodes/thm.taylor-integral-remainder.en.3.md
