# Differentiability and the Total Differential　`def.total-differential`
English entry · root `../`
[in graph](../#n=def.total-differential)　·　[Chinese page (authoritative)](./def.total-differential.md)

$$f(a + h) = f(a) + L(h) + o(\|h\|) \qquad (\|h\| \to 0)$$

If such an $L$ exists, it is called the total differential of $f$ at $a$, denoted by $Df(a)$. If all partial derivatives exist and are continuous on $U$, write $f\in C^1(U)$.

## Notes · **draft**
The total differential gives a first-order linear approximation valid for arbitrary increments tending to zero. It is the Euclidean-space instance of `thm.frechet-derivative`. Every linear map $L$ is bounded, because $\|Lh\|\le\|h\|\sum_j\|Le_j\|$. For uniqueness see `prop.differential-directions`.

## Incoming relations and proofs

> continued in nodes/def.total-differential.en.3.md
