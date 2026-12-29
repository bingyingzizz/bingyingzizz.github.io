# higher derivatives and C-k functions　`def.higher-derivative`
English entry · root `../`
[in graph](../#n=def.higher-derivative)　·　[Chinese page (authoritative)](./def.higher-derivative.md)

Differentiability implies continuity. For every integer $k\ge0$, on a nondegenerate interval we have the proper inclusion $C^{k+1}(I)\subset C^{k}(I)$ and hence $C^{\infty}(I)\subset C^k(I)$. In $I$ choose an interior point $c$. The function $(x-c)^k|x-c|$ has derivative of order $k$ equal to $(k+1)!\,|x-c|$, so it belongs to $C^k(I)$ but not to $C^{k+1}(I)$.

Differentiability alone does not guarantee continuity of the derivative. Set $f(x) = x^{2} \sin(1/x)$ for $x\ne0$ and $f(0) = 0$. Then $f$ is differentiable everywhere on the real line, yet $f'$ is discontinuous at $0$, so $f\notin C^{1}$.

> continued in nodes/def.higher-derivative.en.5.md
