# squeeze theorem　`thm.squeeze`
English entry · root `../`
[in graph](../#n=thm.squeeze)　·　[Chinese page (authoritative)](./thm.squeeze.md)

**(Function version)** Let $f,g,h$ be real-valued functions on $D\subseteq\mathbb R$, $x_0$ an accumulation point of $D$, and suppose in some punctured neighborhood of $x_0$, all points of $D$ satisfy $g(x) \le f(x) \le h(x)$. If

$$\lim_{x \to x_0} g(x) = \lim_{x \to x_0} h(x) = L$$

then $\lim_{x \to x_0} f(x) = L$.

In both cases $L$ is real.

## Notes · **reviewed**
Both bounds must tend to the same value $L$. This ensures the middle quantity has a limit equal to $L$. If all we know is $x_n\le y_n$ and $y_n\to L$, then $\limsup x_n\le L$ still holds but $x_n$ need not converge.

## Incoming relations and proofs

> continued in nodes/thm.squeeze.en.3.md
