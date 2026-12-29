# 对上链复形用两次蛇引理
`imp.long-exact` · 推出 · strong 边 · 根 `../`

`prop.complex-limits` 复形的逐项极限与余极限 + `thm.snake-lemma` 蛇引理 + `prop.cohomology-exact-sequence` 相邻上同调的正合列 + `prop.cohomology-on-homotopy` 上同调的加法性 → `thm.long-exact` 长正合列

**模范畴中的良定义性。** 取 $m\in Z^n(M)$。因 $p$ 满，可取 $x\in L^n$ 使 $p(x)=m$。由 $p(dx)=dm=0$，有唯一的 $y\in K^{n+1}$ 满足 $i(y)=dx$。由 $i(dy)=d^2x=0$ 及 $i$ 单得 $dy=0$，即 $y\in Z^{n+1}(K)$，故 $\delta[m]=[y]$。若提升换成 $x+i(a)$，其中 $a\in K^n$，则 $y$ 换成 $y+da$，

> 续见 proofs/imp.long-exact.11.md
