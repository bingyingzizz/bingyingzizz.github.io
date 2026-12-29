# Taylor's formula　`thm.taylor`
English entry · root `../`
[in graph](../#n=thm.taylor)　·　[Chinese page (authoritative)](./thm.taylor.md)

$$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^{k} + \frac{f^{(n+1)}(\xi)}{(n+1)!}\,(x - x_0)^{n+1}$$

The Taylor polynomial is a polynomial of degree at most $n$. The Lagrange remainder gives the error. A bound $|f^{(n+1)}|\le M$ between the points bounds the absolute error by $\frac{M|x-x_0|^{n+1}}{(n+1)!}$. For $n=0$ this gives the mean value theorem. A complex-valued function need not admit a single such intermediate point. If the highest derivative is continuous, `thm.taylor-integral-remainder` applies to both components.

> continued in nodes/thm.taylor.en.3.md
