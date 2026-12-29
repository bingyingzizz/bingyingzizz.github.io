# The multivariable Taylor formula with uniform Peano remainder on compact sets　`prop.taylor-peano-multi`
English entry · root `../`
[in graph](../#n=prop.taylor-peano-multi)　·　[Chinese page (authoritative)](./prop.taylor-peano-multi.md)

## Statement · **draft**
Let $U\subseteq\mathbb R^n$ be open, let $f:U\to\mathbb R^m$ be $C^k$, and let $k\ge1$ be an integer. For every nonempty compact set $K\subset U$, all $a\in K$ and sufficiently small increments $h$ satisfy
$$f(a+h)=\sum_{|\alpha|\le k}\frac{\partial^\alpha f(a)}{\alpha!}h^\alpha+R(a,h),$$
with a Peano little-o remainder uniform in the expansion point:
$$\lim_{r\downarrow0}\sup_{a\in K,\,0<\|h\|\le r}\frac{\|R(a,h)\|}{\|h\|^k}=0.$$
In particular, under the $C^1$ hypothesis there is a first-order expansion


> continued in nodes/prop.taylor-peano-multi.en.3.md
