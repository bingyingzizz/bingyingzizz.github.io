# imp.triangle-morphism · implication · draft translation

**Proof of part 1.** Suppose the triangle $K \xrightarrow{f} L \xrightarrow{g} M \xrightarrow{h} K[1]$ has an endomorphism $(0, 0, w)$. Then $g v = w g$ and $h w = u[1] h$, that is,
$$w g = 0, \qquad h w = 0 .$$
By `prop.triangle-rotation`, rotate the triangle to $L\xrightarrow{g}M\xrightarrow{h}K[1]\to L[1]$. By `prop.cohomological-functor-sequence`, applying $\operatorname{Hom}(M,-)$ gives the exact segment
$$\operatorname{Hom}(M,L)\xrightarrow{g_*}\operatorname{Hom}(M,M)\xrightarrow{h_*}\operatorname{Hom}(M,K[1]).$$
By $hw=0$, we can take $a:M\to L$ with $w=ga$, so $w^2=(wg)a=0$.

[Chinese original](./imp.triangle-morphism.md)
