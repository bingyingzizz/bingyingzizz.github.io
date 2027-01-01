# imp.flat-dimension-tor · implication · draft translation

def.flat-dimension + prop.tor-balanced + prop.tor-flat-vanishing + prop.free-flat + thm.mod-enough-projectives ⇒ prop.flat-dimension-tor

Dimension shifting along a flat resolution and testing the terminal kernel in a projective resolution

Put $K_0=M$. Along a flat resolution write $0\to K_{j+1}\to F_j\to K_j\to0$. By the long exact sequence of `prop.tor-balanced` and by `prop.tor-flat-vanishing`, for $i\ge1$ we have $\operatorname{Tor}_{i+1}(K_j,N)\cong\operatorname{Tor}_i(K_{j+1},N)$. If the resolution has length at most $n$, pad it with zeros to length $n$; then $K_n$ is flat, and dimension shifting $n$ times gives the second condition. The second condition implies the third.

> continued in proofs/imp.flat-dimension-tor.en.2.md
