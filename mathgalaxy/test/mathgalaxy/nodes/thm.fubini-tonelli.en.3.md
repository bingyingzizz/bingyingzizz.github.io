# Fubini–Tonelli theorem　`thm.fubini-tonelli`
English entry · root `../`
[in graph](../#n=thm.fubini-tonelli)　·　[Chinese page (authoritative)](./thm.fubini-tonelli.md)

$$\int f\,dm=\int_X G\,d\mu=\int_Y H\,d\nu.$$

## Notes · **draft**
To check absolute integrability, for $|f|$ first use `thm.tonelli`. If either iterated integral of it is finite, Fubini's theorem can be applied to $f$.

On $(0,1)^2$ with two-dimensional Lebesgue measure, take $f(x,y)=(x^2-y^2)/(x^2+y^2)^2$. Then $f=\partial_y[y/(x^2+y^2)]$, so integrating first over $y$ yields $1/(1+x^2)$, and then over $x$ yields $\pi/4$. Since $f(y,x)=-f(x,y)$, reversing the order gives $-\pi/4$. Although both signed iterated integrals are finite, $f$ is not integrable, since otherwise the two would be equal.

## Incoming relations and proofs

> continued in nodes/thm.fubini-tonelli.en.4.md
